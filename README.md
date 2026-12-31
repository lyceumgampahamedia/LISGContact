# LISGContact

Admissions and contact landing page for **Lyceum International School — Gampaha**, designed for fast mobile QR/billboard access and desktop visitors.

**Live URL:** https://lyceumgampahamedia.github.io/LISGContact/

## Features

- **Zero external requests:** Self-hosted `DM Sans` and `Manrope` variable `.woff2` fonts (`fonts/`), inline SVG icons, and WebP imagery with optimized PNG/JPEG fallbacks.
- **Direct parent conversion:** One-tap Call (`033 4 674 543`), WhatsApp Admissions (`+94 77 450 8698`), alternate phone (`033 4 928 842`), Email (`lyceum_lg@lyceum.lk`), Google Maps directions, official Online Application portal link, and downloadable `.vcf` contact card (`lyceum-gampaha.vcf`).
- **Campaign UTM attribution & analytics hook:** Appends `?utm_source=` (e.g. `?utm_source=billboard` or `?utm_source=video_ad`) to the pre-filled WhatsApp inquiry message and forwards `data-track` clicks automatically to GA4 (`gtag`) or Plausible when added to `<head>`.
- **Social sharing & SEO:** Dedicated `1200×630` Open Graph cover (`og-cover.jpg`), absolute canonical/OG URLs, and JSON-LD `School` structured data with verified Yakkala campus address and office hours.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Landing page markup, SEO/OG metadata, and JSON-LD `School` schema |
| `style.css` | Self-hosted `@font-face`, base, desktop, tablet, and dark-mode styles |
| `mobile.css` | Mobile (`<= 720px`) and touch-device refinements |
| `script.js` | Parallax, copy-to-clipboard toast, UTM WhatsApp attribution, and analytics hooks |
| `lyceum-gampaha.vcf` | Downloadable vCard with all branch numbers, email, address, and hours |
| `og-cover.jpg` | `1200×630` branded Open Graph preview image for WhatsApp/Facebook sharing |
| `fonts/` | Self-hosted `dm-sans-latin.woff2` and `manrope-latin.woff2` variable fonts |
| `Logo.*` / `Logo-01.*` | Branch logo (light / dark theme) in WebP + PNG |
| `WebBG.*` / `WebBGD-01.*` | Diagonal hero backdrop (light / dark theme) in WebP + JPEG |
| `Student.*` | Transparent student portrait in WebP + PNG |
| `TLogo.png` | Favicon / Apple touch icon |

## Campaign QR Examples

- Billboard QR: `https://lyceumgampahamedia.github.io/LISGContact/?utm_source=billboard`
- Video Ad QR: `https://lyceumgampahamedia.github.io/LISGContact/?utm_source=video_ad`

## Local Preview

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.
