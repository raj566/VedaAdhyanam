# Veda Adhyayana 🪔

A free, installable web app for learning **Vedic mantras by following your Guru's chanting**. Load a recording, sync the text once, and every student can follow along line by line, on iPhone, Android or desktop. No app store needed.

**Live app:** https://raj566.github.io/VedaAdhyanam/ *(after enabling GitHub Pages, see below)*

## Features
- **Precision controls:** −10s, −3s, +10s, speed 0.75×–1.25×, repeat (Line 3×, 5×, ∞, All ∞).
- **Echo:** pauses after each line so students chant it back.
- **Student view:** a clean practice screen with the published mantras at the top; no studio, delete or import tools.
- **Guru Studio:** upload your Guru's MP3/WAV/M4A, paste Devanagari/IAST lines, tap as each line begins. Fine-tune with −.1/+.1, preview and undo.
- **One file per mantra:** save/share any mantra as a `.veda.json` file; add several files at once; delete or hide items.
- **Backup & merge:** export the whole library, merge into another device.
- **Works offline** once opened (PWA: manifest + service worker).
- Your own data stays on your device (IndexedDB); nothing is uploaded anywhere.
- **Your own library, nothing pre-loaded:** you add the mantras, with swara marks, IAST and meanings.
- **Teacher lock + shared Class Library:** read-only for students, editable only by you.

## Run locally
```bash
git clone https://github.com/raj566/VedaAdhyanam.git
cd VedaAdhyanam
python3 -m http.server 8080      # then open http://localhost:8080
```
(Opening `index.html` by double-click works for most features; offline install needs http(s).)

## Publish with GitHub Pages
1. Repo **Settings → Pages**.
2. **Source:** Deploy from a branch → **main** → **/ (root)** → Save.
3. After a minute the app is live at `https://raj566.github.io/VedaAdhyanam/`.

## Install on iPhone / Android
- **iPhone:** open the link in **Safari** → Share → **Add to Home Screen**.
- **Android (Chrome):** menu ⋮ → **Install app** / Add to Home screen.

> iPhone note: the Home Screen icon and Safari keep separate libraries. Pick one. Use the ⤓ button to save each mantra as a file as a backup.

## Sharing with a class
Students open the link, pick a mantra from the strip at the top, and practice. They get no studio or admin tools. Only you, with the teacher passcode, can add or remove mantras.
1. **Set a teacher passcode.** Open `tools/passcode.html`, enter a passcode (10+ characters), and paste the result into `config.json`.
2. **Connect GitHub once** (see [docs/GITHUB_PUBLISHING.md](docs/GITHUB_PUBLISHING.md)).
3. **Publish.** Unlock teacher mode (🔒), create a mantra in Guru Studio, then tap **⬆** on it. It becomes available to every student within a minute.
4. **Remove.** Unlock, open the Library menu, tap 🗑 on a Class Library item.

Without the GitHub connection you can still publish by hand: ⬆ gives you three files to upload to `library/`. Security details and limits: [docs/SECURITY.md](docs/SECURITY.md).

## Teaching a class (personal copies)
1. In Guru Studio, load the recording, paste the text, tap to sync, save.
2. Tap ⤓ on the mantra to save it as a file and send it to students (WhatsApp, email, AirDrop).
3. Students open the library menu → **📂 Add mantra file(s)**.

File format: [docs/MANTRA_FILE_FORMAT.md](docs/MANTRA_FILE_FORMAT.md). Sample: [examples/example.veda.json](examples/example.veda.json).

## Development
The app is a single `index.html` (vanilla JS) with its compiled Tailwind CSS inlined, so it stays styled even if other files are missing.
```bash
npm install
npm run build         # rebuild the CSS and inline it into index.html after changing classes
```
After changing cached files, bump `VERSION` in `sw.js` so users get the update.

## Project layout
```
index.html               the app
manifest.webmanifest     PWA manifest
sw.js                    offline service worker
config.json              teacher passcode hash (+ optional repo settings)
library/                 shared Class Library (manifest + mantra files)
tools/passcode.html      generate the teacher passcode hash
assets/                  compiled CSS and icons
src/input.css            Tailwind entry
tailwind.config.js       theme (colours, fonts)
docs/  examples/         file-format and security docs, a sample mantra
```

## Notes
- Fonts (Noto Serif Devanagari/Telugu, Crimson Pro, Plus Jakarta Sans) load from Google Fonts and are cached for offline use after the first visit.
- Only add recordings and texts you have the right to use and share.

## License
MIT, see [LICENSE](LICENSE).
