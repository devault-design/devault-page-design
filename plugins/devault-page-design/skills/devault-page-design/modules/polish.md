# Polish

> The small details that separate a finished page from an assembled one: the surface stance (one radius preset, concentric corners, ring against border against shadow, image outlines), optical alignment, how text wraps, breaks and truncates, numerals, the browser surfaces nobody drew (selection, caret, scrollbar, focus ring, underline) and the last pass before review. Hold the Essentials in mind while building (step 5); read the whole module at step 7 and in the polish mode. It leaves the type scale, leading and tracking to [Typography](typography.md), palette and contrast to [Colour](color.md), glass, glow, grain and texture to [Imagery](imagery.md), component anatomy and the state table to [Components](components.md), what hover, focus and press do to [Interaction](interaction.md), timing to [Motion](motion.md) and [Motion recipes](motion-recipes.md), overflow by breakpoint and right-to-left layout to [Responsive](responsive.md), the polish mode's procedure to [Modes](modes.md) and the cross-cutting catalogue of checks to [Checks](checks.md).

## Contents

- [Essentials](#essentials)
- [Where polish sits](#where-polish-sits)
- [Radius](#radius)
- [Concentric corners](#concentric-corners)
- [Edges: ground, ring, border and shadow](#edges-ground-ring-border-and-shadow)
- [Images, frames and cut edges](#images-frames-and-cut-edges)
- [Optical alignment](#optical-alignment)
- [Wrapping, breaking and truncating](#wrapping-breaking-and-truncating)
- [Numerals](#numerals)
- [Browser surfaces](#browser-surfaces)
- [When a transition will not settle](#when-a-transition-will-not-settle)
- [Details that fail silently](#details-that-fail-silently)
- [The last pass](#the-last-pass)
- [For product UI](#for-product-ui)
- [Checks](#checks) · [Other approaches](#other-approaches)

## Essentials

1. **Polish comes last.** A broken control, a floor failure or a missing state outranks every detail here. Fix those, then bring the whole page to one bar instead of perfecting a corner.
2. **One surface stance a page:** one radius preset (`soft`, 8 / 12 / 16 for control / card / frame, unless the direction says otherwise), one elevation style, three levels (flat, resting, floating). Two stances read as two templates.
3. **Nested corners are concentric:** inner radius = outer radius minus the padding between them, when that padding is 24px or less, never under 4px. The same radius on parent and child is the commonest detail that looks "off".
4. **A resting surface is a ground step or a 1px ring** in `border` (`foreground` at 8%), with a `0 1px 2px` lift at 5% at most. Floating layers (menus, dialogs) take `0 8px 24px` at 6% plus the ring. Never a hairline under a wide soft shadow on a resting surface.
5. **Shadows are neutral and physical:** an offset and a soft blur. No coloured, zero-offset or hard-offset shadow unless the direction names it as its material.
6. **On dark, no drop shadow:** each level is 3% lighter than the one below and carries a white ring at 8%. A raised surface is never darker than its ground, in either theme.
7. **A ring drawn with `box-shadow` keeps `border: 1px solid transparent` under it,** because forced-colours mode removes every shadow.
8. **Content images take a 1px outline, offset -1px, in pure black at 10%** (pure white at 10% on dark). Never a tinted neutral or `primary`: the tint shows as a dirty fringe. Not on logos, cut-outs or full-bleed pictures.
9. **No card in a card, no coloured stripe on one side, and border width never changes between states.** State moves colour, outline or shadow.
10. **Align by eye where geometry lies:** 2px less padding on a button's icon side, a play triangle 2px toward its point, asymmetric glyphs fixed in the SVG. Judge the render at every size the control ships.
11. **Headings take `text-wrap: balance`, body copy `text-wrap: pretty`.** Never `balance` on a paragraph. No heading ends on a stub and no paragraph on one word, at 390 or 1280.
12. **Long strings must not escape:** `min-width: 0` on flex and grid text columns, `overflow-wrap: anywhere` on emails, URLs and IDs, `shrink-0` on icons, avatars and badges, `white-space: nowrap` on button and badge labels. Never `word-break: break-all`.
13. **Truncate per field and give a way back.** Never truncate a number, a price or a date.
14. **Figures that change or are compared take `tabular-nums`:** prices across plans, counters, table columns. Figures in prose stay proportional.
15. **Theme the browser's own surfaces from the tokens:** `::selection`, `caret-color`, `accent-color`, `scrollbar-color`, `color-scheme`, underline offset and thickness, the focus ring. Browser defaults belong to no design, and they are the detail most often skipped.
16. **Text in a filled box keeps max(8px, 0.5em) from the sides and max(4px, 0.3em) from top and bottom;** running text keeps the 24px gutter from a phone's edge.
17. **Blur has two jobs:** softening the page behind a dialog, and 2px for 200ms to mask a crossfade that will not settle. It is never decoration.
18. **Correct optically only after looking at the render,** and add depth only where it clarifies state or hierarchy.
19. **Polish refines; it never redesigns.** Keep the page's identity, content and behaviour. A page with no findings is left alone, and saying so is a valid result.

## Where polish sits

- **Who decides.** The floor, then the brief, the brand kit and an existing project's conventions. Apart from legibility and the forced-colours edge, every rule in this module is a default that yields to them, and to a direction that names another material.
- **Order of repair.** (1) Broken or blocked actions, misleading state, anything that breaks the floor. (2) Missing states: loading, empty, error, success, disabled. (3) Drift from the direction's system: hierarchy, layout at each width, tokens. (4) Visual and motion inconsistency. (5) Clean-up of what the pass itself left behind. A polish finding never outranks a broken interaction.
- **One bar for the whole page.** Do not perfect one corner while the rest sits below it. Match the neighbours: the same word for the same thing in the nav, the hero and the close; the same disclosure and feedback behaviour in every section; the primary action and the current state obvious without flattening everything to one weight; arrival, change, empty and recovery paths that connect instead of reading as separate screens. In a product that also means the same routing, save behaviour and optimistic or pessimistic updates as the neighbouring features.
- **Values are exact.** `cubic-bezier(0.22, 1, 0.36, 1)` is not "an ease-out" and 0.97 is not 0.95; a house number is used as written, and a value outside its range is a finding. Two things are starting points judged by eye: optical nudges and the cut-off for concentric corners.
- **A convention is not a finding.** In an existing project keep its component library, tokens and density, and match its motion language where this module gives no value. A deliberate, consistent choice (a style with no shadows at all) is a preference. The same detail done two ways in one project is a finding.
- **One style across the page,** and across the pages of a site the page belongs to. Shadows, blur and radius all follow the direction's style: a soft-cornered page does not carry one hard-offset shadow, and a flat page does not grow one glass panel. Cards, sheets and dialogs draw from one elevation scale; a shadow value used once is a stray.
- **Depth only where it clarifies state or hierarchy.** A shadow that marks nothing is decoration.
- **Optical corrections come after the render, never before.** They answer what is seen, and they are few: at most three off-scale nudges a page, each the 2px step.
- **The last fifth.** The distance between a page that works and one that feels inevitable is in refinement: the curve on a transition, the offset in a stagger, the small secondary motion that makes a change feel physical. Do not ship the first version that works.
- **The direction states the stance.** Four to six lines, written before code and checked here: rule weight and where rules run; the radius preset; the depth stance (flat, ring, lift); which grounds a page may use and how many (three at most); how photographs are framed, cropped and meet the type; the texture budget, if any ([Imagery](imagery.md)). [Direction](direction.md) owns the statement; polish is the check that the page kept it.

## Radius

One preset a page, by role:

| Preset | Control | Card | Frame | Use |
|---|---|---|---|---|
| `soft` (default) | 8 | 12 | 16 | Most pages |
| `sharp` | 4 | 6 | 8 | Developer and finance tools |
| `round` | 12 | 16 | 24 | Consumer apps |
| `square` | 0 | 0 | 2 | Places and print directions (square photographs and cards, 2px buttons) |

Control is buttons, inputs and menu items; card is cards, panels and menus; frame is media frames, large panels and dialogs.

- **Radius follows size, never one value on everything.** One rounded corner on most elements regardless of hierarchy reads as generated. A page carries three or four distinct radii plus full; not one, and not sixteen.
- **Full radius only for tags, switches and avatars.** Pills on every control belong to the `round` preset or to a brand that pills, and then every button is a pill. A pill radius on cards, panels or images, or across five or more selectors other than controls, tags and badges, is a finding.
- **Scale values only.** Radii come from Tailwind's steps: 2, 4, 6, 8, 12, 16, 24, 32 and full. In v4 these are `rounded-xs`, `-sm`, `-md`, `-lg`, `-xl`, `-2xl`, `-3xl`, `-4xl` and `-full`; v3 names the same values `rounded-sm` (2), `rounded` (4), `-md`, `-lg`, `-xl`, `-2xl`, `-3xl`. Check which version the project runs before writing `rounded-sm`.
- **Small parts:** a keycap, tag or small button takes 4 to 6; a row, input or button 8 to 10; a card 12 to 16; a panel or window 14 to 20. On the `soft` preset those snap to 4 or 6, 8, 12 and 16.
- **Images:** `border-radius: min(1vw, <card radius>)`, so a small picture is never rounder than a large card. A software window in a stand-in takes one radius (12 to 20, snapped) with a 1px line.
- **A project with one radius variable.** shadcn-style themes carry `--radius` (0.5rem by default, 0 for a sharp look, 1rem for a rounded one) and derive `rounded-lg` as `var(--radius)`, `md` as 2px less and `sm` as 4px less. Follow it there, and still make nested corners concentric.
- **Reading a page's radii.** Cluster the computed values within 2px, counting a shorthand by its largest corner, and label them: 2 or less is xs, to 5 sm, to 10 md, to 16 lg, to 24 xl, over 24 full. More than four clusters besides full means the preset was not held.

Other radius scales met in projects and references:

| Scale | Control | Card | Panel or frame | Note |
|---|---|---|---|---|
| House | 8 | 12 | 16 | `soft`; three other presets above |
| A preset scale with rounder frames | 8 | 12 (panels) | 20 (cards and frames) | Presets of 4, 6 and 8 (sharp), 8, 12 and 20 (soft), 10, 16 and 24 (round); a place takes 0, 0 and 2 with 2px buttons |
| A scale by part | 8 to 10 | 12 to 16 | 14 to 20 | Tag, keycap and small button 4 to 6; not everything is a pill |
| A restrained scale | | 12 to 16 | | Pills for small controls only |
| Radius as a theme's material | by theme | by theme | by theme | 0 for print and technical themes, 18 to 28 for soft ones; 8 in a modern-minimal register; 12 for cards and 8 for inputs in a playful one |
| A diagram tool's chrome | 0.5rem | | 1rem | 0.2rem for a precise look and 0.35rem panels in its squared drawing look; pill 999px. Paired with spacing of 0.25, 0.5, 0.75, 1 and 1.5rem (2rem for the page), panel padding 1.25 to 1.5rem and 0.5 to 0.75rem in compact blocks |
| Tailwind primitives | | | | 0, 2, 4, 6, 8, 12, 16, 24, full |

## Concentric corners

One radius per nesting level. Where one rounded surface sits inside another with a visible, even inset, the two curves share a centre:

```
inner radius = outer radius - padding          (the same rule outward: outer = inner + padding + border width)
```

- **When it applies:** the inset is 24px or less and even on all sides. Past 24px of padding, or where the padding is deliberately uneven, the layers read as separate surfaces and each keeps its own radius token.
- **Floor:** never under 4px, so an inner part never turns sharp inside a soft parent. The one exception is the `square` preset, whose parents are themselves 0 to 2px: there the inner part stays square.
- **Snap down** to a scale step, never up: an inner corner rounder than concentric bulges into the padding.
- **Count the border.** A 1px border on the outer surface is part of the inset.
- **Choose the direction that keeps both on the preset.** With an 8px control inside a card padded 8px, grow the outer to 16 (a frame) instead of shrinking the control to 4.

| Outer | Padding | Inner | Note |
|---|---|---|---|
| 16 | 8 | 8 | `rounded-2xl p-2` around `rounded-lg` |
| 20 | 8 | 12 | The outward form: 12 + 8 |
| 12 | 8 | 4 | |
| 16 | 12 | 4 | |
| 12 | 16 | 4 | The floor |
| any | 32 | own token | Separate surfaces |

```tsx
// Concentric: 16 outside, 8 of padding, so 8 inside
<figure className="rounded-2xl p-2 ring-1 ring-border">
  <img className="rounded-lg" src={shot.src} alt={shot.alt} />
</figure>

// Pinched: 12 on both, so the inner corner looks tighter than the outer one
<figure className="rounded-xl p-2 ring-1 ring-border">
  <img className="rounded-xl" src={shot.src} alt={shot.alt} />
</figure>
```

To check a page, walk every nested frame: read the parent's radius and padding, then set the child to the matching token. In a design file the same walk sets the child's radius variable.

## Edges: ground, ring, border and shadow

### The surface ladder

Reach for the lowest rung that does the job, and use different rungs at different seams. Using the same rung at every seam is what makes a page look templated.

1. **Space.** Nothing drawn.
2. **A hairline:** 1px in `border`.
3. **A tinted well:** `muted`, no border.
4. **A card:** a ring or a shadow, never both, kept for content that is independently interactive or different in kind ([Components](components.md) says when a card is right).

Never a card inside a card, a bordered box inside a well, or stark white cards on a visibly tinted page. Sibling items in a row part with a top or vertical hairline, with no leading padding on the first and none trailing on the last.

A page speaks one divider language and varies its weight and placement from seam to seam: a hairline rule (0.5 to 1px, inset or full-bleed), an ornament (a fleuron, a dot, a mark), negative space, a block of another ground (the change of ground is the edge), or a double rule. Sections part by space or by ground, never by a rule plus a gap ([Layout](layout.md)); ornaments and double rules belong to an editorial direction that names them.

### Elevation: one style, three levels

| Level | For | Light theme | Dark theme |
|---|---|---|---|
| Flat | Sections, wells, most content | The ground alone (`background`, `muted`) | The same |
| Resting | Cards, linked cards, panels | A ground step, or a 1px ring in `border` (`foreground` at 8%; 6 to 10%), with a `0 1px 2px` lift at 5% at most | A step 3% lighter than its ground and the ring (white at 8%); no drop shadow |
| Floating | Menus, popovers, dialogs, sheets | `0 8px 24px` at 6% (6 to 8%) plus the ring | The next lighter step and the ring; no drop shadow |

```css
/* Theme level. A section uses the utilities and never writes a shadow value. */
:root {
  --shadow-resting: 0 1px 2px color-mix(in oklab, var(--color-foreground) 5%, transparent);
  --shadow-floating: 0 8px 24px color-mix(in oklab, var(--color-foreground) 6%, transparent);
}
.card {
  border: 1px solid transparent;   /* forced-colours mode drops box-shadow and paints this border */
  box-shadow: 0 0 0 1px var(--color-border), var(--shadow-resting);
}
```

In Tailwind v4 a resting card is `border border-transparent ring-1 ring-border shadow-xs` (v4's `shadow-xs` is `0 1px 2px` at 5%). The floating value has no default utility: declare `--shadow-floating` in the theme (with `@theme inline`, because it refers to a colour token) and use `shadow-floating`. Inside the product the theme supplies both ([Kit](kit.md)).

- **Why a ring.** A solid border is a fixed colour that sits wrong on any ground but the one it was mixed for; a transparent ring reads as a hairline on every ground, and it is also the first layer of a shadow. It serves both the wish for hairlines and the wish for layered shadows.
- **Forced colours.** That mode removes every `box-shadow`, rings included. `border: 1px solid transparent` under the ring keeps the box the same size and is the edge the mode paints.
- **Declare elevation once per surface: an edge or a shadow.** A 1px hairline under a wide soft shadow (24px of blur or more) on a resting card is the ghost card, and a row of three or more of them is the mark of a default. Floating layers are the one place the ring and the wide shadow meet.
- **Flat first.** On a page, depth is weight and scale before it is shadow: what is larger and heavier reads as nearer. Cards rest on a ground step or a hairline (material contrast, a hairline, at most a subtle inset light), with no shadow by default. Try a hairline before a shadow. Shadows are for floating controls, temporary panels and the lift of a focused or dragged thing.
- **Borders that stay borders:** dividers, separators, table cells, selected states and form fields. A field's edge needs 3:1 against its ground, which a hairline never has, so it takes a stronger neutral than `border` ([Components](components.md)).
- **A shadow has an offset and a soft blur.** A zero-offset coloured halo is decoration, not depth ([Imagery](imagery.md) owns glow). A zero-blur offset block is a costume outside a direction that chose it.
- **Neutral means the ground's own hue at low chroma.** A shadow whose colour passes about 12% saturation reads as coloured. Whether shadows are neutral or brand-tinted is one of the most legible differences between a stock look and a designed one, so a tinted shadow is a signature: it appears only when the direction names it, with an offset and a blur. The zero-offset, wide-blur coloured glow stays a mark of generated design either way ([Tells](tells.md)).
- **Bigger surfaces read thicker.** A dialog takes a deeper shadow than a menu, and a menu more than a chip. A floating layer over busy or text content may sit at the top of its range (8%); over a plain ground, the bottom (6%).
- **Weighing a shadow.** Weight = the length of the offset (the hypotenuse of x and y) plus the blur, and the widest layer speaks for a layered shadow. Zero is none, to 3 xs, to 8 sm, to 16 md, to 32 lg, over 32 xl. The house resting lift weighs 3 and the floating shadow 32; anything heavier is off the scale. To read an existing page, sort its outer shadows by weight, treat a value within a quarter (plus 1) of the previous level as the same level, let the most-used raw value stand for each level, and name the levels xs, sm, md, lg, xl, 2xl, 3xl. Report the number of levels, the redundancy (raw values over levels) and how many shadows are layered, coloured or inset. Mature systems carry five or six levels; a page needs two.
- **Hover on a linked card** may deepen the ring one step (for example 8% to 12%) over 150ms, transitioning `box-shadow` only. That is one of the hover signals [Interaction](interaction.md) allows, not an addition to another.

### Dark grounds

- **Shadows off.** A drop shadow on a dark ground reads as glow. Elevation is the lightness ladder (3% per level) or an inset ring: `box-shadow: inset 0 0 0 1px var(--color-border)`.
- **Cards are lighter than their ground, always.** A card darker than what it sits on reads as a hole. The same holds on light themes: a raised surface is never darker than its canvas.
- **The ring** is white at 8% at rest, 13% on hover.
- **A top highlight gives depth without glow:** `inset 0 1px 0` in white at 5 to 7% on a card, up to 12% on a dark button or an active row.
- **One exception:** an object or window that floats over a picture may keep a soft neutral shadow, since what it must stand apart from is the picture, not the ground.
- Glow, bloom and halos are a direction's declared light or they are absent ([Imagery](imagery.md)).

### Borders

- **1px, the same width in every state.** State moves `background-color`, `border-color`, `outline` or `box-shadow`. Never transition `border-width`, `padding` or `height`, and never animate the focus ring.
- **No coloured stripe on one side** of a card, callout or list item (`border-left` or `border-right` above 1px in a colour). A card's border goes all the way round or is absent.
- **A divider between rows is a rule, not a card border:** a hairline between siblings, not a one-side stroke on a box. In a design file draw it as a 1px rectangle filled with the border token.

### What a declared direction may loosen

The defaults above yield to a direction that names its material. Four registers show how far each may go; every line still passes the house rows on effects, emphasis and captions ([Imagery](imagery.md), [Typography](typography.md)).

| Register | Allowed in surfaces | Still refused |
|---|---|---|
| Atmospheric (dark, canvas-led; tech kinds) | No more than two still radial blooms fixed to the body, each covering 20 to 30% of the canvas; the nav as a pill on a backdrop blur over the canvas (the page's one glass licence); a centred hero; pill controls with a `primary` fill; cards raised by lightness step instead of hairlines; display type up to 6rem | Coloured glow shadows, a spotlight behind the hero, mesh gradients, glass panels or cards, gradient text, a third hue, light sections in a dark page |
| Editorial | Rules, hairline and double; fleurons and drop caps; italics within the body text; uneven column splits such as 2:5 or 3:7; photographs all in the direction's single treatment with factual captions; headlines set flush to an edge; one `<mark>` band sitting behind the x-height | Gradient-filled pills, a centred-everything hero, glass, pure black or white |
| Modern-minimal | Pill-shaped controls: an ink-filled primary next to an outlined secondary; a pure white ground and zero-chroma neutrals; a very subtle border and an 8px radius; large, tight-set display type | An italic serif body, hairlines everywhere, ornament, overshoot, gradient text, glass, a monospace label voice |
| Playful | Offset drop shadows with a soft blur; cards that lift on hover; a hard offset shadow where the direction declares it as material; one moment for a character; an emoji within a sentence, never as an icon or decoration | Saturated pinks and violets without a declared colour strategy, bounce outside the declared moments, glass, gradient text, sticker pills on everything |

## Images, frames and cut edges

- **Outline content images.** A picture's edge dissolves into any ground of similar tone; a 1px line just inside it restores the edge without a frame.

```css
/* Set once in the theme; a section never writes this colour. */
:root { --picture-edge: oklch(0% 0 0 / 10%); }   /* dark theme: oklch(100% 0 0 / 10%) */
.framed-picture { outline-offset: -1px; outline: 1px solid var(--picture-edge); }
```

- **Pure black or pure white, at 10%.** Never a palette near-black (`#111827`), a tinted neutral (`outline-slate-*`, `outline-zinc-*`, `outline-neutral-*`) or `primary`: a tinted line picks up the surface colour and reads as dirt on the picture's edge. In a project that writes utilities directly this is `outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10`. This is the one colour on a page that is deliberately not a token, which is why it lives in the theme (or in the kit's media component) and not in a section.
- **`outline`, not `border`.** An outline adds nothing to the image's size, and with a -1px offset it lies just within the edge and follows its rounded corners.
- **Skip it** on transparent artwork (logos, illustrations, cut-outs) and on full-bleed pictures, which have no edge to restore.
- **The frame is the direction's:** its radius, the outline, its texture, if any. A border is never combined with a wide shadow.

### Content cut by a frame

A product stand-in or interface fragment shown inside a panel is usually larger than the panel. How it is cut decides whether it reads as a picture or as a mistake.

- **Each edge either stands 24px clear of the panel or is cut by at least 24px** (16px a side on a phone). An element that stops 6px short of the edge looks misplaced; one cut by 6px looks clipped by accident.
- **A cut never slices text.** Where an edge cuts through content, dissolve the last 64px into the ground (40px on a short panel).
- **A fade never hides what matters.** It falls only on context: rows under the one that changes, the input box of a chat, paragraphs further down, the final rows of a list. The thing the panel is about sits above the fade. Move the subject up, start the fragment lower or shorten the fade.
- **A fade only where an edge cuts.** A side that keeps its 24px of ground takes none.
- **Measure at 1440, 1024, 768 and 390.** On a phone the fragment sits 16px in on both sides and is cut only at the bottom.
- **A panel that cuts its content draws a 1px inner edge over both** the ground and the fragment, so the cut reads as the panel's edge. Where the fragment sits on a busy ground, calm the ground under it with a soft vignette; on a lit or animated ground use that effect's own calm setting instead, never both.
- **An inset panel follows the concentric rule:** an even 8px margin, radius = card radius minus the margin (a 20px card with an 8px margin gives 12; on that scale never under 6).
- **A fixed-height box never cuts its last row mid-glyph at a hard edge.** Show the scrollbar or end in a fade mask, and make sure the overflow is intended.

### Chrome over pictures and film

- **Where content scrolls under floating chrome,** a short fade or blur mask at the meeting edge reads better than a hard 1px line, and it appears only where the chrome actually overlaps content. The house navigation is opaque with a hairline, so this applies to scrolling boxes inside the page and to the one translucent layer a tech direction may declare ([Imagery](imagery.md)).
- **A scroll-scrubbed film page** (a tech kind at motion 8 to 10, from supplied clips; see [Scroll and 3D](scroll-3d.md)) is where that licence is usually spent. Its usual chrome: pills throughout (nav, tags and buttons at 999px), a frosted nav (backdrop blur 10px over white at 55%), route labels on a 6px blur, a 3px scrollbar, a 24 by 28px rounded brand mark, a text-shadow in the ground colour under the title for legibility over the film, and a scrim under the copy `min(58vw, 780px)` wide from the left.

## Optical alignment

Geometry centres boxes; the eye centres ink. Where the two disagree, correct by eye, in the smallest step, after looking at the render.

- **A button with text and an icon:** start the icon side 2px less than the text side, then judge. Equal padding pushes the icon visually outward.

```css
.button.has-trailing-icon { padding-inline: 16px 14px; }   /* 2px less on the icon side */
```

```tsx
<button className="flex items-center gap-2 ps-4 pe-3.5">
  <span>{content.label}</span>
  <Icon name="arrow-right" />
</button>
```

- **A play triangle** sits left of its own visual centre: `transform: translateX(2px)` on the glyph. Physical on purpose, because playback icons never mirror in right-to-left layouts.
- **Asymmetric glyphs** (stars, arrows, carets) carry uneven weight. Fix the `viewBox` or the path in the SVG so no component needs an offset; where the asset cannot change, nudge its wrapper by 1px (`translate-x-px`).
- **Centred capitals are not a centred word.** Most of a mixed-case label sits in the x-height, whose centre is below the centre of the capitals, so a label can be exactly centred and still look low. Look at real labels at each size the control comes in.
- **Trim the text box in tight containers.** Fonts reserve room above and below the letters, which drops text low inside buttons and badges. `text-box: trim-both cap alphabetic` removes it, as a progressive enhancement (Chromium 133 and later, Safari 18.2 and later, not Firefox, which keeps the default leading).
  - Apply it to the label itself, not the flex container: inside an `inline-flex` button the text becomes an anonymous flex item that trim set on the button cannot reach, so put the label in a `display: block` `<span>` and trim the span.
  - `text-box` takes the edges to trim (`trim-both`, `trim-start`, `trim-end`) and where, start edge then end edge. `cap` is the cap height, `alphabetic` the baseline, `text` the font's own edge with room for descenders. `cap`, `ex` and `alphabetic` need a second value: `trim-start cap` is dropped, `trim-start cap text` is not.
  - Three uses: a badge `trim-both cap alphabetic`; a heading's top only `trim-start cap text`; a label's bottom only `trim-end text alphabetic`.
  - So that a fallback face trims like the web font, give the fallback's `@font-face` a `size-adjust` equal to the web font's cap height divided by the fallback's (each per em). The ascent, descent and line-gap overrides affect only space that trim removes anyway.
- **Text is never cramped in its box.** In a filled or side-bordered box larger than 100 by 30px, text keeps at least max(8px, 0.5em) from the sides and max(4px, 0.3em) from top and bottom (the em parts capped at 24px and 12px). Running text never comes within 8px of a phone's edge: the gutter is 24px (16px is the least that fixes it).
- **A row of unequal heights** centres its items (`align-items: center`) until text can wrap to three lines; then it aligns to the top, or an avatar beside a three-line name looks adrift.

## Wrapping, breaking and truncating

### Line breaks

- **Headings and short centred blocks: `text-wrap: balance`** (`text-balance`). It evens the lines. Chromium ignores it past six lines, and it is never set on a paragraph.
- **Body copy: `text-wrap: pretty`** (`text-pretty`). It brings a word down to keep a lone word company on the last line; it does not try to fill that line, and a last line of two words is fine. Safe on any paragraph, long-form included.
- **Both are progressive:** a browser that ignores them keeps its default wrap.
- **The target:** no paragraph leaves one word on its last line and no heading of two or three lines ends on a stub, at 390 and at 1280. In a column too narrow for either property to do any good, rewrite the copy or make the column wider.
- **Only break a heading by hand where one phrase ends and the next begins,** and test the break at every width where the heading appears: a forced break that falls mid-line on a phone does more harm than the browser's own wrap.
- **A deliberately uneven break can say something:** a headline ending on one heavy word, a line set like a poster, a pull quote. Do it on purpose (a hard break, or a wrap set on that element), keep it rare, and say which breaks are intended so a later pass does not "fix" them.

### Long strings

| What escapes | Cause | Fix |
|---|---|---|
| Text overflows its box instead of wrapping | Flex and grid children default to `min-width: auto` | Give the text column `min-width: 0` (a grid track `minmax(0, 1fr)`) |
| An email, URL or ID runs past the edge | No break opportunity in the string | `overflow-wrap: anywhere` on that element (Tailwind 4.1 `wrap-anywhere`) |
| A long word in running text escapes | The same | `overflow-wrap: break-word` (the older `word-wrap` is the same property), with `hyphens: auto` and the right `lang` |
| A long word breaks mid-word in a heading though it would have fitted | `word-break: break-all` | Remove it. Headings take `overflow-wrap: break-word` and `min-width: 0`, which break only when they must |
| A badge or button label wraps to two lines | It was allowed to shrink | `white-space: nowrap; flex-shrink: 0`, and decide what yields instead |
| An avatar or icon squashed into an oval | A flex child shrinking | `flex-shrink: 0` on icons, avatars and fixed-size boxes |
| A trailing action pushed off screen | The flexible middle claimed the room | The middle takes `min-width: 0`, the action `flex-shrink: 0` |
| Diacritics or tall scripts clipped top or bottom | Tight `line-height` with `overflow: hidden` | Looser leading, or no clipping on text boxes |

Anything that clips text for an effect (a line-reveal mask, a per-glyph mask) is padded so descenders, ascenders and diacritics stay whole; a mask that reaches the line above or below is a bug.

### Truncation

A marketing page should almost never truncate: its copy is written to fit ([Copy](copy.md)). The choice matters in stand-ins, tables and cards fed by content of unknown length, and it is made per field.

| Choice | For | How |
|---|---|---|
| Wrap | Text needed in full to identify something: names, titles | Two lines are fine; four mean the column is too narrow |
| Truncate at the end | Secondary metadata whose start carries the meaning | `overflow: hidden; text-overflow: ellipsis; white-space: nowrap` (`truncate`), always with a way back to the full value: a `title`, a tooltip, or the full text elsewhere |
| Truncate in the middle | Items that differ at their end: file names, emails on one long domain, paths, hashes | Split the string in script |
| Clamp | Multi-line previews in cards, so card heights stay predictable | `overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3` (`line-clamp-3`). The clamp does nothing without `display: -webkit-box` |
| Never | Numbers, amounts, dates, anything compared | Give them the room |

### Text that takes no effect

Scripture and quoted sacred text carry the screen through type, the space around it and the ground it sits on: no gradient, glow, outline or animation on it. The rules for right-to-left type around it are in [Typography](typography.md) and [Responsive](responsive.md).

## Numerals

- **`font-variant-numeric: tabular-nums`** (`tabular-nums`) on every figure that changes or is compared: prices across plans, a price that swaps when the billing switch flips, counters, timers, numeric table columns, a figure that counts up, and figures set at display size. Every digit keeps one width, so nothing shifts and columns line up.
- **Figures in prose stay proportional.**
- **Use the property,** not `font-feature-settings: "tnum"`: the property still works when a fallback face renders.
- **Compared figures** are often right-aligned and always carry their unit; a non-breaking space joins a value to its unit (`10 MB`), and a figure is never truncated.
- A raw `1284`, a `NaN` or "1 members" is a formatting fault, not a type fault: format with `Intl.NumberFormat` and pluralise with `Intl.PluralRules` ([Copy](copy.md)). The choice of figure style and the monospace stack for compared figures is in [Typography](typography.md).

## Browser surfaces

The parts of a page the designer did not draw still carry the design: text selection, the caret, scrollbars, native form controls, the focus ring, the underline and its offset, and the numerals in tabular data. Left at browser defaults they belong to no system. Theming them from the tokens is the cheapest signal that a page was built, and the one most reliably skipped.

```css
@layer base {
  :root {
    color-scheme: light;                  /* dark on a dark page, so native controls and scrollbars follow */
    accent-color: var(--color-primary);   /* native checkbox, radio, range and progress */
    caret-color: var(--color-primary);
    scrollbar-color: color-mix(in oklab, var(--color-foreground) 30%, transparent) transparent;
  }
  ::selection {
    background: var(--color-primary);
    color: var(--color-primary-foreground);
  }
  a {
    text-underline-position: from-font;
    text-decoration-thickness: from-font; /* or 1px with text-underline-offset: 3px */
  }
}
```

- **Selection** may carry the brand as long as the selected text stays legible (4.5:1). The token pair guarantees it; on a band whose ground is `primary`, swap to `foreground` on `background`. Keep text selectable everywhere ([Interaction](interaction.md) says where `user-select: none` is allowed).
- **Caret.** `caret-color` is enough; building a custom caret costs a lot and seldom pays. `::placeholder` takes `muted-foreground` and still has to reach 4.5:1.
- **Scrollbars.** Colour them; do not hide the page's own. The thumb mix above is a starting point: check it is visible on every ground the page uses.
- **Underline.** From the font's own metrics, or 1px at a 3px offset. Thicker than 2px or further than 0.25em from the baseline is a finding; never `text-decoration-skip-ink: none`. A dotted underline marks a word that carries more (an abbreviation, a defined term). Only the colour of a real underline animates reliably; a drawn underline is a separate element ([Interaction](interaction.md)).
- **Focus ring.** 2px in `ring`, offset 2px, instant ([Interaction](interaction.md), [Accessibility](accessibility.md)).
- **Two more ranges:** `::target-text` styles the phrase a shared text link scrolls to, and the Custom Highlight API styles ranges chosen in script (search matches) without extra markup.
- **A page that ships both themes** sets `color-scheme: light dark` and re-derives every surface for dark; it is never an inversion ([Colour](color.md)).
- The phone's status bar colour (`theme-color`) is part of the same idea and is set with the page's metadata ([Performance](performance.md)).

## When a transition will not settle

- **Blur the seam.** When two states overlap visibly during a crossfade and no change of easing or duration fixes it, add `filter: blur(2px)` and drop opacity to about 0.7 for the 200ms of the swap. Without blur the eye sees two objects exchanging places; with it, one object changing.

```css
.state-swap { transition-property: opacity, filter; transition-duration: 200ms; transition-timing-function: var(--ease-out); }
.state-swap.is-swapping { opacity: 0.7; filter: blur(2px); }
```

- **Keep it small.** 2px masks a seam; an entrance may carry up to 8px ([Motion](motion.md)). Blur grows expensive quickly, most of all in Safari: keep any animated blur under 20px on cost alone, and nothing in this skill comes near that.
- **Blur has a second honest job:** dimming and softening the page behind a dialog or sheet, to say the background is dismissed. Everywhere else it is decoration, and glass belongs to one declared floating layer ([Imagery](imagery.md)).
- **Every variant is finished.** When several versions of a part are shown side by side, each meets the same bar: entrances ease out and never ease in, interface motion stays under 300ms (dialogs, drawers, sheets and toasts excepted), the transform origin is right, only `transform` and `opacity` move (a `clip-path` reveal and a measured-height disclosure excepted), and reduced motion is handled. A sloppy variant teaches nothing about the idea it carries.

The vocabulary of finishing effects, and where each stands on a page:

| Term | What it is | On a page |
|---|---|---|
| Blur | Softens or hides an imperfection | The seam of a crossfade (2px); an entrance (8px at most) |
| Clip-path | Clips to a shape: reveals, masks, before-and-after sliders | Image reveals and tab colour changes; may animate |
| Mask | Like a clip, with soft edges that can fade | Edge fades on cut content and scrollers |
| Before-and-after slider | A draggable divider between two pictures | A custom control: [Interaction](interaction.md)'s gesture rules apply |
| Line drawing | An SVG path that draws itself | A diagram of a real system only, once ([Diagrams and charts](diagrams-charts.md)) |
| Letter morph | One string changing to another character by character | A label swap; one moment at most |
| Skeleton, shimmer | A placeholder with a moving sheen | Loading in product UI; a page has nothing that loads this way |
| Number ticker | Digits that roll or count | Once, on a supplied figure, at motion 6 or more |
| Tabular numbers | Fixed-width digits for tickers, timers and counters | Always, on changing figures |
| Typewriter | Text typed out | Never a headline; only inside a stand-in of something that is typed into |

## Details that fail silently

These produce no error. The page just looks slightly wrong, or stops working for some visitors.

- **Negated CSS functions.** `right: -clamp(24px, 3vw, 40px)` and `margin-left: -min(10vw, 100px)` are invalid: the browser discards the declaration with no console message and the element lands in the wrong place. CSS allows no leading minus before a function name. Write `calc(-1 * clamp(24px, 3vw, 40px))`; the same for `-min()` and `-max()`.
- **Every enhancement degrades to something that is still good.** Wrap a modern feature in `@supports` (`@supports (animation-timeline: scroll()) { … }`), detect capabilities in script (`'gpu' in navigator` and a successful `requestAdapter()`, else `canvas.getContext('webgl2')`, else a CSS-only version that still looks right), and judge the page with the enhancement off ([Scroll and 3D](scroll-3d.md)).
- **`text-wrap` and `text-box`** are ignored where unsupported; the default must already be acceptable.
- **Rings and shadows vanish in forced-colours mode;** the transparent border is the fallback.
- **`-webkit-line-clamp` without `display: -webkit-box`,** a clipped scroller without a fade, a `<br>` that lands mid-line at 390: each is silent, and each is in the checks below.

## The last pass

Run it on the render, at 1440, 768 and 390, after the floor and the gates pass ([Review](review.md), [Checks](checks.md)).

1. **Surfaces.** One radius preset; nested corners concentric; one elevation style; no ghost cards; no card in a card; rings carry their transparent border; nothing raised is darker than its ground.
2. **Edges.** Images outlined in pure black or white; cut content keeps or loses 24px; fades cover context only; no row cut mid-glyph.
3. **Alignment.** Icons in buttons, play glyphs, labels in controls judged by eye at every size; text clear of the edges of its box.
4. **Text.** Headings balanced, paragraphs without a lone last word, at 390 and 1280; no overflow from 320 to 1920; labels on one line; hard breaks checked at every width.
5. **Figures.** Tabular where they change or compare; units attached; none truncated.
6. **Browser surfaces.** Selection, caret, scrollbar, native controls, underline and focus ring themed.
7. **States and motion details.** Every control's states present and distinct ([Components](components.md), [Interaction](interaction.md)); crossfades settled; nothing animated merely to make the polish visible.
8. **Consistency.** Same role, same treatment, on every section; terminology, capitalisation and punctuation the same throughout; one icon weight and size set.
9. **Clean-up.** Remove what the pass made redundant: stray values, duplicate rules, unused classes.

What polish must not do:

- Change a claim, a link, a field or the order of sections. Ask before touching a fact.
- Replace the look. If the concept is wrong, say so and recommend a redesign or a bolder pass ([Modes](modes.md)); do not smuggle a new design in as refinement.
- Add graphics, effects or motion that were not there. A second pass refines; it never adds more.
- Touch a page that has no findings. Say that it is clean.

## For product UI

Rules that apply to application screens (the `operate` visitor mode) and to development tools, not to a marketing page.

- **Measure the finish against the best product in the category:** a grid that aligns, even spacing, a genuine type scale, an obvious hierarchy. A signature move goes onto a screen that already has all that; it is never a substitute for it.
- **Dense controls** follow the small-part radii: keycaps and tags 4 to 6, rows and inputs 8 to 10. Counts and meta are quiet text, not pills.
- **An active row on a dark surface** is a small surface step with a hairline top highlight (`inset 0 1px 0` white at 12%), never a gradient or a glow.
- **Skeletons and shimmer** are the loading language of product UI; match each to the shape of the content it stands for.
- **Development overlays stay outside the design system.** A variant picker or a state switcher sits beside the thing being judged, so it must not look like part of it: one dark neutral surface, the system font stack, no project tokens, no theme switching (dark reads as chrome over both light and dark pages). It never ships in the page. The specification both overlays share:
  - **List:** `all: unset` (keeps the project's global button, nav and select styles out), a flex column with a 16px gap, `max-height: calc(100dvh - 48px)`, `overflow-y: auto`, `scrollbar-width: none`, 6px padding (so focus rings are not clipped), 14px radius, background `rgb(20 20 20 / 0.92)`, an inset 1px ring in `rgb(255 255 255 / 0.1)`, 13px/1 in the system UI stack, `user-select: none`.
  - **Groups:** 2px gap; heading 11px at weight 500, padding 4px 10px 6px, colour white at 45%, a 6px gap to its small arrow icon.
  - **Buttons:** padding 8px 10px, 8px radius, white at 60% (85% on hover), ellipsis on overflow; pressed is a background of white at 14% with full white text; `color` eases over 200ms with ease-out (the variant picker also sets the active label to weight 500 and eases `font-weight`); focus ring 2px white at 70%, offset 2px.
  - **Narrow widths** swap the list for a native select, both always rendered so the active item survives a resize: wrapper `position: relative`, `align-self: flex-start`, `max-width: 100%`; the select `all: unset`, `box-sizing: border-box`, padding 10px 36px 10px 16px, radius 999px, the same dark ground and inset ring, 500 13px/1 system UI, the same focus ring; a chevron SVG positioned absolutely at `top: 50%; right: 14px`, translated up by half its height, `pointer-events: none`, white at 60% (the reset strips the native arrow, so the chevron is what says it opens). In a framework keep the class names and structure and change only the syntax.
  - How these overlays behave is in [Interaction](interaction.md); when to build one is in [Modes](modes.md).

## Checks

| Id | What to verify | How to tell | Fix | Kind |
|---|---|---|---|---|
| POL-01 | One radius preset | Cluster computed radii within 2px (a shorthand counts by its largest corner): more than four values besides full, or values off the preset | Snap to the preset by role | machine |
| POL-02 | Radii on the scale | A radius that is not 0, 2, 4, 6, 8, 12, 16, 24, 32 or full | Nearest step | machine |
| POL-03 | Full radius only where allowed | A pill on a card, panel or image; a pill across five or more selectors other than controls, tags and badges; some buttons pilled and others not | Preset radius; pill all buttons or none | machine |
| POL-04 | Concentric corners | A padded parent and its child share a radius, with padding of 24px or less | Inner = outer minus padding, snapped down | machine |
| POL-05 | Inner radius floor | A nested corner under 4px inside a rounded parent (any preset but `square`) | 4px | machine |
| POL-06 | No card in a card | A ringed, bordered or shadowed surface inside another; a bordered box inside a `muted` well | Remove one containment layer | machine |
| POL-07 | One elevation style | Resting surfaces mix rings, solid borders and shadows; more than two shadow values in use; a shadow value used once | One recipe per level | machine |
| POL-08 | Shadow weight on the scale | Weight = offset length + blur: a resting shadow over 3, a floating one over 32 | House levels | machine |
| POL-09 | No ghost card | A resting surface with a hairline and a shadow of 24px blur or more; three or more such cards in a row | Keep the edge or the elevation | machine |
| POL-10 | Shadows physical and neutral | Zero offset with blur (a halo); saturation over about 12%; zero blur with an offset where no direction declares it | A neutral offset shadow, or none | machine |
| POL-11 | No drop shadow on dark | A blurred `box-shadow` on a dark ground, except under an object floating over an image | A 3% lightness step and the ring | machine |
| POL-12 | Raised is never darker | A card's lightness under its ground's | One step lighter | machine |
| POL-13 | Forced-colours edge | A `0 0 0 1px` shadow ring (or `ring-*`) with no border beside it | `border: 1px solid transparent` | machine |
| POL-14 | No one-side stripe | A coloured `border-left`, `border-right` or `border-inline-start` over 1px on a card, callout or list item | Remove it | machine |
| POL-15 | Border width constant | `border-width`, `padding` or `height` in a transition, or changed in a hover, focus or invalid rule | Move the state to colour, outline or shadow | machine |
| POL-16 | Image outline | A content image with no 1px outline at -1px; an outline in a palette neutral, a near-black hex or `primary` | Pure black or white at 10% | machine |
| POL-17 | Outline only where it helps | An outline on a logo, a cut-out, a transparent illustration or a full-bleed picture | Remove it | judgement |
| POL-18 | Cut content | Content ending or cut within 24px of a frame edge (16px on a phone); a cut through text with no fade; a fade over the subject; a fade on an uncut side. Measured at 1440, 1024, 768, 390 | Keep 24px or cut by 24px; a 64px fade (40px on a short panel) below the subject | judgement |
| POL-19 | Clipped scroller | A last row cut mid-glyph in a fixed-height box | A fade mask or a visible scrollbar | judgement |
| POL-20 | Icon-side padding | A text-and-icon button with equal inline padding | 2px less on the icon side | judgement |
| POL-21 | Glyphs centred by eye | A play triangle, arrow or star that looks off-centre; a label that looks low | 2px toward the point; fix the SVG; trim the label | judgement |
| POL-22 | No cramped box | In a filled or side-bordered box larger than 100 by 30px, text closer to the sides than max(8px, 0.5em) or to the top and bottom than max(4px, 0.3em) (the em parts capped at 24px and 12px); running text less than 8px from a phone's edge | Add padding; bring back the 24px gutter | machine |
| POL-23 | Headings wrap evenly | A heading without `text-wrap: balance`; a two- or three-line heading ending on a stub at 390 or 1280 | Balance, or rewrite | machine |
| POL-24 | Paragraphs wrap cleanly | `text-wrap: balance` on a paragraph; a paragraph ending on one word at 390 or 1280 | `text-wrap: pretty`, or edit | machine |
| POL-25 | Hard breaks hold | A `<br>` in a heading that lands mid-line at 390, 768 or 1440 | Move it between phrases, or remove it | judgement |
| POL-26 | Nothing overflows | Text outside its box at any width from 320 to 1920; `word-break: break-all` | `min-width: 0`, `overflow-wrap`, `shrink-0` | machine |
| POL-27 | Labels on one line | A button label, badge or nav link on two lines at any width | Shorten it; `white-space: nowrap` | machine |
| POL-28 | Truncation has a way back | An ellipsis or clamp with no `title`, tooltip or full value elsewhere; `-webkit-line-clamp` without `display: -webkit-box` | Add the way back and the box | machine |
| POL-29 | Figures whole | A truncated number, price or date | Give it room | machine |
| POL-30 | Tabular figures | A price row, counter, timer, numeric column or display-size figure without `tabular-nums`; `font-feature-settings: "tnum"` | `font-variant-numeric: tabular-nums` | machine |
| POL-31 | Browser surfaces themed | No `::selection`, `caret-color`, `scrollbar-color` or `color-scheme` on a page with a committed palette | Add them from the tokens | machine |
| POL-32 | Selection legible | Selected text under 4.5:1 | Use a token pair | machine |
| POL-33 | Underline measured | Thicker than 2px or offset over 0.25em; `text-decoration-skip-ink: none` | `from-font`, or 1px at 3px | machine |
| POL-34 | Blur bounded | Blur over 8px in a transition; blur used at rest as decoration; a crossfade mask outside about 2px for 200ms | Reduce or remove | machine |
| POL-35 | No negated functions | `-clamp(`, `-min(` or `-max(` in a declaration | `calc(-1 * …)` | machine |
| POL-36 | Enhancements have a fallback | A modern feature with no `@supports` guard, capability check or acceptable default | Add the fallback and judge the page without the feature | judgement |
| POL-37 | Variants meet the bar | A variant with an ease-in entrance, interface motion of 300ms or more outside dialogs and sheets, a wrong transform origin, or no reduced-motion path | Finish it or drop it | judgement |
| POL-38 | Polish stayed in scope | A changed fact, link, field or section order; a new effect or graphic | Revert | judgement |

## Other approaches

- **Border or shadow.** House: one elevation style a page; a resting surface is a ground step or a 1px ring, with a `0 1px 2px` lift at most. The ring is both a hairline and the first layer of a shadow. Other approaches: layered transparent shadows instead of solid borders, because shadows adapt to any ground; hairlines only; flat first. In a project that already ships layered shadows, keep them.
- **Layers on a resting surface.** House: the ring plus one lift. Other approaches: three layers (`0 0 0 1px` at 6%, `0 1px 2px -1px` at 6%, `0 2px 4px` at 4% in pure black, stepping to 8, 8 and 6% on hover; on dark one white ring at 8%, 13% on hover), right in a project built on it; one shadow at most, either `0 1px 2px` at 5% or a `0 0 0 1px` ring at 6%, in the ground's hue at chroma 0.01, the same idea with one layer fewer.
- **How many levels.** House: three (flat, resting, floating). Other approaches: a five-size scale in both themes (`0 1px 2px` at 5% for a subtle lift, `0 4px 6px` at 10% for cards and buttons, `0 10px 15px` at 10% for modals and dropdowns, `0 20px 25px` at 15% for hero images and featured cards; Tailwind's sm, default, md, lg, xl, 2xl and inner as primitives, with coloured shadow utilities the house does not use); five or six levels, as mature systems carry, cut to three. A product with real stacking (drawers over dialogs) may need more than three; a page does not.
- **Heavier floats.** House: on near-black, lightness steps separate layers. Other approaches, right inside single dark products and not as defaults: flat and tonal at rest, shadows kept for floating controls, temporary panels and active focus (`0 18px 48px` at 30% for a floating panel, `0 28px 80px` at 34% to lift a canvas, a `0 0 7px` stroke-coloured glow only on a focused diagram element, and a squared look with no glow at all); mostly flat with three shadows (`0 24px 70px` at 42% as a setback for large framed modules only, `0 18px 48px` at 40% with a small inset highlight to lift the main action, a `0 0 22px` glow at 24% on a live indicator only).
- **Hard-offset shadows.** House: none unless the direction declares them, since a block shadow is a costume outside a world that chose it. Another approach: zero-blur offsets of 4 to 14px as material in print and playful themes, or hard offsets and hairlines in place of blurred shadows in bold slide templates.
- **Shadows on dark.** House: none, except a soft neutral shadow under an object floating over an image. Another approach: only the white ring.
- **Radius default.** House: `soft` 8 / 12 / 16. Other approaches: `soft` 8 / 12 / 20 and `round` 10 / 16 / 24, snapped here to Tailwind steps; no default, radius being each theme's material; 6 to 10 inside diagrams ([Diagrams and charts](diagrams-charts.md)).
- **Pills.** House: full radius for tags, switches and avatars. Other approaches: every control a pill, right under `round` or a brand that pills, and then for every button; pills for small controls only.
- **Nested radius.** House: inner = outer minus padding, 4px floor, for padding of 24px or less; stated outward too, and the border counts. Other approaches: apply it for gaps under 32px and only when the result is over 2, leaving the inner shape square otherwise, right where a design file's gaps are that large and still read as one surface; a 2px floor; a 6px floor for an inset panel.
- **Image outline colour.** House: pure black or white at 10%, never tinted. Another approach: the theme's ink at 6 to 10%, which is the tinted near-black the house warns against, so it is overruled. Leaving full-bleed pictures and cut-outs bare is right.
- **One-side borders.** House: no coloured stripe on one side; a hairline between sibling rows is a rule, not a card border, and stands. Other approaches: stricter, a card's border all the way round or not at all with row dividers as separate 1px rectangles; no coloured side border above 1px.
- **White cards on a tinted page.** House: a card may be one quiet step lighter than its ground with a ring and no shadow; a stark white card with a shadow on a clearly grey or coloured page is the stock dashboard look and is refused. Other approaches: refuse them outright; build on a white card one step off a near-white page, with no shadow at rest.
- **Hairline strength.** House: `foreground` at 8% (6 to 10%); a darker hairline (to 14%) on a tinted ground where 8% disappears. Other approaches: 8 to 14% on cards; 6% rising to 8% on hover.
- **Dividers between sections.** House: space or ground; a rule in an editorial direction that names it. Other approaches: no rule, shadow or inner hairline ever; one divider language varied by seam; a hairline where space alone fails.
- **Blur.** House: an opaque nav with a hairline; `backdrop-filter` on one floating layer over imagery, on tech kinds, when the direction declares it. Other approaches: blur only to signal a dismissed background; navigation, toolbars and sheets as translucent layers with scroll-edge fades instead of 1px dividers.
- **Blur ceiling.** House: 8px at most in an entrance, 2px to mask a crossfade. Other approaches: under 20px, on cost grounds; bounded blur, masks and shadow changes wherever they stay smooth.
- **Breaking long words in headings.** House: `break-word` on headings, `anywhere` on data strings (emails, URLs, IDs), never `break-all`. Other approaches: `overflow-wrap: break-word` with `min-width: 0` everywhere, never `anywhere`, which lets a heading's minimum width collapse to one character; `overflow-wrap: anywhere` everywhere.
- **Manual line breaks.** House: a deliberate uneven break, rarely, a `<br>` only between phrases, checked at phone width and named as intended. Another approach: treat straggler findings as advisory only.
- **`text-box` trim.** House: use it where a label looks low, as an enhancement, never as a dependency. Other approaches: optional everywhere; expected on every control label.
- **Selection colour.** House: themed, by a token pair, and an unthemed selection is a finding on any page with a committed palette. Another approach: the brand colour whenever it stays legible.
- **How far polish reaches.** House: on a mostly designed screen fix only the findings and say so when there are none; polish never conceals a redesign, never adds graphics, and never outranks a broken interaction.
