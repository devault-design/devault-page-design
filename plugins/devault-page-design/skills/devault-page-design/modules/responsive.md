# Responsive

> Decides how a page holds from 320 to 1920 pixels wide, and across input methods, text sizes and languages: the base (viewport, root overflow, height units, safe areas), breakpoints and what changes at each, re-planning a section for tablet and phone, phone type and spacing, touch and pointer, container queries, long, short and missing content, and languages including right-to-left. Read it with [Layout](layout.md) at the build step and again before review. It leaves the grid and the spacing scale to Layout; the type scale to [Typography](typography.md); target size, zoom and reflow as conformance to [Accessibility](accessibility.md); hover and press behaviour to [Interaction](interaction.md); image formats and loading to [Performance](performance.md) and [Imagery](imagery.md); the navigation component to [Components](components.md); native apps to [Native](native.md).

## Contents

- [Essentials](#essentials)
- [The base](#the-base): viewport and root, height units, safe areas
- [Breakpoints](#breakpoints)
- [Widths to check](#widths-to-check)
- [Re-planning for tablet and phone](#re-planning-for-tablet-and-phone): principles, phones, tablet, wide, by composition, the hero, navigation, tables, images, a paged page
- [Phone type and spacing](#phone-type-and-spacing)
- [Touch and pointer](#touch-and-pointer)
- [Container queries](#container-queries)
- [Long, short and missing content](#long-short-and-missing-content)
- [Languages and right-to-left](#languages-and-right-to-left)
- [Film and video on phones](#film-and-video-on-phones)
- [Print and email](#print-and-email)
- [For product UI](#for-product-ui)
- [Checks](#checks) · [Other approaches](#other-approaches)

## Essentials

1. **Every page renders without fault from 320 to 1920 pixels, with no sideways scroll and nothing clipped.** The floor: readable and usable at 390, 768 and 1440, reflowing down to 320. Check those, and 1920 for the held container. Clipping at 320 or at 200% zoom blocks.
2. **Mobile-first on Tailwind's breakpoints.** Unprefixed classes are the phone; type and gutters change at 640, layout at 768 and 1024, the gutter widens at 1280. Two or three breakpoints an element.
3. **`overflow-x: clip` on `html` and `body`; never `100vw`.** `hidden` breaks sticky; `100vw` includes the scrollbar.
4. **Viewport meta `width=device-width, initial-scale=1, viewport-fit=cover`. Never disable zoom.**
5. **Heights:** the hero is `min-height: 100svh` (a phone hero with no visual takes its content's height); sheets, menus and app shells use `dvh`; never `vh`.
6. **Re-plan, do not scale.** At each width decide what stacks, what collapses and what stays. A dense preview is simplified, not shrunk; a long grid is split or cut.
7. **A phone keeps the desktop's order, grounds and pictures.** Splits stack text then picture. DOM order is visual order. Nothing a visitor needs is hidden.
8. **A comparison or table restacks as labelled blocks on a phone.** It never scrolls sideways.
9. **Phone type:** h1 36 to 48, section head 30, body and inputs 16; nothing meant to be read under 14.
10. **Targets:** buttons 44px tall (48 in the hero and the close, and for the main action on a coarse pointer); fields 48; links and icon buttons 24 with 8 between and a 44 hit area on touch.
11. **Detect capability, not width.** Hover styles live inside `(hover: hover)`; `(pointer: coarse)` sizes for touch; never sniff the user agent; nothing works by hover alone. Smooth scrolling runs on a wheel or trackpad from 768, and touch scrolls natively; the pinned chapter runs from 768 with touch as well, and is static below it.
12. **Let things shrink:** `min-width: 0` on flex and grid children that hold text, `minmax(0, 1fr)` tracks, `flex-shrink: 0` on icons and avatars.
13. **Per field, wrap, truncate or clamp.** Wrap what identifies; truncate secondary text only with a way to the full value; never truncate numbers, prices or dates; `overflow-wrap: anywhere` on URLs and emails.
14. **Buttons and navigation links stay on one line at every width:** shorten the label, then `white-space: nowrap`, then collapse the row.
15. **No fixed width or height on a box that holds text.** `max-width` and `min-height`; room for strings 30 to 40% longer.
16. **Safe areas:** anything fixed to an edge pads by `env(safe-area-inset-*)`; gutters are `max(24px, env(safe-area-inset-left))`.
17. **Components that live at more than one width adapt by container query,** not by a page breakpoint.
18. **Tablet is its own plan:** at 768 grids go two across, splits stack, the nav keeps the action, and the first screen ends on a whole element or a clear bleed.
19. **At 1920 the container holds** and grids keep their column counts.
20. **Write direction with logical properties** (`ms-*`, `pe-*`, `text-start`), set `lang` and `dir` on the root, and under right-to-left mirror the whole screen but only the directional icons.

## The base

### Viewport and root

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```

- **`width=device-width, initial-scale=1` always.** A missing or wrong viewport makes a phone render the desktop page small.
- **`viewport-fit=cover` always,** because a page has a fixed nav: without it every `env(safe-area-inset-*)` value is 0.
- **Never `user-scalable=no` or `maximum-scale=1`.** Zoom is an accessibility need. The zoom people try to stop with them is caused by inputs under 16px; fix that instead.
- **`interactive-widget=resizes-content`** lets the on-screen keyboard resize the layout viewport on Android Chrome, so `100dvh` and inputs pinned to the bottom move with it. Add it for an app-like surface with an input pinned to the bottom; a marketing page does not need it.

```css
html, body { overflow-x: clip; }            /* not hidden: hidden makes a scroll container and breaks sticky */
html { -webkit-text-size-adjust: 100%; }    /* no font inflation in landscape */
img, video, svg { max-width: 100%; height: auto; }
```

- **Width is `100%`, never `100vw`:** `100vw` includes the scrollbar and scrolls the page sideways on desktop.
- **No fixed pixel widths on containers.** A fixed-width image (`width="800"` with no `max-width`) or container is the usual cause of sideways scroll on a phone.
- **A marketing page is a scrolling document:** leave `overscroll-behavior` alone, so pull-to-refresh works. `overscroll-behavior: none` on the root is for an app shell with its own scroll containers; an inner scroller takes `overscroll-behavior: contain`.
- **Theme the browser's surface:** one `theme-color` meta in the page's `background` value, and one per colour scheme only where two themes ship.
- **No desktop-only interaction.** Everything a pointer can do, a finger and a keyboard can do.

### Height units

| Unit | What it measures | Use |
|---|---|---|
| `svh` | the smallest viewport, browser chrome showing | the hero and any first screen: `min-height: 100svh`. Stable, never cut off |
| `dvh` | the visible area, changing as the chrome shows and hides | sheets, menus, drawers, app shells, a dialog's `max-height: 100dvh`, anything pinned to the bottom |
| `lvh` | the largest viewport, chrome collapsed | almost never; it is what `vh` was |
| `vh` | on a phone, the largest viewport | never: a `100vh` element overflows by the height of the URL bar and hides a bottom-pinned button |

- `dvh` on a marketing hero shifts the layout as the URL bar collapses mid-scroll; `svh` on a sheet leaves a gap. Keep each to its job.
- A `100vh` line above the modern unit is a fallback only where the project's browser support demands it.
- The on-screen keyboard resizes only the visual viewport, so keep a bottom action in stable chrome and never under where the keyboard opens.
- **A script that lays out on resize ignores height-only resizes on a coarse pointer.** The URL bar sliding away fires `resize` with the width unchanged; re-running layout then makes the page jump. Gate the handler on a change of width, and keep `orientationchange` and `load`.

### Safe areas

A page paints edge to edge and pads its content away from the notch, the Dynamic Island and the home indicator.

- `env(safe-area-inset-*)` is non-zero only with `viewport-fit=cover`.
- **Fixed things need it:** the nav (`padding-top: env(safe-area-inset-top)`), a bottom bar (`padding-bottom: env(safe-area-inset-bottom)`), a sheet (`padding-bottom: calc(1rem + env(safe-area-inset-bottom))`). Ordinary content inherits its clearance through them.
- **Give `env()` a fallback inside `calc()`,** or use `max()`: `env(safe-area-inset-bottom, 0px)`, `padding-bottom: max(1rem, env(safe-area-inset-bottom))`.
- **Fold the inset into the gutter,** so text clears the notch in landscape.
- **Insets are physical.** Pair each physical side with its own inset, and override under right-to-left; a logical property with a physical inset is a bug.
- **Grounds and media bleed; text and controls stay inside the gutters and safe areas.** A full-width button sits inside the gutters, starting about 16px in on a phone. A button touching the screen's edge reads as part of the browser or the system, and curved corners and gesture areas cut into it; edge-to-edge actions are right only where they follow the platform's own chrome.
- Copy laid over a full-screen visual sits above the bottom edge by an offset that includes the bottom inset, or it hides behind the URL bar and the home indicator.

```css
.page-frame {
  padding-left: max(24px, env(safe-area-inset-left));
  padding-right: max(24px, env(safe-area-inset-right));
}
.foot-bar { padding: 16px 16px calc(16px + env(safe-area-inset-bottom)); }
.foot-bar > .button { inline-size: 100%; }   /* the bar's content width, so it stays inside the margins */

.corner-button {
  position: fixed;
  bottom: calc(env(safe-area-inset-bottom) + 16px);
  right: calc(env(safe-area-inset-right) + 16px);
}
[dir="rtl"] .corner-button { left: calc(env(safe-area-inset-left) + 16px); right: auto; }
```

Inside the product the kit's nav and sheet carry these; a section never sets them.

## Breakpoints

- **Tailwind's four, mobile-first:** `sm` 640, `md` 768, `lg` 1024, `xl` 1280. `2xl` (1536) is unused, because the container is capped. They are defined in rem (40, 48, 64, 80), so a visitor with a larger browser font gets the narrower layout when the text needs it; a pixel query would not switch. Any query you write yourself is in rem or em.
- **Base styles are the phone; `min-width` queries layer upward** (`text-base md:text-lg`, never `text-xl lg:text-base`). Desktop-first makes a phone load and then undo the desktop's rules.
- **`max-*` and range variants** (`max-lg:`, `md:max-lg:`) are for a rule that truly belongs to one band, such as a tablet-only column count. They are never the page's main direction.
- **Two or three breakpoints an element.** A six-step chain of column counts is a sign the component should query its container. Related properties change together: columns and gap at the same breakpoint.
- **Breakpoints come from content.** Start narrow, widen until the design breaks, and make the change there; on a page that is almost always one of the four. A component that breaks at its own width takes a container query, not a new page breakpoint. A custom breakpoint (`--breakpoint-3xl: 120rem` in `@theme`) is added only where the content itself breaks.
- **Stepped sizes by default; fluid only where continuous.** Type and spacing step at breakpoints. `clamp()` is for sizes that should change continuously, which on a page means a type-led hero or variance 8 to 10 ([Typography](typography.md)). Media queries are for layouts that change discretely.
- **Width never stands in for capability.** Touch, hover and pointer precision have their own queries ([Touch and pointer](#touch-and-pointer)).

What changes where:

| From | Gutter | Grid gap | Content width | Nav | Section gap | Layout |
|---|---|---|---|---|---|---|
| 0 | 24 | 12 | 342 at 390 | 56, links in a sheet | 64 | one column; two 165px tiles at most |
| 640 `sm` | 32 | 24 | 576 to 703 | 56, sheet | 64 | type takes its first step up; two-up tiles |
| 768 `md` | 32 | 24 | 704 to 959 | 64, bar | 96 | grids two across; splits still stacked |
| 1024 `lg` | 32 | 24 | 960 to 1215 | 64 | 128 | twelve columns; splits side by side; three and four across; desktop type |
| 1280 `xl` | 80 | 24 | 1120 to 1279 | 64 | 128 | secondary overlay pieces return |
| 1440 and up | 80, growing | 24 | 1280 | 64 | 128 | nothing changes; only the gutters grow |

For reading a reference: breakpoints are read from its `min-width` and `max-width` queries (em and rem multiplied by 16) and labelled to the nearest standard within 64px: 320 `xs`, 480 and 640 `sm`, 768 `md`, 1024 `lg`, 1280 `xl`, 1536 `2xl`. As device ranges: phone 320 to 767, tablet 768 to 1023, desktop 1024 and up.

## Widths to check

The floor is readable and usable at 390, 768 and 1440 pixels wide, reflowing down to 320, with no sideways scroll. 1920 and the browser folds are checked as well: what a browser leaves of the screens visitors use, never a screen's own size (H1).

| Width | Why |
|---|---|
| 390 by 844 | the phone: one column, targets |
| 390 by 664 | the phone's fold: Safari with its bars, the height `100svh` gives |
| 768 by 1024 | the tablet held upright: the plan most often forgotten |
| 1440 by 900 | the desktop design |
| 320 | the floor's reflow width: the page reflows down to 320 with nothing past the screen and no two-way scrolling |
| 1920 by 1080 | the container holds, grids keep their counts, the hero still fits |
| 1512 by 800, 1440 by 760, 1280 by 680 | the laptop folds: a 14-inch, a 13-inch and a small laptop in a browser, where the hero is judged, as viewport captures |

- **Extended sweep, when the page is unusual or a check fails:** one pixel below, at and above each breakpoint; 375 and 414; 820 by 1180 (a tall tablet); 1024 by 768; 1600; a phone in landscape once; 200% browser zoom and enlarged text.
- **The first screen holds from 1280 to 1600,** not only at the width it was designed at: nothing from the first screen is pushed below it. A displaced element is restored by resizing what sits above it, not by moving it alone. A grid of fixed pixel tracks that wraps when the window is 100px narrower is the usual cause.
- **Sweep, do not sample:** drag from the narrowest width to beyond the desktop design, slowing around each transition. A `max-width` cap only shows on a wider screen. Note what stacks, how the navigation changes, where type reflows, and where a different crop is needed.
- **A scaled-down desktop screenshot is not a phone render.** Render at the width. When working from design frames, 1440 comes with 768 and 390 frames wherever the screen needs them.
- **What a render cannot show:** a hover state stuck after a tap, tap delay, rubber-banding, safe areas, the on-screen keyboard, the URL bar's effect on height, input zoom. These are real-hardware behaviours; device emulation reproduces none of them. Where hardware can be reached, use a phone a few years old, with the keyboard open, once in landscape. Where it cannot, report them as not verified.

At 820, 768, 390 and 320, in one pass: every section holds its content, and on a phone grows with it so nothing lies on anything else or under a fixed bar; every button is 44px tall and every other control outside running text has a 44px hit area, with no other target under 8px away; nothing runs past the screen at 320; the first screen ends whole or on a clear bleed; splits stack text first with no row half empty; one column at 390 with full-width buttons and a full-screen menu.

## Re-planning for tablet and phone

### Principles

- **Adapting is rethinking for the new context, not scaling pixels.** Name what the design assumed (a large screen, a mouse, a fast connection) and what the target has (its width, input method, connection, where and how it is used). Then list what will not fit, what will not work (hover, small targets) and what is out of place.
- **Responsive behaviour is structural:** stack, collapse, reflow or reveal according to what stays important. Reflow with Grid and Flexbox, adapt components with container queries, and switch layout with media queries.
- **One information architecture and one set of content at every width.** A visitor who saw it on a laptop finds it on a phone.
- **Avoid:** hiding core function on phones; assuming a desktop is a powerful machine or a phone a weak one; breaking the platform's expectations; forgetting landscape; generic breakpoints applied blindly; ignoring touch on desktop; designing desktop-first; device detection in place of feature detection; separate phone and desktop builds.

### Phones

- **The desktop order holds.** The page keeps its grounds, its photographs and its sequence; each picture follows its text. Everything stacks in reading order.
- **One column at 390.** Components take the full width inside the gutters in place of fixed widths; buttons are full width; the hero's two buttons stack at one shared width unless they fit side by side on one line.
- **The visual comes after the actions,** so the action is on the first screen.
- **A dense preview is simplified, not zoomed down:** fewer rows and columns, and no text in it under 11px.
- **A long feature grid is split or trimmed, never scaled down.**
- **Nothing a visitor needs is hidden.** Core content comes first. Secondary content may collapse behind a disclosure that says what it holds, and phone copy may be shorter, but no more than about 40 words that show at 1440 are absent at 390, navigation aside, and no fact is dropped.
- **Show and hide with the layout, not with twin components.** `hidden md:block` on chrome that only one width needs is fine; two copies of a section, one per width, drift apart and double the reader's work for assistive technology. Use `display: none` sparingly: hidden content still downloads.
- **Captions in a margin move inline; annotations consolidate.** Tilts, clip effects and sticky panes drop.
- Desktop sidebars and filter columns become a menu or a disclosure.

### Tablet

- **Plan the tablet; do not let it fall between two designs.** At 768 and 820, held upright, re-plan each section: stacked content often needs fewer cards, a shorter picture, or two screens where the desktop had one. Where a section's plan differs at tablet, write that on the plan.
- **Two columns, not one and not three.** Grids go two across; a card with a picture panel takes the full row; splits stack text first; no row is left half empty.
- **The nav keeps the primary action** beside the menu button; never a bar of only a logo and a menu.
- **The first screen ends on a whole element or a clear bleed,** never on a box the fold slices ([the hero across widths](#the-hero-across-widths)).
- Touch and a fine pointer both occur on a tablet: targets stay 44, layouts may be denser than a phone's, and portrait and landscape are both looked at.

### Between 1024 and 1279

- Splits and twelve columns hold, on 960 to 1215px of content.
- Cards of four columns that carry a picture panel go two-up, so a panel is never narrower than 304px.
- Secondary overlay pieces in a visual (a cursor, a notification card laid over a window) are hidden until 1280; the main piece narrows instead of scaling.

### Wide screens

- **At 1920 only the gutters grow.** The container, the measure and the grids do not; no grid gains a column; a visual sized in viewport units carries a `max-width`; the hero still fits its screen.
- On an app screen, wide space is used: more columns, a persistent side navigation, several panels ([For product UI](#for-product-ui)).

### By composition

The compositions are those of [Layout](layout.md#compositions).

| Composition | 1024 to 1279 | 768 to 1023 (checked at 768 and 820) | Under 768 (checked at 390) |
|---|---|---|---|
| Head block | holds; a split head keeps head and line side by side | stacks: the head, then its line | the same |
| Split | holds; a framed window narrows to 436 to 564px, the main piece alone | stacks: text first, the visual 48px below at full width | text, then the visual, both 342 wide |
| Grid of three or four | holds | two across | one a row (two 165px tiles for small items) |
| Card with a picture panel | four-column cards go two-up | takes the full row | one a row |
| Two by two feature cards | holds, panels about 372 wide at 1024 | one card a row | one card a row |
| Bento | the wide card takes a full row, the four small ones sit in two rows of two | one card a row, the lead first | one card a row, the lead first |
| Rows, index | holds | a row's title moves above its line when both no longer fit | the same |
| Table, comparison | holds | rows restack as labelled blocks | labelled blocks |
| Figures | holds | two across, dividers reset to the new count | one or two across |
| Steps | holds | one column, the real numerals kept | one column |
| Statement | holds on fewer columns | full width | full width, one size step down |
| Band | holds | holds; its content stacks | the same |
| Form | fields beside the head | the head above the fields | one column, fields 48 tall |
| Rail | stays a rail | stays a rail | stays a rail |
| Pinned pair | holds | unpins: static panels, each with its picture | static |
| Switcher | holds | holds; a long control row scrolls sideways before it wraps | the same |
| Schedule | holds | one column per day | one column per day |
| Product window | the list narrows to four columns and its sidebar goes; the open item takes eight | the list first (its bar, its column heads and four complete rows, about 252px), the open item under it | the open item alone, its own header as the chrome |
| A `place` visit block | holds | holds | the panel first (24px padding, address at 18px), then the photograph at full width, growing from its own ratio to 4:5 at most so the screen ends in the picture; hours, address and directions never only in the footer |

Visuals keep their aspect ratio and lose their minimum height when they stack. Nothing scrolls sideways except a rail chosen as a composition, and code in its own box.

### The hero across widths

- **The laptop folds, 1512 by 800, 1440 by 760 and 1280 by 680:** headline, sub-line, action and the visual's point are all on screen, the visual sized by the height ([Layout](layout.md#the-frame)).
- **768 and 820:** the split stacks, the words and then the picture in what is left. The bottom edge of the first screen ends on a whole element, 24px or more above the hero's foot, or on a clear bleed: a photograph or ground filling its frame, or a product window cut through 96px or more of its rows with its point above the cut. Never a card, window or diff whose lower edge the fold slices, and never 1 to 95px of a box under the fold. The main piece narrows; it is never a fixed width.
- **390 by 664** (the phone's fold, under the browser's bars): the text first; a picture 240px tall or more after it; the buttons above the fold; the headline at most three lines and never smaller than a section head. A photograph goes above the words only on a `place`, and only when the whole hero still ends inside the first screen.
- A hero with no visual takes its content's height on a phone; a full-bleed picture hero may stay full height.
- A full-bleed photograph is cropped for the phone, subject centred, not scaled down: use an art-directed source ([Images across widths](#images-across-widths)).

### Navigation across widths

One line at every width; [Components](components.md) has the component.

- **From 768:** the bar, 64px, with three to five one-word anchors and the action. Links that no longer fit go behind the menu; two or three short ones that fit stay in the bar.
- **Under 768:** 56px, the logo left and, on the right, the action kept in the bar beside a 44 by 44 menu button that takes the secondary button's look; the anchors in a full-height sheet with 56px rows that closes on any tap. A word that has its own menu opens its links in place on a tap, with no height animation, and the sheet's buttons sit full width at its foot.
- A `place` may add a bar fixed to the foot of the phone screen (one 342 by 48 action, or two 165 by 48), shown only after the hero's button has scrolled away, hidden and inert while that button or an equal action is on screen, never hidden while focus is inside it; the nav's button then moves into the sheet.
- A tab row scrolls sideways before it wraps.
- Bottom navigation bars, drawers, persistent side rails and breadcrumbs belong to app screens ([For product UI](#for-product-ui)).

### Tables and comparisons

- **On a phone a comparison restacks: each row becomes a labelled block,** so the cell naming the row and the cell acting on it are always visible together. It does not scroll sideways.
- Pinning the first column is the alternative when the table is the content and its columns must be read across (a specification sheet in `read` mode).
- A table that opens with two or more columns off screen is a failure. A ten-column table on a phone needs a new design; squeezing it will not do.
- Code may scroll in its own box.

### Images across widths

- **Images scale with their container:** `max-width: 100%; height: auto`, with `width` and `height` attributes so the space is reserved.
- **`srcset` with width descriptors and `sizes`** let the browser choose by viewport and pixel density: `srcset="hero-400.jpg 400w, hero-800.jpg 800w, hero-1200.jpg 1200w"` with `sizes="(max-width: 768px) 100vw, 50vw"`.
- **`<picture>` with media-conditioned sources when the crop or composition changes,** not only the resolution: a wide crop from 768, a tall one below.
- Inside the product an image is a slot and the kit's media component does this; [Performance](performance.md) has formats and weights, [Imagery](imagery.md) the crops.

### A paged page on tablet and phone

For the exact-screens layout in [Layout](layout.md#a-paged-page) only.

- **Phone (390 by 844, padding 96 above and 48 below):** one screen holds 464 to 700px of content, two hold 1,268 to 1,544; between those, set the section in two groups or cut the phone copy. A section is at least its screens and grows with its content.
- **Tablet (judged at 768 by 1024 and 820 by 1180):** the box grows past its screens, so one section a little too tall pushes every later one off the screen grid. For stacked content at 768 by 1024:

| Stacked content | Plan |
|---|---|
| 832 or less | one screen |
| 832 to 1,130 | trim it to one screen: shorten the picture and let its frame take the remaining space, or drop the grey line or a fourth card |
| 1,130 to 1,856 | two screens, at tablet only, and at 1024 no row of cards may cross the line between the screens |

- Keep the 48px tablet gutter that layout uses; do not widen it.
- **A short page for a `place`** (three screens at 1440: the hero, one section holding the offer and the visit block, the close) keeps its one section to one screen at tablet, 600 to 830px of content at 768 by 1024. Stacked, the offer's groups and the visit block reach about 1,600px, which is too tall for one screen and leaves a hole in two; so at 640 to 1023 the groups and the three visit columns (address, hours with today marked, access) stay side by side, three across, which brings the content to about 700px. When the section has a photograph, it takes two screens at tablet: the h2, kept to one line, and the photograph at full width fill the first, the groups and the visit columns across fill the second. The page is then three screens at 1440 and three or four at tablet.

## Phone type and spacing

| Role | At 390 | At 1440 |
|---|---|---|
| h1 | 36 (36 to 48 by length) | 72 |
| Section head | 30 | 48 |
| Item title | 20 | 24 |
| Lead | 18 | 20 |
| Body | 16 | 16 |
| Small | 14 | 14 |
| Input text | 16 | 16 |

- **Body is 16px at every width; nothing meant to be read is under 14.** `text-xs` body text on a phone is the failure.
- **The h1 is never smaller than a section head, and at most three lines.**
- **Text never shrinks to fit.** If it does not fit, the copy or the layout changes.
- **Interface text beside the body (navigation links, controls, meta) runs larger on a phone and steps down at 1024:** sheet links at lead size on 56px rows, button labels at 16.
- **Inputs are 16px.** iOS Safari zooms the page when focus lands on an input under 16px and does not zoom back. On a page every field is 16px at every width, so the question does not arise. Where a product design wants smaller input text on desktop, either size up on small screens (`text-base sm:text-sm`) or scope the 16px to touch: `@media (pointer: coarse) { :is(input, select, textarea) { font-size: 16px; } }`.

| Spacing | At 390 | At 1440 |
|---|---|---|
| Gutter | 24 | 80 |
| Grid gap, cards apart | 12 | 24 |
| Section gap | 64 (96 loose) | 128 |
| Band padding | 64 | 96 |
| Heading block to content | 32 | 48 |
| Card padding | 24 | 32 |
| Nav height | 56 | 64 |
| Hero padding, top and bottom | 96 and 24 | 112 and 64 |

Nothing narrower than 165px. A box of running text keeps 16px or more from the phone's edge.

## Touch and pointer

| Target | Size |
|---|---|
| Buttons | 44px tall |
| Buttons in the hero and the close; the main action on a coarse pointer | 48 |
| Fields, and a button beside a field | 48 |
| Inline links and icon buttons | 24 by 24 at least, 8px between, the hit area extended to 44 on touch |

- **The conformance floor is 24 by 24 CSS pixels** (WCAG 2.2, 2.5.8), with its exceptions: spacing, an equivalent control, a link inside running text, a control the browser styles, an essential size. The spacing exception passes when a 24px circle centred on the target's box overlaps no other target and no other undersized target's circle. The house sizes above are larger on purpose; [Accessibility](accessibility.md) owns the criterion.
- **8px or more between touch targets,** and expanded hit areas never overlap. Spacing between controls is comfortable for a finger: not cramped, not causing mis-taps.
- **Screen size does not reveal the input.** A laptop has a touchscreen, a tablet a trackpad, a phone a mouse. Write for both at once and gate by capability:

```css
@media (hover: hover)    { .text-link:hover { text-underline-offset: 4px; } }   /* hover styling only on devices that hover */
@media (hover: none)     { .tile:active { background: var(--muted); } }        /* a press state does the job instead */
@media (pointer: coarse) { .button { min-block-size: 48px; padding-inline: 20px; } }   /* a finger needs more room */
@media (pointer: fine)   { .button { min-block-size: 44px; padding-inline: 16px; } }
```

- **Never branch on the user agent or on width to guess touch.**
- **Nothing depends on hover.** Hover adds; it never reveals the only route to something. Tailwind v4's `hover:` variant already applies only where hover exists.
- **Scrolling follows the input as well.** Smooth scrolling (on by default, X3) and the one pinned chapter (X2) run only with a fine pointer, from 768 and without reduced motion, gated by capability in one `gsap.matchMedia()` query such as `(pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)`. Everywhere else the page scrolls natively, nothing pins, and the chapter's states stand in order as stills ([Scroll and 3D](scroll-3d.md)). A swipe always scrolls the page.
- **Thumb reach:** on a phone the bottom of the screen is easier than the top. A page's one action sits in the hero and, on a `place`, may return in a bottom bar.
- **Press feedback, not ripples:** a press state on pointer-down ([Interaction](interaction.md)).
- **Custom drag surfaces** (a before-and-after slider, a rail) are the place responsive checks pass and touch fails. Use pointer events, not mouse-only handlers; set `touch-action` on the surface (`pan-y` on a horizontal one); clear the drag state on `pointercancel`, `lostpointercapture` and window `blur`. Exercise the gesture: a swipe along the page's axis across the control scrolls the page; a drag that starts on the control along its own axis moves the control. Screenshots verify layout, never a gesture; say what produced the evidence and what stayed untested.

Symptoms and causes on phones:

| Symptom | Fix |
|---|---|
| Hover state stuck after a tap | hover styles sit in a `(hover: hover) and (pointer: fine)` media query |
| Grey or blue flash on tap | `-webkit-tap-highlight-color: transparent`, with a real pressed state |
| Layout has the wrong height | `100dvh` for an app surface, `100svh` for a hero |
| Page zooms into an input | input text 16px at least |
| Tap feels laggy | feedback on pointer-down; `touch-action: manipulation` on buttons and links |
| Pull-to-refresh hijacks a gesture | `overscroll-behavior` (`none` on an app's root, `contain` on an inner scroller) |
| Content stops at the notch | `viewport-fit=cover` and `env(safe-area-inset-*)` |
| Long press selects a button's label | `user-select: none` on controls only, never on body text |
| A carousel scrolls the page vertically | `touch-action: pan-y` on the gesture surface |
| Status bar colour does not match | `theme-color` per colour scheme |
| Right in desktop Chrome, wrong on the phone | real hardware |

## Container queries

A component that appears at more than one width (a card in a four-column cell and in a full row, a form in a split and alone) adapts to its container, not to the viewport.

```tsx
<div className="@container">
  <div className="grid grid-cols-1 gap-6 @md:grid-cols-2 @3xl:grid-cols-3">…</div>
</div>
```

```css
.plan-list { container-type: inline-size; }
@container (inline-size < 25rem) { .plan { grid-template-columns: minmax(0, 1fr); } }
```

- **Tailwind v4 has them built in:** mark the parent `@container`, style children with `@sm:` (384px), `@md:` (448), `@lg:` (512), `@xl:` (576), `@2xl:` (672), `@3xl:` (768) and up. Do not install the retired `@tailwindcss/container-queries` plugin. From Tailwind 4.3, container-size queries (`@container-size`) cover the case where both dimensions matter.
- **Break where the component stops fitting:** where a card grid drops below a usable column width, or a sidebar squeezes content below its minimum measure. Not at 768 because a preset says so.
- **A viewport query inside a reusable component is the fault:** `@media (max-width: 768px)` breaks the card when it sits in a narrow column on a wide screen.
- **A container query reaches the container's descendants only,** never the container itself.
- **`container-type: inline-size` switches on size containment:** the container's width no longer comes from what is inside it. A shrink-to-fit container (a flex item with no width, an inline-block, an absolutely positioned box) collapses to zero: give it a definite width.
- Hold the expanded structure until it stops fitting, then collapse; test the smallest and the largest supported sizes first.

## Long, short and missing content

Demo content is chosen, without anyone noticing, to make a design look good. Real content is longer, shorter, absent or in another script.

### Let things shrink

| What you see | Cause | Fix |
|---|---|---|
| Text overflows its box instead of wrapping | flex and grid children default to `min-width: auto` | give the column holding text `min-width: 0` and the track `minmax(0, 1fr)`; grid items take `min-height: 0` as well |
| A long word or wide table pushes the page past the viewport | a track will not shrink below its content | `grid-template-columns: minmax(0, 1fr)`; never a bare `1fr` on a track that holds an image |
| Avatar or icon squashed into an oval | a flex item meant to keep its size is being squeezed | give avatars, icons and every fixed-size box `flex-shrink: 0` |
| A trailing action (a menu, a button) pushed off screen | the flexible middle claimed all the room | the middle takes `min-width: 0`, the action `flex-shrink: 0` |
| An email or URL runs past the edge | no break opportunity in the string | `overflow-wrap: anywhere` on that element, with `min-inline-size: 0` |
| A long word breaks mid-word in a heading | `word-break: break-all` | never `break-all` on prose; a display heading takes `overflow-wrap: break-word` and `min-width: 0`, which breaks only when it must |
| A badge wraps onto two lines | the badge may shrink | `white-space: nowrap; flex-shrink: 0`, and decide what yields instead |
| Beside a name that wraps to three lines, a centred avatar floats loose | rows of differing height use `align-items: center` | align to the top wherever text may wrap |
| The last row is cut at a hard edge | a fixed-height container | `min-height`, or `max-height` with `overflow-y: auto` and a visible scroll cue |
| Content clipped | `overflow: hidden` applied by reflex | test that the content fits; scroll deliberately or let the box grow |

`overflow-wrap: anywhere` is for identifiers and addresses; `break-word` for display heads, because `anywhere` also lowers the element's minimum width and lets a heading break in a narrow column where it should have pushed for room.

### Wrap, truncate or clamp

Every long string forces the choice. Make it per field.

- **Wrap** what the visitor needs in full to identify something: names, titles, a plan's name. Two lines is acceptable; reaching four says the column is too narrow.
- **Cut off the end** of secondary text whose meaning sits in its first words (a role, a description, a preview), and only with a route to the whole value: a control that expands it, a link to the detail, or a tooltip that keyboard focus opens as well. A `title` attribute, which only hover reveals, is not a route.
- **Cut out the middle** when items are told apart by their endings: file names, emails on one long domain, paths, hashes.
- **Clamp** a multi-line preview inside a card (`line-clamp-2`) to keep the cards' heights even.
- **Never cut** a number, an amount, a price, a date or any value a visitor compares.
- **Headings are never cut and never end in an ellipsis.** Essential text reflows without clipping at narrow widths, at browser zoom, with enlarged text and with a visitor's own spacing overrides.
- **A collection of chips or tags wraps** (`flex flex-wrap gap-2`), or shows an operable "+n" for the rest. Never a fixed-height row that clips them. A single compact label keeps to one line (`whitespace-nowrap min-w-0 truncate`) beside a `shrink-0` control; a label never wraps inside a pill and a dismiss icon never shrinks.

### Controls stay on one line

From 320 to 1920 every button, primary navigation link and call to action fits on one line, and so do footer links, tabs and breadcrumbs unless the phrase genuinely cannot be shortened. If one breaks onto a second line, try these in turn:

1. **Shorten the label:** "Get started free" becomes "Start free"; "Read the documentation" becomes "Read the docs".
2. **Set `white-space: nowrap`** on the control and allow the surrounding row to reflow.
3. **Fold the row, never the labels:** links that run out of room move behind the menu.

### Room to grow

- **Translated strings grow, and short ones grow most,** which makes a single-word button label the most likely thing on screen to break. Leave room for strings 30 to 40% longer; German is the usual longest.
- **A box that holds text has no fixed width or height.** Size it with padding, `max-width` and `min-height`, and let rows wrap. A fixed height clips at 200% zoom and in long locales; a box that has to limit its height uses `max-height` together with `overflow-y: auto`.
- Test with pseudo-localisation or one long-string locale, at 200% zoom, with the browser's font size raised, and at 320.

```css
.button { padding-inline: 16px; max-inline-size: 100%; }  /* padding and the label size it, not a width */
.actions { display: flex; flex-wrap: wrap; gap: 8px 12px; } /* the row is free to wrap */
```

The failure is `.button { width: 96px; overflow: hidden; }`.

### Hidden content needs a cue

Everything off screen or collapsed has a visible sign that it is there.

- **A scrolling row lets the next item peek 16 to 32px past the edge.** When a row stops precisely at the container's edge it looks finished, so no one thinks to scroll it. The peek is set through each item's width: the container's content width, plus the gap, less the peek you want.
- **A disclosure names what it hides:** "Show 12 more results", not "More"; a chevron marks it.
- **A truncated value has a way to the full text** (above).

```css
.rail {
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding-inline: 24px;
  scroll-padding-inline: 24px;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc(100% - 12px);   /* content width + 12px gap - 24px peek */
  column-gap: 12px;
}
.rail > * { scroll-snap-align: start; }
```

In Tailwind: `flex gap-3 overflow-x-auto px-6 scroll-px-6 snap-x snap-mandatory` on the row, and `shrink-0 snap-start` on each item with the same width.

### Missing and extreme values

Test a component with the realistic worst case for every value it shows, mixed across its rows: a long double-barrelled name, a long email on a long domain, a one-letter name, a count of exactly 1, a count in the thousands, zero items, a missing optional field, a translated badge, a non-Latin script, an emoji.

- **A missing optional field leaves no trace:** omit its line (no orphaned dash, no empty row), or reserve its height on purpose so the layout does not jump when it arrives.
- **Counts read correctly at 0 and 1:** plural rules from the platform (`Intl.PluralRules`), never a hard-coded "s".
- **Numbers, dates and currency are formatted for the locale** (`Intl.NumberFormat`, `Intl.DateTimeFormat`), never by hand, and compared figures use tabular numerals.
- **Tall scripts and diacritics are not clipped:** no tight line height with `overflow: hidden` on text.
- **An image that fails or is absent** falls back to a declared stand-in, never a broken-image icon; `object-fit: cover` holds any aspect ratio.
- **An empty list has a state** that says what will appear and what to do next.
- Worst-case values are plausible ones, or the longest the back end accepts; a 5,000-character name proves nothing.

## Languages and right-to-left

### Any language

- **`<html lang>` names the language the page is written in.** Screen readers, hyphenation and font fallback follow it.
- **Room for longer strings, no hard-coded formats** (above).
- **Logical properties for anything that depends on direction,** even on a page that ships in one language: the cost is nothing and the page mirrors when asked.

### Right-to-left

For Arabic, Persian, Urdu, Hebrew, or any page with `dir="rtl"`. Most right-to-left faults are structural, not cosmetic: a left-to-right screen whose words were translated, leaving the text flowing one way and the layout around it the other. Correct the direction before judging anything else.

- **The root carries both:** `<html lang="ar" dir="rtl">`. Without `dir`, text is aligned to the left, the wrong fallback fonts are chosen and punctuation lands at the wrong end of lines. `lang` does not set direction by itself; a right-to-left `lang` (`ar`, `ckb`, `dv`, `fa`, `he`, `ps`, `sd`, `ug`, `ur`, `yi`) with no `dir` deserves a note.
- **Logical properties everywhere,** so the layout flips by itself:

| Physical | Logical | Tailwind |
|---|---|---|
| `margin-left` | `margin-inline-start` | `ms-*` (not `ml-*`) |
| `padding-right` | `padding-inline-end` | `pe-*` (not `pr-*`) |
| `left: 0` | `inset-inline-start: 0` | `start-0` |
| `text-align: left` | `text-align: start` | `text-start` |
| `border-right` | `border-inline-end` | `border-e` |
| `float: left` | `float: inline-start` | `float-start` |
| `border-top-left-radius` | `border-start-start-radius` | `rounded-ss-*`, `rounded-s-*` |

- **What mirrors by itself:** flex rows and grid columns follow the inline direction. **What does not:** physical values inside them, `translateX`, `background-position`, anything hand-positioned with `left` and `right`, and safe-area insets. Each needs a `[dir="rtl"]` override (Tailwind's `rtl:` variant). Physical properties are kept for physical geometry only.
- **The centring pattern stays physical:** `left: 50%; transform: translateX(-50%)` works in both directions. Replacing `left` with `inset-inline-start` breaks it, because `translateX` does not mirror.
- **The whole screen mirrors.** The logo sits top right, a sidebar moves to the right, in a pair of actions the primary one is the rightmost, a back arrow points right, and a split puts its text on the right and its picture on the left.
- **Progression mirrors.** Star ratings, step indicators, progress bars and sliders fill from the right. The order of digits inside a number never reverses.
- **Mirror only directional icons:** the arrows for back and forward, the chevrons of breadcrumbs and next buttons, send and reply, indent, undo and redo, the toggle that opens a sidebar. Do not mirror real objects or universal signs: media controls, a clock, a tick, a search glass, a phone, a download arrow, logos, anything with Latin letters. Flip the icon alone (`[dir="rtl"] .flips-in-rtl { transform: scaleX(-1); }`) or use the opposite icon.
- **Never flip a container with `transform: scaleX(-1)`:** it mirrors the text inside too.
- **Type and mixed text** (letter spacing of 0, looser leading, no italic, `<bdi>` around Latin runs and signed numbers, digit systems) are in [Typography](typography.md).

Auditing a right-to-left page:

- Look for the faults only on pages that declare `dir="rtl"`.
- Physical `margin`, `padding`, `border`, `float`, `text-align` and `left` or `right` positions are signals to check in the render, not faults in themselves.
- An override such as `[dir="rtl"] .card { margin-right: 1rem }` is right only when it also resets the original side (`margin-left: 0`).
- For an icon that points the wrong way, check the render; do not assume a missing flip.
- A pervasive rendered failure is a `fix` across the page, not one finding per element.

Choosing a style for a right-to-left page ([`styles.json`](../data/catalogues/styles.json)): judge how it survives mirroring. Some styles do not depend on direction and mirror unchanged. Some mirror cleanly but need their components and motion checked (icons, carousels, motion paths, charts). Some build reading direction into the look (kinetic type, left-to-right timelines, code and terminal surfaces, maps, seat ordering): say so before proposing one, and offer a style that mirrors for a strict right-to-left build ([Direction](direction.md)).

## Film and video on phones

A scroll-scrubbed film is allowed only from clips the customer supplies, at motion 8 to 10 ([Scroll and 3D](scroll-3d.md)). On a phone it is replaced by its still, unless a clip made for phones was supplied as well.

- **Never centre-crop a landscape film for a tall phone.** A 16:9 clip on a portrait screen shows only its middle, about a quarter of the frame. A phone version is a second film composed in 9:16, with each scene's subject centred; a crop is a stopgap that is named to the user and approved, never shipped silently. A portrait source is one whose `videoWidth` is less than its `videoHeight`.
- **The poster is the first frame of the clip that will play,** so there is no flash from a landscape still to a portrait film.
- **Keep the still as the poster until the clip has painted a frame.** iOS Safari does not paint a seeked frame of a muted video that has never played: prime each loaded clip on the first touch (a muted `play()` then `pause()`, once, on a passive `pointerdown` or `touchstart`), prime later clips when they load, and never hide the still on `loadedmetadata`. Keep `playsinline` and `muted` when porting to a framework.
- **Coalesce seeks:** never queue a new `currentTime` while one is seeking. Drop drifting particles on phones.
- **Ignore height-only resizes** (above), and offset copy from the bottom by the safe-area inset.
- For choosing which clip to load, a coarse pointer with no hover, or a width of 860px or less, counts as a phone; that test picks media, it does not style touch. Phone values that work: copy anchored `calc(clamp(56px, 12dvh, 110px) + env(safe-area-inset-bottom))` above the bottom, full width to 560px at most; title `clamp(1.9rem, 7.5vw, 2.7rem)`, body `clamp(.98rem, 3.6vw, 1.1rem)`; media `object-position: center 46%` (44% in portrait, 42% on desktop); the navigation hidden and a gradient over the bottom 60% behind the copy; progress dots with a 28px hit area and buttons padded 15px by 26px.
- This hardening stays on even when a page is built for desktop only, so it degrades to stills on a phone and never breaks.

Generating and joining a portrait film is outside this skill, which does not call image or video models.

## Print and email

Outside a page's normal scope; the rules in brief.

- **Print:** break pages at logical points; remove navigation, footer and interactive elements; black and white or limited colour; margins for binding; expand what the screen shortened (full URLs, hidden sections opened); add page numbers, headers, footers and metadata (the date printed, the page title); charts in a print-friendly form.
- **Email:** 600px wide at most; one column; inline CSS, no external stylesheet; table-based layout for mail clients; large, obvious buttons in place of text links; no hover states; deep links to the web for anything complex.

## For product UI

- **Responsiveness is structural, not fluid type:** collapse the sidebar, restack the table, change column counts at breakpoints.
- **Phone:** a single column; a hamburger with a drawer, or bottom navigation in place of top and side navigation; a sticky header for context and a back control in the flow; bottom sheets in place of dropdowns; primary controls within the thumb's reach; swipe where a list or carousel invites it; progressive disclosure, with secondary content in tabs or accordions.
- **Tablet:** two columns; side panels for secondary content; a list beside its detail; side navigation drawers; multi-column forms where they fit; portrait and landscape both designed; touch and pointer both supported, with 44px targets in a denser layout than a phone's.
- **Desktop:** several columns and panels at once; side navigation always visible; fixed widths with a `max-width` so nothing stretches across a 4K screen; hover for extra information, keyboard shortcuts, context menus, drag and drop, multi-select with Shift and the platform's command key; more shown up front, wider tables, richer charts. Never assume a desktop is a powerful machine.
- **Full-height panes use `100dvh`, not `100vh`.** A dialog is capped at `max-height: 100dvh`, scrolls its body, and keeps its row of actions outside that scrolling part. Main actions live in chrome that does not move: a footer stuck to the bottom with safe-area padding, or the top of the view. The places that clip are the bottom of a resizable pane, the bottom of a tall dialog and anything the keyboard covers.
- **Smaller input text on desktop without the iOS zoom.** Two fixes, which look different, so the design chooses: size up on small screens (`text-base sm:text-sm`), or keep `font-size: 16px` and render the intended size with a transform. For the second: scale the input (`scale-[0.8125]` for 13px), widen it by the inverse (`w-[calc(100%/0.8125)]`), divide the line height by the same factor (`leading-[calc(1.125/0.8125)]`), set `origin-left` (`origin-right` under right-to-left) and `shrink-0`, and drop the transform at `sm`. The wrapper draws the field's surface, border and focus outline (`focus-within:outline-2 focus-within:outline-offset-2`) and clips with `overflow-hidden`; the input stays transparent, since a border or ground on the scaled element would shrink with the text.
- A sidebar layout is `flex flex-col lg:flex-row min-h-dvh`, the aside `w-full lg:w-64`.

## Checks

| id | What to verify | How to tell | Fix | Type |
|---|---|---|---|---|
| RSP-01 | Viewport meta | Missing, or without `width=device-width, initial-scale=1, viewport-fit=cover`; `user-scalable=no` or `maximum-scale=1` present | Set it; remove the zoom lock | machine |
| RSP-02 | No sideways scroll | Document wider than the viewport at 320, 390, 768, 1024, 1280, 1440 or 1920; `overflow-x: clip` missing on `html` or `body`; a `100vw` width | Find the overflowing element; clip the root; `100%` | machine |
| RSP-03 | Height units | `vh` on any full-height element; `dvh` on a hero; `svh` on a sheet or app shell | `svh` for the hero, `dvh` for sheets and shells | machine |
| RSP-04 | Safe areas | `env(safe-area-inset-*)` with no `viewport-fit=cover`; a fixed bar with no inset padding; a logical property combined with a left or right inset | Add the meta; pad; use the physical side with a right-to-left override | machine |
| RSP-05 | Breakpoints | A media query in px or at a width other than 640, 768, 1024, 1280; a desktop-first stack of `max-width` rules; more than three breakpoints on one element | Tailwind's four, mobile-first | machine |
| RSP-06 | Widths looked at | No render at 390, 768 and 1440 (and 320 and 1920 for overflow) | Render them; report any that were not | machine |
| RSP-07 | Phone order | At 390 the section order, grounds or pictures differ from 1440; a picture before its text in a stacked split (a `place` hero aside); `order` or `*-reverse` moving content | Restore DOM order | machine |
| RSP-08 | Nothing needed is hidden | About 40 words or more visible at 1440 and absent at 390, navigation aside; a fact present only on desktop | Show it, or collapse it behind a named disclosure | machine |
| RSP-09 | Tables on phones | A table or comparison that scrolls sideways at 390, or opens with two or more columns off screen | Restack rows as labelled blocks | machine |
| RSP-10 | Phone type | At 390: h1 outside 36 to 48 or over three lines; section head not 30; body under 16; read text under 14; text in a product stand-in under 11 | Use the phone steps; simplify the preview | machine |
| RSP-11 | Inputs | An input, select or textarea under 16px on a touch device | 16px | machine |
| RSP-12 | Targets | A button under 44px tall (48 in the hero and close; 48 for the main action on a coarse pointer); a field under 48; a link or icon button under 24 by 24, or under 8px from another target; overlapping hit areas | Enlarge; space; extend the hit area | machine |
| RSP-13 | Hover is optional | A `:hover` rule outside `(hover: hover)`; content or function reachable only by hover | Gate it; give it a visible route | machine |
| RSP-14 | Capability detection | User-agent sniffing, or a width used to decide touch | `(hover)` and `(pointer)` queries | machine |
| RSP-15 | Controls on one line | A button, primary nav link or call to action that wraps at any width from 320 to 1920 | Shorten, then `nowrap`, then collapse the row | machine |
| RSP-16 | Children can shrink | A flex or grid child holding text without `min-width: 0`; an image-bearing track on bare `1fr`; an avatar or icon without `flex-shrink: 0` | Add them | machine |
| RSP-17 | Long strings break | A URL or email overflowing; `word-break: break-all` on prose; a display head without `overflow-wrap: break-word` | `overflow-wrap: anywhere` on tokens; `break-word` on heads | machine |
| RSP-18 | Truncation | A truncated value with no route to the full text; a truncated number, price or date; a heading with an ellipsis | Add the route; give it room | machine |
| RSP-19 | No fixed text boxes | A fixed `height` or `width` on a box that holds text; `overflow: hidden` clipping text | `min-height`, `max-width`; let it grow | machine |
| RSP-20 | Zoom and reflow | At 200% zoom, with enlarged text, or at 320, content is clipped, overlapped or scrolls two ways | Let boxes grow and rows wrap | machine |
| RSP-21 | String growth | With labels 30 to 40% longer (pseudo-localisation or German) a control overflows or truncates | Size by padding; wrap the row | machine |
| RSP-22 | Container queries | `@media (max-width …)` inside a reusable component; `container-type` on a shrink-to-fit box | `@container` on the parent; give the container a width | machine |
| RSP-23 | Hidden content has a cue | A scrolling row that ends flush with its container; a disclosure labelled "More" | Peek 16 to 32px; name what is hidden | judgement |
| RSP-24 | Tablet plan | At 768: a row half empty; the nav reduced to a logo and a menu; the first screen ending 1 to 95px into a box | Two across; keep the action; end whole or bleed 96px or more | machine |
| RSP-25 | Phone hero | At 390 by 664: the action below the fold; the visual before the text; buttons of unequal width stacked | Text, action, then visual | machine |
| RSP-26 | Phone grid | A tile narrower than 165px; running text closer than 16px to the screen edge | One column, or two tiles 12 apart | machine |
| RSP-27 | Wide screens | At 1920 a grid gains a column or a `vw` visual has no cap (see LAY-02) | Hold counts; cap | machine |
| RSP-28 | First screen from 1280 to 1600 | Something on the first screen at 1440 is pushed below it at 1280 or 1600 | Resize what sits above it | machine |
| RSP-29 | Images | An image without `max-width: 100%` or without `width` and `height`; one source for crops that differ by width | Scale it; reserve its space; `<picture>` | machine |
| RSP-30 | Right-to-left | On a `dir="rtl"` page: no `lang`; physical `ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`, `text-left`, `text-right` where the render is wrong; a directional icon unflipped; `scaleX(-1)` on a container | Logical properties; flip the icon only | machine |
| RSP-31 | Resize handling | A script that re-lays out on a height-only resize on a coarse pointer | Gate on a change of width | machine |
| RSP-32 | Missing values | An orphaned dash or empty line for a missing field; "1 members"; a raw unformatted number or date | Omit the line; plural rules; `Intl` formatting | judgement |

A clip, an overlap or a control out of reach at 320 or at 200% zoom is `blocking`; so is sideways scroll and truncated content with no way to the full value. Harm to reading order or adaptability is `fix`. Isolated spacing is `polish` ([Review](review.md)).

## Other approaches

- **Breakpoints.** House: Tailwind's 640, 768, 1024, 1280, mobile-first, with layout changing at 768 and 1024; a component that breaks at its own width uses a container query, which is where "from the content" applies. Other approaches: two breakpoints only, 60rem and 40rem (gutters 24 then 16, section gaps 80, 96, 120 then 56, 72, 96, column gaps 16); 640, 768, 1024; breakpoints taken from the content alone; 375, 768, 1024, 1440; one tablet band from 640 to 1023.
- **Units for breakpoints.** House: rem, as Tailwind's defaults already are, and a hand-written query follows them. Another approach: forbid pixel breakpoints outright.
- **Widths checked.** House: 390, 768, 1440, plus 320 and 1920; the longer lists are the extended sweep. Other approaches: adding 820 and 1024; sweeping eight widths; 320, 375, 414, 768, 1024, 1440; capturing 375 by 812, 768 by 1024, 1280 by 800 and 1920 by 1080.
- **Root overflow.** House: `overflow-x: clip`. Another approach: `overflow-x-hidden`, overruled because it breaks sticky, and right only in a project that must support a browser without `clip`.
- **Height units.** House: `svh` for the hero, `dvh` for sheets and shells. Other approaches: `dvh` everywhere, right for app surfaces; no `dvh` at all, right on a paged page.
- **Viewport meta.** House: `viewport-fit=cover` on every page, because the nav is fixed; `interactive-widget=resizes-content` only for app-like surfaces. Another approach: stop at `width=device-width, initial-scale=1`.
- **Overscroll.** House: a page's scrolling is left alone; `overscroll-behavior: none` on the root is kept for app shells. Another approach: set it on the root of every page.
- **Hiding on phones.** House: collapse behind a named disclosure, shorten copy, never drop a fact, and lose fewer than about 40 words. Other approaches: fold or hide secondary content; cut phone copy freely.
- **Twin components.** House: one component that adapts; visibility utilities for chrome only. Another approach: a separate phone menu or section beside the desktop one.
- **Reordering.** House: never move content out of DOM order, so the markup is written in the order every width reads. Another approach: responsive order utilities such as `order-2 lg:order-1`.
- **Tables.** House: labelled blocks, no sideways scroll; code may scroll in its own box. Other approaches: a horizontal scroll wrapper; a pinned first column, right in `read` mode or for a specification table.
- **Phone type.** House: h1 36 to 48, head 30. Other approaches: 38 and 30; 36 to 44; h1 32, h2 24, h3 20 under 768 and 48, 36, 28 from 768, which are app-screen sizes.
- **Fluid type.** House: sizes step at breakpoints, with `clamp()` kept for a type-led hero or variance 8 to 10. Another approach: `clamp()` everywhere.
- **Targets.** House: buttons 44, others 24 with spacing; 44 is a working figure and 24 the criterion. Other approaches: every control 44; navigation buttons of 32 to 36 on app screens; 44pt and 48dp, which are native units.
- **Input zoom.** House: on a page every field is 16px, so no fix is needed. Other approaches, both right for app screens: 16px always or scoped to coarse pointers; a choice between sizing up and scaling.
- **Phone navigation.** House: a full-height sheet under 768 with the action kept in the bar. Other approaches: switching at 640, with a foot bar on a `place`; bottom navigation, right for app screens.
- **Touch feedback.** House: a press state, no ripple. Another approach: ripples and highlights.
- **Gestures and sheets on phones.** House: on a page nothing moves by itself and native elements come first. Another approach: swipe, carousels and bottom sheets, right for app screens.
- **Hero on phones.** House: `min-height: 100svh` holds where a visual fills it, and a hero with no visual takes its content's height. Other approaches: every hero collapses to its content's height; every hero is exactly one screen.
- **Tablet gutter.** House: 32. Another approach: 48, kept on a paged page.
- **Sideways regions on phones.** House: a rail survives only where it was chosen as a composition; a grid or table never becomes one. Other approaches: a rail always stays a rail; no swipe rows at all.
- **Film on phones.** House: the still, unless a portrait clip was supplied; never a model call to make one. Another approach: render a separate portrait film.
