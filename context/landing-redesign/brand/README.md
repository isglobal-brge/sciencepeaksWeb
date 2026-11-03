# SciencePeaks website brand assets

Imported from the approved five-dot BBI Vibrant Teal kit, updated 21 October 2026:
`/Users/dcayuela/orca/projects/update-estado-sciencepeaks/SciencePeaks-Logo-Vibrant-Teal/`.
The gallery is `preview.html` and usage instructions are in the kit's `README.md`.

- `svg/horizontal/sciencepeaks-vibrant-teal-horizontal-light.svg` → `public/logo-horizontal.svg`: complete outlined logo for the header and legal pages.
- `svg/horizontal/sciencepeaks-vibrant-teal-horizontal-dark.svg` → `public/logo-horizontal-dark.svg`: the approved light lettering for the dark footer.
- `svg/symbol/sciencepeaks-vibrant-teal-symbol-light.svg` → `public/logo.svg`: transparent symbol, including all five dots.
- The corresponding symbol PNG → `public/logo.png`.
- `platforms/web/` → matching files in `public/`: dedicated SVG/ICO/16px/32px favicons, opaque Apple touch icon, regular and maskable 192px/512px icons, and Safari pinned-tab SVG.
- `social/share-light-1200x630.png` → `public/landing/social-preview.png`: Open Graph and Twitter sharing image.

All imported assets are byte-for-byte copies. Preserve their proportions, palette, padding and five dots. `BrandLogo.tsx` uses the supplied outlined lettering rather than recreating it with a font. Use the dedicated favicon for the compact Garmin workspace mark. Regular and maskable PWA icons have separate manifest entries.

To refresh, copy the approved source files to these destinations, run `npm run generate-favicons` and `npm run build:local`, then inspect desktop/mobile headers, footer, legal navigation, metadata and manifest. `generate-favicons` checks the supplied assets; it does not regenerate or restyle them. Keep the reference gallery outside `docs/` and `public/`.
