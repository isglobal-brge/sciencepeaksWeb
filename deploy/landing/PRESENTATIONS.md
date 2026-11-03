# SciencePeaks product presentation

Canonical route: `/presentations/sciencepeaks-producto/` (15 slides).

The editable Slidev source is maintained at `/Users/dcayuela/orca/projects/update-estado-sciencepeaks/SciencePeaks-Producto`. The website owns the generated copy in `public/presentations/sciencepeaks-producto/`; the matching release copy is in `docs/presentations/sciencepeaks-producto/`. Next static export copies the public assets into the final output.

Build with relative base `./`, then run `patch_slidev_subpath_router.mjs` from the `slidev-subpath-publishing` skill before replacing the generated directory. Never overlay stale hashed bundles. This release uses entry bundle `index-subpath-bfdb6e91.js`.

Local verification against the parent final output passed real next-button navigation through all 15 slides, previous navigation, overview play and presenter advance. No invalid route, broken image, failed request or browser runtime error was reported. Parent landing lint passed. The deck includes its downloadable PDF. Unused archived product images are excluded from the public build.

Deploy both the GitHub Pages export and the serving Nginx image using the normal sequence in `README.md` in this directory. Repository publication alone does not update the public Nginx host. Production navigation must be verified after deployment.
