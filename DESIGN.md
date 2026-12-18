# Design

A research notebook: ink on paper, written by one person. Content leads; nothing on the page is there only to look busy.

## Colour: duotone plus one accent

| Token | Light | Dark | Job |
| --- | --- | --- | --- |
| `paper` | `#edece6` | `#131517` | Ground |
| `plate` | `#e2e1d9` | `#1b1e21` | Ground behind figures |
| `ink` | `#1b2229` | `#e6e4de` | All text, rules, line work |
| `graphite` | `#565d64` | `#9a9d9f` | Secondary text, dates |
| `rule` | ink at 20% | ink at 16% | Hairlines |
| `oxblood` | `#6a231c` | `#d08b7c` | Links' underline, the mark, at most one key word per section |

- The accent is never body text, a heading, or a large area (the CV column is the one exception).
- Dark is the same notebook inverted: no neon, no glows, no glitches.

## Type

- **Display:** Newsreader, the one display face. Title case or sentence case, **never uppercase**. Weight 380–400, optical size 72 for large sizes.
- **Body:** IBM Plex Sans, 17px (`1.0625rem`), line height 1.65, measure about 34rem.
- **Mono:** IBM Plex Mono, only for dates, numbers and code. It is not used for labels, and never as tracked capitals.
- Section heads are plain serif at 28px (`1.75rem`). There are no eyebrow labels and no tab labels.

## Space and layout

- Use an 8-pt scale: 8, 16, 24, 32, 48, 64, 96, 128.
- 12 columns. Sections sit off-centre: the heading on the left (columns 1–3), the content offset to the right. Don't stack everything down the middle.
- Full-bleed images break the page where a breath is needed. Use one or two per page.

## Images

- Use real things: the author's photos, real figures from the work, public-domain scientific plates, or generated plates made to the prompt below.
- Every image goes through `.duotone` (in `app/globals.css`): black maps to one tone and white to the other, so every image belongs to the palette in both themes. Add `.duotone-flip` to line art on white so that it inverts in dark.
- Every image that isn't the author's carries a credit, kept in `lib/credits.ts`.
- Source files are at most 1920px wide, JPEG with mozjpeg at q≈75, served through `next/image` (AVIF/WebP).
- Generated plate prompt: *"monochrome scientific plate, hand-etched ink on paper, [subject], fine hatching, generous empty margin, no text, no labels, no colour, archival scan, 16:9"*.

## Motion

- Each page's opening block has one entrance (`.enter`). The hero plate has a subtle parallax, at most 40px of travel.
- Real figures explain themselves once on scroll into view.
- There are no loops, no loaders and no scroll rails. Under reduced motion nothing moves.
