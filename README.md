# DexUMI-Lite project page

A local, buildless research project website. No npm install, external fonts, or external scripts are required.

## Preview

Open `index.html` directly, or run from this folder:

```sh
python3 -m http.server 8080
```

Then visit http://localhost:8080.

## Edit

- `index.html`: page text, author names, section structure, quantitative results.
- `css/styles.css`: color tokens, typography, desktop/mobile layouts. Organized by section.
- `js/main.js`: video manifest, accessible tabs, author toggle, section navigation.
- `demo_video/`: original supplied video files, unchanged.
- `figure/`: original supplied figures, unchanged.
- `assets/media/`: browser-compatible H.264 copies (muted, without audio) and JPEG posters generated from the supplied videos.

The Squirrel Robotics button switches to the six-author list. The author list is deliberately smaller than the lab label. Author superscripts match the supplied text; no meanings or affiliations have been assumed.

## Content notes

Numbers use the active Overleaf sections: 460 g excluding the attached hand; 79.6 s versus 26.6 s collection time; 900 demonstrations; 88.3% / 90.0% policy success. The replay and policy videos are explicitly distinguished. Potential hand adaptations are distinguished from the evaluated BrainCo Revo 2 setup.

No paper or repository link is fabricated. The supplied Overleaf directory only contained a template PDF rather than a final compiled paper. To add a Paper link, place the final PDF in `assets/` and add an anchor in `.hero-links`. Add public code / dataset links there when available.

This is a local website, not a published deployment. To host, upload this directory while keeping relative paths intact. The original demo_video folder is not needed for the hosted page, but retain it locally as source material.
