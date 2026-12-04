# Falling without a net

Construction workers killed and injured on the job in Bangladesh and abroad, and the rules meant to protect them. Reporting: Md. Al Amin Tusher, Netra News.

## Files

- `story.html`: the story page that goes on netra.news. Paste it between the site header and footer (on Ghost, into one HTML card). Instructions are at the top of the file.
- `index.html` and `preview.html`: the live preview. They load `story.html`, so the preview always shows the current version. Not for netra.news.
- `preview-tokens.css`, `preview-theme.js`: stand-ins for Netra's design tokens and dark-mode switch, used only by the preview.
- `img/`: the lead photo (`loose-net-hero.jpg`) and two photos in the text (`steel-beams.jpg`, `slab-edge.jpg`). Upload the folder and replace `img/` in story.html with its URL.
- `data/`: the data behind the charts, linked from each chart's "View data" box: `srs_construction_deaths_2021_2025.csv` (cleaned Safety and Rights Society incidents: cause chart), `srs_construction_deaths_2021_2025_full.csv` (all 558 SRS records with names, age, cause, employer and place: the map's View data), `insab_deaths_by_year_2008_2023.csv`, `brac_returnee_problems_top5.csv`. Upload the folder to netra.news and replace `data/` in story.html with its URL.

The story opens with its own lead block with the headline set on it, so the page template should not print its own title or feature image above it. The lead has no photo yet; see the note in story.html to add one.

Charts: INSAB deaths by year (2008-2023), causes of death (SRS, 2021-2025), map of incidents (SRS), and the five most common problems among BRAC-supported returnees.
