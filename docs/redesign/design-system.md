# Redesign preview: design system

The redesigned pages use the official Solas palette. Typography stays Newsreader for headlines and Manrope for text, navigation and buttons. The brand guidelines’ type section is not applied. Practitioner profiles and `/practitioners` keep the Aman theme in `src/app/globals.css`.

## Colour

Source of truth: The Solas Guide Brand Identity. Only these six colours are used on redesigned pages. Pure white is not used.

| Name | Token | Hex |
| --- | --- | --- |
| Ivory | `--brand-ivory` | `#F9F8F7` |
| Oat | `--brand-oat` | `#E0D0C9` |
| Dusk | `--brand-dusk` | `#D1B9B3` |
| Fern | `--brand-fern` | `#99997B` |
| Olive | `--brand-olive` | `#716D64` |
| Pebble | `--brand-pebble` | `#444444` |

Tokens are set on `.solas-redesign` only.

| Role | Mapping |
| --- | --- |
| Page background | Ivory |
| Alternate surface, placeholders, notes, the programme enquiry panel | Oat |
| Headings and body | Pebble |
| Muted text and eyebrows on Ivory | Olive |
| Muted text on Oat | Pebble. Olive on Oat is below AA for small text |
| Primary button | Pebble ground, Ivory text. Hover: Olive ground, Ivory text |
| Secondary button | Pebble outline. Hover ground: Oat |
| Our approach band | Olive ground, Ivory text |
| Closing band, table band and footer | Pebble ground, Ivory text |
| Small labels on Pebble | Dusk |
| Borders and dividers on Ivory | Dusk |
| Form field borders | Olive, so the control meets non-text contrast |
| Focus ring on light | Pebble. On Olive or Pebble bands: Ivory |
| Footer rule | Fern. Fern is not used for text |
| Logo | Pebble on Ivory. Ivory on Pebble |

Fern fails AA for text on Ivory, Oat, Dusk and Olive. On Pebble it only passes for large text, so it is limited to the footer rule.

### Contrast

| Pair | Ratio | Use |
| --- | --- | --- |
| Pebble on Ivory | 9.18:1 | Body, headings, primary button text |
| Pebble on Oat | 6.51:1 | Text on placeholders, notes and the enquiry panel |
| Pebble on Dusk | 5.24:1 | Text if a Dusk ground is used |
| Olive on Ivory | 4.86:1 | Eyebrows and muted text. Passes AA for small text |
| Ivory on Olive | 4.86:1 | Approach band and primary-button hover |
| Ivory on Pebble | 9.18:1 | Closing band, footer, table band |
| Dusk on Pebble | 5.24:1 | Footer and table labels |
| Oat on Pebble | 6.51:1 | Available for labels. Dusk is the one in use |
| Olive on Oat | 3.45:1 | Fails AA for small text. Not used |
| Fern on Ivory | 2.75:1 | Fails AA. Not used for text |
| Fern on Pebble | 3.34:1 | Large text or a non-text rule only |
| Dusk on Ivory | 1.75:1 | Hairline dividers, not text |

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
- Section padding: `clamp(2.5rem, 5vw, 4.5rem)`
- Corner radius: the existing `--radius` (0.25rem)
- Minimum target: 44px

## Buttons

Primary: Pebble ground, Ivory text. Hover moves the ground to Olive and keeps Ivory text. Secondary: Pebble outline on Ivory, with an Oat ground on hover. On Olive and Pebble sections the button is Ivory with Pebble text, and the hover ground is Oat. Sentence case. No extra shadow.

## Images

Placeholders use `--muted` and list the reference, subject, composition, mood, orientation, aspect ratio, crop and whether an authentic photograph is required. They use the final aspect ratio. No stock or generated photographs.

Homepage references: H01–H09. Wide heroes elsewhere in the brief are not on this page.

| Reference | Aspect | Minimum width |
| --- | --- | --- |
| H01 | 4:5 | 1,600px |
| H02–H09 | 4:3 | 1,600px |

## What stays outside this system

`src/components/redesign/redesign.css` applies only inside `.solas-redesign`. The directory and profile templates are not wrapped in that class, and the root font variables are unchanged.
