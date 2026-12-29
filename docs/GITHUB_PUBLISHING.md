# Publish to all students (one tap)

Mantras you create in Guru Studio live in your own browser. To make them available to **every student**, publish them to your GitHub repo. After that, anyone who opens the site sees them in "Choose a mantra to practice".

## One-time setup (about 2 minutes, on a computer or phone)
1. On GitHub open **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. **Token name:** `Veda Adhyayana`. **Expiration:** 90 days (you can renew it later).
3. **Repository access:** *Only select repositories* → choose `VedaAdhyanam`.
4. **Permissions → Repository permissions → Contents:** *Read and write*. Leave everything else as it is.
5. Generate the token and copy it (it starts with `github_pat_`).
6. In the app: tap 🔒, enter your teacher passcode, open the **Library** menu, tap **🔗 Publish to all students (GitHub)**, enter `raj566/VedaAdhyanam`, branch `main`, paste the token and your passcode, and tap **Connect**.

The token is stored only on that device, encrypted with your teacher passcode. It is never put into the site's files.

## Publishing a mantra
1. Unlock teacher mode, open Guru Studio, add the recording and text, tap to sync, and save.
2. In the Library menu, tap **⬆** on the mantra. The app uploads the audio, the text and timings, and updates the class list.
3. Students see it about a minute later, after GitHub Pages refreshes. They may need to reload the page.

## Removing a mantra
Unlock teacher mode, open the Library menu, and tap 🗑 on the mantra under *Class Library*. Its files are deleted from the repo.

## Good to know
- Keep each recording under about 45 MB (an MP3 or M4A is far smaller than a WAV).
- If the token expires you will see "GitHub rejected the token". Create a new one and reconnect.
- To stop publishing from a device, tap **Disconnect** in the same screen, or delete the token on GitHub.
- No GitHub token? Tap ⬆ anyway: the app gives you three files to upload by hand into `library/`.
- Anything you publish is public to anyone with the link. Only publish what you have the right to share.
