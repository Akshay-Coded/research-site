# Design

A research notebook: ink on paper, written by one person. Content leads; nothing on the page is there only to look busy.

## Colour: one gray and one coffee, swapped between themes, plus two accents

| Token | Light | Dark | Job |
| --- | --- | --- | --- |
| `paper` | `#e4d3bc` light coffee | `#2b2a29` soft gray | Ground (the same two colours trade places; dark is never black) |
| `plate` | `#dac6ab` | `#343331` | Ground behind figures |
| `ink` | `#2b2a29` gray | `#dcc6aa` coffee | All text, rules, line work |
| `graphite` | `#574d43` | `#a8998a` | Secondary text, dates |
| `rule` | ink at 20% | ink at 17% | Hairlines |
| `oxblood` | `#7a2b20` | `#e39a83` | First accent: the mark, link underlines, labels, the CV spine, and every "open me" cue (disclosure pills and plus icons) |
| `teal` | `#22524e` | `#8cc4ba` | Second accent: what is live or moving (the clock's dot, the scroll rail, the current page in quick access, the hero's glints) |

Neither accent is used for body text, headings or large areas.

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

- The hero is Fig. 1, the Lorenz attractor drawn from code (`components/LorenzFigure.tsx`), not a stock image. The section break is John Snow's 1854 cholera map, the founding case of reading answers out of data. Fields get small squares: Cajal's neurons (computational biology), a NASA vortex street (SciML), Galton's quincunx (reliable ML).
- No military imagery.
- Images never end on a hard edge: `.feather` fades all four sides into the paper (set `--f` for the depth), and `.feather-b` fades only the bottom.
- Every image goes through `.duotone` (in `app/globals.css`): black maps to one tone and white to the other, so every image belongs to the palette in both themes. Add `.duotone-flip` only to line art on white that should invert in dark.
- Every image that is not the author's carries a credit, kept in `lib/credits.ts`.
- Sources are at most 1920px wide, JPEG with mozjpeg at q≈75–80, served through `next/image` (AVIF/WebP). Renaming a file refreshes the optimizer's cache.
- Generated plate prompt: *"monochrome scientific plate, hand-etched ink on paper, [subject], fine hatching, generous empty margin, no text, no labels, no colour, archival scan, 16:9"*.

## Motion

Slow and soft, never bouncy. Reveals use `--ease-soft` over 0.9–1.1s, with a 90ms stagger (`--i`).
- **Loader:** a cube with the mark on each face, on the first visit per tab only. It never shows for fast loads.
- **Entrance:** each page's opening block (`.enter`). In the hero figure the contours fade in and the descent paths draw once; then every ~5.5s one short teal glint slides down a path into its minimum. That is all; anything more starts to look like a template. The figure has a parallax of at most 40px.
- **Reveal:** blocks settle in as they scroll into view (`data-reveal`), plates settle from a slight zoom (`.plate-reveal`), and the field squares lean in under the pointer.
- **Scroll rail:** on the left from 1280px, filled in teal as you read.
- **App bar:** sticky. Past 72px of scroll it is clipped down into a circle in the top-right corner, a morph of the bar itself. Inside, a small cube turns once every 16s, and a press opens quick access (every page, copy email, back to top). On phones the circle is always shown, in place of the inline links.
- **Disclosures:** the home project rows (except Selected work), the reading list and currently learning open in place. The height eases open, and an oxblood plus turns into a minus.
- **Clock:** a live clock in the contact section, with a breathing teal dot.
- **Reduced motion:** the cubes, pulse, parallax and every translate stop, and fades stay.
