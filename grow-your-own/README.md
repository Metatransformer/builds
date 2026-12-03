# Grow your own

A zoomable fractal of personal AIs. Nineteen kinds of people, each with a companion grown from what they need.
Zoom into anyone and it opens into their needs, then the parts of the AI built for each need (memory, ears,
clock, guard...), then the routines inside each part. Zoom into any routine and the same crowd appears again,
so the zoom never ends. Every companion is a small mutation of the one above it.

- Open `index.html` in a browser. Scroll or pinch to zoom, click anyone to dive, space toggles the auto dive.
- `index.html?clip=1` is the deterministic render mode: `window.__renderClip(t)` draws frame `t` of a 12.8 s
  seamless loop (1080x1080). The clip in `x-show/2026-12-02/grow-your-own.mp4` was rendered from it with
  Playwright screenshots at 30 fps and ffmpeg (`libx264 -crf 18 -pix_fmt yuv420p`).

People and needs are realistic types, not real individuals. Companions are original procedural forms drawn as fine ink on warm paper (v3). v1 eyed flower creatures were too cartoony; v2 black-and-yellow cyberpunk did not look good to Nick.
