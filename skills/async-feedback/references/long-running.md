# Long-running work

Scale feedback to elapsed time:

- **Under 300 ms** — Avoid flashing spinners; render the result directly.
- **300 ms to 3 s** — Show an inline busy indicator inside the triggered button or local region (`aria-busy="true"`).
- **3 s to 30 s** — Show current phase text (*"Validating rows"*, *"Building assets"*), keep surrounding navigation open, and offer **Cancel** when cancellation is real.
- **Over 30 s** — Move work to background status, preserve history, and let the user leave the view safely while checking back later.

If a cancellation request is issued, wait for confirmation before labeling the job **Canceled**.
