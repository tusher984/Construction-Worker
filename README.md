# Falling without a net

Construction workers killed and injured on the job in Bangladesh and abroad, and the rules meant to protect them. Reporting: Al Amin Tusher, Netra News. Photos: Ismail Emon and Al Amin Tusher.

## Viewing the story

Open `open-local.html` directly from the downloaded folder. On a web server, use `index.html` or `preview.html`. Both load `story-inline.html`, which includes all four charts without iframes. For Ghost, paste `story-inline.html` into one HTML card and update asset paths as described in its header.

The inline files are snapshots. Keep them in sync when editing the article or chart exports. The original iframe version remains available as `story.html`.

## Files

- `story.html`: the story page that goes on netra.news. Paste it between the site header and footer (on Ghost, into one HTML card). Instructions are at the top of the file.
- `css/story.css`: all the story's styles.
- `js/embeds.js`: passes the site's dark mode to the linked chart pages.
- `js/map.js`: the upazila map's filters and tooltips, with the incident data.
- `charts/`: each chart as its own page, to view or embed on its own: `insab-deaths-by-year.html`, `causes-of-death.html` (all five years), `causes-of-death-by-year.html`, `brac-returnee-problems.html`, `map-incidents.html`.
- `index.html` and `preview.html`: the live preview. They use `preview-story.js` to load `story-inline.html`, so the preview always shows the current version. Not for netra.news.
- `preview-tokens.css`, `preview-theme.js`: stand-ins for Netra's design tokens and dark-mode switch, used only by the preview.
- `img/`: the lead photo (`loose-net-hero.jpg`) and two photos in the text (`steel-beams.jpg`, `slab-edge.jpg`). Upload the folder and replace `img/` in story.html with its URL. Do the same for `css/` and `js/`.
- `img/netra-logo.png` (navy) and `img/netra-logo-dark.png` (white, for dark mode): the Netra News logo at the bottom right of each chart.
- `data/`: the data behind the charts, linked from each chart's "View data" box: `srs_construction_deaths_2021_2025.csv` (cleaned Safety and Rights Society incidents: cause chart), `srs_construction_deaths_2021_2025_full.csv` (all 558 SRS records with names, age, cause, employer, district, upazila and place: the map's View data), `insab_deaths_by_year_2008_2023.csv`, `brac_returnee_problems_top5.csv`. Upload the folder to netra.news and replace `data/` in story.html with its URL.

The story opens with its own lead block with the headline set on it, so the page template should not print its own title or feature image above it.

The INSAB, causes and BRAC charts are Netra chart-tool exports kept as separate pages in `charts/`; story.html only links them (iframes). Upload `charts/` too and point the iframe src at it. `js/embeds.js` tells them to follow the site's dark mode.

Charts: INSAB deaths by year (2008-2023), causes of death (SRS, 2021-2025), map of incidents (SRS), and the five most common problems among BRAC-supported returnees.
