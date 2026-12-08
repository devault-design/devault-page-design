# Typography

> Decides which faces a page uses and how many, the scale and its roles, weight, leading, tracking, case, measure, wrapping, numerals, font loading, and what changes on dark grounds, over pictures and in other scripts. Read it when a direction's type block is written and whenever text is set or reviewed. It leaves the words to [Copy](copy.md); heading order, zoom and the contrast verdict to [Accessibility](accessibility.md); the colour tokens and how contrast is measured to [Colour](color.md); where a heading sits to [Layout](layout.md) and the breakpoints to [Responsive](responsive.md); text-box trimming and optical centring to [Polish](polish.md); where words may sit on a picture to [Imagery](imagery.md); type that moves to [Motion](motion.md); token mechanics to [Tokens and systems](tokens-systems.md); file budgets to [Performance](performance.md); and the catalogue of generated-looking type to [Tells](tells.md).

## Contents

- [Essentials](#essentials)
- [Set the system first](#set-the-system-first)
- [Choosing faces](#choosing-faces)
- [Families and their jobs](#families-and-their-jobs)
- [The scale](#the-scale)
- [Weight and emphasis](#weight-and-emphasis)
- [Leading](#leading)
- [Tracking and kerning](#tracking-and-kerning)
- [Case](#case)
- [Measure, alignment and paragraphs](#measure-alignment-and-paragraphs)
- [Wrapping, breaks and overflow](#wrapping-breaks-and-overflow)
- [Numerals and OpenType](#numerals-and-opentype)
- [Characters, underlines and rendering](#characters-underlines-and-rendering)
- [Loading and fallback](#loading-and-fallback)
- [Text colour, dark grounds, pictures and glass](#text-colour-dark-grounds-pictures-and-glass)
- [Other scripts](#other-scripts)
- [Pairings by class and character](#pairings-by-class-and-character)
- [For product UI](#for-product-ui)
- [Type on other surfaces](#type-on-other-surfaces)
- [Checks](#checks) · [Other approaches](#other-approaches) · [Catalogues](#catalogues)

## Essentials

1. **Faces come from the kit's open-licensed catalogue, asked for by trait** ("a high-contrast display serif"), self-hosted. A brand kit's or an existing project's face outranks it. A face named in a reference or a table is not thereby licensed.
2. **No face is banned and none is a default.** A very common one (Inter, Roboto, Open Sans, Poppins, Montserrat, Space Grotesk, Playfair Display, Fraunces and their peers) needs a reason from the brief or brand kit: a face nobody chose reads as generated.
3. **One family, or a display face and a text face of different classes with fixed jobs.** Code and compared figures use the system `ui-monospace` stack; mono is never a label voice.
4. **Sizes are Tailwind's steps only, by role, at 1440 / 390:** h1 72 / 36, section head 48 / 30, item title 24 / 20, lead 20 / 18, body 16, small 14; 12 for legal lines only.
5. **Each heading level is at least 1.25 times the next** (1.2 under 1024), and a section head is never under 36px at 1440: a small section head is the commonest reason a page looks unfinished.
6. **The h1 is 60 to 96px by its length, three lines at most, stepped at breakpoints.** `clamp()` and poster sizes up to 128px only for a type-led hero or at variance 8 to 10.
7. **Body is 16px at every width; nothing meant to be read is under 14px; inputs are 16px,** because iOS zooms the page on a smaller input.
8. **Weights: body 400; heads, labels and buttons 500; three a page at most.** A serif display or a head of 60px and up may drop to 400; under 18px never below 400. Size carries hierarchy; bold-and-big reads as a template.
9. **A heading is one weight, one style and one colour.** No italic, bold, coloured, gradient or second-face word. Italic is for quotations and attributions; `strong` in body is 500 or 600.
10. **Leading by role, unitless:** display 1.05, section head 1.15, item title 1.3, lead and body 1.5, small 1.4. Anything that wraps to three lines takes 1.4 or more.
11. **Tracking by size, in `em`:** 0 under 24px, -0.01em at 24 to 36, -0.02em at 48, -0.03em at 60 and up, floor -0.04em. Small text is never tightened.
12. **Sentence case everywhere.** Nothing of 15px or under in capitals or small caps, or tracked past 0.03em.
13. **Measure on the element:** body 65ch (45 to 75), h1 20ch, h2 30ch, sub-line 36rem. Text is start-aligned, never justified.
14. **`text-wrap: balance` on headings, `pretty` on body.** A hand break goes only between phrases and is checked at 390. Text never shrinks to fit; nothing is clipped at 320px or 200% zoom.
15. **Figures that change or compare take `font-variant-numeric: tabular-nums`,** one number format a page, and a number never parts from its unit.
16. **Use the property, not the raw tag:** `font-weight: 650`, `tabular-nums`, `font-optical-sizing` left at `auto`. Properties survive a fallback face.
17. **Loading:** WOFF2, four files at most, only the weights used, `font-display: swap`, a metric-matched fallback, the text regular and the display file preloaded, no synthesised bold or italic.
18. **Reading text is `foreground` at 4.5:1 or better (aim for 7:1).** `muted-foreground` is for labels, dates and meta. Never opacity on text.
19. **On a dark ground** body leading rises to 1.65 to 1.8 with a touch more tracking, and weight is judged on the render (a regular face may drop to 350, a thin one goes a step up).
20. **Words over a picture** only in the hero and one closing band, on a calm area, contrast measured on the pixels ([Imagery](imagery.md)).
21. **Curly quotes, a true ellipsis, a non-breaking space inside unit pairs;** `antialiased` once on the root; every word is live text.
22. **Another script changes the numbers.** Set `lang` and `dir`. Arabic: tracking 0, no italic, body leading 1.6 to 1.8, a family drawn for the script. CJK: leading 1.75 to 1.85, tracking 0, no capitals.
23. **A pairing from the catalogue is the last resort** ([Catalogues](#catalogues)), named as a default when used.

## Set the system first

Type carries information, rank and voice. Settle five things before any size is typed:

- the roles the page needs (display, section head, item title, lead, body, small, figure);
- the contrast intended between those roles;
- the reading measure and the density;
- which faces and weights are already authoritative (a brand kit, an existing project);
- the constraints: file budget, languages, accessibility.

Then:

- **Fewest roles and families that make the hierarchy unmistakable.** Size, weight, space and tone work as a set; size leads and weight comes last. Name roles and tokens by purpose (`display`, `lead`), never by value.
- **By visitor mode.** `persuade` and `experience`: display type may carry the voice, with decisive contrast between roles and a display that may respond to the space. `operate` and `read`: stability, scanability and measure come first; one well-tuned family and a fixed scale are often right, and system stacks and workhorse faces serve well. Native apps follow the platform's text styles and scaling ([Native](native.md)).
- **An edit improves type inside the established world.** Confirmed families stay, and nobody proposes a new face, paid or free, unless the task asks for a type change. Replacing a face makes a new identity, which is a new direction ([Direction](direction.md)). A system's deliberate oddity is not a finding. A brand may set a hairline hero at 100 so the page breathes and section heads at 300 so each block is grounded, which makes the section heads look heavier than the h1; that is intended, and the two are left as they are.
- **What a direction's type block states:** the display face, the text face and the outlier if any, each by trait; weights; tracking; case; leading; how labels are set; whether one accented word is the signature, and that it appears once. Sizes come from the shared scale, so the block names a step only where the face needs one (a condensed face may sit one step larger).
- **The build default in one line:** faces from the direction, no more than two families (a third only for a single outlier role), body at 16px or larger, every head in one weight and one colour, and no mono label unless mono is the direction's material. The same default gives every control its eight states ([Components](components.md)), animates `transform` and `opacity` only, and allows one reveal at most, with content shown before it runs ([Motion](motion.md)).

## Choosing faces

### Who decides

1. **The brand kit, supplied font files, or the faces an existing project already loads.** Use the heading and text faces the brand really loads, whatever their class. A face that is part of a real brand stays; a default such as Inter that nobody chose may be swapped when another fits the direction better. A commercial face is a brand decision: the customer supplies the files and the licence, and it still needs a fallback stack.
2. **The direction's traits,** resolved against the kit's catalogue, or the type of a Devault style the direction draws on.
3. **A generic pairing,** last, and named as a default ([Pairings by class and character](#pairings-by-class-and-character), [Catalogues](#catalogues)).

### Choosing by trait

- Type carries the personality of the page. Choose it deliberately, not as the family you would reach for on any other project. When type is the headline or the visual, its treatment is an active part of the design, not a neutral carrier.
- Pick a face as you would pick an object that belongs in the subject's world, pitched to the visitor mode. The obvious association is never enough on its own: a serif because the page sells books, hand-lettering for a bookshop, a mono because the product is technical. Those are reflexes to resist.
- **Method.** Name the class the idea needs; shortlist two or three faces in it; set the real headline in each; choose by the shape and colour each makes on the page, never by its name, its reputation or what it is associated with. Prefer a variable file. Free faces only, unless the customer has confirmed a licence. A list of faces is where the search starts, not a menu to order from.
- **A custom direction takes a display face the ready-made themes do not already set,** and the draw avoids the account's last three ([Direction](direction.md)). The display face is what makes two pages look alike.

| Class | Traits | Use |
|---|---|---|
| Serif | strokes that end in serifs and guide the eye along a line | long passages, editorial reading; as display: Roman, high-contrast, slab |
| Sans-serif | clean, even shapes that stay crisp when small | the default for interface and body text; neo-grotesque, soft grotesque, geometric, rounded, wide |
| Display | drawn for large sizes: condensed and heavy, high-contrast, pixel | marketing headlines and hero text only |
| Monospace | every glyph one width | code and fixed-width identifiers; numeric columns use `tabular-nums` instead |
| Script and handwritten | mimics the hand | rare: a wordmark or one decorative moment |

Display faces sort finer than that, into about ten classes: Roman serif, high-contrast serif, slab serif, grotesque, geometric, rounded, condensed and heavy, mono used as display, pixel, and handwritten. Pairings sort into seven: neo-grotesque, soft grotesque, geometric, serif, slab, soft (rounded) and wide. Ask the kit for a class and a mood.

- **"Display" in a name does not make a display face.** A family that ships a Display cut for large sizes and a Text cut for small ones (SF Pro and Heldane, both commercial, work this way) wants the cut that matches the size being set.
- **Two faces at one `font-size` look different sizes,** because x-height, cap height, baseline position, ascenders and descenders differ; a large x-height looks bigger. Compare candidates by apparent size, and correct per face: a wide display face sits at about 0.86 to 0.9 of its step, a text serif with a small x-height at about 1.02 to 1.12.
- **By business kind.** On a `place` the display face runs at 400 and the text face at 400 and 500. A bakery, restaurant or guesthouse suits a serif head over a plain sans; a shop, bike shop, florist or studio suits one plain sans in two weights; a café or yoga studio suits a soft sans. The tech kinds suit a grotesque or geometric sans with the display at 500. A `service` or `place` page never sets anything in mono.
- **By character:** four characters (precise and calm; warm and human; editorial and crafted; playful and bold) each point to an interface family and an optional partner ([table](#pairings-by-class-and-character)).

### Faces that need a reason

Every generator reaches for these first, so each reads as unchosen. None is banned. On a `persuade` or `experience` page each needs a reason no other face could satisfy: the brand already uses it, the brief names it, the project loads it, or it is the measured match to supplied lettering. With that reason, use it without apology.

| Worn as | Faces |
|---|---|
| The default for display or body | Inter, Roboto, Open Sans, Lato, Poppins, Montserrat, Source Sans, Nunito, Raleway, Work Sans, DM Sans, Plus Jakarta Sans, Arial, Helvetica, `system-ui` and "the system look" |
| Display, overused | Playfair Display, Cormorant and Cormorant Garamond, DM Serif Display, Fraunces, Instrument Serif, Recoleta, Lora, Crimson, Newsreader, Syne, Space Grotesk, Outfit, Hubot Sans, Bebas Neue, Unbounded, Inter as display |
| Body or the whole page | Geist, Instrument Sans, Mona Sans, IBM Plex |
| Body serif | Merriweather, Lora, Georgia |
| Mono | Courier New, Space Mono |
| System display | Impact, Arial Black, the platform sans |
| Arabic | Cairo and Tajawal on every element at every weight |

- A system face as the display voice of a page with its own world is a failure, not a fallback: source and self-host a face whose character matches. The closest installed font is not a match.
- A page whose every text style is Inter, `system-ui`, Roboto, Arial or Helvetica shows no type of its own.
- Generic pairing tables lean on these same faces. A table's suggestion that is on this list needs the same reason.

### Licence

- Only open-licensed families (SIL OFL, Apache 2.0, Ubuntu Font Licence), self-hosted.
- Fontshare faces cost nothing but are not open-licensed, and commercial foundries (Klim, Pangram Pangram, Production Type, Lineto and Colophon among them) sell licences. None is offered. A customer may supply such a face with its licence; then it is the brand's.
- **Font slot.** When the page is about a face the customer has not supplied, the display token names that face first, an open face of the same build stands in, the stand-in is declared once as a placeholder, and the hand-off asks for the files.

### Matching a face to supplied lettering

Measure, do not guess. Read three things off the lettering in the picture or logo: cap height, width class and weight. Set every candidate at that cap height in the same words, rank them by how far each is from the lettering on those three, and take the closest, served from the project's own files, never from a hosted stylesheet or a data URI. With no way to render candidates, record the nearest catalogue face with an estimated size and say it was estimated. A choice is never written down by hand without the measurement. From a screenshot alone, report proportions, not a face's name or pixel sizes.

### Reading the faces of an existing site

When the brief points at the customer's own site ([Reading references](reference-analysis.md) owns the rest):

- Count only the first family of each stack. Ignore generic stacks (`serif`, `sans-serif`, `system-ui`, `-apple-system`, `ui-*`, `inherit`), icon fonts (Material Icons, Font Awesome, Ionicons, Lucide, Feather, Remix, Tabler, Bootstrap Icons), single-character names, and anything in `head`, `meta` or `script`: the browser's default Times is not a brand font. A mono (a name matching mono, code, consol, courier, menlo or monaco) sorts last and is never taken as the body face.
- Name the steps by role: heading tags claim `h1` to `h6` first; the step equal to the body size is `body` (the body size is the commonest size on `p`, `span` and `li`); the largest untagged step above it is `display`; other steps above are `title-1` and on; below body come `body-sm`, `caption`, `micro`, then `sm-N`.
- Fluid sizes are read from the authored declarations, because computed styles collapse `clamp()` to one pixel value: a `clamp(min, preferred, max)` or a viewport-unit size is resolved to its minimum and maximum between 375 and 1440 wide.
- Match the real font before adjusting any width to repair wrapping.

## Families and their jobs

- **Count.** One family, or two: a display face and a text face. One family at several weights is one family. Weight and size carry hierarchy, so each extra family dilutes it and costs a file. More than three families is a fault whatever the reason; the only guard is a font slot whose stand-in is declared.
- **Pair for contrast of class and kinship of character.** Set a serif headline above a sans body and it looks intended; set two sans-serifs that barely differ and it looks like an error. The two should still share a personality (both calm, both sturdy). If two, make them clearly distinct.
- **Fixed jobs.** The display face sets the h1 and the section heads and nothing small; the text face sets everything else. A display serif belongs to large headlines only, never labels or buttons. A thin or hairline display cut is kept for h1 and h2: anything under 1.2rem takes the text face, because a thin cut reads too light when small. A decorative, rounded or script display face is kept for the wordmark or one hero word; over a whole page it becomes the subject.
- **Mono.** Code, and figures or measurements that are compared, use the system stack (`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`), which loads nothing. Where neither the display face nor the body face is a mono, setting labels, captions, meta rows, table heads or other small type in mono is dressing up, unless the content really is code, a figure or a measurement: set it in the text face one step smaller, in normal case. In a component gallery mono belongs inside the code blocks only; tab labels and captions stay in the text face. Mono is the material only when the direction says so (a terminal look, a diagram artifact). Where a system would load a mono for the tech kinds to show fragments of interface, the system stack does that job here; a `product` gets one only on request, and `service` and `place` never.
- **A third family** is one outlier with exactly one role: a wordmark, a headline figure, or code. Mono for code and measured figures counts as one role. A second role makes it a third family in running use. On a page, give that role to the system stack or to a weight of the display face first. The one exception is a chosen direction whose material is three families and which says so in its type block (the fitted-lines direction, under [Poster, fitted and fluid display](#poster-fitted-and-fluid-display)).
- **The wordmark.** A supplied logo is used as its file ([Imagery](imagery.md)). Without one, the name is set as type: 16 to 18px, line-height 1, weight 500 to 600, in the brand's own face. It may use another face than the body, and on a page rich in tone it should: a product page whose wordmark is simply the body face at 600 has not been designed. Keep one family throughout only when the body voice is the brand itself (a letter, a manifesto, a long document). A capitals wordmark is another workable form: the display face at 400, uppercase, tracked 0.15em.
- **Labels, captions, table heads, meta, tags, chips and nav links** are the text face one step smaller, sentence case, untracked, or one label face the direction names.
- **In `read` mode** the body is a reading face with real contrast against its ground. A mono is for code, parameters and small labels, never running text or headings.
- **A serif in a sans system** works when it is the brand's own heading face, used everywhere in that role, or one deliberate second voice (the brand speaking against the interface) used rarely and large. Never a lone serif-italic word dropped into a sans line.

Families are theme variables, generated from the direction. A section uses `font-sans`, `font-display` and `font-mono` and never names a family or sets `font-family` itself; components inherit from the root.

```css
@theme {
  --font-sans: "<text face>", "<metric-matched fallback>", system-ui, sans-serif;
  --font-display: "<display face>", "<metric-matched fallback>", Georgia, serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
```

A common Tailwind setup declares a fourth slot, `--font-serif`, and fills the slots with faces that need a reason (an Inter, Merriweather, JetBrains Mono and Playfair Display set is typical); it may also add an off-scale size such as a 4rem "jumbo". In v4 a size token is named `--text-<name>`, and the house scale has no off-scale step to add.

## The scale

### Steps

The only sizes are Tailwind's default steps (`text-sm`, `text-base`, `text-lg`, `text-xl` and so on). Never `text-[19px]`, `text-[17px]`, `font-size: 22px` or `1.4rem`.

| px | rem | Utility | Its own line height |
|---|---|---|---|
| 128 | 8 | `text-9xl` | 1 |
| 96 | 6 | `text-8xl` | 1 |
| 72 | 4.5 | `text-7xl` | 1 |
| 60 | 3.75 | `text-6xl` | 1 |
| 48 | 3 | `text-5xl` | 1 |
| 36 | 2.25 | `text-4xl` | 40px |
| 30 | 1.875 | `text-3xl` | 36px |
| 24 | 1.5 | `text-2xl` | 32px |
| 20 | 1.25 | `text-xl` | 28px |
| 18 | 1.125 | `text-lg` | 28px |
| 16 | 1 | `text-base` | 24px |
| 14 | 0.875 | `text-sm` | 20px |
| 12 | 0.75 | `text-xs` | 16px |

- **Snap down.** An off-scale size from a reference or an old stylesheet snaps to the closest step below. If that lands under a floor (16 body, 14 small) it snaps up to the floor.
- **The step gives the size; the role gives the leading and tracking** (tables below). One exception: when auditing an existing project built on bare utilities, keep each step's own line height and let tracking and leading move only inside what that step allows, so that snapping and custom leading never contradict each other in the audit.
- Other Tailwind names used below: weights `font-thin` 100, `font-light` 300, `font-normal` 400, `font-medium` 500, `font-semibold` 600, `font-bold` 700, `font-black` 900; `leading-none` 1, `leading-tight` 1.25, `leading-snug` 1.375, `leading-normal` 1.5, `leading-relaxed` 1.625, `leading-loose` 2; `tracking-tighter` -0.05em, `tracking-tight` -0.025em, `tracking-normal` 0, `tracking-wide` 0.025em, `tracking-wider` 0.05em; the shorthand `text-4xl/tight`; `uppercase`, `lowercase`, `capitalize`; `truncate`, `line-clamp-3`. `leading-relaxed` is 1.625, whatever a cheat sheet that prints 1.75 says.

### Roles

| Role | Element | 1440 | 390 | Leading | Tracking at 1440 | Weight |
|---|---|---|---|---|---|---|
| Display | `h1` | 72 (60 to 96; to 128 as a poster head) | 36 (36 to 48) | 1.05 (1.0 to 1.15) | -0.03em | 500; 400 for a serif display or at 60px and up |
| Section head | `h2` | 48 (36 at density 8 to 10) | 30 | 1.15 | -0.02em | 500 |
| Item title | `h3` | 24 | 20 | 1.3 | -0.01em | 500 |
| Lead (the sub-line) | `p` | 20 (18 to 20) | 18 | 1.5 | 0 | 400 |
| Body | `p`, `li` | 16 | 16 | 1.5 (to 1.65) | 0 | 400 |
| Small (label, caption, meta, table head) | `small`, `figcaption`, `th` | 14 | 14 | 1.4 | 0 | 400; 500 for labels and buttons |
| Legal line | | 12 | 12 | 1.4 | 0 | 400 |

Tracking follows the size actually rendered, so an h1 at 36 on a phone takes -0.01em. A button label is 16px at 500 (14 for a small header button).

- **Ratio.** Each heading level is at least 1.25 times the next at 1024 and wider, 1.2 below. Roughly, the hero head is 1.5 times the section head, which in turn is twice the item title. A flat hierarchy (under 1.25) is a fault.
- **Section heads carry the finish.** A median `h2` below the hero that renders under 36px at 1440 fails. The exception is a long document, a letter or a photograph-led shape whose heads are inline or annotations.
- **Levels descend.** `h1`, `h2` and `h3` sit on falling steps, so a lower level can never outweigh the one above it. When the scale runs out, deep levels may share a size as long as weight or tracking still tells them apart. Body text never outsizes a heading; the only exception would be a deliberate overline, and the house uses none ([Tells](tells.md)). Write the mapping once, in base styles or one component, never per use.
- **Headings stand out from body** by a clear step of size and weight. A heading the size of body is not a heading. No heading runs over three lines.
- **One size per kind of element** across the page: every card title, every address, every figure. Repeated roles stay identical across sections and states. A consistent scale aids scanning; random sizes do not (an app-sized ladder such as 12, 14, 16, 18, 24, 32 shows the idea).
- **Display text of 40px or more outside a grid item is a heading** and takes a heading role. A statement set at section-head size is a fault: set it larger, or make it the section head. A footer wordmark may be larger.
- **The legibility floor.** Very small text is for metadata, never for prose: anything a reader has to parse as a sentence goes up to body size or appears on focus. Text people read (sub-lines, card lines, list items, FAQ answers) is 16px or more. Body copy stays at 1rem unless a dense role, a platform convention or a user setting justifies smaller. Running text under 12px, functional text under 11px and multi-line prose leaded under 1.3 strain the eye; the house floors above are stricter and bind.
- **Cards.** The title is one line at item-title size, weight 500. 8px under it come at most two lines of 16 on 24 in `card-foreground`, no wider than 46ch, set in a strong ink (about 84% of full ink), never small grey. Every line of running text in a card is 16 on 24 in that ink: points, the line under a figure, plan lines, lists, the name and role under a quotation, the labels of a result bar. Muted small text is only for labels (the "/ month" after a price, a section tag). From 1024 up, a row of cards reserves two title lines so titles and panels align.
- **Lists on a `place`** (menu rows, descriptions, room facts, hours) are 16 on 24 at least. A description is marked by muted colour, never by a smaller size; the small size is only for a group label.
- **Figures.** A figure in a card or row is 30 or 36px at 1440 and 24 or 30 on phones. At every width, 390 included, a figure stays smaller than the h2 and the h1. The one supplied figure that is a section by itself is set at display size (60 or 72) with its unit and source, and is still no larger than the h1.
- **The hero.** The h1 comes first, three lines at most at every width, and is never smaller than a section head. The hero has at most one quieter level of small text: a fact line, or a notice line (a single 14px line in the text face carrying a number, such as changed opening hours or a delivery cut-off, at 4.5:1, sitting 16px above the h1, never a bar above the header). A pill above the h1 appears only under the house rule for badges ([Components](components.md)). One workable placement puts the top of the h1 at y 120 (96 on phones); [Layout](layout.md) decides.
- **The sub-line** is 20 / 18, weight 400, at most 36rem wide.
- **Quotations** are set at the item-title size or larger.

### The h1 by its length

Count the characters as rendered, then size by this ladder.

| Rendered h1 | At 1440 |
|---|---|
| 20 characters or fewer | up to 96 (`text-8xl`); a single word may be the poster head |
| 21 to 50 | 72 |
| 51 to 90 | 60 at about 24ch, or split at the sense break |
| over 90 | rewrite; it is past eight words ([Copy](copy.md)) |

### Poster, fitted and fluid display

- **Stepped is the default.** Sizes change at breakpoints in fixed `rem` steps: predictable, and they survive zoom. Marketing display type may respond to the available space; dense product and reading surfaces stay spatially predictable.
- **Poster scale** is for a type-led hero or variance 8 to 10 only, and stops at 128px: `font-size: clamp(3rem, 1rem + 8vw, 8rem)`. Even then, the first screen keeps the headline, one sentence and the action in view. A wide face sits one step lower on the poster scale.
- **Any `clamp()`:** without a viewport or container unit in its middle term it never scales and is inert; write that term as `rem` plus `vw` so browser zoom still enlarges the text; let the maximum arrive by 1440 and hold beyond it.
- **Fitted lines (one poster direction, never a general option).** They apply only when a direction built on them is chosen, because a fitted line ignores the size ceiling and that direction loads three families. The display face is a compressed capitals face at 400. Each line is its own element that cannot wrap (`white-space: nowrap`), sized from its own measured width in `cqi` units so it fills its column exactly, which leaves stacked lines at different sizes, as hand-set type would be. A leading of 0.88 is legal only because those lines cannot wrap. The direction sets h2, h3 and the wordmark in a slab at 400, uppercase, untracked, on a line-height of 1, and labels in a narrow sans at 500, one step smaller, sentence case, untracked: three families and no outlier. That is the one declared exception to the family count (TYP-01), and the four-file budget still holds. The faces still come from the kit's catalogue by trait (a compressed capitals display, a slab, a narrow sans), self-hosted; Six Caps, Bevan and Archivo Narrow are open faces of those builds. Measure only once the fonts have loaded.
- A poster direction may go past the house ceiling; those values hold only when that direction is chosen ([Other approaches](#other-approaches)).
- A fluid display sized for an app: the root set to `font: 100%/1.5 system-ui, sans-serif`, and the display sized `clamp(2rem, 5vw, 4rem)` with leading 1.05, tracking -0.02em and optical sizing left on `auto`. A quiet section head for a `place`: `clamp(24px, .762vw + 21px, 32px)`.

### Units

`font-size` in `rem`, so the reader's browser setting applies; tracking in `em`, so it scales with the size; leading unitless, so it scales too (a fixed `24px` does not). `px` is fixed; `%` on `font-size` is relative to the parent and behaves like `em`. Space around text is in `rem` or `em`, so larger type does not break the layout. Browser zoom, user font settings and platform text scaling (Dynamic Type on Apple platforms) are preserved, and zoom is never disabled ([Accessibility](accessibility.md)); test at 200% text zoom, where containers must grow with their text.

### A role is one decision

Bind each size to its leading, tracking and weight in one token named for its job, so that choosing a role is a single decision rather than four. Plain step names like `text-sm` serve one person who knows the rules; a team names tokens by use (`text-body-sm`) so the rules outlive whoever wrote them. Keep the set of sizes small and leave it rarely.

```css
@theme {
  --text-display: 4.5rem;                    /* 72, from 1024 */
  --text-display--line-height: 1.05;
  --text-display--letter-spacing: -0.03em;
  --text-display--font-weight: 500;
  --text-display-md: 3rem;                   /* 48, from 640 */
  --text-display-md--line-height: 1.05;
  --text-display-md--letter-spacing: -0.02em;
  --text-display-md--font-weight: 500;
  --text-display-sm: 2.25rem;                /* 36, phones */
  --text-display-sm--line-height: 1.05;
  --text-display-sm--letter-spacing: -0.01em;
  --text-display-sm--font-weight: 500;
}
```

```tsx
<h1 className="font-display text-display-sm text-balance sm:text-display-md lg:text-display">
  {content.headline}
</h1>
```

Inside the product the theme is generated from the direction and a section only uses it ([The kit](kit.md)).

### Named text styles

The strict form of the same idea: every piece of text takes one named style, never a loose size and weight, and the names are used exactly as written. In code each style is one reusable class or token in kebab case (`heading-1`, `body-4`, `button-md`, `caption-2`). A new style takes the next number in its group (Body 7) and is built on a scale step; it never gets a new name or an off-scale value.

| Group | What it sets | Styles (size on line height, from the step) |
|---|---|---|
| Heading | page and section heads, largest first; Heading 1 is the hero | 1: 60 on 60 (`text-6xl`); 2: 48 on 48; 3: 36 on 40; 4: 30 on 36; 5: 24 on 32; 6: 20 on 28 (`text-xl`). One weight for the group: semibold on a landing page, regular in a Figma file |
| Title | titles of cards and list items, labels heading a block, nav items | 1: 20 on 28; 2: 18 on 28; 3: 16 on 24; 4: 14 on 20; 5: 12 on 16. Medium throughout |
| Body | running text; at each size the lowest number is the heaviest | 1, 2, 3 at 16 on 24 and 4, 5, 6 at 14 on 20, each trio semibold, medium, regular |
| Button | labels inside buttons and nowhere else; a main button is Button-md, a small header button Button-sm | Button-lg 18 on 28; Button-md 16 on 24; Button-sm 14 on 20; Button-Xsm 12 on 16. Semibold throughout |
| Caption | meta, helper text, badges, timestamps, fine print | 1 and 2 at 14 on 20 (medium, regular); 3, 4 and 5 at 12 on 16 (semibold, medium, regular) |

On a page the house keeps that discipline with its own seven roles: semibold becomes 500, and the 12px styles are legal-line size only. In a Figma file letter spacing stays 0 unless the user asks.

### Other scales and where they land

| Scale | Its values (1440, then phones) | Here |
|---|---|---|
| A display-heavy marketing scale | hero 84; a long hero head or a statement 60; section head 52; item title 25; lead 21; body 16; label, caption and meta 14; 1.25 from a 16px body, plus a wordmark size where a direction names one | 72, 60, 48, 24, 20, 16, 14 |
| A scale for tech pages | h1 72 / 38; h2 48 / 30; h3 and quotations 28 / 24; lead and card titles 20 / 18; body 16 on 26; small 14; labels 13 at 500 in sentence case; a stat 38 / 28; nothing below 13 | 72 / 36; 48 / 30; 24 / 20; 20 / 18; 16; 14; labels 14; figure 36 / 24 |
| A quiet scale for a `place` | h1 48 on 53 and 32 on 37; h2 32 on 40 and 24 on 30; names 20 on 28 and 18 on 26; sub-line 20 on 30 and 18 on 28; body 16 on 26; small 14 on 20; labels 13 on 16 | overruled by the floors (h1 60, section head 36); see [Other approaches](#other-approaches) |
| An app-led hero | hero 56 to 72, 36 to 44 on phones, leading 1.02 to 1.08, weight 400 to 500; sub-line 18 to 20 on 28 to 30 | 60 or 72 / 36; 20 / 18 |
| Six fixed heading sizes | Heading 1 to 6: 60, 48, 36, 30, 24, 20 | 60 is the short end of the h1 range |
| A modular 1.25 ladder from 16px | display 61px, 3.815rem (700, 1.1); H1 49px, 3.052rem (700, 1.2); H2 39px, 2.441rem (600, 1.25); H3 31px, 1.953rem (600, 1.3); H4 25px, 1.563rem (600, 1.35); H5 20px, 1.25rem (600, 1.4); large body 18px (400, 1.6); body 16px (400, 1.5); small 14px (400, 1.5); caption 12px (400, 1.4) | 60, 48, 36, 30, 24, 20, 18, 16, 14, 12 |
| A brand-guideline template | H1 48 / 32 (700, 1.2); H2 36 / 28 (600, 1.25); H3 28 / 24 (600, 1.3); H4 24 / 20 (600, 1.35); body 16 (400, 1.5); large body 18 (400, 1.6); small 14 (1.5); caption 12 (400, 1.4) | a brand guideline's own scale ([Brand collateral](brand-collateral.md)); 28 snaps to 24 |
| An app token set | sizes from xs 12 to 5xl 48 on Tailwind's steps; weights 400, 500, 600, 700; headings at 2xl, 3xl and 4xl; body at base with sm and lg; label sm; caption xs | an app-sized token set |
| A pinned brand system with a hairline display | a hairline display cut (Alumni Sans, then Albert Sans, then Arial) for h1 and h2 only; Albert Sans (then Avenir Next, Helvetica Neue, `system-ui`) for body, interface, controls and code; a system mono (SFMono-Regular, Roboto Mono, Consolas) for eyebrows and labels. h1 `clamp(3.4rem, 6.5vw, 5.6rem)` at 100, leading 1.02, -0.01em; h2 `clamp(2.6rem, 4vw, 3.4rem)` at 300, 1.04; h3 1.18rem at 500, 1.35; body 1.02rem at 400, 1.8; mono eyebrow 0.7rem at 500, uppercase, 0.18em; mono label 0.72rem at 0.22em | one brand's pinned system; kept as given when a brief pins one like it |

### Ratios

- A clear scale follows classical practice (*The Elements of Typographic Style* is the standard reference), with weights, widths and spacing chosen on purpose.
- To read someone else's scale, know the named ratios: minor second 1.067, major second 1.125, minor third 1.2, major third 1.25, perfect fourth 1.333, augmented fourth 1.414, perfect fifth 1.5, golden 1.618. To name a scale, take the ratios between neighbouring distinct sizes (those from 1.01 to 3) and fit each to a named ratio or one of its powers. Score a candidate as its error divided by the number of steps, plus 0.03 for each unit by which the average power exceeds 1, plus 0.5 if any power is above 3. Its fit is 1 minus the error divided by 0.15; name the scale only at a fit of 0.5 or more, and call it "irregular" otherwise. Coverage is the share of sizes that fall within 5% of the geometric ladder.
- A common construction is 1.25 from a 16px body, with hierarchy past the scale's roles taken from weight and colour. Product UI takes 1.125 to 1.2 ([For product UI](#for-product-ui)).

## Weight and emphasis

- **Defaults.** Body 400; heads, labels, buttons, card titles 500; three weights a page at most, display and body together. The third is spent once: 600 on the wordmark or `strong`, or 400 on a large display. A static face with one weight sets everything it sets in that weight.
- **By kind.** The display weight is 400 on `product`, `service` and `place` and 500 on the tech kinds; a headline is carried by size and tight tracking, never by bold-and-big. Text runs at 400 and 500 only (labels, buttons, card titles, today's row in a timetable, `strong`). A 600 is loaded for one small thing at most, such as the initial in the nav mark's tile. 700 and 800 are not used outside a lettering moment that is itself the design.
- **Floors by size.** Under 18px use 400 or heavier. Weights 100 to 300 belong at 28px and up, checked against the ground even there.
- **Ceilings.** No 700 to 900 headings by default, and never 900. 600 to 700 heads are right when the display face is built for it or the brand uses it; extreme pairings (300 beside 800, or 400 beside 700) are right for a display face drawn at those weights.
- **Hierarchy comes from size and colour, not weight.** Bold reads as a template; contrast of scale reads as design. Build it from weight, size and leading as a set, with weight last.
- **Emphasis in running text** goes one weight up within the role (400 to 500, `strong` at 500 or 600) and never changes the size. Italic is not used for emphasis. Stress something with contrast, not with colour: no highlighter marks or coloured bars behind words, colour inside a word no more than once a page, and never on a `place`. No gradient text ([Colour](color.md)).
- **A heading is one weight, one style and one colour.** Lifting one word out of a heading with italic, colour, weight, a highlight or an underline makes the accented word, which is, after the eyebrow, the most common sign of a machine-made heading. To stress part of a heading, break the line, or give the second line its own size.
  - One italic word inside an otherwise roman heading: never.
  - An italic display system: only when declared on the display token, used on every head at that level, in a true italic with no synthesis.
  - An accented word: only when the direction names it as its signature, and then once, in the hero.
- **Italic** is for quotations and attributions, and may set contact lines. Load the true italic; never let the browser slant a roman.
- **A serif-italic accent word dropped into a sans line** is a 2023 reel habit; never.
- **Making a page quieter** lowers weights (900 to 600, 700 to 500) and sizes where appropriate and builds hierarchy from weight, size and space rather than colour and boldness ([Modes](modes.md)).
- **A brand's own weights win.** A system that inverts the usual order on purpose is kept, not normalised.

## Leading

| Role | House | Range seen in other systems |
|---|---|---|
| Display | 1.05 (1.0 to 1.15, tighter as it grows) | 1.02 to 1.15; at 1.2 a head looks as if it kept the browser default, and a mixed-case poster head can close up to 0.92 |
| Section head | 1.15 | 1.1 to 1.3 |
| Item title | 1.3 | 1.2 to 1.3 |
| Lead, body | 1.5 (to 1.65) | 1.5 to 1.75, with 16 on 26 common and up to 1.8 for reading text |
| Small | 1.4 | 1.4 to 1.5 |
| Long-form | 1.65 to 1.75 | 1.6 to 1.75 |

- **Unitless,** so it scales with the size.
- **Tight leading is for short text.** Text that runs to three lines or more takes 1.4 at least, even inside a row of fixed height. A card description leaded at 1.1 is wrong and at 1.4 is right, because once it wraps to three lines it is body text. `leading-none` and `leading-tight` never go on body, a description or anything else that can wrap.
- **Leading runs inversely to size and directly with measure:** tight on large headings, looser on body; wider lines need more. Tune it to the face, the width, the language and the contrast rather than to one universal ratio. Serif body text takes slightly more than sans. Scripts with tall ascenders or descenders take more; dense product UI takes less.
- **Capitals.** An uppercase display head that can wrap never goes under 1.0 (1.02 to 1.08 recommended). A single-line capitals lockup may go under 1.02 only if it cannot wrap at 320px.
- Cramped and excessive leading both hurt; multi-line prose under 1.3 is a fault.

## Tracking and kerning

| Rendered size | Tracking |
|---|---|
| under 24px | 0 |
| 24 to 36px | -0.01em |
| 48px | -0.02em |
| 60px and up | -0.03em |
| floor | -0.04em |

- **Size-specific, never one value.** Large display text wants negative tracking, because letters read too far apart as they grow; body stays at 0; a fixed `letter-spacing` is wrong somewhere. Large headings look off at default tracking.
- **In `em`,** so it scales with the size.
- **By face.** On a regular-width face display runs -0.02 to -0.04em; on a condensed or very heavy face 0 to -0.015em. Two letters touching is a fault. -0.02 to -0.03em usually reads better than the floor. Per-face values follow a pattern: grotesques and geometrics take -0.02 to -0.035em (to -0.045em at the very largest sizes), serifs and slabs about half that (-0.012 to -0.02em, and -0.016 to -0.028em at the largest).
- **Small text is never tightened.** Under 16px tracking is 0; 0.01em is fine for small muted text. For readability make small text bigger, a little bolder or slightly looser. Body copy never takes tight tracking and is never tracked past 0.05em.
- **Capitals.** Text of 15px or under is not tracked past 0.03em ([Case](#case)). Where the brand's own labels are capitals, capitals of 14px or less take 0.05em, and small caps up to 0.1em.
- Native apps keep the platform's default tracking. Other scales for the same axis are under [Other approaches](#other-approaches).
- **The font carries its own kerning, and browsers apply it by default.** Turning it off with `font-kerning: none` fixes nothing. The one exception is a heading split into separate characters for an animation: kerning between separate boxes is lost anyway, so set `font-kerning: none; text-rendering: optimizeSpeed` on that heading so the glyphs do not shift when it splits. A heading split once into word masks is CSS or `motion` ([Motion recipes](motion-recipes.md)); one that must re-split when the width changes or the fonts arrive is a case G3 gives GSAP: SplitText with `autoSplit: true`, its animation created and returned inside `onSplit()`, and no `text-wrap: balance` on that heading, which interferes with the split ([GSAP](motion-gsap.md)).
- Without paired role tokens, `tracking-tight` (-0.025em) is the nearest utility for 48px and up; `tracking-tighter` (-0.05em) is past the floor.

## Case

- **Sentence case everywhere.** A widely tracked "OPENING HOURS" or "SPENT THIS WEEK" becomes "Opening hours" or "Spent this week".
- **Write the copy in its natural case** and change case only with `text-transform`, so that a redesign never forces the words to be retyped.
- **Small text is never capitals.** Labels, captions, table heads, nav links, tags, chips and anything else at 15px or below are neither uppercase nor small caps, and are tracked no wider than 0.03em. Two cases are allowed: a wordmark, and a control on a page whose display face is itself an uppercase face (tracked 0.04em at most). Otherwise the fix is the text face one step smaller, in sentence case (lowercase where the direction's voice is lowercase), untracked.
- **Body is never all capitals.**
- **Display case** is sentence case. All capitals or all lowercase is right only when the direction's display face is a capitals or lowercase face; then it is the rule for every head, and mixing cases within one direction is a fault.
- **Where a brand's labels are capitals,** they are short system markers. Never write a full sentence in tracked capitals.
- Arabic has no case and CJK takes no `text-transform` ([Other scripts](#other-scripts)).

## Measure, alignment and paragraphs

- **Body: 65ch, inside 45 to 75.** Most recommendations fall between 60 and 75 characters, a serif face allowed a little longer. Never full-width text on a large screen. On phones the column gives 35 to 60 characters, on desktop 60 to 75.
- **The unit does not matter; the cap and the result do.** `ch` is the width of the digit 0 in the current font, so `65ch` counts characters directly. With a 16px body, 60 to 75 characters come out at roughly 560 to 680px depending on the face, so any of `max-w-prose` (65ch), `max-w-xl` (576px) or `max-w-2xl` (672px) lands in range. Check the cap again whenever the body size changes.
- **How it is measured:** take the median width of prose lines and divide it by half the font size (a typical glyph advance), over `p`, `li` and `blockquote` blocks that are at least 120px wide and at least half as wide as the widest block. Under 45 is narrow, 45 to 75 comfortable, over 75 wide. Five or more samples give high confidence, two give medium, fewer give low.
- **Where it fails:** running prose whose `max-width` falls outside 45 to 75ch, or rendered lines near 88 characters or longer across more than three lines. A lede or caption of no more than two sentences may be as narrow as 28ch.
- **Heading measure rides on the element, in `ch`,** never on the heading group's wrapper: `h1` 20ch, `h2` 30ch, `h3` 40ch; a head at 60px about 24ch. The sub-line is capped at 36rem (`max-w-xl`); card text at 46ch.
- **Other content:** code 80 to 100 characters; headings may be wider than body.
- **Alignment.** `text-align: start`. Justify only in a specific editorial layout, and never without `hyphens: auto` and the right `lang`. Centring is [Layout](layout.md)'s decision.
- **Paragraph rhythm.** Paragraph spacing or a first-line indent, not both: together they mark the boundary twice. Working prose margins: 1rem under each paragraph; 2rem above and 1rem under `h1` and `h2`; 1.5rem above and 0.75rem under `h3` and `h4`.

```css
@layer base {
  h1 { max-inline-size: 20ch; }
  h2 { max-inline-size: 30ch; }
  h3 { max-inline-size: 40ch; }
  h1, h2, h3 { text-wrap: balance; }
  p, li { text-wrap: pretty; }
}
```

### Long text and `read` mode

- A reading column runs about 60 to 75 characters with body near 16px; 18px is right in `read` mode. Leading 1.65 to 1.75. Headings in a clear hierarchy, plus the wayfinding that carries the reader through. In a native app use the platform's body style and readable width.
- In a long document a heading may run in to its paragraph, set in the body's own type one weight heavier:

```css
.longform { max-inline-size: 65ch; }
.longform h2.run-in,
.longform h2.run-in + p { display: inline; }
.longform h2.run-in { font: inherit; letter-spacing: normal; font-weight: 700; }
```

- Where a project renders Markdown and already has Tailwind's typography plugin, `prose prose-lg` (with `max-w-none` when the column is capped elsewhere) is sounder than hand-styling the output. The kit has no such plugin.
- Finishing details on such pages: features and metadata are a `<dl>` whose `<dt>` is one weight heavier; a stat's title stays on one line with no icon; a one-field form is 20rem wide, and its input and button never share one border ([Components](components.md)).

## Wrapping, breaks and overflow

- **Headings and short blocks: `text-wrap: balance`** (`text-balance`). Never on paragraphs, and Chromium ignores it past six lines. **Body: `text-wrap: pretty`** (`text-pretty`), safe on any paragraph: it pulls a word down beside a lone last word; a two-word tail is fine.
- **Both are progressive enhancements, steered by the browser.** They do not guarantee that a particular word stays on the last line. Bound the measure and make sure natural wrapping still reads across widths, fonts and locales: `.hero-title { max-inline-size: 20ch; text-wrap: balance; }` or `max-w-xl text-balance`. Never promise an exact final line.
- **No lone words.** No paragraph leaves one word on its last line and no head of two or three lines ends on a stub, at 375 to 390 and at 1280. Balance the head, `pretty` the copy, or rewrite.
- **Hand breaks.** Forcing a last line with fixed `<br>` tags or strings of non-breaking spaces is not allowed, and neither is `whitespace-nowrap` combined with manual breaks. A `<br>` may go only between two phrases, where the thought itself turns, and it is checked at every width the heading renders at: on a phone a break that falls mid-line is worse than the browser's own wrap. A break never cuts a phrase in two. In a column too narrow for `balance` or `pretty` to help, edit the copy or widen the column. An uneven break can carry meaning (a headline landing on one word); make it deliberate and rare.
- **In Figma,** which has no balanced wrapping, break headings by hand at meaningful points with a line break in the text, not by narrowing the frame.
- **Do not put `text-wrap: balance` on text that a script splits into lines or words;** it interferes with the split.
- **Fix the face before the width.** Match the real font before adjusting a column to repair wrapping.
- **Long tokens.** A URL, an id or user content reflows when the element carries `overflow-wrap: anywhere` (`wrap-anywhere`) and its flex or grid parent carries `min-width: 0` (`min-w-0`). A flex child left at its intrinsic minimum width, or held by `whitespace-nowrap`, pushes the row wider instead. `word-break: break-all` is never set globally or on prose. `overflow-wrap: break-word` wherever a long word, link or id could escape its container. Labels and badges, where a wrapped line looks like a fault, take `white-space: nowrap`.
- **Text never shrinks to fit.** Containers grow with their text. Run the real copy at every breakpoint and fix what overflows.

### Truncating

Prefer wrapping. On a marketing page nothing a visitor must read is truncated; clamping is for previews (blog teasers) and product UI.

- **Decide per field, not globally.** Wrap anything a visitor needs whole to tell what it is (names, titles in a detail view): two lines are fine, four mean the column is too narrow. Truncate at the end for secondary metadata whose start carries the meaning (a role, a description, a last message). Truncate in the middle when items differ at the end (file names such as `Q3-report…v12-final.pdf`, emails sharing a long domain, paths, hashes), because end truncation makes them identical.
- **One line:** `overflow: hidden; text-overflow: ellipsis; white-space: nowrap` (`truncate`). **Several:** `display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden` (`line-clamp-3`); `line-clamp-2` keeps card heights predictable.
- **A truncated value needs a way back** to the full text: a tooltip or `title`, an expand, or the detail view.
- **Never truncate numbers, amounts, dates or anything a reader compares.** Give them the room.

## Numerals and OpenType

- **Tabular figures** (`font-variant-numeric: tabular-nums`, `tabular-nums`) on timers, counters, prices, numeric table columns, anything that updates, and display-size figures that compare. Every digit keeps one width, so nothing jitters, the layout does not shift and columns align. Figures in prose stay proportional.
- **One number format across the page:** `$48,210` is not followed by `$124,860.40`.
- **Columns of figures** align to the end with the decimals lined up. Where a direction sets figures in mono, the mono sets numerals and nothing else. In a figure-led direction of that kind, compared numerals are the mono at 400 and 500, tabular and right-aligned; labels stay in the text face; a lone figure may grow to display size in the mono at 500 and -0.04em; the hero head tightens to -0.035em on a leading of 0.95; and the serif never sets a head.
- **A display face with only old-style figures** ignores `lining-nums`; set figures in the text face.
- **When a line has a number, the number is the claim:** at least twice the scale of its sentence where it stands apart, emphasised by scale, then colour, then isolation, with weight last. Only supplied figures ([Copy](copy.md)).
- **Dates.** A relative time ("340 days ago") switches to an absolute date after about a week.
- **Properties over raw tags.** Where CSS has a property, use it: `font-weight: 650` rather than the `"wght"` axis tag, `font-variant-numeric: tabular-nums` rather than the `"tnum"` feature, `slashed-zero` rather than `"zero"`. On a fallback face that is not variable, `font-variation-settings` quietly does nothing, while `font-weight` still finds the nearest weight. Keep raw tags for custom axes (`"GRAD" 80`) and for features that have no property (`"ss01" 1`).
- **Optical sizing.** `font-optical-sizing` stays at `auto`, its default. Set `"opsz"` by hand only when the design means to separate optical size from the rendered size. Plenty of families still ship optical sizes as separate Text and Display files rather than as an axis.

| Axis | Tag | Controls |
|---|---|---|
| Weight | `wght` | stroke thickness, as `font-weight` |
| Optical size | `opsz` | details and spacing tuned for the size displayed |
| Width | `wdth` | glyph width |
| Slant | `slnt` | slant angle |
| Custom | for example `GRAD` (Roboto Flex) | whatever the designer built |

A font supports only the axes its designer included (Inter's variable file exposes only `wght` and `opsz`). A hero built on a word or an editorial headline needs a face with a weight or width axis.

| Feature tag | What it does | Reach it with |
|---|---|---|
| `tnum` | tabular numbers | `font-variant-numeric: tabular-nums` |
| `zero` | slashed zero, `0` distinct from `O` | `font-variant-numeric: slashed-zero` |
| `liga` | ligatures, joining pairs such as "fi" | on by default |
| `ss01` to `ss20` | stylistic sets | `font-feature-settings: "ss01" 1` |
| `cv01` to `cv99` | character variants | `font-feature-settings: "cv11" 1` |

- Features work the same on static and variable fonts, and a font ships only the ones its designer included. Slot meanings differ per font, which is why they are numbered: in Inter `ss01` gives open digits and `cv11` a single-storey a. Check the font's documentation.
- **Small capitals** through `font-variant-caps` and **superscripts and subscripts** (x², H₂O) through `font-variant-position`; both need the glyphs in the font.
- Use numeric, tabular, code and label features wherever the content benefits, and keep repeated roles identical across screens and states.

## Characters, underlines and rendering

| Instead of | Use |
|---|---|
| straight quotes | curly quotes; code keeps straight quotes |
| three full stops | the ellipsis character … |
| a plain space in "10 km", "10 MB", "⌘ K" (in a proportional face) | a non-breaking space, so the pair never parts ("250 W", never "250 / W") |
| uncontrolled word breaks | `&shy;` where a word may break, or `hyphens: auto` with the right `lang` |
| a hyphen in a range, two hyphens for an aside | where the brand's voice keeps dashes: the en dash character (U+2013) in a range of years, the em dash character (U+2014) for an aside. By default page copy uses neither ([Copy](copy.md)) |

- **Underlines from the font:** `text-underline-position: from-font; text-decoration-thickness: from-font`, or tuned by hand (`text-decoration-thickness: 1px; text-underline-offset: 3px`). A dotted `text-decoration-style` hints that a word carries extra information (an abbreviation, a defined term): `abbr { text-decoration: underline dotted; }`. Colour is the only part of a real underline that animates reliably: step `text-decoration-color` on hover, over the house hover time of 150ms ([Motion](motion.md)). Leave `text-decoration-skip-ink` at `auto`. An underline is at most 2px thick, with an offset of no more than 0.25em.
- **Font smoothing once, on the root:** `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale` (Tailwind's `antialiased` sets both). Never per component. It makes text crisper on macOS.
- **Every word is live text,** never baked into a picture, and it stays selectable. Decorative text (a drop cap, an outline) is built in CSS so it stays selectable and searchable; for stroked text use a static cut, since a variable font's overlapping contours show inside the letters.
- Text that sits low in a button or badge is trimmed with `text-box`, on the label element ([Polish](polish.md)).

## Loading and fallback

Inside the product the kit loads the fonts the direction names; these rules are what it must satisfy, and what to write in any other project.

- **Self-hosted, from the page's own origin.** No Google Fonts or Fontshare stylesheet, no `preconnect` to a font host: the floor rules out a third-party request and a licence the page cannot vouch for. Outside the product, in Next.js, use `next/font` (`next/font/local`, or `next/font/google`, which downloads at build time and self-hosts) rather than an external `<link>`.
- **Format.** `.woff2` on the web (Brotli-compressed, broadly supported). `.woff` only as a fallback for very old browsers. `.ttf` and `.otf` are uncompressed desktop formats, used only when nothing else exists.
- **Four files at most, only the weights used.** A static file holds one weight and style; a variable file holds a range (`font-weight: 589` works). A variable file does not always win: with only one or two weights, static files may weigh less; once there are several weights, optical sizes or custom axes, the variable file is usually the better choice, and one variable file replaces separate 400, 500 and 700 files. A typical set: the text face (one variable file, or regular and medium), the display file, and an italic only if a quotation is set in one.
- **Declare what the file really holds.** Check each file's actual weight and style before writing `@font-face`: a static medium declared as a variable family makes regular text too heavy.

```css
@font-face {
  font-family: "Text";
  src: url("/fonts/text-var.woff2") format("woff2");
  font-weight: 400 600;        /* the range in the file */
  font-style: normal;
  font-display: swap;
}
@font-face {                   /* metric-matched fallback; the four numbers are placeholders: take them from the face's published metrics */
  font-family: "Text Fallback";
  src: local("Arial");
  size-adjust: 104%;
  ascent-override: 92%;
  descent-override: 24%;
  line-gap-override: 0%;
}
```

- **`font-display: swap`,** so text shows at once and is never invisible while a font loads.
- **A fallback of the same build** (a grotesque falls back to `system-ui` or Arial, a serif to Georgia), with `size-adjust`, `ascent-override`, `descent-override` and `line-gap-override` so the swap does not reflow the first screen. Use metric overrides only where the face's metrics are published; do not tune them by eye. The fallback reserves the space; a font swap must not shift the layout.
- **Preload only the critical files:** the text regular and the display file. Never every variant.
- **Subset** to the scripts the page uses. Basic Latin alone is `unicode-range: U+0020-007F`; keep in the subset the typographic characters the copy uses (U+00A0, U+2018 to U+201D, U+2026) and its currency signs.
- **Set the family once at the root** and let everything inherit. In Next.js that is the font's class on `<body>` in the root layout, not an import in each page. A typical Next.js starter does the same for a sans and a mono through `next/font/google`, exposing each as a CSS variable on `html` next to `antialiased`.
- **No synthesis.** A browser fakes a weight or style the family does not ship, and the fake distorts the face. Load every face the design uses, including the italic if anything is set in italic. Then scope the guard: `font-synthesis: none` on display type and the wordmark, where the face is known and a fake is most visible; leave body text at the default, so emphasis in a fallback face or another script stays visible. To switch off one mode use the longhand: `font-synthesis-weight`, `font-synthesis-style`, `font-synthesis-small-caps` or `font-synthesis-position`.
- **Fallback stacks.** For the platform's own face, the root takes `system-ui, sans-serif`. A commercial brand face still needs a chain behind it, for example `"Helvetica Now", "Helvetica Neue", Arial, sans-serif` on the root.
- **Measure once the fonts are in.** Code that measures or splits text (fitted lines, a word-by-word reveal) waits for `document.fonts.ready`, since the fallback face has other widths. A family that never arrives fails a check; it does not ship in its fallback.

## Text colour, dark grounds, pictures and glass

- **Reading text** (sub-lines, card lines, list items, answers) is `foreground`, at 4.5:1 at least and 7:1 where it can be. Darker text on light grounds; never grey text on a grey ground (`text-foreground` on `bg-background`, not `text-muted-foreground` on `bg-muted`; in raw palette terms, gray-900 on white, never gray-400 on gray-100). Never 14px paragraphs or 15px grey card text.
- **`muted-foreground`** (4.5:1 or more) is for labels, dates and meta. Large text of 24px and up in a muted half or an inactive row holds 3:1 at least. On a `place` every text holds 4.5:1 and every word on a brand band 7:1.
- **The hero sub-line** may take `muted-foreground` when it is 18px or larger and still measures 4.5:1; nothing else that is read does.
- **A heading's grey run-on:** the heading carries a second, whole sentence in `muted-foreground` that does the sub-line's job, for example `<h2>Book a table in two taps. <span class="text-muted-foreground">We keep it for fifteen minutes.</span></h2>`. Being a full sentence in the same weight rather than one accented word, it is not caught by the one-colour rule for headings.
- **Ink is not pure black.** `foreground` is a near-black in the ground's hue ([Colour](color.md)). In film the ink is a charcoal (#383837, #575756), and pure black is kept for the hero figure or the wordmark.
- **Never opacity on text.** Mute with the token; opacity changes the contrast with whatever lies behind.
- **Dark grounds.** Light text on dark is compensated on three axes: slightly more leading (body 1.65 to 1.8, at 65 to 75ch), a touch more tracking, and weight judged on the render. A regular face reads optically heavier, so with a variable file drop the body 50 units (400 to 350); a light or thin cut loses its strokes, so it goes one step up when the face needs it. With static files keep 400.
- **Over a picture.** Words sit on a picture only in the hero and one closing band, on its calmest part, with contrast measured on the pixels behind them: 4.5:1, or 3:1 for display text. Never centred white type over a busy frame. Whether a scrim is allowed is [Imagery](imagery.md)'s decision.
- **Over blur or a translucent layer** flat grey text fails: use higher contrast, a slightly heavier weight and a small tracking bump, and put colour on a solid layer, not on the translucent foreground.

## Other scripts

- **`lang` and `dir`.** `lang` tells browsers and assistive technology which quotation marks, hyphenation, pronunciation and fallback fonts to use. `dir` goes on the document and on every element where the direction changes (`<html lang="ar" dir="rtl">`).
- **Mixed direction.** A value whose direction differs from its surroundings (a name, a number, a URL) goes inside `<bdi>`; digits are never reordered by hand. The bidirectional algorithm already keeps a run of digits left to right inside right-to-left text, and `<bdi>` repairs a value that the text around it would otherwise disturb.
- **Paragraphs align to their own script.** A snippet of one or two lines follows the direction around it. From three lines up, a paragraph aligns to its own script, so English inside a right-to-left page stays left to right and start-aligned: give that paragraph `text-align: start` and its own `lang` and `dir`.
- **Tall scripts and diacritics** (Vietnamese, Thai) are clipped top or bottom by a tight line-height with `overflow: hidden`: loosen the leading, or do not clip text boxes.
- **Translation lengthens text.** Test long headings and localisation expansion before fixing a measure or a line count.
- Mirroring and logical properties belong to [Layout](layout.md) and [Responsive](responsive.md).

### Arabic, Persian, Urdu and Hebrew

| Subject | Rule |
|---|---|
| Family | one drawn for the script with real weights, never a Latin family that drops through to a system Arabic face; partnered with a Latin family of the same design, so mixed lines keep one texture |
| Tracking | 0 always, even on large display text: tracking in either direction separates letters that are meant to join, and the word falls apart |
| Case | the script has none, so no uppercase and no sentence-case fix exists; labels rank by size, weight and colour alone |
| Italic | none exists; a browser's slanted fake looks broken, so stress with weight or colour |
| Size | Arabic reads smaller than Latin at the same size: body 15 to 17 (here 16 or 17), captions 13 at the very least (here 14) |
| Leading | body 1.6 to 1.8, headings 1.3 to 1.4; the 1.02 to 1.08 of a Latin hero cuts off the marks above and below the letters |
| Alignment | start-aligned; short interface text is never justified, and no word is stretched with tatweel (U+0640) to fill a line |
| Digits | a single system per screen: Western 0 to 9 (usual in North Africa and in technical products), Arabic-Indic U+0660 to U+0669 (the Gulf, Egypt, anything traditional or religious) or Persian U+06F0 to U+06F9. Produce them with `Intl.NumberFormat` (`"ar-EG"`, `"ar-SA"`, or `"ar"` plus `numberingSystem: "latn"`), never by assembling strings |
| Columns | figures stay `tabular-nums` and align to the column's end, which here is its left edge |
| Scripture | a face made for reading it (Amiri Quran or a mushaf face), kept apart from the interface family; a verse ends with U+06DD and its number in the screen's digit system, never in a glowing pill |

Open-licensed families by the character of the product (check the kit's catalogue):

- **Precise, technical, calm:** IBM Plex Sans Arabic, partnered in Latin by IBM Plex Sans, with IBM Plex Mono available for figures.
- **Neutral and everyday:** Noto Sans Arabic beside Noto Sans; Noto Kufi Arabic may set large headlines.
- **Warm, friendly and modern:** Readex Pro covers both scripts; Reem Kufi may set the hero headline and nothing else.
- **Persian first:** Vazirmatn for both scripts.
- **Literary, traditional or religious:** an interface in Noto Sans Arabic or IBM Plex Sans Arabic with its matching Latin, and Noto Naskh Arabic or Amiri for headlines and reading text.

For Hebrew, Noto Sans Hebrew, Heebo or Rubik under the same rules; for Urdu reading text, Noto Nastaliq Urdu. Cairo and Tajawal set on every element at every weight are what an unchosen Inter is in Latin: keep them only where a real brand uses them.

### Chinese, Japanese and Korean

- Body leading 1.75 to 1.85; display 1.15 to 1.25 (about 1.0 for a 900-weight Song face such as Noto Serif SC at display size).
- Tracking 0. No `text-transform: uppercase`.
- Full-width punctuation (，。：；！？) and 「」 quotation marks; no full stop at the end of a headline.
- A space between Han characters and Latin letters or digits (使用 Claude, 2024 年).
- One font for each sentence. Scope these rules with `:lang(zh)` or a `<span lang="zh">`. In the font stack, list the CJK family after the Latin face, so Latin characters are drawn by the Latin face and only CJK characters fall through to the CJK family.

Noto pairings by script: Vietnamese, Be Vietnam Pro over Noto Sans; Japanese, Noto Serif JP over Noto Sans JP; Korean, Noto Sans KR; Traditional Chinese, Noto Serif TC over Noto Sans TC; Simplified Chinese, Noto Sans SC; Arabic, Noto Naskh Arabic over Noto Sans Arabic; Thai, Noto Sans Thai; Hebrew, Noto Sans Hebrew.

## Pairings by class and character

A generic pairing is the last authority. Reach for one only when the brief, the brand kit and the direction's traits leave the face open; name the result as a default; test it against [Faces that need a reason](#faces-that-need-a-reason); confirm the licence; and take the files from the kit, never from a link a table gives. Devault's own pairings are in `font-pairings.json` ([Catalogues](#catalogues)).

**How to choose.** Begin with the business kind and the direction's mood, settle the class, shortlist two or three pairings, and set the real headline in each. Where several fit, the house takes one by a seeded draw that avoids the account's last three ([Process](process.md)). Dealing works too: draw three pairings suited to the page kind, use the first, and move on only if the first fights the client's logo or photographs, or the headline breaks badly in it.

### What each class suits

| Class | Suits |
|---|---|
| Neo-grotesque | the commonest class. Its more technical faces lean to tech and software (developer tools, platforms, AI, design software, consumer apps); its plainer, warmer faces to services and shops (clinics, law firms, agencies, media, trades, studios) |
| Soft grotesque | consumer products and brands with some character |
| Geometric sans | fintech, data, games, consumer apps, friendly shops |
| Serif over a plain sans | `product` and `service`: bakeries, cafés, bookshops, guesthouses, law, finance, schools |
| Slab | workshops, bike shops, outfitters, trades |
| Soft (rounded) | cafés, bakeries, children, wellbeing |
| Wide | games and esports; hardware, vehicles, equipment |

A pairing worth keeping records more than two names: the display face's loaded weight range (400 to 600 is typical) and its weight on tech pages (400 or 500), its width, its tracking at large and at the largest sizes, the size correction it needs against the scale, and any axes it offers (`opsz`, `wdth`, or a softness or quirk axis). A mono partner in any table is replaced here by the system stack.

### By character

| Character | Interface face, by trait | Partner, by trait | Open faces of that build |
|---|---|---|---|
| Precise, technical, calm | a neutral neo-grotesque | a matching mono, for figures and meta only | Geist, Inter or IBM Plex Sans; Geist Mono, IBM Plex Mono or JetBrains Mono |
| Warm, friendly, human | a humanist sans | a text serif, on the hero headline only | Figtree, DM Sans or Instrument Sans; Newsreader or Instrument Serif |
| Editorial, literary, crafted | a plain sans for the interface | a display serif for headlines | Instrument Sans or Inter; Fraunces, Newsreader or Instrument Serif |
| Playful, bold | a grotesque with character | none needed | Bricolage Grotesque or Space Grotesk |

Partners may cross rows. Most of the faces named are on the needs-a-reason list, so read each row as a trait to ask the kit for. The mono becomes the system stack, and mono is never used for small labels.

### Single families and stock pairings

- **One family can carry a whole page** in several looks: a neutral grotesque for Swiss minimal or a dark, cinematic page; a geometric sans for a Bauhaus look; a hyperlegible face (Atkinson Hyperlegible) where accessibility leads; a mono throughout for a terminal or raw brutalist look; Roboto for a Material 3 page; the Noto Sans family for Korean, Chinese, Thai or Hebrew.
- **The stock pairings** (Inter alone; Playfair Display over Source Sans; Poppins over Open Sans; Merriweather over Lato) all sit on the needs-a-reason list, as do the faces generic tables reuse most (Inter, Space Grotesk, Outfit, Plus Jakarta Sans).
- **How worn a face is** shows in its popularity: the most used families on Google Fonts include Roboto, Inter, Lato, Open Sans, Roboto Mono, Arimo, Montserrat, Noto Sans, Rubik, Kanit, Poppins and Merriweather. Search a font directory by its keywords for a trait, by its variable axes when a hero needs a weight or width axis, and by subsets for script coverage.
- **Licences.** Nearly every Google Fonts family is under the SIL OFL; a few dozen are Apache 2.0 and a handful the Ubuntu Font Licence. Confirm the family's own licence file before use.
- **Old-style figures.** A display face whose figures are old-style leaves figures to the body face ([Numerals and OpenType](#numerals-and-opentype)).

## For product UI

Rules that hold on app screens (`operate`), not on a marketing page.

- **One family is often right.** A well-tuned sans carries headings, buttons, labels, body and data; no display and body pairing is needed. Default to the platform's system font before a custom face (it ships optical sizing, tracking tables and legibility tuning) and override only with a reason.
- **A fixed `rem` scale, not fluid.** Users view at a consistent density, and a fluid h1 that shrinks in a sidebar looks worse.
- **A tighter ratio: 1.125 to 1.2** between steps. There are more type elements than on a brand surface, and exaggerated contrast makes noise.
- **Measure.** Prose still runs 65 to 75ch; data and compact UI can run denser; tables at 120ch and more are fine.
- **Restraint:** components inherit the family and never set `font-family`; optical sizing stays on; body 400; two weights, 400 and 500, with 500 on button and badge labels; two text colours; one paragraph style; no uppercase, no eyebrows, no opacity on text; numbers that change are tabular.
- **Sizes.** Long-form body starts at 16px, moving only for a reason you can name (a face that runs small, a narrow measure, a dense professional tool). UI text can go smaller: inputs and menus from 14px, captions from 13px, rarely under 12px. Inputs still render at 16px on phones ([Responsive](responsive.md)). Respect the user's text-size setting.

| Scale | Values |
|---|---|
| A starter by role | display 36px, 2.25rem, leading 1.1, 600; title 24px, 1.5rem, 1.2, 600; heading 18px, 1.125rem, 1.3, 600; body 16px, 1rem, 1.5, 400; caption 13px, 0.8125rem, 1.4, 400 |
| Compact app chrome | page title 28 to 36 on 1.15 at 400 to 500; card figures 28 to 32 on 1 at 500, tabular; logo wordmark 16 to 18 on 1 at 500 to 600; body and nav items 14 to 15 on 20 to 22 at 400 to 500; secondary text and captions 13 to 14 on 20 at 400; small labels, meta and counts 12 on 16 at 400 |
| Semantic token roles | headings at 2xl, 3xl and 4xl; body at base with sm and lg; label at sm; caption at xs |

```css
:root {
  --ui-display: 2.25rem;   /* 36 */
  --ui-title: 1.5rem;      /* 24 */
  --ui-heading: 1.125rem;  /* 18 */
  --ui-body: 1rem;         /* 16 */
  --ui-caption: 0.8125rem; /* 13 */
}
h1 { font-size: var(--ui-display); }
h2 { font-size: var(--ui-title); }
h3 { font-size: var(--ui-heading); }
```

With Tailwind, write the classes for each heading level once, in a component or in `@layer base`, instead of repeating them at every use. Truncation, clamping and middle truncation ([above](#truncating)) are mostly product-UI tools.

## Type on other surfaces

Each of these surfaces belongs to another module. The values are kept here because they are type decisions.

### Film ([Video](video.md))

| Subject | Rule |
|---|---|
| Family | the brand's own heading and text faces, whatever their class, or a single neo-grotesque when there are none. One family throughout, never a new font and colour for each beat. A serif either is the brand's heading voice in that role everywhere or speaks one deliberate line as a second voice. A film has one second face at most (a serif set against a sans interface for one emotional line, or a pixel or stepped face for a name), and never a stray serif-italic accent word |
| Weight | 400 to 650: 400 for statements and interface, 450 to 550 for hero words and numerals, 600 for the wordmark alone, 650 for one word, one pill or one interface label. No bold display faces. As copy turns into brand, weight climbs only about 20% (400, 450, 480). Bold is the habit that gives a film away: stay at 400 to 550, with bold only on a wordmark (600 or less) or one word of a headline |
| Emphasis | change size, colour on one word, or the second face, never bold; by scale first, then colour, then isolation, weight last; when two elements fight, delete one |
| Numbers | the number is the hero at twice the scale of its line or more. A statement and a figure sharing a frame: sentence at 6.5 to 8% of frame height, figure at 22 to 29% (about 3.5 times). One signature only: a heavy numeral beside regular words (figure at 16% of height, words at 7.5%). Scale of 4 to 33% of height and colour carry hierarchy |
| Case and tracking | sentence case or lowercase; no tracked-capitals labels; -1.5% to -5% em at display sizes (-1 to -6px at 82 to 154px), normal when small, numerals tight |
| Entrance | a headline word lands whole on one frame, or enters from an offset (0.03 to 0.24 of frame height from below, or 16 to 32px toward the entry side) with 3 to 6px of blur clearing in 4 to 8 frames; never an opacity ramp |
| Meaning | a key word with a physical meaning acts it out: a line cuts "divided" in half; "spread out" opens its own letter-spacing; "squeezed" closes it; "weighed down" droops; in a sentence about what matters most, every word leaves but "matters", which stays and grows; a word set too large for the frame makes the camera travel along it; or the product acts inside the sentence (a switch stands in for "done" and turns on, an input box opens between two words of the headline, a pointer drags a stray word back into place). Keep it for the one or two words the film turns on, once, in the film's single motion language and timing; it uses up one beat |
| Name | the product name in the brand's own face, lit by light rather than bloom; a different wide grotesque with blown-out bloom reads as a pasted-in template title |

On a page a performed word is a candidate for the one signature moment, in CSS or GSAP (the word split by SplitText), with a still for reduced motion ([Motion](motion.md)).

### Banners, social images and canvas art ([Brand collateral](brand-collateral.md))

- **Banners:** two typefaces at most; body 16px or more; headline 32px or more on digital formats; contrast 4.5:1; an ad takes seven words a line and three lines at most.
- **Social images at 1080px wide:** headline 48 bold or black, sub-headline 32 semibold, body 24 regular, caption 18 regular or light, action 28 bold. The absolute minimums are a 24px headline and 16px body; the set above is what to work to.
- **Canvas art:** thin faces at weights 200 to 300, a clean geometric sans, small sizes for labels and large ones for impact. Open faces (SIL OFL 1.1) that suit it include Arsenal SC, Big Shoulders, Boldonse, Bricolage Grotesque, Crimson Pro, DM Mono, Erica One, Geist Mono, Gloock, IBM Plex Mono, IBM Plex Serif, Instrument Sans, Instrument Serif, Italiana, JetBrains Mono, Jura, Libre Baskerville, Lora, National Park, Nothing You Could Do, Outfit, Pixelify Sans, Poiret One, Red Hat Mono, Silkscreen, Smooch Sans, Tektur, Work Sans and Young Serif; a full set of their files weighs several megabytes, so load only what the piece uses.

### Figma files

Use the font the user or the brand names, after checking that it is available and what its exact style names are, since they vary by family ("SemiBold" in one, "Semi Bold" in another). One typeface a file unless a pair is asked for, with a mono beside it only for code, data or figures. No italic styles and nothing heavier than bold. Sizes come only from the scale steps (128, 96, 72, 60, 48, 36, 30, 24, 20, 18, 16, 14, 12), an off-scale size snapping to the step below with that step's line height. Every text layer takes one of the named styles above (the six Headings, five Titles, six Bodies, four Buttons and five Captions), capitalised exactly so and filed in folders by group (Heading / Heading 1, Body / Body 4, Button / Button-md); changing the weight of a styled layer detaches it from its style. A heading never ends on one word alone.

### Diagram artifacts and decks

- **Generated diagram artifacts** ([Diagrams and charts](diagrams-charts.md)): one mono family (JetBrains Mono, falling back to `ui-monospace, SFMono-Regular, Menlo, Consolas`) for the interface and the diagram's chrome, rank shown by weight, scale, spacing and case, and never a display font anywhere inside the artifact. Headline 700, 1.5rem, leading 1.2, -0.025em (the artifact title only); title 600, 0.875rem, 1.4 (panels, cards, selected objects); body 400, 0.75rem, 1.55 (explanatory copy); label 700, 0.625rem, uppercase at 0.12em, 1.35 (state, modes, metadata, proof markers). These sizes are for diagrams; a page does not copy them.
- **Slide decks** ([Slides](slides.md)) choose distinctive faces over generic ones (Arial, Inter) and follow the CJK rules above.

## Checks

| Id | What to verify | How to tell | Fix | Kind |
|---|---|---|---|---|
| TYP-01 | Family count | More than two loaded families, the system mono stack aside; a third without exactly one role, unless the chosen direction declares three families as its material (the fitted-lines direction); more than three in any case (as a score out of 100: two or fewer 100, three 80, more 50) | Display, text, one outlier role | machine |
| TYP-02 | A reason for a common face | Display or body face is on the needs-a-reason list and the direction gives no reason from the brief, brand kit or project | Ask the kit for the trait, or record the reason | judgement |
| TYP-03 | Font files | More than four files; a format other than WOFF2; a request to a font host that is not the page's origin | Drop unused weights; convert; self-host | machine |
| TYP-04 | Loading | No `font-display: swap`; no metric-matched fallback; more than two preloads; layout shift from the swap above 0.1; a declared family that never loads | Add the descriptors; preload the text regular and the display file only | machine |
| TYP-05 | No synthesis | A computed weight or style with no matching loaded face; `font-synthesis: none` on body text | Load the face or use one the family ships; scope the guard to display type | machine |
| TYP-06 | Sizes on the scale | A font size off the steps (128, 96, 72, 60, 48, 36, 30, 24, 20, 18, 16, 14, 12); more than eight distinct sizes in use (as a score: eight or fewer 100, up to fourteen capped at 92, up to twenty at 82, more lose 10) | Snap to the step below, or up to the floor | machine |
| TYP-07 | Role sizes | At 1440: h1 outside 60 to 96 (128 only for a declared poster head); median h2 below the hero under 36; body under 16. At 390: h1 outside 36 to 48; inputs under 16 | Set the role's step | machine |
| TYP-08 | Size floors | Reading text under 16; any text under 14 that is not a legal line; anything under 12 | Raise it, or cut the text | machine |
| TYP-09 | Ratio and order | A heading level under 1.25 times the next at 1024 and wider (1.2 below); an h1 smaller than an h2; a figure larger than the h1; a heading the size of body | Move the level a step | machine |
| TYP-10 | One size per role | The same kind of element (card title, figure, address) at two sizes or weights | One role token | machine |
| TYP-11 | Weights | More than three weights in running use (as a score: three or fewer clean, four to five capped at 90, six to seven at 80, more lose 15); 700 to 900 on a head with no reason; under 400 below 18px; 100 to 300 below 28px | 400 and 500, one third weight | machine |
| TYP-12 | One style per heading | A heading holding a second weight, style, colour or face; gradient text; an italic word in a roman head | One style; stress by a line break or a second line | machine |
| TYP-13 | Italic and mono in their places | Italic outside quotations and attributions; mono on labels, captions, meta, table heads or nav when the content is not code, a figure or a measurement | Roman at one weight up; text face a step smaller | machine |
| TYP-14 | Leading | Display outside 1.0 to 1.15 (house 1.05); section head off 1.15; item title off 1.3; body outside 1.5 to 1.65 (to 1.8 on dark or in long text); small off 1.4; text wrapping to three lines under 1.4; prose under 1.3; an uppercase head that can wrap under 1.0; a single-line capitals lockup under 1.02 that could wrap at 320px; a line height in px or rem | The role's value, unitless | machine |
| TYP-15 | Tracking | Off the size table (0 under 24px, -0.01em at 24 to 36, -0.02em at 48, -0.03em at 60 and up); tighter than -0.04em anywhere; negative under 16px; non-zero on body, or body past 0.05em; in px; two letters touching | The value for the rendered size, in em | machine |
| TYP-16 | Case | Uppercase or small caps at 15px or under, or tracking past 0.03em there, outside a wordmark or a capitals-display direction (0.04em on its controls; brand capitals of 14px or less at 0.05em); all-capitals body; capitals typed into the content | Sentence case; `text-transform` only | machine |
| TYP-17 | Measure | Prose outside 45 to 75 characters at 768 and wider (35 to 60 on phones), or lines of about 88 characters over three lines (a lede or caption of two sentences may sit from 28ch); h1 past 20ch, h2 past 30ch, h3 past 40ch; sub-line past 36rem; card text past 46ch; a measure set on a wrapper instead of the text element | `max-width: 65ch` on the text element | machine |
| TYP-18 | Alignment | `text-align: justify`, or justified text without `hyphens: auto`; hard `left` where `start` is meant | `text-align: start` | machine |
| TYP-19 | Heading lines | A heading over three lines at 390, 768 or 1440; an h1 over 90 characters | Shorter copy, or the next size down | machine |
| TYP-20 | Wrapping | A heading without `text-wrap: balance`; `balance` on a paragraph; a lone last word or a stub line at 390 or 1280; a `<br>` that lands mid-line at 390; chains of non-breaking spaces | `balance` on heads, `pretty` on body; break only between phrases | machine |
| TYP-21 | Overflow | Text clipped or overflowing at 320px or at 200% zoom; `word-break: break-all` on prose; a long token widening a flex row; text scaled down to fit | `overflow-wrap: anywhere` with `min-width: 0`; let containers grow | machine |
| TYP-22 | Truncation | Truncated text with no way to the full value; a truncated number, amount or date; `-webkit-line-clamp` without `display: -webkit-box` | Wrap, or add the way back | machine |
| TYP-23 | Numerals | A price, timer, counter, numeric column or comparing display figure without `tabular-nums`; two number formats on one page; a number separated from its unit | `tabular-nums`; one format; a non-breaking space | machine |
| TYP-24 | Properties, not raw tags | `font-variation-settings` with `"wght"` or `"opsz"`; `font-feature-settings` with `"tnum"` or `"zero"`; `font-kerning: none` on text that is not split | The matching property | machine |
| TYP-25 | Units and smoothing | Body `font-size` in px; `letter-spacing` in px; font smoothing set inside a component | rem, em, and the root | machine |
| TYP-26 | Characters | Straight quotes, `...` or `--` in rendered text; a plain space inside a unit pair | The typographic character | machine |
| TYP-27 | Text colour | Reading text under 4.5:1 (the aim is 7:1); `muted-foreground` on text that is read (the hero sub-line at 18px and up aside); muted text of 24px and up under 3:1; on a `place`, any text under 4.5:1 or a brand-band word under 7:1; opacity on text; grey text on a grey ground | `foreground`; mute by token | machine |
| TYP-28 | Dark ground | Body leading under 1.65 or a measure over 75ch on a dark page; weight not checked on the render | Raise the leading; adjust weight one step | judgement |
| TYP-29 | Fluid type | A `clamp()` outside a type-led hero or variance 8 to 10; a preferred term with no viewport or container unit; a pure `vw` size; a display over 128px | Stepped sizes, or `rem` plus `vw` inside the ceiling | machine |
| TYP-30 | Script | A document without `lang`; right-to-left text without `dir`; tracking, italic or uppercase on Arabic; Arabic body leading outside 1.6 to 1.8 or headings outside 1.3 to 1.4; Arabic body under 15px or captions under 13px; CJK body leading outside 1.75 to 1.85, or tracking or uppercase on CJK; mixed digit systems; a mixed-direction value without `<bdi>` | The script's values | machine |
| TYP-31 | Live text | Words inside an image; a headline rendered as a picture | Set it as text | judgement |
| TYP-32 | The base | Missing any of the three essentials (a 16px base, a body leading of 1.5, semantic colour tokens), or showing any of the three base faults (body text under 12px, grey on grey, raw hex in a component) | Restore the base | machine |
| TYP-33 | Words over a picture | Text on a picture outside the hero and one closing band; contrast measured on the pixels behind them below 4.5:1, or below 3:1 for display text; centred white type over a busy frame | Move the words to a calm area or off the picture ([Imagery](imagery.md)) | machine |
| TYP-34 | Collateral | A banner with more than two typefaces, body under 16px, a headline under 32px, or an ad line over seven words or three lines; a 1080px social image with a headline under 48px or body under 24px | The surface's minimums ([Brand collateral](brand-collateral.md)) | machine |
| TYP-35 | Product UI | A fluid size on an app screen; a step ratio outside 1.125 to 1.2; a component that sets its own `font-family`; an input under 16px on a phone | Fixed `rem` roles; inherit the family | machine |

## Other approaches

- **Bans and defaults (T1).** House: no face is banned and none is a default; a very common face needs a reason. Other approaches: a ban list of the same faces, right as the needs-a-reason list; a fixed permitted list (Geist, Manrope, Geist Mono and Poppins only, with Inter, Roboto, Arial, Open Sans and Helvetica forbidden), never taken as law here; Inter as the default face, right when the brand already uses it; the system font as the default, right on `operate` screens.
- **How many families, and mono (T2).** House: one or two, with the system mono stack for code and figures only. Other approaches: one family only, with a mono beside it solely where code, data or numeric interface needs one, right at variance 1 to 3 and in film; one interface family plus a single partner (a mono for figures and meta, or a display face for big headlines), right in app chrome; a third family as an outlier, or rarely more than three, on the view that marketing pages carry more than apps (the third role goes to the system stack here); a loaded mono for the tech kinds, mono on small labels or mono eyebrows, overruled; an all-mono system, right only when the direction's material is mono.
- **Where faces come from (T3).** House: the kit's catalogue, self-hosted. Another approach: loading from Google Fonts with `preconnect`, or from Fontshare, overruled by the floor (a typical such stack is Inter over `system-ui, -apple-system, sans-serif` with JetBrains Mono or Fira Code, at 400 to 700 with `display=swap`). Self-hosting through `next/font` agrees with the house.
- **`font-display`.** House: `swap`. Another approach: `optional`, right when layout stability matters more than the face showing on a first visit.
- **Heading weight (T4).** House: heads 500, body 400. Other approaches: bold heads at 600 to 700 over a 400 body with 500 labels (one brand scheme: 400 body, 500 buttons and nav, 600 sub-heads, 700 headings and calls to action; another puts links at 500 and buttons at 600); semibold on a landing page and regular in a Figma file; 600 throughout an app starter; extremes such as 300 beside 800; 400 to 500 throughout; two weights, 400 and 500, with 600 kept for rare emphasis. Heavier or thinner is right when the display face is built for it or the brand uses it.
- **Light weights.** House: 100 to 300 from 28px. Another approach allows them from 20px.
- **Does weight carry emphasis?** House: size first, weight last, and one weight step for emphasis in running text. Other approaches: emphasis by weight because it adds presence without taking space, right in dense interface; hierarchy from size and colour alone.
- **Emphasis inside a heading (T5).** House: none. Other approaches: italic banned everywhere, or banned for emphasis (the house keeps it for quotations and attributions); one accented word as a direction's signature, or colour inside one word once a page, right once, in the hero, when the direction names it; one word stressed by colour or a second face, right in film.
- **Display case (T6).** House: sentence case. Other approaches: a display face set in all capitals or all lowercase, right when the direction's face is one; small capitals tracked 0.05em to 0.22em, right only where the brand's labels are capitals, and then short.
- **The scale (T7).** House: Tailwind's steps by role. Other approaches, all snapped to the steps here: a display-heavy scale of 84, 52, 25 and 21, with the h1 rungs at 84 (5.5 or 6rem on a display-heavy direction, 7rem for one word) and 60; 13px labels and a 38px stat; a modular 1.25 ladder (61, 49, 39, 31, 25); quotations at 28 / 24. A quiet `place` scale (h1 48, section head 32) is overruled by the floors and right only when a `place` brief asks for a quiet page led by photographs. Smaller app scales belong to app screens.
- **Phone sizes.** House: h1 36 to 48, section head 30, body 16. Other approaches: h1 38 and h2 30; an h1 of 36 to 44; 32 / 28; an h1 anywhere from 28 to 60. All snap to the house steps.
- **Card titles.** House: the item-title size (24 / 20). Another approach: 20 / 18, right in a dense grid.
- **Figures.** House: a supplied figure in its sentence, or alone at display size with its unit and source. Other approaches: figures at 28 to 32 on a line-height of 1, weight 500, tabular; a stat at 38 / 28, kept below the h2; real figures at 60; in film, the number as the hero at twice the size of its line.
- **The sub-line.** House: 20 / 18. Another approach: 18 to 20 on a leading of 28 to 30.
- **Ratio.** House: 1.25 between heading levels, 1.2 under 1024 (the house phone sizes, 36 and 30, give 1.2). Other approaches: 1.3 from 1024; 1.125 to 1.2 on product UI.
- **Section-head floor.** House: never under 36 at 1440. Another approach fails a median under 40, the stricter reading, right at density 1 to 7, where the head is 48.
- **Leading from the step or the role.** House: the role decides. Another approach: each step's own line height (60 on 60, 48 on 48) with no independent leading, right when auditing a project built on bare utilities.
- **Snapping.** House: down to the nearest step, never under a floor. Another approach: always down, which would put 13px labels at 12.
- **Display ceiling and fluid type (T8).** House: 72 by default, 60 to 96, stepped; `clamp()` to 128 for a type-led hero or variance 8 to 10. Other approaches: a 6rem cap with `clamp()` for fluid type in general; poster shapes at `clamp(4rem, 10vw, 9rem)`, full size by 1440 and held at 1920; a grid-led poster direction at `clamp(4.5rem, 10.2vw, 10rem)` on -0.045em and a leading of 0.9, right only in that direction; a hero of 56 to 72.
- **Tracking (T9).** House: by size, floor -0.04em. Other approaches: a flat -0.02em on every large heading; -0.01 to -0.02em from 24px; -0.02em from 40px and -0.03em from 56px; -0.5% to -4.5% from 40px; down to -0.045em, right only in a poster direction; -0.02em on display and 0 on headings; no tracking at all (app screens); small text tracked slightly positive (the house keeps 0 and allows up to 0.03em).
- **Body size, floors and measure (T10).** House: 16 on 65ch, nothing read under 14, 12 for legal lines. Other approaches: 62 characters with nothing under 13; lines under 80 characters; strain only below 12px for running text and 11px for functional text; 13px captions and a 14 to 15px body (app chrome); 14px for secondary text. 18px body is right in `read` mode.
- **Sub-line colour.** House: `foreground`, or `muted-foreground` for the hero sub-line at 18px and up. Other approaches: every sub-line in ink at 7:1; the hero sub-line in a secondary colour.
- **Contrast target.** House: 4.5:1 is the floor and 7:1 the aim for reading text. Another approach: 7:1 for everything read, right on a `place` brand band and wherever the palette allows it.
- **Two tones in a heading.** House: one colour per heading; the grey run-on (a second, muted sentence inside the heading) is kept because it is a sentence that replaces the sub-line, not an accented word.
- **Figures in mono.** House: tabular figures in the text face, or the system mono where the direction treats figures as measurements. Other approaches: `tabular-nums` and never a mono; a loaded mono for numerals and nothing else, right in a figure-led direction.
- **Hand breaks.** House: `balance` first; a `<br>` only between phrases, checked at 390. Other approaches: breaks inserted at meaningful points by default, right in Figma; no hard-coded breaks at all.
- **Synthesis.** House: load every face; `font-synthesis: none` on display type only. Other approaches: `none` on the whole page; synthesis allowed back on body and interface text. All agree that nothing may be faked.
- **Kerning.** House: never switched off, except on a heading split into characters for animation, where the split loses it anyway.
- **Optical sizing.** House: `auto`.
- **Weight on dark.** House: judged on the render. Other approaches: body weight lowered by 50; a face raised one step when it needs it. Both add leading.
- **Underline hover.** House: a colour change over 150ms. Another approach: 200ms.
- **Dashes.** House: none in page copy ([Copy](copy.md)). Another approach: en and em dashes as the proper typographic characters, right where the brand's voice keeps dashes.
- **Tailwind's typography plugin.** House: only where a project already has it. Another approach: the plugin for all rich text.

## Catalogues

| File | What it holds for type |
|---|---|
| [font-pairings.json](../data/catalogues/font-pairings.json) | 74 pairings of open-licensed families, each with its display and text face, licence, mood, fit and weights. The last resort, used when the brief, the brand kit and the direction's traits leave the face open, and named as a default ([Pairings by class and character](#pairings-by-class-and-character)) |
| [themes.json](../data/catalogues/themes.json) | 50 complete page themes; each theme's type (faces, weights, tracking) sits beside its palette, radius, density and motion level, as a worked example of a direction's type block |
