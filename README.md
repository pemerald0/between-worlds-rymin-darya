# Between Worlds — Rymin & Darya

A self-contained, playable 2D pixel-art browser adventure. This repository is an independent edition. The companion is Goojak, a black cat; narrative language: English.

## Play
Open `index.html` in Chrome or Edge, or serve the repository root using a static HTTP server. No dependencies, network APIs, framework, or compilation required.

- WASD or arrow keys: move
- E: interact / advance dialogue
- Space: switch worlds (after discovering the old tree)
- Escape: pause / resume
- On-screen controls, fullscreen and mute are available.

Three areas: Woods (bridge), Garden (lantern/reflection), Clearing (bell and flower, final meeting). The companion remains in the same position when shifting worlds. Checkpoints are saved locally in the browser. Original procedural art and synthesized audio are included.

## GitHub Pages
Open Settings → Pages. Under Build and deployment choose **Deploy from a branch**, select **main** and **/ (root)**, then save. Once GitHub reports a successful deployment, use the website link shown in Settings → Pages. Expected project URL: https://pemerald0.github.io/between-worlds-rymin-darya/

## Test
With Node.js installed, run `node tests/game.test.mjs`. This compiles the embedded script and checks model progression, collision, puzzle gating, save restoration and reachability. Browser rendering, keyboard/touch behavior and actual playtime still need manual or browser-based verification.

## Status
First end-to-end playable build; procedural character art, synthesized soundtrack and scripted companion paths are initial assets. The original 10–15 minute target is not yet verified. Character appearances and additional personal references may be revised. Public repository and Pages hosting are not private; the noindex meta tag is not access control.
