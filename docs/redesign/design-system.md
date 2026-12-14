# Redesign preview: design system (homepage)

Phase 1 covers the homepage and the shell around it. Practitioner profiles and the directory keep the existing Fraunces and Inter styles.

Official brand guidelines were not found in the repository. Colours below are the existing Aman tokens in `src/app/globals.css`. No new colours were added.

## Colour

| Role | Token | Value |
| --- | --- | --- |
| Background | `--background` | `#f7f4ee` |
| Surface | `--card` | `#fcfaf6` |
| Ink | `--foreground` / `--primary` | `#1c1a17` |
| Inverse text | `--primary-foreground` | `#f7f4ee` |
| Secondary surface | `--secondary` | `#ede8de` |
| Placeholder ground | `--muted` | `#efeae1` |
| Accent | `--accent` | `#2e4238` |
| Accent text | `--accent-foreground` | `#f5f2ea` |
| Border | `--border` | `#ddd6c8` |
| Focus | `--ring` | `#2e4238` |

Muted ink `#6e675c` is not used for redesigned body text. It sits too close to the contrast limit on the cream background.

## Type

Current site, unchanged on practitioner pages: Fraunces for display, Inter for text.

Homepage pairing: Newsreader for headlines, Manrope for text, navigation and buttons. Manrope is already loaded for the admin desk (`--font-admin`), so the redesign reuses it.

Newsreader is the choice over the other three options on `/preview/typography`. Playfair Display’s thin strokes are harder to read at mobile headline size. Libre Baskerville is heavier and reads more like a printed document than a commercial site. Fraunces, the current display face, is softer and less suited to the programme pages. Newsreader stays editorial without those problems, and Manrope stays clear at body size.

Comparison route: `/preview/typography` (noindex). Options A–D are rendered there with the real font files.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Homepage H1 | up to 4.5rem | 2.25rem |
| Section H2 | up to 2.75rem | 1.75rem |
| H3 | 1.75rem | 1.5rem |
| Body | 1.0625rem | 1rem |
| Navigation | 0.9375rem | 1rem |
| Captions and placeholder notes | 0.8125rem | 0.8125rem |

Body line height is 1.6. Headlines use weight 500. Two families only.

## Space

- Content width: 1,280px
- Mobile page margin: 20px
- Desktop page margin: about 56px
- Section padding: `clamp(2.5rem, 6vw, 6.5rem)`
- Corner radius: the existing `--radius` (0.25rem)
- Minimum target: 44px

## Buttons

Primary: ink background, cream text. Secondary: ink outline on cream. On the green and ink sections, the button is cream with ink text. Sentence case. No extra shadow.

## Images

Placeholders use `--muted` and list the reference, subject, composition, mood, orientation, aspect ratio, crop and whether an authentic photograph is required. They use the final aspect ratio. No stock or generated photographs.

Homepage references: H01–H09. Wide heroes elsewhere in the brief are not on this page.

| Reference | Aspect | Minimum width |
| --- | --- | --- |
| H01 | 4:5 | 1,600px |
| H02–H09 | 4:3 | 1,600px |

## What stays outside this system

`src/components/redesign/redesign.css` applies only inside `.solas-redesign`. The directory and profile templates are not wrapped in that class, and the root font variables are unchanged.
