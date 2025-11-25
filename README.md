# Single Tab Mode (Firefox Android Extension)

A minimal Firefox WebExtension that enforces **true single-tab browsing** on Firefox for Android.  
Any time a new tab is opened (including links opened from other apps), the extension **keeps only the newest tab** and automatically closes all others.

This creates a **distraction-free, Focus-style browsing experience**, while still allowing you to use powerful add-ons such as uBlock Origin, LeechBlock, etc.

---

## Features

- Always keeps **exactly one** browser tab open.
- Automatically closes older tabs when a new one appears.
- Works with **external app links**.
- Lightweight, fast, and no permissions beyond `tabs`.

---

## Building the Extension

From inside the project folder (containing `manifest.json` and `background.js`):

```bash
zip -r ../single-tab-only.xpi . -x ".git/*" -x ".gitignore"
```

This generates `single-tab-only.xpi` one directory above your project folder.
