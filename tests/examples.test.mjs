import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright-core';

let browser;
before(async () => {
  browser = await chromium.launch({ channel: 'chrome' });
});
after(async () => browser?.close());

async function example(t, width, path = 'skills/admin-dashboard/assets/dashboard.html') {
  const page = await browser.newPage({ viewport: { width, height: 850 }, offline: true });
  t.after(() => page.close());
  page.setDefaultTimeout(3500);
  await page.goto(new URL('../' + path, import.meta.url).href);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
  return page;
}

const buttons = scope => name => scope.getByRole('button', { name, exact: true });
const focused = element => element.evaluate(el => el === document.activeElement);

for (const width of [320, 1280]) {
  test('changing the table layout preserves the ordered result set at ' + width, async t => {
    const page = await example(t, width);
    const button = buttons(page);
    const names = page.locator('.open');
    await page.getByRole('searchbox').fill('gateway');
    await page.getByLabel('Sort rules').selectOption('threshold');
    const expected = ['Session lookup', 'API latency'];
    assert.deepEqual(await names.allTextContents(), expected);
    await button('Grid').click();
    assert.deepEqual(await names.allTextContents(), expected);
    const columns = await page.getByRole('list').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length);
    assert.equal(columns, width === 320 ? 1 : 3);
    await button('API latency').press('Enter');
    await page.keyboard.press('Escape');
    assert.ok(await focused(button('API latency')));
    await button('Table').click();
    assert.deepEqual(await names.allTextContents(), expected);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
  });

  test('rule editor protects draft changes and validates new rules at ' + width, async t => {
    const page = await example(t, width);
    const button = buttons(page);
    await button('Create rule').click();
    const create = page.getByRole('dialog').getByRole('button', { name: 'Create rule' });
    const name = page.getByLabel('Rule name');
    const threshold = page.getByRole('spinbutton');
    await name.fill(' API latency ');
    await threshold.fill('0');
    await create.click();
    assert.ok(await focused(name));
    assert.equal(await page.locator('[aria-invalid=true]').count(), 2);
    await name.fill('Edge requests');
    await threshold.fill('350');
    await create.click();
    assert.ok(await focused(button('Edge requests')));
    await button('Edit Edge requests').click();
    await threshold.fill('600');
    await page.keyboard.press('Escape');
    await button('Keep editing').click();
    assert.equal(await threshold.inputValue(), '600');
    await button('Cancel').click();
    await button('Discard changes').click();
    await button('Edit Edge requests').click();
    assert.equal(await threshold.inputValue(), '350');
    await page.getByRole('checkbox').uncheck();
    await button('Save changes').click();
    assert.equal(await page.locator('[data-scope=paused] b').textContent(), '3');
  });

  test('keyboard edit restores a useful target after a rule leaves the view at ' + width, async t => {
    const page = await example(t, width);
    await page.locator('[data-scope=paused]').click();
    const first = page.locator('.open').first();
    await first.press('ArrowDown');
    await page.keyboard.press('ArrowUp');
    assert.ok(await focused(first));
    await first.press('ArrowDown');
    await page.keyboard.press('e');
    assert.equal(await page.getByLabel('Rule name').inputValue(), 'Session lookup');
    await page.getByRole('checkbox').check();
    await page.keyboard.press('Control+Enter');
    assert.ok(await focused(page.getByRole('button', { name: 'Attachment upload', exact: true })));
    assert.equal(await page.locator('[data-scope=paused] b').textContent(), '1');
    assert.equal(await page.locator('.open').count(), 1);
    await page.getByRole('searchbox').press('e');
    assert.equal(await page.getByRole('dialog').count(), 0);
  });

  test('rule review separates saved and proposed values and confirms removal at ' + width, async t => {
    const page = await example(t, width);
    const button = buttons(page);
    await page.getByRole('searchbox').fill('API latency');
    await button('Edit API latency').click();
    await page.getByRole('spinbutton').fill('850');
    assert.match(await page.locator('#before').textContent(), /450 ms/);
    assert.match(await page.locator('#after').textContent(), /850 ms/);
    await button('Save changes').click();
    await button('API latency').click();
    assert.match(await page.getByRole('dialog').textContent(), /850 ms/);
    await button('Delete').click();
    assert.ok(await focused(button('Cancel')));
    await page.keyboard.press('Escape');
    assert.ok(await focused(button('Delete')));
    await button('Delete').click();
    await button('Delete rule').click();
    assert.ok(await focused(button('Show all rules')));
    await button('Show all rules').click();
    assert.equal(await page.locator('.open').count(), 5);
    assert.equal(await button('API latency').count(), 0);
  });

  test('interaction library guides nine independent tasks at ' + width, async t => {
    const page = await example(t, width, 'index.html');
    const study = page.frameLocator('iframe');
    const button = buttons(study);
    async function visit(system, heading) {
      await button('All').count();
      await page.getByRole('button', { name: 'All', exact: true }).click();
      await page.getByRole('link', { name: system, exact: true }).click();
      await study.getByRole('heading', { name: heading, exact: true }).waitFor();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      assert.ok(await study.locator('body').evaluate(el =>
        el.ownerDocument.documentElement.scrollWidth === el.ownerDocument.documentElement.clientWidth), system);
    }

    await visit('Stripe', 'One-off invoices');
    await button('#41 · Orchard Studio').click();
    await study.getByRole('spinbutton').fill('0');
    assert.ok(await button('Review').isDisabled());
    await study.getByRole('spinbutton').fill('4');
    await button('Back to invoices').click();
    await button('#41 · Orchard Studio').click();
    assert.equal(await study.getByRole('spinbutton').inputValue(), '4');
    await button('Review').click();
    assert.match(await study.locator('#total').textContent(), /48\.00/);
    await button('Finalize invoice').click();
    assert.equal(await button('Delete draft').count(), 0);
    await button('Void invoice').click();
    await button('Cancel').click();
    assert.match(await study.locator('#identity').textContent(), /#41.*Open/);
    await button('Void invoice').click();
    await study.getByRole('dialog').getByRole('button', { name: 'Void invoice' }).click();
    await button('Back to invoices').click();
    assert.match(await study.locator('#list').textContent(), /#41.*Void.*48\.00/);
    await button('Create invoice').click();
    await button('Delete draft').click();
    await study.getByRole('dialog').getByRole('button', { name: 'Delete draft' }).click();
    assert.equal(await study.locator('#list button').count(), 2);

    await visit('Linear', 'Engineering');
    await button('New issue').click();
    await study.getByLabel('Title').fill('Fix latency');
    await button('My issues').click();
    assert.ok(await button('Drafts (0)').isVisible());
    await button('New issue').click();
    assert.equal(await study.getByLabel('Title').inputValue(), 'Fix latency');
    await study.getByLabel('Title').press('Escape');
    await button('Save draft').click();
    await button('Drafts (1)').click();
    await button('Fix latency').click();
    await button('Create issue').click();
    assert.match(await study.locator('#items').textContent(), /Fix latency/);
    assert.ok(await button('Drafts (0)').isVisible());

    await visit('Apple HIG', 'Friday');
    await study.getByRole('checkbox').uncheck();
    await button('Edit event').click();
    await study.getByLabel('Location').fill('Studio B');
    await button('Cancel').click();
    await button('Keep editing').click();
    assert.equal(await study.getByLabel('Location').inputValue(), 'Studio B');
    await button('Cancel').click();
    await button('Discard changes').click();
    assert.equal(await study.locator('#place').textContent(), 'Studio A');
    assert.equal(await study.getByRole('checkbox').isChecked(), false);
    await button('Edit event').click();
    await study.getByLabel('Location').fill('Studio B');
    await button('Done').click();
    assert.equal(await study.locator('#place').textContent(), 'Studio B');

    await visit('Shopify Polaris', 'Products');
    await button('Edit product').click();
    await study.getByLabel('Product title').fill('Linen tote');
    await study.getByLabel('Visibility').selectOption('Active');
    await button('Save').click();
    assert.match(await study.getByRole('alert').textContent(), /taken/);
    await button('← Products').click();
    await button('Keep editing').click();
    assert.equal(await study.getByLabel('Visibility').inputValue(), 'Active');
    await button('Discard').click();
    assert.equal(await study.getByLabel('Visibility').inputValue(), 'Draft');
    assert.equal(await button('Save').count(), 0);
    await study.getByLabel('Product title').fill('Blue bag');
    await button('Save').click();
    await button('← Products').click();
    assert.match(await study.locator('#saved').textContent(), /Blue bag/);

    await visit('IBM Carbon', 'Failed imports');
    await study.getByLabel('Select Orders').check();
    const all = study.getByLabel('Select all failed jobs');
    assert.ok(await all.evaluate(el => el.indeterminate));
    assert.ok(await button('Retry Catalog').isDisabled());
    await button('Cancel').click();
    assert.ok(await button('Retry Catalog').isEnabled());
    await all.check();
    await button('Retry selected').click();
    assert.equal(await study.locator('tbody input:checked').count(), 1);
    assert.ok(await study.getByLabel('Select Catalog').isChecked());
    await button('Retry selected').click();
    assert.equal(await study.getByText('Queued', { exact: true }).count(), 3);
    assert.ok(await all.isDisabled());
    await buttons(page)('Restart').click();
    await button('Retry Orders').click();
    assert.equal(await study.getByText('Queued', { exact: true }).count(), 1);

    await page.getByRole('button', { name: 'Lifecycle & Risk', exact: true }).click();
    assert.equal(await page.locator('nav a').count(), 3);
    await page.getByRole('button', { name: 'All', exact: true }).click();
    assert.equal(await page.locator('nav a').count(), 9);

    await visit('GitHub Primer', 'acme/docs-site');
    await button('Archive repository').click();
    assert.ok(await button('Make private').isDisabled());
    await button('Unarchive repository').click();
    assert.ok(await button('Make private').isEnabled());
    await button('Delete repository').click();
    await study.getByLabel('Repository name').fill('acme/docs-site ');
    assert.ok(await button('Delete this repository').isDisabled());
    await study.getByLabel('Repository name').fill('acme/docs-site');
    assert.ok(await button('Delete this repository').isEnabled());
    await button('Delete this repository').click();
    await study.getByRole('heading', { name: 'acme/docs-site has been deleted' }).waitFor();

    await visit('Material 3', 'Messages');
    await study.getByRole('button', { name: 'Archive Q3 launch notes' }).click();
    assert.match(await study.locator('#snackbar').textContent(), /Archived "Q3 launch notes"/);
    await button('Undo').click();
    assert.equal(await study.locator('#list section').count(), 3);
    await study.getByRole('button', { name: 'Delete forever Vendor invoice copy' }).click();
    await study.getByRole('dialog').getByRole('button', { name: 'Delete forever' }).click();
    assert.equal(await study.locator('#list section').count(), 2);

    await visit('Atlassian', 'Ticket summary');
    await study.getByRole('button', { name: 'Edit Summary' }).click();
    await study.getByRole('textbox', { name: 'Summary' }).fill('Temporary change');
    await study.getByRole('textbox', { name: 'Summary' }).press('Escape');
    assert.match(await study.getByRole('button', { name: 'Edit Summary' }).textContent(), /webhook delay/);
    await study.getByLabel(/Simulate concurrent update/).check();
    await study.getByRole('button', { name: 'Edit Summary' }).click();
    await study.getByRole('textbox', { name: 'Summary' }).fill('My updated title');
    await button('Save').click();
    assert.ok(await study.locator('#conflict-box').isVisible());
    await button('Load latest').click();
    assert.match(await study.getByRole('button', { name: 'Edit Summary' }).textContent(), /timeout \(v4\)/);

    await visit('Vercel Geist', 'web-app');
    await button('Start build').click();
    await study.getByRole('button', { name: /Cancel build dpl_103/ }).click();
    assert.match(await study.locator('#live-summary').textContent(), /dpl_102/);
    await study.getByRole('button', { name: 'Rollback to dpl_101' }).click();
    assert.match(await study.locator('#live-summary').textContent(), /dpl_101/);
  });
}
