# ownwire.app

The website of ownwire, in English, Turkish and Greek. Plain HTML, CSS and JavaScript: no trackers, no requests to other sites.

- `src/texts/` holds all texts, one file per language. To correct a sentence, change it there.
- `src/page.html` and `src/privacy.html` hold the layout.
- `src/symbols.svg` holds the icons and section symbols.
- `public/agent.md` is the setup guide that AI agents read. Test its commands whenever the app's setup changes.
- `python3 build.py` writes the pages into `public/`. Run it after every change in `src/`. The server needs no build step.
- `public/` is the whole website. **Everything in it can be read by anyone.** Private notes never go there.
- `nginx.conf` holds the web server rules: security headers, the 404 page.

To look at it on your own computer: `python3 -m http.server 8020 --directory public`, then open http://127.0.0.1:8020.

Fonts, all under the SIL Open Font License (`public/fonts/`): Hanken Grotesk, IBM Plex Mono, and Source Code Pro for Greek.
