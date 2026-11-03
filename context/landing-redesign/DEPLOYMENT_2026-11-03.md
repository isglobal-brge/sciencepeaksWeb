# Landing deployment — 3 November 2026

Published at https://www.sciencepeaks.ai/ with the approved Vibrant Teal logo, dedicated browser/install/sharing assets, Diego M García as Scientific advisor and the co-founder labels removed. The team uses six columns on wide screens, three on tablets and compact individual rows on phones.

- Source commit: `614bcd5`.
- Release/export commit: `5ab6b0b25163fefcebfa8aa61b1123cf2746d51b`, pushed by fast-forward to `main` and `redesign/landing-2026-10-09`.
- Production image: `sha256:2a7c5ca74a4683eaed25d6c575160e2b933d444f4d999af09f07bbf6c7ed7ce3`, labelled with the release commit.
- Cutover: 17:08:12 UTC. Container `sciencepeaks-landing` is healthy, with `unless-stopped` restart policy.
- Rollback: the previous container and image remain preserved as `sciencepeaks-landing-rollback-20261103-4419d0a`. The older October rollback is also preserved.
- GitHub Pages: [run 41680431892](https://github.com/isglobal-brge/sciencepeaksWeb/actions/runs/41680431892) passed for the exact release commit. The public domain continues to use the separate Nginx host.

## Verification

The standard production build passed compilation, lint, TypeScript and static export. All 76 local homepage references resolve in the export. Its 274 files match their copies in `docs/`; previous distinct hashed assets are retained for cached clients. The complete serving manifest contains 330 files. Internal references, decks, QA screenshots and unrelated local work were excluded from the release commits and serving image.

Candidate and production-origin checks each verified all 330 file hashes and passed all 18 route, redirect, compression, cache, canonical, contact-action and missing-resource checks. From the Mac, 85 public resources matched the release hashes, including the new logos, Diego portrait, browser icons, sharing artwork and current page assets. Public HTML gzip/revalidation and the HTTPS apex redirect preserving path/query also passed.

The public homepage SHA-256 is `85ad397811fa89d2f9a688c96ef32967571625730e23abc6bb3ca1d7fdc8f00c`. Live browser review covered the desktop six-person team at 1440px and Diego’s expanded mobile profile at 390px. All six portraits loaded, there was no horizontal overflow, and no browser JavaScript errors occurred. No enquiry was submitted. Earlier local checks cover tablet and narrow mobile layouts; Lighthouse and axe were not rerun for this release.

SSH initially timed out while the Mac’s VPN was disconnected; access worked after the user connected it. The first switch automatically restored the old container when a public-HTTPS check from the server timed out despite passing internal checks. The final switch verified the origin on the server and the public endpoint from this Mac; both passed. Future releases should check the public endpoint from a client that can reach it.

The owned candidate container was stopped and removed after verification. Local reports and captures remain in `tmp/release-2026-11-03/`; server evidence is in `/home/xescriba/sciencepeaks-landing/release-2026-11-03/`. The rollback container remains stopped and available. Unrelated local changes and other server containers were preserved.
