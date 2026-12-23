# Design

Calm black and white, led by one photograph, with a single crimson accent. Values live as CSS variables at the top of `src/site.css`; use the names, not raw values.

## Color

| Name | Light | Dark | Role |
|---|---|---|---|
| `--bg` | #ffffff | #1b1c1c | Page background |
| `--ink` | #141414 | #f0f0ee | Text, filled controls |
| `--soft` | #575957 | #b4b6b3 | Secondary text |
| `--mist` | #e3e4e2 | #2a2c2b | Quiet panels, contact band |
| `--line` | #c9cbc8 | #454846 | Rules and control borders |
| `--red` | #b3123c | #ff8099 | The one accent: link hover, focus, the query result |

The experience band is dark (#232424) in both themes. Text on the hero photo is always dark, because the photo is light.

## Typography

One family, Anek Latin. Headings use the wide cut (118%) at weight 600; body text uses the normal width at 17px, articles at 18px. Nothing is smaller than 14px. Keep lines under about 70 characters. Sentence case everywhere.

## Spacing and shape

Content is up to 1180px wide with 16 to 48px side gutters. Sections have 64 to 120px of space above and below. Buttons are full pills; screenshots have 4 to 6px corners; there are no shadows.

## Components

- `.btn` outlined button, `.btn.full` main action. One main action per screen.
- `.links` text links under a project, named for what happens ("Play the game").
- `ArticleList` rows with a rule between them, not cards.

## Imagery

The sea photograph appears once, on the homepage. Project screenshots are real, shown in grayscale, and turn to color on hover.
