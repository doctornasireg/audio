# Deploy rules

The two apps are installed on his devices and must update themselves in place,
with no new link and no reinstall, every single time we push.

1. **Bump the cache name on every push.** Run `python3 scripts/bump_sw.py`
   before committing. It bumps `CACHE` in `icu/sw.js` (`icu-vN`) and
   `app/sw.js` (`tutor-vN`). A changed cache name is what makes the installed
   app swap its own files: the new service worker pre-caches the new shell,
   `skipWaiting()` and `clients.claim()` take over, and `activate()` deletes the
   old cache. Without the bump the device keeps serving the old files.
2. **Never change either app's URL path.** They live at
   `https://doctornasireg.github.io/audio/app/` (tutor) and
   `https://doctornasireg.github.io/audio/icu/` (ICU for Study). The old
   `/audio/acu/` path is dead (404) and must stay dead.
3. **Never change `name`, `short_name`, `start_url` or `scope`** in
   `app/manifest.json` or `icu/manifest.webmanifest`. Installed identity is
   derived from those; changing them creates a second icon instead of updating
   the first.
4. **Both apps stay separate installs.** Separate paths, separate manifests,
   separate icons, separate service workers, separate cache names. Do not let
   one app's worker control the other's pages.
5. **Bump the `?v=` query on any `app/data/*.js` you change** in
   `app/index.html` (`voice-extra.js?v=186` and friends). It is a second guard
   against a stale file under the same URL.
6. **Check it live after the push.** Fetch both `sw.js` files and confirm the
   new cache names, and fetch the changed files and compare byte sizes. Pages
   takes one to five minutes; early 404s are normal.
