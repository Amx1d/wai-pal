# WAI PAL download page

Static landing page (no build step) served by GitHub Pages at https://amx1d.github.io/wai-pal/ from `main`.
Design: `design/download-page.md` v2 in the knowledge base (boards DL-05 to DL-08 and DL-10).

- **Hidden from search engines:** `noindex, nofollow` meta and `robots.txt`.
- **No trackers, cookies or outside scripts or fonts.** The only outside call is GitHub's public releases API (version and size). A strict Content-Security-Policy in `index.html` enforces this.
- **Download button:** `https://github.com/Amx1d/WAI-PAL-Releases/releases/latest/download/WAI-PAL-Setup.exe`. Each release must carry a file named exactly `WAI-PAL-Setup.exe` (`npm run release` in the app repo adds it). Until a published release has it, the page shows "the first version is coming soon" with the button off. If the API can't be read, the short version line shows and the button still works.
- **Languages:** Arabic is the page as written in `index.html`; English lives in `app.js` (`EN`). The choice is kept in `localStorage`.
- **Light and dark:** follows the device; the header button overrides it and is kept in `localStorage`. Colours are CSS variables at the top of `style.css`.
- **Phones** (by the browser's device) get no download button: "open this page on your PC", then the video, the features and help.
- **Video:** `media/wai-pal.mp4` (H.264, 720x1280, about 5 MB, effects only). Nothing of it loads until it is pressed; it then plays in place with the browser's controls. `img/video-cover.jpg` is what shows before the press, `img/video-poster.jpg` is the video's own frame.
- **Screens:** `img/screen-*.jpg` are the approved design screens with made-up data (company shown as «شركتك»). The same light screens are used in dark mode and on the English page.
- **Font:** Readex Pro (SIL OFL, `fonts/OFL-LICENSE.txt`), hosted here.

Test locally: `python -m http.server` in this folder, then open http://localhost:8000/.

## /phone: WAI PAL on the phone (app v3 #59)
`phone/` is the read-only phone page, built in the app repo (`npm run phone` on `feat/v3-phone`, its `phone/dist` copied here as is). It is served at https://amx1d.github.io/wai-pal/phone/ **only once this branch is merged into `main`**: not before 01 says (after launch, once migration `20261225000001_live_status.sql` is applied).

- The collector signs in with the app's email and password and reads only their own row (`public.live_status`), their profile and the companies' names. It changes nothing.
- It talks only to the Supabase project, with the publishable key (meant to be public; the database's rules decide what it may read). Its own Content-Security-Policy in `phone/index.html` allows nothing else.
- `noindex`, and `robots.txt` disallows everything, as for the download page.
- To update it: rebuild in the app repo and replace the whole folder (the file names change with each build). Never copy `phone/dist-test` (the e2e build).
