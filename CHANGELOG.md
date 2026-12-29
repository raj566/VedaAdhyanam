# Changelog

## 1.3.0
- **Student view:** published mantras are listed at the top of the page ("Choose a mantra to practice"). Library drawer, Guru Studio, backup and all editing tools are teacher-only.
- **One-tap publishing:** connect a GitHub token once; ⬆ uploads audio, text and timings and updates the class list for every student. 🗑 removes a mantra from the repo. Token is encrypted with the teacher passcode.
- Removed the leftover synthesizer code and internal flags from the removed sample mantras.

## 1.2.0
- Removed the pre-loaded mantras and everything that referred to them (drawer section, hide and restore buttons, badges and the related config option). The library starts empty and shows a "No mantras yet" screen until a mantra is published.

## 1.1.1
- Fix: unstyled page when `assets/` is not uploaded. Compiled CSS is now inlined in `index.html`; service worker no longer fails if optional files are missing.

## 1.1.0
- Shared read-only **Class Library** served from `library/` (manifest + one JSON and audio file per mantra).
- **Teacher lock:** salted PBKDF2 passcode in `config.json`; add, delete, import, backup, Guru Studio and publish tools are hidden and blocked for students. 30-minute sessions, attempt throttling.
- **⬆ Publish / Unpublish** helpers that produce the exact files to upload to `library/`.
- `tools/passcode.html`, `docs/SECURITY.md`.

## 1.0.0
- Playback controls: −10s, −3s, +10s, speed 0.75×–1.25×, repeat modes (Line 3×/5×/∞, All ∞), echo pause after each line.
- Guru Studio: upload a recording, paste text, tap to sync. Line 1 starts at 0:00; each tap marks the next line. Per-line −.1/+.1 nudge, ▶ preview and undo.
- Library: one file per mantra (`.veda.json`), add several files at once, save/share per mantra, delete.
- Full backup / merge, offline-capable PWA (manifest + service worker), compiled Tailwind CSS.
