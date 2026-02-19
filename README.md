# new-tab-pictures-extension

A minimal Chrome extension that replaces the default New Tab page with rotating background images.

Images are displayed in full-screen mode and shown in a **non-repeating shuffled cycle** — every image appears once before the sequence reshuffles.

Part of my vibe coding in public experiments.

---

## Features

- Replaces Chrome’s default New Tab page
- Full-screen background image (`cover`, centered)
- Non-repeating shuffle cycle (no duplicates)
- Avoids immediate repeat across cycles
- Preloads images before display
- Automatically skips broken/missing files
- Supports dynamic image list via `images/manifest.json`

---

## How It Works

The extension:

- Overrides Chrome’s New Tab using `chrome_url_overrides`
- Loads image filenames from `images/manifest.json`
- Creates a shuffled queue
- Shows each image exactly once per cycle
- Stores queue state in `chrome.storage.local`
- Preloads images before applying them as background
- Reshuffles automatically when all images have been shown

---

## Image Configuration

Images must be placed inside:

```
images/
```

### Required file

```
images/manifest.json
```

Example:

```json
{
  "images": [
    "01.jpg",
    "02.jpg",
    "03.jpg",
    "04.jpg"
  ]
}
```

To add new images:

1. Add the image file to `/images`
2. Add the filename to `images/manifest.json`
3. Reload the extension

Image filenames are case-sensitive.

---

## Installation (Chrome / Chromium)

1. Open Chrome → chrome://extensions  
2. Enable **Developer mode**  
3. Click **Load unpacked**  
4. Select the `new-tab-pictures-extension` folder  

Open a new tab to test.

---

## Project Structure

```
new-tab-pictures-extension/
  manifest.json
  newtab.html
  newtab.css
  newtab.js
  images/
    manifest.json
    01.jpg
    02.jpg
    ...
```

---

## Technical Notes

- Manifest V3
- Uses `chrome.storage.local` for state persistence
- No external dependencies
- No build tools required
- Works fully offline

---

## License

MIT License

Copyright (c) 2026 Beirem Ben Barrah

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.
