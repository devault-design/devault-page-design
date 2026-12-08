# Layout

> Decides where things sit on a page: the container and the grid, the spacing scale and how it is spent, composition and hierarchy, how sections are sized, parted and paced, density, alignment, the hero as a composition, the layers above the page, and how to choose a page shape and a hero from the catalogues. Read it at the build step and before planning the first screen. It leaves what changes across widths, long content and right-to-left to [Responsive](responsive.md); each section's recipe to [Sections](sections.md); the order of a page to [Landing](page-landing.md), [Pricing](page-pricing.md) and [Waitlist](page-waitlist.md); type sizes to [Typography](typography.md); cards, navigation and footers to [Components](components.md); radius, shadow and optical alignment to [Polish](polish.md); what a picture shows to [Imagery](imagery.md).

## Contents

- [Essentials](#essentials)
- [The canvas](#the-canvas): document base, container, section anatomy, twelve columns, grid and flex, bleed
- [Spacing](#spacing): the scale, what each step is for, grouping
- [Composition and hierarchy](#composition-and-hierarchy)
- [Alignment and edges](#alignment-and-edges)
- [Sections](#sections): anatomy, height, gaps, separation, rhythm, a paged page
- [The hero as layout](#the-hero-as-layout)
- [Density](#density)
- [Layers, sticky and fixed](#layers-sticky-and-fixed)
- [Page shapes, compositions and heroes](#page-shapes-compositions-and-heroes): the catalogues and how to choose
- [Measuring a layout](#measuring-a-layout)
- [Other canvases](#other-canvases)
- [For product UI](#for-product-ui)
- [Checks](#checks) · [Other approaches](#other-approaches)

## Essentials

1. **One container for the nav, every section and the footer.** Content 1280px; gutters 80 at 1440, 32 at 768, 24 at 390; at 1920 only the gutters grow. Equal edges all the way down make the page one object.
2. **Twelve columns, 24px gap (12 under 640).** Each block begins at the left line or at a column's start and stops at a column's end. Text starts on two lines a page at most: the left line and one split line.
3. **One spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (160 and 192 for section gaps); 2px only as an optical nudge; no arbitrary value. One-off pixels add up to noise.
4. **Space shows grouping.** The gap between groups is at least twice the gap inside one; a heading has at least twice the space above it as below. Reach for space first, a ground or shape second, a line last.
5. **One dominant thing per screen.** Each 1440 by 900 screen holds one idea and something big enough to be its reason; a visitor holds about four items at once.
6. **A section is one idea under one h2, as tall as its content:** about one screen, never over two. Under 360px of content merges into its neighbour; over two screens splits. Never pad toward a height.
7. **A section has mass and spans the width:** its widest row covers ten of the twelve columns, and it holds a visual 360px tall, three or four items across, a list of three rows, or a statement at section size. A heading and a paragraph are not a section.
8. **Sections part by space or a change of ground, never a rule plus a gap:** 128px between sections on one ground at 1440 (96, 128 or 160, two values a page at least); a band on another ground pads 96; phones 64 to 96.
9. **Rhythm:** neighbours never share a composition; a card layout appears twice at most; a calm section follows at most two visual ones; three to six compositions a page.
10. **Text is left-aligned on the left line.** Centre only a hero or a closing statement of three lines or fewer, and never more centred heading groups than left-aligned ones.
11. **Splits keep text left and picture right, never alternate, appear twice at most.** The zig-zag is the template's signature.
12. **Never three equal cards as page structure.** Vary the widths, lead with one, or use rows.
13. **The hero is the first screen:** `min-height: 100svh`; headline, sub-line, action and the visual's point visible at the browser folds (H1), the visual sized by the height too. A pricing hero is short enough that the plans start on the first screen.
14. **Choose the hero from the visitor's job and the strongest material, then draw among what fits.** Text beside a picture only when the picture is the strongest thing; a centred stack only with no visual or at variance 1 to 3; never four things on one centred axis.
15. **The hero visual is big:** six or seven columns and 60% of the screen height, or running off an edge, its centre within 60px of the text block's. Spare height goes to the visual or the type, never to copy.
16. **Density moves three things one step:** section gap (160, 128, 96), card padding (40, 32, 24) and words per screen. It never changes the scale.
17. **Five z values:** 10 raised, 20 sticky, 30 nav, 40 overlay, 50 dialog. Only the nav is fixed; nothing else floats.
18. **`overflow-x: clip` on `html` and `body`, never `100vw`.** `hidden` breaks sticky; `100vw` includes the scrollbar.
19. **DOM order is visual order.** Never reorder with `order`, `row-reverse` or grid placement.
20. **Squint at every screen.** With the words blurred, the primary element, the secondary one and the groups still read in order, and the page shows a rhythm of heavy and light.

## The canvas

### Document base

- `*, ::before, ::after { box-sizing: border-box }` and `html, body { margin: 0 }`. Without the reset the browser's 8px body margin moves everything: a 900px hero ends at 908 and the container starts at x 88. Tailwind's base layer already does this.
- The viewport meta, the root `overflow-x: clip` and height units are in [Responsive](responsive.md); the layout assumes them.
- `<html lang>` names the page's language, so hyphenation and screen readers apply the right rules.

### The container

- **One container, centred and capped, used by the nav, every section and the footer.** Content is 1280px wide at 1440 (the lines at x 80 and x 1360) and stays 1280 at 1920, where the gutters grow to 320. A container with no cap is the first thing to break on a wide screen.
- **Gutters:** 24px under 640 (lines at x 24 and x 366 at 390, content 342), 32px from 640 (content 704 at 768, 960 at 1024), 80px from 1280. 80 is the one gutter value outside the spacing steps; it exists so that 1440 less two gutters is 1280.
- **Left and right edges are equal** at every width, the same from the nav to the footer.
- **Running text never spans the container:** body 65ch (45 to 75), h1 20ch, h2 30ch, sub-line 36rem; see [Typography](typography.md).
- A `place` may run a narrower column (1200px, lines at x 120 and x 1320) when the direction says so. That figure is a judgement for small local businesses, not a measurement.
- Never add a number the system lacks. A value needed twice becomes a token; a value needed once is a sign the composition is off the grid.

In Tailwind v4 the container is one class string, since `max-w-360` is 1440px and the padding sits inside it:

```tsx
<div className="mx-auto w-full max-w-360 px-6 sm:px-8 xl:px-20">…</div>
```

### Section anatomy

Each section is a `section` inside `main`, with exactly two layers of box:

- **The outer element owns the ground and the block padding.** A ground changes here and only here: never on the container, never on a wrapper inside it.
- **The inner container owns the width and the inline padding, nothing else.** A `padding` shorthand on it silently zeroes the section's vertical rhythm, so set `padding-inline` only.
- The container is the section's only child in flow. A full-bleed layer (a photograph or ground behind the words) sits beside it, positioned behind, `aria-hidden`.
- A full-bleed band changes the ground and keeps the container.
- The h2 is the first content in the container; one h2 a section.

```tsx
const pageFrame = "mx-auto w-full max-w-360 px-6 sm:px-8 xl:px-20";
const twelve = "grid grid-cols-1 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-12 lg:gap-y-12";

export function UseCases({ copy, picture }: UseCasesProps) {
  return (
    <section id="use-cases" className="bg-background py-8 md:py-12 lg:py-16">
      <div className={pageFrame}>
        <div className={twelve}>
          <h2 className="text-balance text-3xl font-medium lg:col-span-7 lg:text-5xl">{copy.title}</h2>
          <p className="lg:col-span-5 lg:col-start-1">{copy.body}</p>
          <figure className="lg:col-span-6 lg:col-start-7">{picture}</figure>
        </div>
      </div>
    </section>
  );
}
```

The padding on the section is half the section gap, top and bottom, so a section stays a self-contained part that can be moved (see [Section gaps](#section-gaps)).

### The twelve columns

- **Twelve columns, 24px gap, 12px under 640.** At 1440 a column is about 84.7px; the column starts fall at x 80, 189, 297, 406, 515, 623, 732, 841, 949, 1058, 1167, 1275.

| Span | 3 | 4 | 5 | 6 | 7 | 8 | 10 | 12 |
|---|---|---|---|---|---|---|---|---|
| Width at 1440 | 302 | 410 | 519 | 628 | 737 | 845 | 1063 | 1280 |

- **Each block begins at the left line or at a column's start, and any block reaching the right stops at a column's end**, the last at the right line. Left edges then line up from the nav to the footer. Text inside a card or a visual is not a page line.
- **Anything wider than half the container runs the full container.** A block at seven or eight columns with the rest empty reads as an accident.
- **Card rows:** spans of 6 and 6 for two cards, 4 each for three, 3 each for four. A row runs from the left line to the right line, its cards share one height, and it is complete: a gap or a lone card on the last row means the count is wrong, so change the count.
- **Splits:** 5 + 7, 6 + 6, 7 + 5, or 5 and 6 with one empty column between; the start of the right column (x 623, 732 or 841) is the page's split line.
- **Phone (390):** one 342px column, or two 165px tiles 12 apart. Nothing narrower than 165.
- **Above 1440** grids hold their column count, and any visual sized in viewport units carries a `max-width`.
- **A picture wall gets a grid of its own**, gapped at 0 or 2px from line to line, so the base grid keeps its gap.
- Photographs start and end on column lines, one ratio per row; see [Imagery](imagery.md).

### Grid and flex

- **CSS Grid for the page, Flexbox inside components.**
- **`gap` for sibling rhythm, `margin` only to break the flow.** `grid gap-6`, not a bottom margin on every item; a vertical list is a flex or grid column with a gap (`space-y-*` is the same idea on plain blocks).
- **Align with the layout, not with wrappers:** `flex items-center justify-between`, never nested `div`s for alignment.
- **Tracks and children must be able to shrink.** An image-bearing grid track is `minmax(0, 1fr)`, never a bare `1fr` (Tailwind's `grid-cols-*` already is); a flex child that holds text takes `min-width: 0` (`min-w-0`); a grid item takes `min-width: 0` and `min-height: 0`. Icons, avatars and any fixed-size box take `flex-shrink: 0` (`shrink-0`), or they squash into ovals. The full set of overflow rules is in [Responsive](responsive.md#long-short-and-missing-content).
- `size-*` for a square instead of `h-*` with `w-*`; `shrink-0`, not the old `flex-shrink-0`.
- **Negative margins only for a deliberate overlap** (`-mt-8` to lap a card over a band), never to repair spacing.
- **Reserve the space of anything that arrives late:** `aspect-ratio` or `width` and `height` on media, a stable slot for a badge, a count or validation text, so nothing nearby jumps. [Performance](performance.md) owns the measure.
- Every container that has children is a flex or grid layout whose padding and gap come from the scale, never typed numbers. In a design file the same rule reads: every frame with children uses auto layout, its padding and gap bound to spacing variables.

### Bleed

- **Grounds and media reach the viewport edges; text and controls stay inside the gutters** (and the safe areas, on phones).
- **Full width is for layers only:** a section's photograph or ground behind its words, covering 90% or more of the section. The hero holds one layer at most.
- **Never out to one side only, outside the hero.** A window that is cut is cut by its own frame, inside the container. In the hero the visual may run off the outer edge (see [The hero as layout](#the-hero-as-layout)).
- **Nothing crosses a section edge**, is cut off (no sliced heading, no ellipsis on a heading), staggered, or peeking out from behind something else; no dead space beside a short text.
- **A set piece keeps the page's edges.** Words inside a moment or scene end on the container lines. A panel that covers part of a section is inset with an even gutter on every side, never touching the section's edges, and every heading, paragraph, button and picture under it appears whole.
- For media that must bleed out of a narrow text column (an article, a long-document page), use a three-track grid so the text stays on its measure:

```css
.long-read {
  display: grid;
  grid-template-columns: [edge-start] 1fr [measure-start] min(65ch, 100% - 48px) [measure-end] 1fr [edge-end];
}
.long-read > * { grid-column: measure; }
.long-read > .runs-wide { grid-column: edge; }
```

## Spacing

### The scale

The steps in px, with the Tailwind step in brackets: 2 (`0.5`, an optical nudge only), 4 (`1`), 8 (`2`), 12 (`3`), 16 (`4`), 24 (`6`), 32 (`8`), 48 (`12`), 64 (`16`), 96 (`24`), 128 (`32`), and for section gaps only 160 (`40`) and 192 (`48`).

- **A 4px base.** Every margin, padding, gap and fixed height is a multiple of 4. A 4 base gives the middle steps (12, 20) an 8-only scale lacks.
- **Between components and sections, only the steps above.** Inside a component Tailwind's in-between steps are allowed (20, 28, 40, 56, 80: `5`, `7`, `10`, `14`, `20`); all are still multiples of 4.
- **2px is an optical nudge**, inside small controls only, three a page at most. An odd value that exactly centres something stays.
- **No arbitrary values:** `p-[15px]`, `mt-[13px]`, `py-[11px]` are replaced by the nearest step. A design value that falls between two steps snaps to the nearest one and is bound to it. Where a token exists, a raw length is a fault.
- **Never define a theme variable named `--spacing-<size word>`** (`xs`, `md`, `xl`…): Tailwind sizes widths from the same namespace and `max-w-xl` collapses to that value. A named step such as `--spacing-section: 6rem`, used as `py-section` (or `--spacing-header: 4rem`, `--spacing-footer: 3rem`), is possible and rarely needed; see [Web stack](stack-web.md).
- Other scales add steps such as 20, 40, 80 or 144; the house scale above is the one a page uses. In an existing project use the project's scale.

### What each step is for

| Relationship | At 1440 | On phones | Range |
|---|---|---|---|
| Icon to its label | 8 | 8 | 8 to 10 |
| Inside a control (padding, inner gaps) | 4 to 12 | | |
| Related items in one group (a label and its field, rows of a list) | 8 | 8 | 2 to 8 |
| Between groups (two fields, a label block and its list, text blocks in a card) | 16 to 24 | 16 | 12 to 24 |
| Adjacent bordered or filled controls (buttons, inputs) | 12 | 12 | compact layouts may use less if hit areas never overlap |
| Visible glyphs of borderless controls (text and icon buttons) | 24 | 24 | counted with each button's own padding |
| Unrelated control groups | 24 or more | | |
| A heading to its line (the lead under it) | 16 | 16 | 16 to 24 |
| The heading block to the section's content | 48 | 32 | 40 to 64; 40 in a tight composition |
| Cards and grid items | 24 apart | 12 apart | rows of unboxed items 48 to 64 apart down |
| Card or well padding | 32 | 24 | 24 to 40; a filled half-width column may pad its text 48 |
| A short block merged under a section's content (a quote, a logo row) | 64 to 96 below it | 48 | |
| Section gap, one ground | 128 | 64 to 96 | 96, 128 or 160 |
| Band padding (another ground) | 96 | 64 | |
| Page gutter | 80 | 24 | 32 from 640 |

Borderless controls need the larger clearance because nothing marks where one target ends and the next begins: the space is the boundary. Three icon buttons packed 4px apart is the failure; bordered buttons 12 apart is right.

### Grouping

- **Group by meaning, and show it with distance.** Items in a group sit closer together than the groups do, so a list holds together as one block and two sections separate into two. **Between groups, at least twice the gap within:** 8 inside means 16 or more between.
- **Three tools, each used only where the one before cannot carry the structure:** negative space (the default); a filled shape behind the group (a card or panel, when the group has to act as one object: a plan, a row the visitor selects); a separator line (for dense data where space costs too much: tables, long lists).
- **A separator, where one is needed, is a low-contrast hairline, and never sits in a large gap that already did the job.** Rows of a list may each end on a 1px rule that stays within the content edges. Sibling figures part with a top or a vertical hairline: no leading padding on the first, no trailing padding on the last, and the pattern is reset wherever the column count changes.
- **Like things, like sizes.** Every row in a list has the same height and the same gap; every card in a row has the same padding; card titles, addresses and figures each keep a single size across the page.
- **More space above a heading than below it**, at least twice as much, because a heading binds to what it introduces. A label over a list sits 24 above and 8 below. A heading nearer what precedes it than what it heads is the crowded head.
- **Place each control beside the thing it changes, and lay controls out in the same arrangement as their targets.** If a control needs a label to explain what it acts on, the mapping is weak.
- **Rhythm is contrast between tight and generous intervals, used on purpose.** One spacing value repeated everywhere gives everything equal weight. Repetition supports recognition; break it only when content or priority changes. Variation is not a goal.
- **Keep distinct content distinct without boxing it.** Proximity comes before containers; not every group is a component.
- **A structural device must carry information.** Outlines, borders, numbering, dividers and labels are kept when they tell the reader something about the content and removed when they only decorate.
- Read computed values when judging spacing; the eye flatters.

```tsx
<form className="flex flex-col gap-6">
  <div className="flex flex-col gap-2">{/* label, field, help text */}</div>
  <div className="flex flex-col gap-2">{/* label, field */}</div>
</form>
```

The opposite, uniform 12px margins with a border under every row to compensate, is the pattern to remove.

## Composition and hierarchy

- **Layout turns priority into reading order.** Before moving boxes, name the spatial thesis: the main path a reader or a task follows; which things belong together and which must stay apart; which element leads and which ones support it; the density and rhythm intended; how the structure shifts across widths and at content extremes. Then choose the simplest structure that expresses it.
- **One focal point per screen, three things at most competing with it.** Empty space is right when it is doing a job (framing the one thing), wrong when it is what was left over.
- **Hierarchy follows the product's priority, not the framework's defaults,** and is built from size, spacing and contrast, never from colour alone.
- **The primary fact first.** Never bury the one number or answer the visitor came for under secondary detail: lead with it (a price at display size with its caption beneath) and demote the rest to rows, a disclosure or a later section.
- **Reading order:** the most important content sits near the top and the leading edge; inside a row the item's name comes first, with its metadata and actions after it. What is seen follows the DOM, so keyboard and screen-reader order agree with it.
- **Weight the layout along one axis:** towards the left, the right, the top or the bottom. A layout weighted to the centre is what happens when nobody chose.
- **About four items is what working memory holds.** Four or fewer is manageable; five to seven wants grouping or disclosure; eight or more is skipped. So: one primary action and one or two secondary ones, five or fewer top-level nav items, one decision per screen; an article keeps one reading path with its related links gathered at the end; a documentation sidebar offers four or fewer siblings a level.
- **One primary action per view.** A second, quieter action only for a different job. In product UI, more than three secondary actions go behind a menu; a short view that links deeper beats one long view with everything at the top level.
- **Never park a critical action where resizing, zoom or scrolling can clip it.** Keep it in the normal flow or in stable chrome.
- **By visitor mode.** `persuade` and `experience`: composition may be asymmetric, fluid or deliberately disruptive when the direction earns it. `operate` and `read`: predictable structure, stable density and a linear path are the affordances.
- **A concept carries the page's parts and never absorbs them.** When a direction builds a world (a storefront, a printed sheet, a control panel), navigation set into it still reads as links, copy as set text, the action as plainly clickable, text stays legible against what is behind it, the vertical rhythm between sections stays steady, and the next section starts as a section. A page that has become a poster is fixed by making its parts work where the concept put them, not by retreating to a standard layout in the concept's colours.
- **Sections below the hero stay inside the hero's system:** the same corner language, line weights and palette, and nothing the direction never showed.

### The squint test

Blur the page, or step back until the words are texture.

- The primary element, the secondary one and the major groups can still be picked out, in that order.
- Each section still has a shape, and the page has a rhythm of heavy and light.
- Then scroll at 1440 by 900 one screen at a time and ask of each: is something here big enough to be its reason? If a screen shows nothing but a heading and one line, enlarge the visual, set the line as a statement, or merge the two sections.

It is a judgement, made from the render. A clean automated scan cannot prove hierarchy or rhythm.

### Simplifying

Complexity comes from too many elements (competing buttons, repeated information), variation without purpose (colours, sizes, styles), no disclosure, visual noise (borders, shadows and grounds that serve nothing), a confused hierarchy and features that crept in. Find the one thing the visitor came to do, and what is necessary to it.

- Remove secondary actions and repeated information; if it is said elsewhere, do not say it again.
- Disclose progressively behind a clear entry point (`details`, a second section, a link).
- Prefer a linear vertical flow to a complex grid where the content allows; drop sidebars; use the full width generously; pick one alignment and keep it.
- One or two brand colours plus neutrals, one family, three or four sizes, two or three weights, one spacing scale.
- Flatten: never a card in a card; a card is not needed for basic layout, which space and alignment do.

### Changing an existing layout

- The sections and their sequence stay. Within one, alignment and proportions can move if the screen reads more clearly for it.
- A layout change works inside the established look; replacing the look is a redesign ([Modes](modes.md)).
- Quieter: reduce the scale jumps between sizes, bring stray elements onto the grid, replace extreme spacing variation with one rhythm, add breathing room, thin or remove borders. Bolder goes further with what the page already owns and adds nothing new.

## Alignment and edges

- **Two text lines a page:** the left line and one split line (the start of the right column in a split: column 6, 7 or 8, x 623, 732 or 841 at 1440). Choose the split line before building and use it for every split on the page, the hero's, an FAQ's and a contact block's included. More than two starting lines for text reads as disorder.
- **Choose a few alignment edges and hang everything from them.** Deeper nesting repeats one spacing step (16px is a useful default) instead of inventing a new indent. The usual strays: an icon 2px off the text edge, a card padded unlike its neighbour, three unrelated leading edges (20, 14, 24) in one column.
- **Left-aligned by default.** The h1, section heads, the close and pricing heads start on the left line. Long headlines align left; centred text works for one or two short lines.
- **Centred text only for a hero or a closing statement of three lines or fewer,** and for a head block over a symmetric body. Never more centred heading groups than left-aligned ones on a page, and no centred or right-aligned block wider than half the container. A narrow centred head over full-width left-flush content reads as a mistake.
- **Icons share a column, labels share a starting line, and numbers end flush on one column edge** (`text-align: end`, with tabular figures). Nothing is nudged off its line with a stray translate or margin.
- **Card rows:** one height per row and per tile kind, page-wide; shared elements align across side-by-side cards, so titles, prices, lists and buttons start at the same y, and buttons sit at the bottom.
- **Rows whose text can wrap are top-aligned.** An avatar centred against a three-line name looks adrift: use `align-items: flex-start` once text can wrap; keep `center` for rows that are always one line.
- **Text never sits inset in a bare column.** Only a filled column, which is a card, pads its text.
- **Write direction-dependent layout with logical properties** (`margin-inline-start`, `ms-*`, `text-start`), so the page mirrors under right-to-left; see [Responsive](responsive.md#languages-and-right-to-left).
- **Last pass:** everything on the grid and the scale; optical as well as mathematical alignment (in [Polish](polish.md)); related content tight, groups apart; the same role in the same type; measure, wrapping, longer translations, zoom and font loading tested; every supported width looked at.

### Splits

- **Text left, picture right, on every split of the page: never mirrored, never alternating, twice a page at most.** Under right-to-left the whole split mirrors, text on the leading side.
- **Balance:** the centres of the text block and the visual are no more than 60px apart, and no column is more than a fifth empty. If the visual is much taller than the text, shorten the visual; do not push the text down or pad it out.
- **Top-align instead** when the section's h2 and its intro sit on the left line above the grid: both columns then start on one y under the head.
- **Text and interface never share a half.** A window in a split frame is cut by the frame's right and bottom edges; a second small piece sits only over the window's lower corner, and is dropped below 1280.
- One solid visual beats floating cards and devices beside the text, which are hard to balance.
- On a phone: text, then the visual, both at full width.

## Sections

### Anatomy

Each section presents one part of the page's material as well as it can be shown: the product being used, the plans, the menu, the room, the price. Settle the material before choosing a composition for it.

- **A head block and a body.** The head block is an h2 of no more than six words, optionally followed by a single line at lead size, placed across columns 1 to 6 or 1 to 7; or split, with the h2 on 1 to 5 and the line on 7 to 12 sharing a baseline.
- When the content announces what it is (a menu, a timetable, a price list, the product's own screen), the section can drop the head block or put the head inside the content.
- **The body spans the width:** at its widest it covers ten of the twelve columns, and a check fails anything under three quarters of the container. A thin column of text beside an empty right half is how a sparse page gives itself away: give it a visual, split it, or turn it into a statement.
- **The body has weight:** at least one of a visual 360px or taller, three or four items side by side, a list or table of three rows or more spanning ten columns, a working control on the page's own facts, or a statement set at section size or above. A heading plus a paragraph is only a head block; it does not make a section.
- **One idea per section, one h2, one action at most besides the page's main one.** A section two screens tall carries a single list, table or form, or a single idea split into two groups; two ideas need two sections.
- **Every section has one thing to look at** ([Imagery](imagery.md) says what).
- A statement set small on a large flat field reads timid. Set it in two big lines, or put the key word at display size (96px and up) or an object on the field. A small line is right only as the quiet half of a deliberate contrast.

### Height and count

- **Height follows content.** About one screen at 1440 by 900 (usually 520 to 900px), never over two.
- **Under 360px of content, merge:** a quote, a logo row, a figure or a short FAQ joins the section above as its final element, 64 to 96px below that section's content, without a heading or ground of its own. No strip sections. The one short band is the close: one line and the action, once, joined to the footer ([page modules](page-landing.md)).
- **Over two screens, split** into two sections, each with its own h2, or cut.
- **Never pad toward a height, and never centre a short block alone in an empty screen.** An empty-looking section wants a bigger head, a bigger visual or a merge.
- **Count:** a landing page six to nine sections counting hero and footer (five when the brief is thin), pricing four to six, waitlist two to four. A full landing page with pictures often runs 5,000 to 8,000px; a thin one 3,000 to 4,000.
- **Words:** about 80 a screen on tech kinds and 50 elsewhere; the hero's text is a headline, one sentence and its actions, never more than two text blocks before the actions. A landing page is not read: each screen gives a visitor one idea, or the visitor goes. [Copy](copy.md) owns the budgets.

Evidence for the one-screen target: in a study of 327 sites at 1440 by 900 and 390 by 844, the hero stood alone on the first screen on 78% of company sites, and a section was seen alone more often the taller it was (0.29 of the time under 0.6 screens, 0.80 at 0.95 to 1.1 screens) and the wider the gap around it (0.42 under 60px, 0.82 at 220px and more). Good reference pages hold 0.45 to 1.25 screens of content per section with about a quarter of a screen between.

### Section gaps

- **128px between the content of two sections on one ground at 1440.** Three steps are available, 96, 128 and 160, and a page uses at least two of them: the same gap at every seam is the template.
- **A band on another ground pads 96 top and bottom,** and the content on either side of a ground change keeps at least 64 to the edge.
- **Phones 64 to 96; at 768, 96.**
- **Space is earned by mass.** 128px around a 700px section frames it; under a 200px section the same gap is a hole. A page that looks empty wants a bigger head, visual or fuller section, not a smaller gap.

Because a section is a self-contained component that can be reordered, it carries half its gap as padding on each side:

| Section | Under 768 | From 768 | From 1024 | Gap it makes with a like neighbour |
|---|---|---|---|---|
| Default | `py-8` (32) | `py-12` (48) | `py-16` (64) | 64, 96, 128 |
| Tight | `py-8` (32) | `py-10` (40) | `py-12` (48) | 64, 80, 96 |
| Loose | `py-12` (48) | `py-16` (64) | `py-20` (80) | 96, 128, 160 |
| Band on another ground | `py-16` (64) | `py-20` (80) | `py-24` (96) | |

Two neighbours of different steps make a gap that is the sum of their halves, which is how a page gets its second and third values.

### Separation

- **Sections part by space or by a full-width change of ground, not by a rule plus a gap.** No border, shadow or hairline between sections.
- **Do not part every section the same way.** Use space at most seams and a ground change at one or two; [Colour](color.md) limits the grounds (three at most, one inverse band besides the footer, never directly under the hero, none on a `place`).
- **A ground never changes a section's height.** A hard ground keeps its colour across the whole section box; a soft one fades over 120px.
- **No band inside a section:** a box of 80% of the width or more, with its own ground, holding the heading, is a section pretending to be a card. No inset coloured box standing in for a ground. A frame that holds a visual is fine, and a filled panel starts and ends on the container lines.
- A hairline between sections is right only where space cannot do the work: a dense document or index page that separates with rules and colour by design.

### Rhythm and consistency

- **Neighbours never share a composition.** A page uses three to six different compositions. The exception is a one-composition shape (Paired proof, Even range, Pinned tour), where neighbours change weight or ratio instead.
- **A card layout (2 by 2, bento, three cards, open tiles) appears twice a page at most**, and a bento never sits beside another card grid.
- **A calm section (a statement, a quote, prices, an FAQ) follows at most two visual ones;** a dense passage (a grid, a table, an index) earns a quiet one. The back third of the page is calmer than the front, and the page ends anchored by a real close.
- **Not three equal cards as page structure,** and no icon in a coloured tile above each title. Lead with one, vary the widths, or use rows. One bento on every new page (D4), once.
- **Repeat the scaffold so it is learned once:** the head block, the padding and the ground logic are the same in every section; what varies is the composition inside.
- **Page invariants:** a single container width, a single style of primary button, a single column gap under the hero, a single radius at each nesting level, and centred heading groups never outnumbering left-aligned ones.
- **Pace the scroll like a studio:** vary density, scale, image and quiet inside one grammar.
- Steps only for a process the visitor really goes through, a figure row only for figures the brief states outright. On generated pages both appear by reflex; on a made page they are a choice.

### A paged page

At variance 8 to 10 with a paged direction, or in `experience` mode, every section may be set to exact screens instead of content height. It is all or nothing: every section, hero included, is exactly one or two screens, so each screenful shows exactly one section. Plan such a page as a list of screens before building.

- The section box is `height: calc(var(--screens, 1) * 100svh)` with `--screens` 1 or 2; padding 120 above (96 on a phone) and 72 below (48). Not `min-height` on its own, not `dvh`, no third screen, and no height written by script. Under 640 non-hero sections use `100lvh` and may take a second screen when stacking makes the content taller.
- The one h2 is the first content, 120 under the section top; content is top-aligned, never centred vertically.
- Anchors land on a screen: `scroll-padding-top: 0`, since the section's top padding already clears the nav.
- One screen holds 708px of content at 1440 by 900:

| Content height at 1440 by 900 | Do |
|---|---|
| under 360 | fold it into the section above, or give it the picture it is missing |
| 360 to 495 | one screen, flagged: it needs its picture |
| 495 to 708 | one screen |
| 708 to 1,320 | neither height works: trim to 708, make two sections of at least 495 each, or set it as two groups |
| 1,320 to 1,608 | two screens |
| over 1,608 | split |

- Two groups over two screens: screen one carries the h2 with the first group (360 to 708 of content), screen two the remainder (420 to 708) without a second h2, beginning 120 below that screen's top. Content totalling 708 to 780 fits neither height: add or remove up to 72px.
- Content fills at least 0.55 of the box, which keeps the gap to the next content at twice the padding or more (192px; on a phone 144 plus any foot bar's height). A short block is never left centred in an empty screen; it gets its picture or is merged: a quote, logo row, figure row or FAQ shorter than 495px on its own (464 at 390) becomes the closing element of the previous section, without a heading or ground of its own.
- A scene or scroll moment runs inside its own section, which stays one or two screens at rest and three at most while live (the one pinned chapter, X2); it pins only inside that box, by ScrollTrigger's pin on a GSAP page (the default, since `position: sticky` does not hold inside ScrollSmoother's moving wrapper) or by `position: sticky` where scrolling is native, and nothing else on the page pins or sticks ([Scroll and 3D](scroll-3d.md)).
- Phone and tablet numbers for this mode are in [Responsive](responsive.md#a-paged-page-on-tablet-and-phone).

## The hero as layout

### The frame

- **The hero is the first screen and only the first screen:** `min-height: 100svh`, never `vh` or `dvh` (`vh` overflows behind a phone's URL bar; `dvh` shifts the hero as the bar collapses). Nothing of the next section then shows at load (a short pricing hero, and a phone hero with no visual, aside).
- **The fold:** headline, sub-line, primary action and the visual's point are all visible without scrolling at the browser folds: 1512 by 800, 1440 by 760 and 1280 by 680 on laptops, and 390 by 664 on a phone, where the visual at least begins (H1). These are what a browser leaves of the screen, not the screen: a 14-inch laptop's 1512 by 982 is about 1512 by 800 under the browser's tabs and bar, and a phone's 390 by 844 about 390 by 664 under Safari's. Judge them from viewport captures; a full-page capture shows no fold.
- **Sized by the height, not only the width.** The hero's room is the viewport's height less the bars above it, and its parts are sized from that: the visual's height is `min(<its design size>, calc(100svh - var(--bars) - <top and bottom padding>))`, never a fixed size taller than a 760px viewport leaves; a display headline over 64px is capped by the height as well (`font-size: min(clamp(…), 8svh)`); under 820px tall (`@media (max-height: 820px)`) the headline and the vertical gaps step down one notch. The nav and anything above it take 104px at most. A circle, a device or a diagram scales whole: it is never what the fold cuts.
- **If the fold still cuts:** step the headline down, tighten its leading, cut the sub-line to two lines, trim padding.
- **Three widths, one question each.** At 1512 by 800 and 1280 by 680, is everything the hero has to say inside the screen? At 1440 by 900, is the hero exactly one screen (the next section starting between y 760 and y 900), its content centred, its visual beside the text? At 1920 by 1080, does the container hold and the hero still fit?
- **Padding under a fixed nav:** the top padding includes the nav. From 768, 112 (the 64px nav plus 48); under 768, 96 (the 56px nav plus 40). Bottom 64, and 24 on a phone.
- **A pricing hero is short:** half to 60% of the screen, so the plans begin on the first screen. The same holds for reference and utility pages.
- A hero with no visual, on a phone, takes its content's height, so the next section shows and invites the scroll.

```tsx
<section className="flex min-h-svh flex-col justify-center bg-background pt-24 pb-6 md:pt-28 md:pb-16">
  <div className={`${pageFrame} grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6`}>
    <hgroup className="lg:col-span-5">{headline}{subLine}{primaryAction}</hgroup>
    <figure className="lg:col-span-6 lg:col-start-7">{heroPicture}</figure>
  </div>
</section>
```

### Placing the content

- **Compose the first screen as a whole.** No dead band: at 1440 by 900, the empty space from the hero's lowest content down to the fold is 160px at most.
- **Centred in its screen, a little high.** For heroes whose content sits in the middle (text beside a visual, a centred column, a short banner), the gap below the content measures 1.0 to 1.5 times the gap above, both measured on painted pixels (above, from the nav to the first content; below, from the last content to the next section). A hero built on a tall field with the head resting at its base inverts this; a full-bleed picture hero anchors its words to the picture instead.
- **Leftover height goes into a bigger visual or bigger type, never into more words.**
- **A stacked hero with no visual** sets its headline 96 to 128 below the nav (48 to 64 on a phone); the headline then grows to its largest size across eight to twelve columns, or the hero becomes a short banner whose first section starts by y 640.
- **Not everything on one centred axis.** Headline, sub-line, action and a mark all stacked on the centre line is the default. Use at most two centred elements and break one alignment (margin-aligned, right-flush, anchored to a numeral). One centred object can anchor a composition; four items stacked on the centre line cannot. A direction whose canvas is centred by nature (an atmospheric or playful one) may centre as its normal answer, provided the fold check passes.
- **The headline sits on a calm part** of the picture or the layout, left empty for it. One primary action, one quieter secondary at most, nothing stacked under them.
- **Budget:** h1 two to eight words, at most three lines at every width and never smaller than an h2; one sub-line of 20 words or fewer; one or two actions. A type-led hero takes a tighter budget: seven words (50 characters) and one sentence of twelve. Fullness comes from scale and pictures, never from more words ([Copy](copy.md), [page modules](page-landing.md)).

### The visual

- **Large:** spanning six or seven columns and 60% of the screen's height (about 520 to 540px at 1440 by 900), or running off the outer edge. A portrait object (a cover, a phone, a bottle) takes four or five columns at 75% of the height. A product fills 80% of its frame, never mid-size in a grey panel.
- **Beside the text:** its centre within 60px of the text block's centre. Text on columns 1 to 5 and the visual on 7 to 12 is the default; the empty column keeps them about 133px apart at 1440. A seven-column visual starts at column 6, and the text then keeps 48px or more clear of it. Never closer than 48px, never further than one empty column, never pinned to the far viewport edge with a gulf between.
- **It ends inside the hero.** It may sit behind the words as a layer or next to them in a split; above or below them only when the hero as a whole still finishes within the screen. A frame under the words ends 64px above the fold; if it would be larger, make it a layer.
- **Cut by the fold only on purpose.** Either the visual ends whole, 24px or more above the hero's foot, or it clearly bleeds: a photograph or ground filling its frame, or a product window cut through 96px or more of its rows with its point (the comment, the button, the row being worked on) above the cut. Never a card, window or panel whose lower edge the fold slices, and never 1 to 95px of a box showing under the fold.
- **Show a product by cropping, not by shrinking.** A small whole dashboard on a void is filler. Crop to the active control, the cursor and its consequence, at the interface's real type size (15 to 17px), so the fragment spans 55% of its frame's width or more, or is cut by the frame's edge. Never inflate interface text to make it readable; a 33px label turns a product into a slide. Leave out what the visitor is not meant to read: navigation bars, URL bars, scrollbars, window controls, cookie banners. The fragment has an edge and a surface that contrasts with the ground behind it, and keeps its real identity (real names, rows, time, state), never a component library's defaults; invented data is a declared placeholder ([Imagery](imagery.md)).
- **An effect sits in the hero, or in one framed visual under an h2 (a window up to 1280 by 540 at 1440, 342 by 256 at 390), or in its own section;** one such visual a page. When the effect is framed, the hero is a split (5 and 7, or 6 and 6) with the frame on the right; an effect used as the hero's layer keeps the words on its calm part at 4.5:1 ([Imagery](imagery.md), [Scroll and 3D](scroll-3d.md)).

## Density

The `density` dial (1 to 10; landing 4, pricing 5, waitlist 2 by default) moves three things by one step and nothing else. The spacing scale, the grid and the type scale's steps do not change.

| | Density 1 to 3 | Density 4 to 7 | Density 8 to 10 |
|---|---|---|---|
| Section gap at 1440 | 160 | 128 | 96 |
| Card padding | 40 | 32 | 24 |
| Words on the page (landing) | 450 | 700 | up to 900 |
| Section head at 1440 | 48 | 48 | 36 |

- Words per screen stay under about 80 on tech kinds and 50 elsewhere at every setting; a denser page gets more rows, cells and sections, never longer paragraphs.
- A dense page separates with rules and ground steps where a roomy one uses space, and may drop to the tight section step throughout.
- Density is a property of the whole page: do not mix a roomy hero with cramped sections.
- The gap in the table is the page's default step; one or two seams still take a neighbouring step, so the page keeps two values.

## Layers, sticky and fixed

- **Five z values, as Tailwind's own steps:** `z-10` raised (a card over a band, a float piece), `z-20` sticky, `z-30` the nav, `z-40` an overlay or scrim, `z-50` a dialog. No arbitrary value, and never `z-[9999]`.
- **Decorative backgrounds go behind with a negative z** (`-z-10`), inside a parent that makes its own stacking context (`isolate`), so the layer cannot fall behind the page ground.
- **A z-index that "does not work" is a stacking context.** `transform`, `opacity` under 1, `filter`, `position` with a z-index, `isolation`, `contain` and `will-change` each start one, and a child can never rise above its parent's layer. Fix the parent's place in the order; do not raise the number. Do not rely on DOM order alone for anything fixed.
- **Only the nav is fixed.** The body holds the nav, `main` and the footer; no pop-up, newsletter modal, chat bubble, help pill, back-to-top button, badge or award strip, and nothing else sticks ([Components](components.md) has the nav). A `place` may add a phone action bar when the direction says so.
- **A fixed bar reserves its space.** The hero's top padding includes the nav height; a bottom bar adds its height and the bottom safe-area inset to the bottom padding of what it covers. Content is never cut to hide behind a bar.
- **Anchors and focus never land under the nav:** `scroll-padding-top` on the root equals the nav height (64, and 56 under 768; `scroll-pt-16`, `scroll-pt-14`). A sticky footer or banner sets `scroll-padding-bottom` the same way. Where ScrollSmoother runs (the default on wheel and trackpad, X3), anchor links go through its `scrollTo` with the same offset, and the fixed nav sits outside its wrapper ([GSAP](motion-gsap.md)).
- **Never two elements stuck at `top: 0`.** A second held element (the pinned chapter's visual, at motion 8 to 10, so by default) is held at the nav height (`top`, or ScrollTrigger's `start: "top 64px"`) and takes a z below the nav's.
- **Fixed elements account for each other and for the safe areas:** a fixed nav and a fixed bottom bar leave a clear gap; nothing overlaps.
- **No nested scroll region that fights the page's scroll.** A region that scrolls on its own (a code block, a rail) is short, visibly scrollable and keyboard-reachable.
- **The root clips sideways overflow:** `overflow-x: clip` on both `html` and `body`. `clip` keeps `sticky` and `fixed` working where `hidden` makes a scroll container and breaks them. A section that holds a deliberate overflow keeps `overflow: visible`. Never size anything `100vw`: it includes the scrollbar and scrolls the page sideways; use `100%`.

## Page shapes, compositions and heroes

The catalogues below are a vocabulary, not a menu. The brief and the evidence decide first: the visitor's job sets where the action lives and which sections are the category's own; Devault's references show what is usual for this page type and business. Design the page they ask for, then name its shape. Reaching into a catalogue first is how twenty shapes collapse into the same three. Where the brief and the evidence leave a real choice, list the options that fit and draw one, avoiding the account's last three ([Direction](direction.md), [Process](process.md)).

### Page shapes

Twenty-one shapes, each describing a whole page rather than a section.

| Shape | What the page is | Choose it when | Not when |
|---|---|---|---|
| Mixed tiles | Blocks of several sizes, its rhythm made by the differences in size rather than by rows of equal cards | there are many small things to show and several equal ways in | the message is a single idea |
| Long read | Running prose broken by inline heads, read like a memo or a letter | the case is an argument: a case study, a founder's post, a mission | the page has one decisive action |
| One statement | A single statement or picture takes the first screen, and the rest of the page turns into a list, a grid or prose | the brand or the person is itself the message | the value has to be understood within seconds |
| Figure first | A supplied figure opens the page, with a line saying what it means | the proof is a number the brief gives, with its unit and source | no figure was supplied |
| Product walkthrough | A walk through real captures of the product, each with a short caption | watching the product in use is what sells it | the product is an idea or a service |
| Questions answered | Questions set boldly and answered plainly, like a frank interview | the page sits near pricing, or the field is sceptical, regulated or educational | |
| Beliefs first | Large type that argues: what to believe comes before what to buy | a repositioning, a product led by its mission, a page of beliefs | a checkout, pricing or a product tour |
| Picture per screen | One very large picture per screen, the words annotating it | fashion, hospitality or lifestyle, where the product is a feeling and photographs were supplied | there is nothing to photograph |
| Quote first | A supplied quotation and its speaker open the page | what unlocks the sale is "people like me use this" | no exact quotation was supplied |
| Set in type | A big serif display, uneven spans, hairlines and an action set as type | the subject is type, publishing or writing | a product that needs a demonstration; any vague brief |
| Even range | An even grid of variants of one thing | a foundry, a set of palettes, a capsule collection | a product with a hierarchy or a story |
| First-person note | Written in the first person and opening with a greeting | a personal brand, a founder's announcement, an appeal | a shop that sells |
| Link hub | The page is a list of links, with navigation as the design | a hub, an archive, a link page with real substance | a hard sell |
| Numbered stages | Numbered stages show how the product is used over time | there is a real sequence: a pipeline, a project tool | the tool does its job in a single moment |
| Paired proof | Every block is a pair, the proof always on its own side, rows changing in weight | each claim wants a picture to prove it | a brand told as a story or in photographs |
| Pinned tour | A pane held sticky while captures change beside it as the page scrolls | features told one at a time at a set pace (pinning, so motion 8 to 10, the default) | an audience mostly on phones |
| Typeface showcase | The typeface is the design | a foundry, a design system with a face of its own | a face bought off the shelf |
| Work grid | Project cards that can be filtered | a studio or agency, where the work makes the pitch | a product |
| One big map | One large spatial drawing arranges the whole page | a system overview, an ecosystem, a process | a story that should not be read as a map |
| Browse hub | Several ways to browse: featured, newest, by category | a platform or marketplace whose value is in browsing | a single product |
| Live components | The content is blocks of code beside their live preview | a design system, a component library, framework documentation | a marketing page |

How to choose:

1. **Read the material.** A shape built on captures, figures or a quotation needs them, real or as slots the user asked for. With neither, take a shape that carries type and facts.
2. **Listen for words in the brief that point at a shape:** "heavy on data", "tell our story", "just a list of links", "lots of small features", "a personal note".
3. **Match two to four shapes, then take the one furthest from the last three pages built.** When the brief gives no signal, fall back on three shapes for its field, taken from different families (grid-led, document-led, poster-led, product-led) and never three near-twins; this table is generic and is used last:

| The brief is about | Draw from |
|---|---|
| a podcast, audio or music | Picture per screen, Quote first, First-person note |
| a shop, merchandise or a physical product | Even range, Picture per screen, Mixed tiles |
| developer docs, a CLI, an SDK, an API, an open-source library | Product walkthrough, Long read, Live components |
| a platform, infrastructure, observability, a business tool, a software launch | Mixed tiles, Product walkthrough, Figure first |
| an agency, a studio, a portfolio of case studies | Work grid, Paired proof, Link hub |
| one person: an about page, a CV | Long read, First-person note, Link hub |
| a restaurant, café or bar | Picture per screen, Long read, Even range |
| fashion, clothing or beauty | Picture per screen (only with real photographs), Even range, One statement |
| fintech, banking, payments or trading | Figure first, Product walkthrough, Long read |
| a cause, a campaign, a manifesto | Beliefs first, Quote first, Figure first |
| publishing, a magazine, a type foundry | Set in type, Long read, Typeface showcase |
| a conference or an event | One statement, Beliefs first, Picture per screen |
| nothing recognisable | Mixed tiles, Long read, Beliefs first |

   A developer's walkthrough and a developer product's landing page are different briefs (the first suits Product walkthrough, the second Mixed tiles with a Figure first opening), and so are a one-page CV and a portfolio of case studies.
4. **State the pick once**, in the direction.

Two pages built for two different briefs must look like different sites, not colour swaps of one template. A shape can also be described without a name, as a **fingerprint** of six axes: heading placement (left-margin, hanging, centred display, bottom-aligned, overlapping, sticky, numbered by structure, inline), body composition (single column; two-column asymmetric; multi-column justified; marginalia; three equal columns; full-bleed with a 65ch body; asymmetric spans), divider language, button voice, image treatment, reveal pattern. The choices come from one world, and a page shares no more than three of the six with any of the last three built.

For a software landing page built on the Mixed tiles, Figure first, Product walkthrough or One statement shape, the sections can also be dealt like cards. Base cards are ones the page can always show honestly (specification sheet, worked example, changelog, comparison, pricing table, FAQ, call-to-action strip, footer); material cards exist only when their material was supplied (hero capture, logo row, three features, testimonials). Each deal leaves out one base card, then either moves a second one up into the hero's place or swaps the order of one pair, and never ends with fewer than five cards. [Landing](page-landing.md) owns the order.

At its coarsest the same choice has four page layouts: a classic hero followed by sections (one screenshot explains the product); a long-form story (the visitor needs teaching or doubts the claim); a minimal conversion page (traffic that already intends to act: a download, a waitlist); a comparison page (the search was "X against Y").

### Compositions

Seventeen layouts for a section's body. They are layouts, not components: build each from the direction's material and the brief's content.

| Composition | What it is | House condition |
|---|---|---|
| Split | A text block (head, line, two to four facts or one action) beside a visual on six or seven columns, 440px tall or more, 4:3 to 4:5 | text left, twice a page, never alternating |
| Showcase | The head block over a single visual spanning all twelve columns, 16:9 to 21:9 and at least 560px tall; under it, two smaller visuals at most (8 and 4, or 7 and 5), never three of one size | a product page has at least one full-width visual |
| Grid | Three or four items in a row (or two rows of two); each leads with a photograph, a large figure or a title strong enough to fill its cell, followed by one line; all the same height, at least 240px | no empty frames, no icon tiles over titles |
| Bento | Four to six tiles of unequal span (8 and 4 above 4, 4 and 4; or 7 and 5 above 5 and 7), each row 280 to 360px tall, a visual in two tiles or more, and one tile plainly leading | once, for many unlike small things |
| Rows | Three to five rows the full width of the container, 72 to 120px tall, divided by hairlines; the title takes columns 1 to 5 and its line or figure 6 to 12. A head block may instead occupy 1 to 4 with the rows on 5 to 12 | the default for FAQ, index, timeline, price list |
| Table | Full width, four or five rows of 56 to 72px, tabular numerals, the naming column one step heavier | |
| Figures | Three or four real numbers at 60px with labels, parted by vertical hairlines | only supplied figures; by default a figure sits in the sentence it proves |
| Steps | Three or four stages, each a numeral in a real ordered list, a title and a line, with a visual where there is one | only a process the visitor goes through |
| Statement | One sentence across eight to ten columns in two or three lines, from section size up to display size, with an attribution or one action | once a page |
| Band | A change of ground edge to edge, the container inside, holding what the page's job wants there | never an email field by default |
| Form | The fields take six or seven columns next to the head block and two to four facts, with a single primary action | fields 48px tall |
| Rail | A sideways run that passes the container's edge: at least five items of one kind, the next one cut off by the edge, with snap points, scrollable by touch and keyboard | see below |
| Pinned | A visual stays held across six or seven columns as three or four short panels scroll past, each one changing what the visual shows | motion 8 to 10 (so by default), as the page's one pinned chapter; static wherever the pair stacks (below 768) and under reduced motion |
| Switcher | One area with two to five real states behind a segmented control; the first visible without script | click only |
| Index | A dense, scannable list of the page's own items with their facts in columns; 6 to 20 rows, the lead row larger | |
| Schedule | Time against place or day, the current or next slot marked | only times the visitor plans around |
| Offer | The item for sale together with everything needed to buy it then and there: the picture, the options, the price, the action and a single line of terms | often the hero of a buy page |

A product window shown as a section of its own (the head on five columns, a short paragraph on six from column 7, the window beneath taking the rest of the screen) is the app frame in [Sections](sections.md#the-app-frame-software).

A rail is the one region that may scroll sideways, and only as a chosen composition: a long run of like things the visitor browses rather than compares (dates, issues, products, episodes). It is never the phone fallback for a grid or a table, and it carries its cue ([Responsive](responsive.md#hidden-content-needs-a-cue)). By default a page has none.

A theme also has a **range**: three or four notes on the sections its own material can make with no photograph at all (a figure set in the display face, a table drawn with rules, the accent used as a band that holds a form, the product's own surface). A range is a way of treating the compositions above, not a component the page must carry or an order it must follow; its purpose is to let a page alternate pictures with sections that only this material could produce. The themes in [`themes.json`](../data/catalogues/themes.json) each name a signature move; work out a theme's range from its palette, type and signature move.

### Hero postures

Eight postures. Take the posture from the visitor's job, and vary it page to page.

| Posture | Height | Content |
|---|---|---|
| Centred split | fills the screen under the nav | centred in the screen; text on six columns, the visual on the other six |
| Wide split | fills the screen under the nav | text across five columns and a visual across seven, 60 to 75% of the screen tall, free to run off the outer edge |
| Short band | 50 to 60% of the screen | short enough that the first section starts above the fold; for pricing, reference and utility pages |
| Low headline | fills the screen | a tall empty field with the head sitting at its foot; at 1920 the head reaches its largest size before anything else grows |
| Narrow column | fills the screen | a single centred column no wider than 44ch, with a head set larger than usual |
| Full bleed | 92 to 100% of the screen | a photograph or canvas edge to edge, the content placed with room around it on the calmest area, low and to the left or centred, never crammed into a corner |
| Action first | fills the screen under the nav | the action itself is the picture: an email field beside the latest issue, the booking slots, the buy box and its options, set large next to or below a shorter head |
| Content first | fills the screen under the nav | the content itself is the picture: the lineup, the menu, the list of issues or projects, with a small head over it |

Typical fits by the visitor's job: subscribe and waitlist, Action first; book, Full bleed or Action first; visit, Full bleed or Content first; attend, Content first or Low headline, with the date and place as the headline; buy, Action first with the offer; try and sign up, Wide split or Centred split around the product's screen; hire, Content first; join, Centred split or Action first; listen, Action first or Content first.

Centred split and Wide split, text next to a picture, are what generated pages reach for most often; choose them only when the brief's strongest material is that picture.

### Hero types by kind and material

Ten hero types, with their measurements at 1440 and 390.

| Type | Composition at 1440 | At 390 | Needs | Kinds |
|---|---|---|---|---|
| `split` | text on 5 columns; the picture on 6 from column 7, top-aligned with the h1, ending on the right line | text, then the picture, 240px tall or more | a photograph, an interface or an object | service, software |
| `photo` | an edge-to-edge photograph behind everything, with the words across six columns on its quiet, dark side | the photograph cropped to its top, then the words below it on the ground | a strong photograph at least 1920px wide | product, service, gaming |
| `product` | a head row (h1 on columns 1 to 7, lead and buttons on 9 to 12), then the product itself big, nothing on it, down to 24px above the fold; a long product in its widest view, 80% of the container or more | stacked; a render at 86% of the column | an object or a photograph | product and hardware; sometimes software or gaming |
| `collage` | text on 5 columns; a lit frame on 6 from column 7 with the product window cut by its bottom and right | the window alone | an interface | software |
| `word` | an oversized h1 (144px, two lines) across the container; lead and buttons on 6 columns, four facts on 5 from column 8 | 54px on three lines | no strong picture | service, software |
| `film` | one frame on the container lines holding the film's poster, the h1 on a calm, dark part of it | the frame, then the words | a real film, or a strong photograph with a calm dark foot | product, service, software, gaming |
| `statement` | one calm sentence (56px, two lines) over a ground, lead, buttons, four facts | 34px on three lines | no strong picture | service, software |
| `triptych` | h1 at 52 on 3 columns, a collage of three to five pieces on 6 from column 4, one large button on the right line | collage at full width, button full width | an interface or photographs; a product with many outputs | software |
| `centred` | an h1 of 72px on the centre line, then the lead and two buttons, then a lit frame the width of the container showing the product window, which fades out across its lowest 18% | the window without its list column | an interface | software |
| `place` | one still, full-bleed photograph of the place under the nav with nothing on it (480px tall at 1440); under it the h1 on columns 1 to 6 and, from the split line, the sub-line and one button | the photograph first (390 by 292 or more), then the words | the customer's photograph of the place | place, always |

- **By kind:** a `place` always takes the place hero. A physical product is shown whole (`product`, `photo` or `film`), because a split or a type hero cannot show it at 80% of the container. Software leads with its interface. `word` and `statement` are for briefs without a strong photograph or film; with one, the picture leads.
- **No material:** when a product has no photographs, the same hero carries a stand-in that says it is one; when a game has no art files it takes `photo`, with the game's name set large over the quiet side of a picture of its world; a render only when the brief asks for one ([Imagery](imagery.md)).
- **What these carry beyond composition is subject to the house rules.** The pill over the headline, the float card, the rotating word and the collage that changes every 2.8s are taken only when [Copy](copy.md), [Components](components.md) and [Motion](motion.md) allow them (a true, supplied notice; motion 8 to 10 on a tech kind). The composition stands without them.
- **Any of them fails when** it runs taller than the screen, puts the visual above the text on a phone (the place hero excepted), lays words over a busy area of a picture, adds a second float card, uses a slogan as the headline, or puts a caption under the picture. A picture running out to one viewport edge is allowed in the hero, and nowhere else.
- An `editorial` type that set photographs as pills inside a 156px headline is retired: no picture goes inside a headline.

The short form, in order of preference: a scene when the customer supplied one (a single image filling the hero with its subject off to one side, the headline over the calm area, the product coming up from the bottom edge); failing that, an asymmetric split giving the visual half the width or more, or the text above a large view of the product; a centred stack of everything only for a short hero that has no visual.

## Measuring a layout

Use these definitions when reading the structure of a reference or auditing a built page. From a reference take proportion, sequence and density only ([Reading references](reference-analysis.md)).

- **Content column:** the rendered container (centred or max-width, 320px wide or more, area 50,000px² or more) that governs the most page area; it is full-bleed if wider than 97% of the viewport. The gutter is its left padding. **Density** is gutter divided by content width.
- **Column system:** the grid track counts found, weighted by the area they cover; 12 and 16 are the canonical counts, 2 to 24 the range.
- **Section rhythm:** the top and bottom paddings (16 to 400px) of elements wider than 90% of the column and 120px tall or more, clustered within 12%. **Gap ladder:** the gap values, clustered within 8%.
- **Spacing base:** weight every padding, margin and gap (1 to 500px) by how often it is used; drop hairlines and values used fewer than two or three times; a base of 4, 5, 6, 8, 10, 12 or 16 fits when 60% or more of the weighted values are multiples of it (a base of 2 when 80% or more are even); the coarsest base within 0.08 of the best fit wins, since a page on 8s also fits 4. The scale is the sixteen most used on-grid values at most.
- **Z-index layers:** modal 1000 and up, dropdown 100 to 999, sticky 10 to 99, base 9 and under. Two faults: any value over 9999 (excessive), and five or more distinct values packed into a narrow range with a density above 0.3 (a z-index war).

## Other canvases

A fixed canvas is not a page; one line each, and the owner.

- **Banners and social images** ([Brand and collateral](brand-collateral.md)): build at the platform's exact pixel size with no scrolling; critical content in the central 70 to 80%; text and the action 50 to 100px from the edges; top to bottom, the mark or main claim, the supporting message and visual, the action; one action, two typefaces at most, text at 4.5:1 and readable at thumbnail size; nothing falls off the canvas and nothing overlaps; only supplied brand material.
- **Diagrams and explainer boards** ([Diagrams and charts](diagrams-charts.md)) have their own page order, summary cards and panel grid.
- **Film frames** ([Film](video.md)): the framing rules above that concern cropping carry over; the timing rules do not.

## For product UI

App screens are `operate` mode. The marketing rules about mass, gaps and heroes do not apply; these do.

- **The screen is the product, in the chosen palette:** a shell and navigation with a distinct area per job; where there is data, filters sit over what they scope, and charts and tables have clear states. A direction's concept never supplies the organisation of a working screen, so it never reads as a poster or a newspaper.
- **Real app proportions.** The shell fills the viewport; a sidebar of 240 to 280px; fluid content with 24 to 32px page padding, capped around 1440 to 1600; a top bar or page header 56 to 64px tall; the page as long as its content. Never shrink an app into a narrow centred column. An app drawn as a small window on a backdrop stays visibly a window, with desktop proportions inside.
- **Padding by density:** compact panels and sidebars about 16; cards 20 to 24; page edges 24 to 32. Row heights 32 compact, 36 default, 40 to 44 for touch. Navigation is the densest part: rows 32 to 36 with 2 to 4 between, a section label 24 above and 8 below.
- **A compact spacing set is right here:** inside components 4, 8, 12, 16; between blocks 32, 48, 64; page padding 16 by 24. Density tiers that swap the whole range (roomy 24 to 96, standard 16 to 64, dense 8 to 32) suit consoles and dashboards and are not used on a marketing page.
- **Give a dashboard grid rhythm.** Cards of equal width, each holding the same kind of content, read as a template: three or four compact figures above one wide chart, or a wide chart beside a narrow list. The main chart spans two thirds of the width or more.
- **Lead with the fact the user came for,** and move secondary detail to collapsed sections, tabs or a detail view. One primary action per view; more than three secondary actions go behind a menu.
- **Layers** may need more than five values in a large app: use the project's documented scale (for example dropdown 1000, sticky 1100, modal 1200, popover 1300, tooltip 1400), never ad hoc numbers.
- Structure, density and navigation stay predictable from screen to screen. Responsiveness is structural ([Responsive](responsive.md#for-product-ui)).

## Checks

| id | What to verify | How to tell | Fix | Type |
|---|---|---|---|---|
| LAY-01 | One container for nav, sections and footer; content 1280 at 1440; equal edges | Measure the left and right content edges of every section at 1440 (x 80 and 1360) and 390 (x 24 and 366) | One container class string everywhere | machine |
| LAY-02 | The container holds at 1920 by 1080 | Content wider than at 1440 (the cap is 1280, and never over 1312), gutters under 120, a grid that gained a column, or a hero that no longer fits its screen | Cap and centre the container; hold column counts; cap `vw` visuals | machine |
| LAY-03 | Blocks sit on the grid; gap 24 (12 under 640) | A block edge off a column line; two column gaps below the hero | Re-span to columns; one gap | machine |
| LAY-04 | Two text start lines at most | More than two distinct left x positions for text blocks at 1440 | Move blocks to the left line or the split line | machine |
| LAY-05 | Spacing is on the scale | An arbitrary spacing class (`[13px]`), a value that is not a multiple of 4, or more than three 2px nudges | Snap to the nearest step | machine |
| LAY-06 | Groups read as groups | A gap between groups under twice the gap within; uniform spacing with lines added to compensate | Tighten inside, open between; remove the lines | judgement |
| LAY-07 | No crowded head | An h2, h3 or h4 whose space above is less than 0.75 of its space below and at least 12px short of it (a head inside a box under 200px tall is exempt) | At least twice the space above as below | machine |
| LAY-08 | Controls have clearance | Bordered controls under 12px apart; glyphs of borderless controls under 24px apart; overlapping hit areas | Open the gap | machine |
| LAY-09 | Section owns ground and block padding; container owns width only | A ground or `padding` shorthand on the inner container; a ground on a wrapper | Move them to the section | machine |
| LAY-10 | Section height follows content | A section over two screens (1,800px at 1440 by 900), or under 360px of content standing alone (the close aside) | Split or merge | machine |
| LAY-11 | No thin section | Below the hero, a body that is not a statement and whose widest row spans under three quarters of the container (the machine threshold; the target is ten of twelve columns); or a body without mass: neither a visual 360px tall, three items side by side, a list or table of three rows, nor a statement at section size | Widen to ten columns, add the visual, set a statement, or merge | machine |
| LAY-12 | Something on every screen is its reason | Scrolling 1440 by 900 a screen at a time, a screen with only a heading and a line | Bigger visual, a statement, or a merge | judgement |
| LAY-13 | Section gaps | Under 96 between sections on one ground at 1440 (64 from content to a ground change), or every gap the same | 96, 128 or 160, two values at least | machine |
| LAY-14 | Separation | A rule, border or shadow between sections with a gap; a band inside a section (a box of 80% width or more with its own ground holding the heading); every seam parted the same way | Space or a full-width ground change | judgement |
| LAY-15 | Rhythm | Neighbours share a composition; a card layout more than twice; more than two visual sections before a calm one; under three compositions on a landing page | Recompose one of them | judgement |
| LAY-16 | No three equal cards as structure | Three equal columns of icon-over-title tiles; a last row with one orphan; unequal card heights in a row | Vary widths, lead with one, or rows; change the count | judgement |
| LAY-17 | Alignment | More centred heading groups than left-aligned; a centred block over three lines or wider than half the container | Left-align | machine |
| LAY-18 | Splits | More than two; sides alternating; text on the right (left-to-right pages) | Text left, picture right, twice at most | machine |
| LAY-19 | Split balance | Text and visual centres more than 60px apart, or a column more than a fifth empty | Shorten the visual or top-align under a shared head | machine |
| LAY-20 | Card rows align | Titles, prices or buttons at different y across cards of one row | Fixed slots; buttons at the bottom | machine |
| LAY-21 | Hero unit | A hero sized in `vh` or `dvh` | `min-height: 100svh` | machine |
| LAY-22 | The fold | At the browser folds (1512 by 800, 1440 by 760, 1280 by 680; 390 by 664, where the visual need only begin), headline, sub-line, action and the visual's point not all visible; the nav and anything above it over 104px; a hero visual of fixed height over what a 760px viewport leaves | Size the visual by the height; step the headline down, shorten the sub-line, trim padding | machine |
| LAY-23 | The hero is one screen | At 1440 by 900 the following section begins higher than y 760 or lower than y 900 (except a banner-height hero or a full-bleed picture hero) | Fill with visual or type; trim | machine |
| LAY-24 | Hero centring | Space under the content outside 1.0 to 1.5 times the space above it, for a centred posture | Re-centre | machine |
| LAY-25 | No dead band | At 1440 by 900, more than 160px of empty space from the hero's lowest content down to the fold | Grow the visual or the head; never add copy | machine |
| LAY-26 | Hero visual size and place | Under six columns or under 60% of the screen height (a portrait object: four or five columns, 75%); centre over 60px from the text's; more than one empty column from the text; a product under 80% of its frame | Enlarge; bring beside the text | machine |
| LAY-27 | Not one centred axis | Headline, sub-line, action and mark all centred on one line in a full-height hero | Two centred elements at most; break one alignment | judgement |
| LAY-28 | The visual and the fold | A card or window edge sliced by the fold, or 1 to 95px of a box under it | End whole 24px above the foot, or bleed through 96px or more | machine |
| LAY-29 | Hero text budget | More than two text blocks before the actions; over about 80 words in any 900px window at 1440 | Headline, one sentence, actions ([Copy](copy.md)) | machine |
| LAY-30 | Density matches the dial | Section gap, card padding or word count off the tier | Move the three together | judgement |
| LAY-31 | Layers | A z-index outside 10, 20, 30, 40, 50 (and `-z-10` for decoration) | Use the scale; fix the stacking context | machine |
| LAY-32 | Fixed and sticky | Anything fixed besides the nav; two elements stuck at `top: 0`; no `scroll-padding-top` equal to the nav height; with ScrollSmoother, the nav inside its wrapper, a pin made with `position: sticky`, or an anchor that lands under the nav | Remove; offset the second; set the padding; move the nav out of the wrapper and pin by ScrollTrigger | machine |
| LAY-33 | DOM order is visual order | `order`, `flex-direction: *-reverse` or grid placement that moves content out of DOM order | Reorder the markup | machine |
| LAY-34 | Page invariants | More than one container width, column gap below the hero, primary button style or radius per nesting level | One of each | machine |
| LAY-35 | Section count | Landing outside six to nine, pricing outside four to six, waitlist outside two to four | Merge or split | machine |
| LAY-36 | The squint test | Blurred, the primary, the secondary and the groups cannot be told apart in order | Raise the contrast of scale and space | judgement |

The root overflow, grid-track and reorder checks at other widths are in [Responsive](responsive.md#checks).

## Other approaches

- **Container.** House: content 1280, gutters 80, 32, 24, held at 1920. Other approaches: 1312 inside a 1440 container with 64px gutters; `max-w-6xl` or `max-w-7xl` with 16 to 32px padding; a 1200 to 1280 column. A 1200 column is right on a `place`.
- **Gutter between 768 and 1440.** House: 32 from 640, 80 from 1280; the step waits for 1280 because a multi-column layout at 1024 needs the width more than the margin. Other approaches: 48 on tablets; 24 under 960.
- **Grid gap.** House: 24, 12 under 640. Another approach: 32, right for a roomy direction at density 1 to 3.
- **Spacing scale.** House: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 with 160 and 192; Tailwind's in-between steps inside a component only. Other approaches: scales that add 20, 40 and 80, or 40 and 144; one that forbids anything between its tokens, and one that allows any multiple of 4.
- **Density.** House: the dial moves section gap, card padding and words. Another approach: swap the whole spacing range per tier, right for app screens.
- **Section gap.** House: 128 (96, 128, 160), carried as half the gap of padding on each side of every section so sections stay movable. Other approaches: 120, 144 and 176; 80 to 128; 96; 120 above and 72 below every section, which belongs to a paged page.
- **Section height.** House: content decides, and one band under 360px a page, the close. Other approaches: exactly one or two screens, right for a paged direction at variance 8 to 10 or in `experience` mode; short bands allowed twice a page.
- **Vertical placement.** House: body sections are as tall as their content, so nothing is centred in them; the hero centres its content a little high. Another approach: never centre vertically, which holds on a paged page.
- **Separation.** House: space or ground, never a rule plus a gap, and not every seam parted the same way. Another approach: a hairline where space alone fails, right on a dense document page.
- **Alignment.** House: left, centred only for a hero or close of three lines or fewer. Another approach: centred and symmetric at variance 1 to 3, which stands at that setting.
- **Splits.** House: text left, never alternating, twice a page, one split line for the page. Other approaches: the zig-zag, or one mirrored split, both overruled; a new ratio per split, right on a page made only of splits.
- **Split alignment.** House: centred on each other within 60px; top-aligned when the head sits above the grid.
- **Three cards and bento.** House: three cards never as a reflex; one bento on every new page (D4), carrying the product's material and Devault's assets. Other approaches: a bento only when the pattern or brief selects it (the earlier house default); a bento as the cure for three cards, which only swaps one habit for another.
- **Hero height.** House: `min-height: 100svh`, with a phone hero collapsing to content height only when it has no visual. Other approaches: phone heroes that always collapse to content height; `dvh`, right for sheets and app shells.
- **Hero composition.** House: from the job and the material. Other approaches: a centred 680px column, right with no visual or at variance 1 to 3; the eight postures; a scene or an asymmetric split. A film rule against a held left-aligned headline beside media does not apply to a page.
- **Hero top spacing.** House: a result of centring, with a floor of 48 under the nav; 96 to 128 applies to a stacked hero with no visual.
- **Hero visual and the edge.** House: it may run off the outer edge, and sits 48px to one empty column (133px) from the text. Other approaches: no one-sided bleed anywhere, which holds outside the hero; 48 to 120px from the text.
- **The fold and the visual.** House: a clear bleed past the bottom edge is allowed, a sliced box edge is not. Other approaches: let the product view run past the bottom edge to invite the scroll; forbid any visual cut by the fold.
- **A sideways rail.** House: a chosen composition for browsing a long run, never a fallback. Another approach: no swipe rows at all.
- **Z-index.** House: 10, 20, 30, 40, 50. Other approaches: eight levels from 1 to 600; 0, 10, 20, 40, 100, 1000; named values from 1000 to 1400. Larger scales are right in an existing app that has one.
- **Fixed elements.** House: the nav only. Other approaches: a sticky action bar on a Product walkthrough page; a phone action bar on a `place`. Both are right when the direction names them.
- **Figures and steps as sections.** House: only for supplied figures and real processes. Another approach: list them as ordinary compositions.
