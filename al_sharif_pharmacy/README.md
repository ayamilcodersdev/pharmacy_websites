<div align="center">

# Al-Sharif Pharmacy · Directory Concept

**An unofficial, static portfolio demo for a Sadiqabad pharmacy listing**

![HTML](https://img.shields.io/badge/HTML-semantic-176548)
![CSS](https://img.shields.io/badge/CSS-responsive-225a46)
![JavaScript](https://img.shields.io/badge/JS-progressive-436326)

[Scope](#scope) · [Pages](#pages) · [Run locally](#run-locally) · [Verification](#verification)

</div>

> [!IMPORTANT]
> This is an independent design demonstration, not the pharmacy’s official website. It does not accept orders, payments, prescriptions or personal information.

## Scope

A source-grounded brochure prototype for Al-Sharif Pharmacy. The written address is **near Tufail Tiles, Main Bazar, Sadiqabad, District Rahim Yar Khan**. The [Punjab CDSL directory entry](https://cdsl.pshealthpunjab.gov.pk/src/LicensedOutletList.aspx?ctl00_ContentPlaceHolder1_RadGrid1ChangePage=4_50) is the source for the business name and address. Hours, contact number, official logo, prices, stock and services are intentionally omitted, not represented by placeholder facts.

Topics: `html` · `css` · `javascript` · `responsive-design` · `static-site` · `sadiqabad`

## Pages

| Document | Purpose |
| --- | --- |
| `index.html` | Overview and a clear demo disclosure |
| `about.html` | Facts supported by the public directory |
| `visit.html` | Written address and landmark |
| `directions.html` | Map search with no unverified pin |
| `faq.html` | Accessible, native disclosures |
| `sources.html` | Provenance and scope limits |
| `address-guide.html` | Read, copy, and share the listed address |

Shared files: `styles.css` (compiled Tailwind CSS v4 layout and reduced-motion treatment), `site.js` (progressive copy-address control), `route.svg` (original, decorative route motif).

## Run locally

1. Download or clone the source folder.
2. Open `index.html` directly, or in the project folder run:
   ```sh
   python3 -m http.server 8000
   ```
3. Visit `http://localhost:8000/` and navigate among all seven pages.
4. In a clipboard-enabled browser context, try **Copy address**. If unavailable, select and copy the printed address.

## Rebuild the stylesheet

With Node.js and npm, run `npm ci` and then `npm run build`. Tailwind CSS and its official CLI are pinned in `package.json` and `package-lock.json`. Edit `styles.input.css`; commit the compiled `styles.css` for GitHub Pages. No runtime CDN or hosting build is required.

## Verification

- Navigation and assets are relative, allowing the whole folder to be copied as a unit.
- Every page and FAQ section works without JavaScript. The copy action is progressively enhanced.
- The Google Maps link is an address search, not an official or geocoded storefront pin.
- The prototype uses original vector art and no remote assets on its HTML pages. README badges are external.
- Each of the seven pages contains seven separately stacked, full-width content bands, plus a hero and next-page panel. Pages have a visible unofficial notice and a no-index instruction. No-index is not access control.
- No authentic logo with documented reuse permission was found. The decorative star and route artwork are not represented as business branding.

Developed by [Ayamil](https://ayamilcoders.com/) [Coders](https://wa.me/923127592672).
