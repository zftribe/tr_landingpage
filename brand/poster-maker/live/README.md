# Live Poster Maker (zeefreaks.io/posters): exact live folder, secrets removed

This folder is the live `posters/` folder as it runs on Hostinger (georgeasibal.com `public_html/posters/`, served at zeefreaks.io/posters).

- **Source:** the rollback copy of the live folder that Claude made on George's laptop on 26 Nov 2026 (`rollback-live-posters-2026-11-26.zip`). It holds the real live files, including `app.html` (last changed 16 Nov) and the PHP files (8–10 Nov).
- **Checked against live on 12 Dec 2026:** the 6 backdrop photos and both logos fetched from the live origin (georgeasibal.com/posters) are byte-identical to these files. The public sign-in page is unchanged since 26 Nov, apart from its per-session CSRF value. `app.html` sits behind Discord sign-in and returns 403 to the public, so it could not be fetched directly. Nothing found suggests live was changed after 26 Nov (draft PR #44 was never merged or uploaded).
- **Layout:** these are the deployed files as served. `app.html` is the built standalone page. The repo's `brand/poster-maker/src/` holds the older build sources, and `main` is missing live's 30/45/60 fps GIF options and the photo library.
- **Not included:** the private settings (`zft-tools/config.php`, one level above `public_html`), saved member designs, uploads, sessions and logs. None of these are inside `posters/`.
- **Changed:** `lib/bootstrap.php` had the default Discord server (guild) ID replaced with `REPLACE_ME`. No keys, tokens, passwords, client secrets or webhook URLs were in these files. They are read at runtime from the private config.
- **Note:** `designs.php` rejects a saved design over 60,000 bytes (`strlen($raw) > 60000`, HTTP 413).
