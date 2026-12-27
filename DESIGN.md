# Design

Calm black and white, led by one photograph, with orange as the only color. Values live as CSS variables at the top of `src/site.css`; use the names, not raw values.

## Color

| Name | Light | Dark | Role |
|---|---|---|---|
| `--bg` | #ffffff | #1b1c1c | Page background |
| `--ink` | #141414 | #f0f0ee | Text, filled controls |
| `--soft` | #575957 | #b4b6b3 | Secondary text |
| `--mist` | #e3e4e2 | #2a2c2b | Quiet panels |
| `--line` | #c9cbc8 | #454846 | Rules and control borders |
| `--orange` | #ff7a1a | #ff7a1a | The only orange. Fills (main button, selected topic, contact band) with #141414 text, and large years, topics and link underlines. Never use it for body text on white |

The experience band is dark (#141414) in both themes. Text on the first-screen photo is always white, because the photo is darkened behind it.

## Typography

One family, Anek Latin. Headings use the wide cut (118%) at weight 600; body text uses the normal width at 17px, articles at 18px. Nothing is smaller than 14px. Keep lines under about 70 characters. Sentence case everywhere.

## Spacing and shape

Content is up to 1180px wide with 16 to 48px side gutters. Sections have 64 to 120px of space above and below. Buttons are full pills; screenshots have 4 to 6px corners; there are no shadows.

## Components

- `.btn` outlined button, `.btn.full` main action. One main action per screen.
- `.social` row of white channel logos and an email icon under the first-screen introduction, orange on hover. Each one is a 44px target with its name as the label.
- `.tl` projects timeline: one line, an orange dot per project, newest first, grouped by year. Projects live in `src/content/projects.ts`; "Live" and "Try it live" appear only when a project has a page that opens.
- `.follow` three full-width rows under the articles (YouTube, Substack, then X), each with a follow button and five posts that scroll sideways. The cards (`.em`) copy each site's own embed style and colors, the one exception to the orange, black and gray palette. YouTube and Substack update from their feeds, and X posts are chosen at `/admin` (see README). Images are 720 by 405.
- `.game` one game: a color screenshot beside its name, a short description and one orange Play button. The homepage shows the newest game and `/games` shows all. Games live in `src/content/games.ts`.
- `.links` links under a project: one orange "Try it live" button, then text links.
- `ArticleList` rows with a rule between them, not cards. The homepage shows the newest article of each topic (tech, spirituality, finance) and `/writing` shows all, with the topic filter.

- `.band` black heading band on article, category and `/writing` pages: topic in orange, title in white.
- `.md` article text: orange list markers, links and table heading rule; code on black; quotes on `--mist`.

## Imagery

The park photograph fills the first screen, in black and white, with the title over its darkened side. Phones and tablets get a taller crop with the title above. Never cut Debojit out of a photo. Project screenshots are real, shown in grayscale, and turn to color on hover. Images in the X, YouTube and Substack cards, and in the games section, stay in color.
