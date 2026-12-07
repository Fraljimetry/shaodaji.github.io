# Rounds 511–512 — WebKit and HTTP

R511: `python -m playwright install webkit` exited 1 (WebKit 26.0/build 2227, DNS EAI_AGAIN). Explicit WebKit launch exited 1 (missing executable). No WebKit workflow or physical Safari verification ran.

R512: new `tests/browser_round512_http.py` uses the actual relative URLs and current module graph, without rewriting the served source. `--mode static` exited 0 against Python's local HTTP server: 52 distinct URLs (37 module identities, HTML, CSS, MathJax, SVG and 10 JSON projects), all HTTP 200, matching MIME and exact source bytes. No duplicate module path at different query URLs. The archive lacks the surrounding website; external favicon, root Tools navigation, real hosting/cache headers and site integration are not covered.

`--mode browser` and `--mode hosted` each exited 1 at `page.goto`: `ERR_BLOCKED_BY_ADMINISTRATOR` for localhost and https://shaodaji.cc/mathillustrator/ respectively. Independent curl also failed DNS resolution for the hosted domain. Browser startup, project construction, save/reload and SVG download assertions in the new test remain unexecuted. Explicit Chromium, Firefox and WebKit modes are supported without cross-engine fallback. Run them in a permitted browser environment; do not infer hosted or cross-browser certification from static HTTP results.

No runtime changes; R508 full local-profile evidence remains unchanged. No new full release-gate execution.
