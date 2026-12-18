# WAI PAL download page

Static page (no build step, no trackers, no outside requests except GitHub's public release API) served by GitHub Pages at https://amx1d.github.io/wai-pal/.

- Hidden from search engines (`noindex` meta + `robots.txt`).
- Button -> `https://github.com/Amx1d/WAI-PAL-Releases/releases/latest/download/WAI-PAL-Setup.exe`. Each release must also carry a file named exactly `WAI-PAL-Setup.exe`. Until a published (non-draft, non-pre-release) release has it, the page shows "the first version is coming soon".
- Font: Readex Pro (SIL OFL, see `fonts/OFL-LICENSE.txt`), hosted here.
- Arabic first, English toggle (`app.js`). Phones get the "open this on your computer" view.
- Test locally: `python -m http.server` in this folder.
