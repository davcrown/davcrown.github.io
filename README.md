# David Coronado — Portfolio

Personal portfolio for David Coronado, a Statistics and Sport Analytics student at Rice University.

**Live site:** https://davcrown.github.io

## Pages

| Page | What it covers |
|---|---|
| `index.html` | Home: introduction and featured work |
| `about.html` | Personal story |
| `experience.html` | Work, research and leadership timeline |
| `projects.html` | All projects, competitions and reports |
| `skills.html` | Skills, education, honors and coursework |
| `spurs2-hackathon.html` | Spurs² Hackathon winning project |
| `cfb-ratings.html` | CFB Bayesian Ratings dashboard |
| `rupd-dashboard.html` | RUPD Crime Log Dashboard |
| `nba-mvp.html` | Synthesizing the MVP study |
| `capstone.html` | STAT 450 senior capstone: gene knowledge graph embeddings |

## How it's built

Plain HTML and one stylesheet (`style.css`), hosted on GitHub Pages with no build step. The stylesheet starts with a table of contents and the design tokens: site colors, fonts and shadows are set once in `:root`, including the accent color, `--accent`. Keep the responsive rules in the last section, so they override the rest.

The two Shiny dashboards are embedded with `embed.js`: each shows a screenshot until a visitor clicks to load the live app, so page views don't wake the shinyapps.io servers.

Images live in `docs/assets/`, the downloadable resume is `docs/David-Coronado-Resume.pdf`, and the capstone slides and final paper are `docs/Capstone-Slides.pdf` and `docs/Capstone-Final-Paper.pdf`.
