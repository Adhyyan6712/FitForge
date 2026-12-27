# FitForge

[Fitness planner](https://adhyyan6712.github.io/FitForge/) · [Sample workout](https://adhyyan6712.github.io/FitForge/#sample)

A bilingual Hindi and English fitness planner for adults. Choose home or gym, session length, goals, focus areas and dietary preferences. Review animated exercise guides, weekly training, estimated meal costs and weight logs.

## Run locally

Serve the static app with `python3 -m http.server 3000 --directory docs` and open http://localhost:3000/. No API key is required. Run `node bundle.cjs` to create a standalone FitForge.html.

## Deployment

GitHub Pages serves the root of the `gh-pages` branch. The source lives in `docs/` on `main`. To release a new version, publish the contents of `docs/` (including `.nojekyll` and `wasm/`) at the root of `gh-pages`. Changes to `main` alone do not trigger a release.

## Tests

With Node.js, Playwright and Chromium at /usr/bin/chromium, start the local server above and run `node bundle.cjs && node check.cjs && node verify.cjs`.

## Privacy and limitations

Photos are processed in-browser with MediaPipe Pose Landmarker Lite. Shoulder alignment is a rough visual cue. Plans use rules and estimated food costs. This app cannot diagnose health conditions or guarantee local fat loss. Consult a qualified professional about injuries and medical conditions.

Plans, notes and weight logs use browser local storage. Clear them from Progress on shared devices. GitHub Pages projects under a single hostname share an origin. Avoid entering sensitive information on shared origins.

MediaPipe notices, font and Lucide licenses are included under docs. See docs/README.txt for model credits.
