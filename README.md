# Peelify portfolio

Portfolio site for Peelify.ai by Umar Pirzada: talking-head reels, 3D animated videos, AI and UGC ads, Instagram design, websites and SEO.

Static site: open `index.html`. Animation by GSAP, ScrollTrigger and Lenis (bundled). The search report in `seo.js` runs on demo data.

## Tests

`node tests/site.test.cjs` opens the site in a real browser at laptop and phone size. It needs Playwright; if that is installed somewhere else, set `PLAYWRIGHT=/path/to/playwright`. To run the same checks on another copy, such as the version before a fix, set `SITE_ROOT=/path/to/copy`.
