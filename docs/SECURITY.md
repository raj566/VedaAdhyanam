# Security model

Veda Adhyayana is a static site (no server). That shapes what can and cannot be protected.

## What is protected for real
**The shared Class Library.** Mantras that everyone sees are plain files in `library/` in your repo. A visitor's browser can only *read* them. Only people with write access to the GitHub repo can add, change or delete them. Protect that with:
- a strong GitHub password and two-factor authentication,
- keeping the repo owner/collaborator list short.

## What the Teacher lock does
`config.json` can hold a salted PBKDF2 hash of a teacher passcode. When it is set:
- Visitors start in **student mode**: they can listen, learn, repeat and echo.
- Add, delete, import, backup, Guru Studio and Publish tools are hidden and blocked.
- Unlocking needs the passcode, lasts 30 minutes, locks again automatically, and wrong attempts are slowed down (2s, 4s, 8s … up to 5 minutes).

Limits: the check runs in the visitor's browser, so a technically skilled person could bypass it with developer tools. That would only change **their own device's** private copy, because the browser has no way to alter the shared files on your site. The lock keeps students from accidentally changing things and keeps the editing tools out of the way.

If no passcode is set in `config.json`, the app runs in open mode with every tool available (useful for local use). Set a passcode before sharing the site.

## Passcode tips
- Use 10 or more characters. The hash is public in `config.json`, so a weak passcode can be guessed offline. Use a long phrase.
- To change it, run `tools/passcode.html`, replace the `teacher` block in `config.json`, and commit.

## If you need real server-side control
For uploads from the browser, or separate accounts for several teachers, you need a backend with sign-in (for example Cloudflare Workers + R2, Supabase or Firebase). That is a bigger change and can be added later.

## The GitHub token
- Create a **fine-grained** token limited to this one repo with *Contents: Read and write*, and set an expiry.
- It is stored only in your browser, encrypted (AES-GCM, key from your teacher passcode). It is not in the site files and students never see it.
- Anyone who both has your device unlocked and knows your passcode could use it. Revoke it on GitHub if a device is lost.

## Other notes
- Whatever students store on their own device stays on their device.
- Only publish recordings and texts you have the right to share. Anything in `library/` is public to anyone with the link.
