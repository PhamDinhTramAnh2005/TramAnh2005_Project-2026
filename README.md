# Bảo tàng Bye Bye

Next.js App Router implementation of the supplied Figma museum design, with TypeScript and plain CSS. Original artwork is restored locally into `public/assets`; fonts are bundled through Fontsource.

The GitHub connector has a per-request upload limit, so the original images are committed as Base64 chunks in `asset-data`. The `postinstall` script restores all 19 files and verifies their SHA-256 checksums. No network download is required for these assets. If install scripts are disabled, run `npm run assets:restore` before starting or building.

## Run

Requires Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Production: `npm run build` then `npm start`.

## Experience

- Responsive museum homepage and inspiration section.
- Eight exhibits with camera viewfinder artwork, navigation and expandable messages.
- Capture each exhibit and browse a final gallery. Progress is stored locally in this browser; no backend or account is required. Storage failures do not prevent navigation or capture.
- Keyboard-accessible controls, Vietnamese document language, reduced-motion support.

## Validation

```sh
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

## Design reference

https://www.figma.com/design/mav0LGrqsZ3zDuCIbAmCXe

Homepage: `2:1341`. Exhibit screens: `42:1002`. The unused white canvas below the homepage is excluded. Small-screen layout and gallery interactions adapt the desktop reference. The blank code-layer preview was not used. The Tây Sơn screen uses a century label because the original 1711 label conflicts with its Quang Trung content. Historical quotations and labels should receive editorial review before public launch; song excerpts are not reproduced.
