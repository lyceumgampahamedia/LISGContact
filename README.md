# LISGContact

Admissions & contact landing page for **Lyceum International School — Gampaha** (designed for quick mobile QR/billboard access as well as desktop visitors).

## Features

- **Fast loading:** WebP imagery with optimized PNG/JPEG fallbacks (~95% lighter than raw print exports), inline SVG icons (zero icon-CDN latency), and parallel font loading.
- **Responsive layout:** Dedicated desktop, tablet, and mobile compositions supporting safe-area insets and automatic light/dark themes (`prefers-color-scheme`).
- **Accessible & SEO-ready:** Semantic landmarks, keyboard `:focus-visible` states, skip link, international `tel:+94...` dialing links, one-click copy buttons with live-region feedback, Open Graph tags, and JSON-LD `School` schema.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Main landing page markup, metadata, and structured data |
| `style.css` | Base, desktop, tablet, and dark-mode styles |
| `mobile.css` | Mobile (`<= 720px`) and touch-device refinements |
| `script.js` | Reduced-motion-aware pointer parallax and copy-to-clipboard actions |
| `Logo.*` / `Logo-01.*` | Branch logo (light / dark theme) in WebP + PNG |
| `WebBG.*` / `WebBGD-01.*` | Diagonal hero backdrop (light / dark theme) in WebP + JPEG |
| `Student.*` | Transparent student portrait in WebP + PNG |
| `TLogo.png` | Favicon / Apple touch icon |

## Local Preview

Serve the folder with any static file server, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
