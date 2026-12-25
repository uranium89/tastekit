import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { test } from 'node:test';
import { parse } from 'yaml';

const root = resolve(import.meta.dirname, '..');
const skills = join(root, 'skills');
const names = readdirSync(skills, { withFileTypes: true })
  .filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
const read = path => readFileSync(path, 'utf8');
const license = read(join(root, 'LICENSE'));

function* localLinks(path) {
  for (const [, href] of read(path).matchAll(/\]\(([^)]+)\)/g)) {
    if (href.startsWith('https://') || href.startsWith('#')) continue;
    yield realpathSync(resolve(dirname(path), href.split('#')[0]));
  }
}

test('project guides link to existing files and list every skill', () => {
  const links = new Set(['README.md', 'CONTRIBUTING.md'].flatMap(file => [...localLinks(join(root, file))]));
  for (const name of names) {
    assert.ok(links.has(realpathSync(join(skills, name, 'SKILL.md'))), 'Missing skill: ' + name);
  }
});

for (const name of names) {
  test(name + ' is a standalone skill', () => {
    const dir = join(skills, name);
    const skill = read(join(dir, 'SKILL.md'));
    const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]+)$/.exec(skill);
    assert.ok(match && match[2].trim(), 'Expected YAML frontmatter and instructions');
    const metadata = parse(match[1]);
    assert.match(name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(name.length <= 64);
    assert.equal(metadata.name, name);
    assert.equal(typeof metadata.description, 'string');
    assert.ok(metadata.description.trim() && metadata.description.length <= 1024);
    assert.equal(metadata.license, 'MIT');
    assert.equal(read(join(dir, 'LICENSE')), license);

    const { interface: ui } = parse(read(join(dir, 'agents', 'openai.yaml')));
    assert.ok(ui.display_name.trim());
    assert.ok(ui.short_description.length >= 25 && ui.short_description.length <= 64);
    assert.ok(ui.default_prompt.includes('$' + name));

    // Follow links from the entry point so resources survive selective installation.
    const reachable = new Set([realpathSync(join(dir, 'SKILL.md'))]);
    for (const path of reachable) {
      if (!path.endsWith('.md')) continue;
      for (const file of localLinks(path)) {
        assert.ok(file.startsWith(realpathSync(dir) + sep), 'Outside this skill: ' + file);
        reachable.add(file);
      }
    }
    for (const file of readdirSync(dir, { recursive: true, withFileTypes: true })) {
      if (file.isDirectory() || ['LICENSE', 'openai.yaml', '.DS_Store'].includes(file.name)) continue;
      const path = join(file.parentPath, file.name);
      assert.ok(reachable.has(realpathSync(path)), 'Unlinked resource: ' + path);
    }
  });
}

function install(t, agents, selection) {
  const cwd = mkdtempSync(join(tmpdir(), 'tastekit-test-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const cli = join(root, 'node_modules', 'skills', 'bin', 'cli.mjs');
  execFileSync(process.execPath, [cli, 'add', root, '--project', '--agent', ...agents,
    '--skill', selection, '--yes', '--no-config', '--no-telemetry'], {
    cwd,
    env: { ...process.env, HOME: cwd, USERPROFILE: cwd, XDG_CONFIG_HOME: cwd, DISABLE_TELEMETRY: '1' },
  });
  return cwd;
}

test('project install exposes identical files to all three agents', t => {
  assert.ok(names.length > 0);
  const cwd = install(t, ['codex', 'claude-code', 'opencode'], '*');
  for (const location of ['.agents', '.claude']) {
    const installed = join(cwd, location, 'skills');
    assert.deepEqual(readdirSync(installed).sort(), names);
    for (const name of names) {
      const source = join(skills, name);
      for (const file of readdirSync(source, { recursive: true, withFileTypes: true })) {
        if (!file.isFile() || file.name === '.DS_Store') continue;
        const path = join(file.parentPath, file.name);
        assert.deepEqual(readFileSync(join(installed, name, relative(source, path))), readFileSync(path));
      }
    }
  }
});

for (const name of names) {
  test(name + ' can be installed by itself', t => {
    const cwd = install(t, ['codex', 'claude-code', 'opencode'], name);
    for (const location of ['.agents', '.claude']) {
      const dir = join(cwd, location, 'skills');
      assert.deepEqual(readdirSync(dir), [name]);
      assert.equal(read(join(dir, name, 'SKILL.md')), read(join(skills, name, 'SKILL.md')));
    }
  });
}
