# Components

> The parts a page is assembled from and the states each one needs: buttons and links, navigation, forms, cards and panels, FAQ and accordion, tabs and other choices, plan cards and the billing switch, tables, overlays, notices, badges, avatars, and loading, empty and error surfaces. Read it whenever a section is built or reviewed, and first when the task is one component. It leaves motion values to [Motion recipes](motion-recipes.md), hover, press and hit areas to [Interaction](interaction.md), concentric radii and edge craft to [Polish](polish.md), ARIA patterns to [Accessibility](accessibility.md), wording to [Copy](copy.md), section recipes to [Sections](sections.md), overflow and breakpoints to [Responsive](responsive.md) and the kit's imports to [The kit](kit.md). Parts that only an application screen has are under [For product UI](#for-product-ui).

## Contents

- [Essentials](#essentials)
- [One system](#one-system)
- [States](#states)
- [Buttons](#buttons)
- [Links](#links)
- [Navigation](#navigation)
- [Forms and fields](#forms-and-fields)
- [Cards and panels](#cards-and-panels)
- [FAQ and accordion](#faq-and-accordion)
- [Tabs, choices and rails](#tabs-choices-and-rails)
- [Plans and the billing switch](#plans-and-the-billing-switch)
- [Tables and lists](#tables-and-lists)
- [Hours, address and directions](#hours-address-and-directions)
- [Dialogs, sheets, popovers and tooltips](#dialogs-sheets-popovers-and-tooltips)
- [Notices, callouts and code blocks](#notices-callouts-and-code-blocks)
- [Badges, chips, counts and keycaps](#badges-chips-counts-and-keycaps)
- [Avatars](#avatars)
- [Loading, empty and error](#loading-empty-and-error)
- [Content that stretches](#content-that-stretches)
- [Controls as the direction's material](#controls-as-the-directions-material)
- [When the task is one component](#when-the-task-is-one-component)
- [Catalogues and how to choose](#catalogues-and-how-to-choose)
- [Reading the components of an existing design](#reading-the-components-of-an-existing-design)
- [Harness chrome](#harness-chrome)
- [For product UI](#for-product-ui)
- [Checks](#checks) · [Other approaches](#other-approaches)

## Essentials

1. **One filled button per view, and it is the main action.** It takes `primary`, reads the same in nav, hero and close, and has one quieter partner at most, for a different job.
2. **Buttons are 44px tall; 48 in the hero, the close and beside a field.** Label 16px at weight 500, 24px side padding, width from the label, one line from 320 to 1920 wide.
3. **Every interactive part has eight states:** default, hover (pointer only), focus-visible, active, disabled, loading, error, success.
4. **Focus is a 2px outline in `ring`, 2px off, drawn at once,** 3:1 against whatever it crosses. Never removed without an equal replacement, never animated.
5. **Disabled is three signals together:** opacity 0.55, `cursor: not-allowed` and `disabled` (`aria-disabled="true"` where focus must stay). Submit is never disabled at rest: the visitor cannot learn why.
6. **A control looks like a control and nothing else does:** a fill, a border, an underline or a fixed zone. A static label shaped like a button collects dead clicks; a link to `#` is a dead one.
7. **Navigation is one fixed, opaque line,** 64px (56 on phones) over a 1px hairline, unchanged as the page scrolls: three to five one-word anchors, an optional plain sign-in link, the action as the only button. Under 768 the links move into a full-height sheet and the action stays in the bar. Nothing else floats or sticks.
8. **Fields are 48px tall with 16px text and a visible label above that never moves.** A placeholder shows a format. Under 16px, phones zoom the page.
9. **A field's edge is 1px in every state and measures 3:1.** State moves colour, outline or ground, never width; the helper line reserves `min-height: 1lh` so an error shifts nothing.
10. **A waitlist asks for the email only; any other form has six fields at most,** each with the right `type`, `inputmode`, `autocomplete` and `name`. Never block paste or filter keystrokes.
11. **Validate on submit,** then re-check failing fields as they are corrected. Each failure gets `aria-invalid`, its reason in words under the field through `aria-describedby`, and focus goes to the first. Everything typed is kept.
12. **Success is printed only after a real response,** inline, in a `role="status"` line. In the product the kit sends it; used directly, the user supplies the endpoint, and with none the form says nothing was sent. No toast, modal or confetti.
13. **A card is for peer items to compare or choose, or an item that is a link.** Two levels at most, never a card in a card, never three equal cards with an icon on top. Space, a hairline or a tinted well come first.
14. **A card rests on a ground step or a 1px ring** (`foreground` at 8%), padding 32px (24 on phones), one radius preset, one height per row. Never a border with a wide blurred shadow.
15. **Only a linked card answers the pointer,** with one signal, and the whole card is the link. Hover on a static card promises a click that does nothing.
16. **FAQ: four to eight questions; six or fewer stay open,** more use native `details`. Height never animates to `auto`; a disclosure opens through grid rows.
17. **Nothing moves by itself.** Tabs change on click only and tour a software product; no carousel, no rotating notice.
18. **Two or three plans, the recommended one marked by the filled button and one word,** never by a different card colour; buttons level across the row; a billing switch only when both prices are supplied.
19. **Tables: sentence-case heads that never wrap, horizontal rules only, figures end-aligned in tabular numerals.** On a phone each row restacks as a labelled block; a comparison never scrolls sideways.
20. **Native first:** `details`, `dialog` with `showModal()`, the Popover API. A page has no pop-up, chat bubble, toast or modal; a dialog is the last answer.
21. **No badge or pill unless true and supplied,** then quiet text. Status is text with an icon, never colour alone: the theme has no status tokens.
22. **Loading keeps the shape:** a skeleton where the layout is known, a spinner only inside a button, width unchanged.

## One system

A page has one of each: one button shape, one radius preset, one card recipe, one hairline, one link look, one icon set. The same part looks the same wherever it appears; if the main action looks different in two places, one of them is wrong.

- **Controls are distinct from content.** Every interactive element has a background shape, a border, an underline or a consistent zone such as the nav bar. An action set in the colour of the sentence beside it ("Your trial ends soon. Upgrade now") is invisible: split it out and mark it (`font-medium underline underline-offset-2`). The inverse holds: a static tag shaped like the buttons beside it collects dead clicks.
- **One element per meaning.** A link is an `<a href>`, an action is a `<button>`, a status is a `<span>`. Never a `<div>` with a click handler, and never every pill made clickable.
- **Standard controls.** Every control is one the visitor already knows. A terminal prompt, an instrument bezel or ruled account-book paper standing in for a button, a field or a table is a costume: a design that could not be built from standard components is a picture of an interface, not the interface.
- **Native first** (B3): `details`, `dialog`, the Popover API, native `select`, checkbox and radio; then the kit's primitive; outside the product, what the project already has. No toast, carousel or chart library on a page.
- **Used twice, built once.** Anything that appears more than once is one component, and its words come from content so every string stays editable without touching code.
- **Tokens only** (N3). Components read the fourteen colour tokens. A component token such as `--button-bg` exists only for a deliberate exception used three times (N1).
- **One radius preset** (S3): `soft` 8/12/16 for control, card and frame by default; `sharp` 4/6/8; `round` 12/16/24; `square` 0/0/2. Full radius is for tags, switches and avatars; every control is a pill only when the preset is `round` or the brand does it, and then every button is. An inner radius is the outer minus the padding, never under 4, applied when the padding is 24px or less (S4; [Polish](polish.md)).
- **One elevation style** (S1, S2): a ground step or a 1px ring at rest with a `0 1px 2px` lift at most; menus and dialogs float on `0 8px 24px` at 6 to 8% plus the ring; on dark, a 3% lightness step and a white ring at 8%, no drop shadow.

| Part | At rest | Hover or chosen | When the default fails |
|---|---|---|---|
| Primary button | `bg-primary text-primary-foreground` | one fill step (`bg-primary/90`) | Pair under 4.5:1: fill with another step of the same hue and say so in the direction. Too pale to fill: `bg-foreground text-background`, and `primary` keeps links, focus and marks (C10) |
| Secondary button | `bg-background text-foreground`, 1px ring in `border` | `bg-accent text-accent-foreground` | Its text takes `primary` only when `primary` measures 4.5:1 on the ground; otherwise `foreground` |
| Text link | `text-foreground`, underlined | a colour step or an underline change | |
| Field | `bg-background text-foreground`, 1px edge in `muted-foreground`, placeholder in `muted-foreground` | `ring` on focus | The `border` hairline is too faint here: an empty field has nothing else to show where it is, so its edge must measure 3:1 |
| Card | `bg-card text-card-foreground` with a ring in `border`, or a `bg-muted` well with no ring | a linked card steps to `bg-accent` | |
| Chosen tab, segment or nav link | `bg-background text-foreground` on a `bg-muted` track, or a 2px bar | | Chosen is state, not emphasis, so it does not spend the page's one fill |
| Error, success, warning | words and an icon in `foreground` | | The fourteen tokens include no status colour (house §4, N2): until one is added, state is carried by text and an icon, never by colour alone and never by a raw value such as a red or a green. Outside the product use the project's own status tokens, and still never colour alone |

A secondary button may sit on the `border` hairline because its label identifies it. An outline that is the only sign of a control (a field, a checkbox, an icon-only button) needs 3:1.

## States

| State | When | Treatment | In the markup |
|---|---|---|---|
| Default | At rest | The base recipe | |
| Hover | A pointer that can hover is over it | One signal: a fill step on a button, colour or underline on a link ([Interaction](interaction.md)) | Inside `@media (hover: hover)`; Tailwind v4's `hover:` already is |
| Focus | Keyboard or programmatic focus | The ring: 2px outline in `ring`, 2px offset, drawn in the frame focus lands, 3:1 against the control and the ground | `:focus-visible`; never `outline: none` without an equal replacement |
| Active | During the press | Scale to 0.97 (0.96 to 0.98; 0.98 on a full-width button), or a 1px drop, or one step darker | `:active` |
| Disabled | Not available | Opacity 0.55, `cursor: not-allowed` and the attribute, together | `disabled`, or `aria-disabled="true"` where it must keep focus |
| Loading | A request is running | Progress shown in place; the label remains legible and the control keeps its width | `aria-busy="true"` |
| Error | It failed | Words and an icon that say what to do; never colour alone, never `window.alert()` | `aria-invalid="true"` and `aria-describedby` on a field |
| Success | It worked | What actually happened, taken from the server's reply; at most one icon from the page's set; never a toast; nothing at all when no request was sent | A `role="status"` line |

- **More states than eight.** *Chosen* (a tab, a segment, the current nav link): a small surface step with a hairline highlight, or the accent on glyph and label; never a gradient with a glow. *Filled* (a field with a value): as default, the value carries it. *Read-only*: full-contrast text and no editing, visibly and semantically different from disabled (`readonly`, not `disabled`). *Empty*: a composed view, never a blank panel ([Loading, empty and error](#loading-empty-and-error)).
- **Priority when several apply:** disabled, loading, active, focus, hover, default. A disabled control shows no hover and never scales on press.
- **Disabled in full.** Opacity alone is not a state: pair it with the cursor and the attribute. `disabled` suits form elements; `aria-disabled="true"` suits a control that must stay reachable, such as a pending submit. The label still measures 3:1; a muted ground with `muted-foreground` text may replace the opacity. A disabled control near the visitor's attention says why. Do not add `pointer-events: none`: it hides the cursor that explains the state.
- **What must exist before anything ships:** hover, disabled, loading, error and empty states, real content, working controls, a responsive composition and keyboard focus. In an application every interactive component also has active and focus drawn; half a set is not a component.
- **The matrix, for a design file or a component library.** Interactive components get Default, Hover, Pressed, Focus and Disabled; inputs add Error and Filled. Buttons are one set with Type (Primary, Secondary, Tertiary, Error, Warning) by State, every combination present: 25 per size. Fills bind to action tokens (primary, its hover, its pressed, its disabled), borders to border tokens, labels to text tokens; in the house names these are `primary` and its steps, `border` and `foreground`. A page uses two types.
- **The state preview.** Ship each component with a preview listing all its states one under another, each labelled; every row pins its state with a `data-preview` attribute written next to the real pseudo-class, so no pointer is needed to see them:

```css
.button:is(:hover, [data-preview="hover"]) { background: color-mix(in oklch, var(--color-primary) 90%, transparent); }
.button:is(:focus-visible, [data-preview="focus"]) { outline-offset: 2px; outline: 2px solid var(--color-ring); }
.button:is(:active, [data-preview="active"]) { scale: 0.97; }
```

## Buttons

### Hierarchy

- **The fill belongs to one action.** The nav, hero and close buttons are that action in the same words, so each may carry it; no other action on the page is filled. A dialog counts as its own view. Save, Duplicate and Export all filled means nothing is primary.
- **Put the colour in the fill, never in the label.** From across the room a filled button reads as the primary; text in the accent colour on a neutral button reads as a link.
- **One secondary style a page:** the raised surface with a hairline and `foreground` text, or a typographic one (an underlined text link). It is never louder than the primary and exists only for a different job (see pricing, watch the demo). Two buttons in a row at most.
- **No third style.** Never a slanted, gradient or shadowed button. A ghost button (no fill, border or underline) belongs only inside a toolbar or menu, where the zone marks it as a control.
- **More than one coloured fill is fine when each marks a different state or category**, not peers competing for attention: status in a product stand-in, a chosen segment. An established hierarchy that signals emphasis another way is kept, not repainted.
- **Delete takes the secondary style** unless deleting is the page's one action.

### Anatomy and size

- **Shape:** optional leading icon, label, optional trailing icon, 8px apart.
- **Height** is set with `min-height`, never by vertical padding, so every button in a row is level: 44px; 48 in the hero and the close, beside a field, in a phone action bar and for the main action on a coarse pointer. Two heights a page at most. Marketing controls elsewhere run 44 to 52; the house pair is 44 and 48.
- **Padding:** 24px each side (16 at the least, on a phone bar). Pick one padding pair and use it for every button of that size; mixed padding is what makes a set look assembled.
- **Label:** 16px, weight 500, sentence case, no full stop, a verb and what the visitor gets in one to five words ([Copy](copy.md), W8). It never wraps at any width from 320 to 1920: shorten the words rather than shrink the type.
- **Width** comes from the label, with a `min-width` if a row must align; never a fixed `width`, because a translated label runs 30 to 40% longer. Under 640 buttons go full width and stay 16px or more inside the screen edge.
- **Touch:** 44 by 44 at least (`min-h-11 min-w-11`).
- **`type` on every `<button>`**: `type="button"` unless it submits.
- **An oversized button** appears once at most, in a type-led close, when the direction's button voice is oversized.

### Colour, radius, icon

- **Fill** (C10): `primary`. On a light page an ink fill with `background` text is the alternative; on a dark page an off-white fill with dark text is often better than a coloured one. `bg-foreground text-background` gives both.
- **Radius** is the preset's control radius. Not everything is a pill.
- **Icon:** from the one set, 16 or 20px. A drawn arrow may sit as the label's last child only where the direction's button look shows one: one arrow style a page, only on actions that go somewhere. Never a typed arrow character (W4).
- **Icon-only buttons** carry an `aria-label`, a visible shape, and a 44 by 44 hit area, extended without changing the look:

```css
.icon-button { position: relative; }
.icon-button::after { position: absolute; inset: -12px; content: ""; }   /* a 20px glyph plus 12px on each side = 44 */
```

### Pending

- Keep the button enabled until the request starts. Then mark it `aria-disabled="true"` and `aria-busy="true"` and ignore repeat presses in the handler: the native `disabled` attribute on the button that has focus throws focus back to `<body>`.
- The label stays. A spinner sits beside it or takes the icon slot ("Save" with a spinner, never a bare spinner): the label is what tells assistive technology which button is busy. The width does not change; the cursor is `progress`.
- A spinner appears after 150 to 300ms and then stays at least 300ms, so a fast response never flashes one. A form says "Sending" in its status line after 300ms; elsewhere words join the spinner past 2s.

### The recipe

```tsx
export const button =
  "inline-flex items-center justify-center gap-2 rounded-lg px-6 text-base font-medium whitespace-nowrap " +
  "outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "transition duration-150 ease-out active:scale-97 motion-reduce:transition-none " +
  "disabled:cursor-not-allowed disabled:opacity-55 " +
  "aria-disabled:cursor-not-allowed aria-disabled:opacity-55 aria-disabled:active:scale-100";

export const height = { md: "min-h-11", lg: "min-h-12" } as const; // 44; 48 in the hero, the close, beside a field

export const look = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "bg-background text-foreground ring-1 ring-inset ring-border hover:bg-accent hover:text-accent-foreground",
} as const;
```

One height class per button, never two that compete. `rounded-lg` is the `soft` preset's control radius and `ease-out` resolves to the theme's curve. The outline colour is set at rest and its width only on focus, so the ring appears in one frame. Inside the product the kit's `Button` carries this ([The kit](kit.md)).

### Looks and voices

A page takes one button look, set once at the root; the markup never changes with it. Five looks are available: `solid`, `pill`, `tonal`, `arrow`, `block`. Seen as a voice, which is one axis of a page's fingerprint, a button can be one filled primary, an outline, a bare underlined word, an oversized fill, a word marked only by its weight with no box, or a field that is itself the action (as on a waitlist). The brand kit decides; otherwise the direction names one, drawn among those that fit (P4).

A designed banner (an advertisement or a social image) is a different object with its own rule: one action, bottom-right where the eye ends, at least 44px tall, high contrast against its ground, opening with a verb (Get, Start, Download, Claim). See [Brand collateral](brand-collateral.md).

## Links

- **In running text a link is underlined,** one underline style at regular weight; colour alone does not mark it. It takes `primary` only when that measures 4.5:1 on its ground.
- **Nav and footer links rest bare** and answer with colour or an underline.
- **Every link goes somewhere real.** Nav words, buttons and footer links point at ids on this page, the wordmark at `#top` with an `aria-label`, Contact at `#contact`. Privacy and other legal links exist only when the pages do; otherwise they are left out. A link whose address the brief does not give points at whichever section of this page comes closest to doing that job, and the missing address is listed for the user.
- **No dead links.** A button pointing at `#` is either linked or shown disabled. Never `href="#"`.
- **Anchors scroll smoothly and land clear of the bar:**

```css
html { scroll-padding-top: 4rem; }          /* the nav's height: 64px, 56 under 768 */
@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }
```

Without the padding a fixed bar covers the heading the visitor asked for and the first section's top. A bar taller than the padding raises the padding. At the default dial a smoother runs on wheel and trackpad: there anchor links are routed through it and land at the same offset ([GSAP](motion-gsap.md)), and the rule above serves touch, phones, reduced motion and every page that scrolls natively ([Scroll and 3D](scroll-3d.md#smooth-scrolling-snapping-and-scroll-jacking)).

## Navigation

### The bar

| Property | Value |
|---|---|
| Height | 64px, 56 under 768 (bars elsewhere run 56 to 80) |
| Position | `fixed`, full width, opaque `background`, a 1px hairline under it from the first paint, z-index 30. On a page with a smoother (the default dial) the bar sits outside the smoothed wrapper, or it scrolls away with the content ([GSAP](motion-gsap.md)) |
| On scroll | Identical at every depth: no blur, transparency, shrink, hide, shadow or colour flip |
| Container | The page's own: the wordmark on the left line, the button ending on the right line |
| Wordmark | The supplied logo; with none, the name at 20px in the display face. A small drawn mark beside it (an initial, an arc, a ring, a stack or dots; a petal or leaf on a place) only when the direction asks for one. The footer repeats it |
| Links | Three to five plain one-word nouns, 14px at weight 500, one weight in every state, each with its own anchor, never wrapping |
| Second action | A plain word, only when the customer has one (Sign in where the app has accounts, Gift cards where the shop sells them); never a second button |
| Main action | The only button, 44px, in the hero's words |
| Current location | One link at most: `aria-current` and a 2px bar under the word, or a colour step. State is a colour or a soft ground, never the primary fill. On a page with one section, leave it off |

- **Words name what is there.** "Pricing", "Menu", "Rooms" over "Solutions", "Platform" or "Home": specific labels make the destination predictable.
- **Wayfinding.** Every screen answers four questions: where am I, where can I go, what is there, how do I get out. Nothing traps the visitor; every overlay has a visible way out.
- **A short page** takes three or four words, one per group of content, each pointing at that group's id; the main action points at the group that does it.
- **On a site of several pages** (outside the product) the bar sits in the same place on every page, and the current page is marked.
- **A panel under a word** is for a site with destinations to list, never for a one-page document: software with six to twelve feature pages (link columns and one picture card), or two to four products (picture cards). It opens after 150ms of hover intent with a fade and a 6px drop, as one surface; a click on the word still goes to its section, so the handler never calls `preventDefault`; off tech kinds it has no shadow, only its ground and a 1px line. One handler runs the menu, the sheet, Escape and `aria-expanded`; never write a second.

### Under 768

- The bar keeps the wordmark, the action and a 44 by 44 menu button in the secondary look; never a bar of only a logo and a menu.
- The menu opens a full-height sheet, not a small dropdown: opaque, rows 56px tall with 16px text or larger, closing on a row tap, on Escape and on the button. The button carries `aria-expanded`; focus moves into the sheet and returns to the button; the page behind is `inert`, the skip link with it, so Tab past the sheet's last row never lands on something the sheet covers.
- The menu icon changes between its two states by transforming its lines, within 200ms, rather than swapping.
- If the wordmark, the action and the menu button do not fit at 320, the label is too long everywhere: shorten the copy.

### What else may float

Nothing: no pop-up, newsletter modal, chat bubble, help pill, back-to-top button or second sticky element (O5). The stage of the page's pinned chapter is content held inside its own section while the scroll drives it, not chrome, and is not counted here ([Scroll and 3D](scroll-3d.md#pinning)).

That is the house default on every kind. There is one exception, for a `place`, and it applies only when the direction adopts it: a phone action bar, because the action a phone visitor to a place came for (book, order, find the door) should never be a scroll away. Under 640 it is fixed at the foot, on the page ground with a 1px hairline above: the order or the booking as one full-width 48px button; without either, two buttons: Get directions as the primary (worded "See the area" if the brief has no street address) and Call as the secondary, only when a number is supplied. It stays off the first screen until the hero's button has scrolled away and hides whenever the screen already shows one of its actions, so no screen shows an action twice; hidden, it is `inert`. It never covers a label or a link: every section's bottom padding grows by its height (`64px + env(safe-area-inset-bottom)`), and with it in place the nav's button moves into the sheet.

### Forms of bar

The fixed opaque bar is the house default, and the default must be named in the direction rather than arrived at by reflex: a wordmark left, inline links, a button right and a hairline is what a generator produces when nothing was decided. Other forms are a choice the direction makes at variance 8 to 10 (O5).

| Kind | Forms |
|---|---|
| Placement and weight | Edge-aligned (the wordmark at one edge, one or two links or an action at the other); a masthead (a large centred wordmark above a rule); a slab (a heavy bar across the full width); a three-part bar, only for four or more real destinations; a side rail only where a sticky object earns it |
| Arrangement of the words | `mega` and `cards` (the panels above); `centre` (four or five words centred on the page axis); `split` (the name in the middle, three short words to its left, the action on the right: a place or a shop); `tone` (the bar on the inverse ground, tech kinds only) |
| Behaviour | A banner above the bar that retracts on scroll; a search-led bar showing a command pill |
| Floating | A floating pill; a compact bar held off the top edge, centred and sized to its content, translucent over a background blur |

Chrome that suits a genre, as affinities rather than assignments:

| Genre | Fits | Fights the register |
|---|---|---|
| Editorial | Masthead, quiet edge-aligned bar, colophon, letter close | A marquee footer, a floating blurred pill |
| Modern-minimal | Dense balanced bar, floating pill, mega-menu, visible search pill, or vast space between the wordmark and one action | Broadsheet furniture, marquee footers |
| Atmospheric | Floating pill on a blur backdrop, edge-aligned bar, command palette, statement footer | Dense link furniture |
| Playful | Heavy slab bar, dense bar with rounded knobs, banner, marquee footer | A masthead or a blurred pill (a solid pill does not) |

Blur and translucency follow E4: one floating layer that crosses imagery, tech kinds only.

## Forms and fields

### How much to ask

A waitlist asks for the email only. Any other form has six fields at most, in one column under 640. Every form on the page (a booking, an enquiry, a call request, a newsletter) is built from the one recipe below. Reveal complex options progressively instead of showing all of them at once, and never ask for the same information twice in one process: fill it in or let the visitor pick what was entered before (WCAG 2.2, 3.3.7). A form of several steps shows where the visitor is ("Step 2 of 4") and lets them go back.

### The field

| Part | Value |
|---|---|
| Anatomy | The label; the field (an optional leading icon, the value, an optional trailing action); the helper or error line |
| Height | 48px, equal to the button beside it. Vertical padding is (height minus line height) divided by 2; side padding 16px |
| Text | 16px at every width, so no phone zooms the page on focus |
| Label | Above the field, 14px, 4 to 8px from it, visible, never moving |
| Helper line | About 4px below, at the label's size and quieter, in a line that reserves `min-height: 1lh`. The error replaces the helper in that line; it never adds a second |
| Right-edge slot | About 24px reserved for a clear button, an error mark or a spinner, so nothing reflows when one appears |
| Edge | 1px, 3:1 against the ground, the same width in every state |
| Placeholder | A format (`01 Jan 2026`), never an instruction and never the label, in `muted-foreground` at 4.5:1 |
| Caret | `caret-color` may take `primary`; a fully custom caret is rarely worth its cost |

- **A field looks like a field:** a border or a ground of its own. A borderless input reads as plain text.
- **The edge keeps one width in every state.** A state changes `background-color`, `border-color`, `outline` or `box-shadow` instead. Reserve the ring at rest so it appears without a shift, and never transition `border-width`, `padding` or `height`:

```css
.input { border: 1px solid var(--color-muted-foreground); outline: 2px solid transparent; outline-offset: 2px; }
.input:focus-visible { outline-color: var(--color-ring); }
```

Where a field sits flush against a neighbour (a joined row, a table cell) draw the same ring inset, `outline-offset: -3px`, so it never collides.

| Field state | Treatment |
|---|---|
| Default | The 1px edge, `background` ground, placeholder in `muted-foreground` |
| Hover | Ground steps to `muted`; the edge is unchanged |
| Focus | The ring; the edge may deepen to `foreground` at the same width |
| Filled | As default |
| Disabled | The three channels; the placeholder dims one step |
| Error | The reason in words in the helper line with an icon in the right-edge slot, `aria-invalid`; the edge may take `foreground` at the same width. No red edge or tint: the fourteen tokens hold no status colour (house §4) |
| Success | Only after a real check returned: a check icon with a word saying what passed, both in `foreground`, cleared when the visitor edits; never a green edge alone |
| Loading | A small spinner fills the right-edge slot; typing is still allowed and submission waits |

### Labels, helpers, required

- Every control is labelled in code, either by a `<label for>` naming the input's `id` or by a `<label>` around it. The label shows, sits above the field, and states what to enter ("Arrival", "Guests"). An `aria-label` alone is not a label for a visible field.
- A placeholder disappears on the first keystroke and usually fails contrast, so it never stands in. A floating label is a placeholder in disguise.
- A wrapping `<label>` around a checkbox or radio makes the text and the control one hit target, with no dead zone between them.
- Complex inputs carry persistent helper text below, not only a placeholder. Put format and eligibility requirements before submission, keep instructions beside the field they concern, and say why something is asked only when that is not obvious.
- Required fields take native `required` and a visible mark: the word, or an asterisk explained once per form. Never colour alone; one treatment for required and optional across the form. A one-field form needs no mark.
- Related fields are grouped with `fieldset` and `legend`, or by space.

### The right field

| What is asked | `type` | `inputmode` | `autocomplete` |
|---|---|---|---|
| Name | `text` | | `name`, or `given-name` and `family-name` |
| Email | `email` | | `email` |
| Phone, only when the brief asks to collect one | `tel` | | `tel` |
| Web address | `url` | | `url` |
| Address | `text` | | `street-address`, `address-line1`, `postal-code`, `country`; prefix a section where it applies (`shipping street-address`) |
| Card | `text` | `numeric` | `cc-number`, `cc-exp`, `cc-csc`, `cc-name` |
| Log-in | | | `username`, `current-password` |
| Sign-up or reset | | | `username`, `new-password` |
| One-time code, PIN | `text` | `numeric` | `one-time-code` |
| Money, decimals | `text` | `decimal` | |
| A count (guests) | `text`, or `number` for a true quantity | `numeric` | |
| A date on a page not in English | `text` | | |

- WCAG 1.3.5 requires a valid `autocomplete` token on every field that asks about the person. Add a meaningful `name`, wrap the fields in a real `<form>` and leave out decoy inputs, and password managers and one-time-code autofill will work. Never `autocomplete="off"` across a form.
- `type="text"` with `inputmode="numeric"` keeps text semantics and shows no spinner; `type="number"` is for a real quantity only.
- Set the keyboard: `enterkeyhint` (`send`, `search`, `done`) so the return key says what it does; `autocapitalize="none"` and `autocorrect="off"` on usernames and codes; `spellcheck="false"` on emails, codes and usernames.
- State constraints in the markup and in words: `maxlength`, `pattern` and `required`, with `aria-describedby` pointing at a hint that says the rule.
- Never block paste: people paste passwords and one-time codes. Accept free text and validate afterwards; never block typing or filter characters as they are typed. Trim a value before validating, because autofill and text expansion add trailing spaces.
- On a right-to-left page, email, URL, phone and code fields keep `dir="ltr"` and take `text-align: end`, so their content runs left to right while lining up on the right like the rest.

### Native controls

- **Textarea:** `resize: vertical`, `min-height: 6rem`.
- **Select:** the native element, with its own chevron drawn on the wrapper. Build a custom select only if it keeps the keyboard and screen-reader behaviour of the native one.
- **Checkbox and radio:** native, tinted with `accent-color`, their states styled in CSS and never switched by script. A switch follows the same contract, being a checkbox underneath.
- **Range:** the thumb takes focus and a 44px hit target.
- **File:** a styled `<label>` is the surface.
- **Combobox:** the list opens beneath the field over the content, never displacing it; `aria-expanded` follows whether it is open; the arrow keys step through the options, Enter picks one, Escape shuts the list.

### Validation and errors

- **Timing** (F2). Check on submit; afterwards the failing fields re-check as the visitor types. Never on the first keystroke. A form of four fields or more may instead check each field on blur once it has been touched.
- **Submit is live until it is pressed.** Gating it on validity hides the reason from the visitor.
- **The pattern, complete:**

```html
<label for="signup-email">Work email</label>
<input id="signup-email" name="email" type="email" autocomplete="email"
       aria-describedby="signup-email-note" aria-invalid="true">
<p id="signup-email-note">That address is missing an @: check it and try again.</p>
```

`aria-invalid` is removed once the field is fixed. The reason sits under its own field, in words and with an icon: never a red border alone, never only a summary at the top, never `window.alert()`. On submit the first invalid field takes focus, which is itself the announcement, and a status line says how many failed.
- **What the reason says:** it names the field and what to type, or says what went wrong, why, and how to fix it, ideally in a single sentence. Specific, with the correction suggested, without blame. It clears when the input becomes valid.
- **Nothing typed is lost** on an error, and submission is not blocked for anything the visitor cannot fix.
- **Check twice.** In the browser: required, format (email, phone, URL), length, pattern, any custom rule. The service that receives the form validates again, always: it never trusts the browser, it sanitises every input, guards against injection and limits the rate. A page has no back end of its own: that service is the product's, or the endpoint the user supplies.
- **A re-render or hydration never resets a typed value** or moves focus out of a field; a longer form warns before navigation throws away unsaved changes.

### Sending, status and success

Whoever sends (the kit inside the product, the project's own handler outside it) follows one sequence:

1. Prevent the default; ignore the press if a request is running.
2. Trim and check. On failure mark the fields, print the reasons, focus the first, stop.
3. With no endpoint, print "Nothing was sent: this form is not connected yet." and stop.
4. Mark the button pending. After 300ms print "Sending" in the status line.
5. On a good response print the confirmation; on failure print what to do and keep everything typed.

- **One status line** under the button, `role="status"`, present from the first render so its changes are read out. Success goes through this polite region. `role="alert"` is kept for a form-level error not tied to a field.
- **Who sends it.** Inside the product, submission is the kit's and the product's job: the section declares the form, its fields, its labels and its messages, and does not post anywhere itself (no `fetch`, no `action` of its own). Used directly in a project, the form needs an endpoint the user supplies. With none, in either case, the form validates, posts nowhere, says that nothing was sent and never prints a success state (F3); the endpoint is listed as missing. Never `action="#"`, an empty action, or a submit that a script swallows. When the brief names a booking system, the form gives way to a link to it.
- **No fake send** (the floor). "Sent", "Reserved", "You're on the list" or "Thanks" with no request behind it is an invented outcome, as dishonest as an invented figure. Nor may a form confirm something the brief never offered.
- **The button names the action** word for word; the confirmation repeats the button's wording for what was sent ("Your booking request is in"), and a line under the form says when a reply comes, if the brief says.
- **Feedback runs loading, then success or error.** A press with no response is a defect. Success appears inline; no toast, modal or confetti (F3).

A one-field form as written directly in a project, in the shape that passes all of the above. Inside the product the same markup is declared and the kit supplies `onSubmit`, `pending`, `error` and `status`:

```tsx
<form noValidate onSubmit={onSubmit} className="grid max-w-sm gap-2">
  <label htmlFor={id} className="text-sm font-medium">{content.label}</label>
  <div className="flex gap-2">
    <input
      id={id} name="email" type="email" autoComplete="email" required
      spellCheck={false} autoCapitalize="none" enterKeyHint="send"
      aria-invalid={error ? true : undefined} aria-describedby={`${id}-help`}
      className="min-h-12 min-w-0 flex-1 rounded-lg border border-muted-foreground bg-background px-4 text-base
                 text-foreground placeholder:text-muted-foreground outline-ring focus-visible:outline-2 focus-visible:outline-offset-2"
    />
    <button type="submit" aria-disabled={pending || undefined} aria-busy={pending || undefined}
            className={`${button} ${height.lg} ${look.primary}`}>
      {content.action}
    </button>
  </div>
  <p id={`${id}-help`} role="status"
     className={`flex min-h-5 items-center gap-2 text-sm ${error ? "text-foreground" : "text-muted-foreground"}`}>
    {error && <AlertIcon aria-hidden className="size-4 shrink-0" />}
    {error || status}
  </p>
</form>
```

The input and the button are two elements 8px apart, never one shape sharing a border, and the whole form stays narrow, 20 to 24rem; `min-h-5` is one line of `text-sm`, reserved. The row stacks when the pair no longer fits on one line. The error is its reason in words beside the icon set's alert mark (`AlertIcon` stands for it), in `foreground`: no colour carries it.

- **A newsletter** is asked for once, in or just above the footer, with "Subscribe" or "Sign up" and the email field only; never in a modal, never twice. An email field closes only a waitlist or a page whose job is a list (O4).

### Enter and input methods

Keep an explicit submit button: virtual keyboards need it. A custom Enter shortcut (a chat or search box that sends on Enter) must not fire while an input method is composing Korean, Japanese or Chinese text, where Enter confirms the text. Cancel the default of the Enter you handle before the composition guard, keep Shift+Enter and modified Enter for their own jobs, ignore key repeats, and never submit from `compositionend`:

```js
input.addEventListener("keydown", (event) => {
  const plainEnter = event.key === "Enter" && !(event.shiftKey || event.altKey || event.ctrlKey || event.metaKey);
  if (!plainEnter) return;
  event.preventDefault();                                          // this Enter is ours, composing or not
  const composing = event.isComposing || event.keyCode === 229;   // an input method is confirming text
  if (!composing && !event.repeat) form.requestSubmit();
});
```

## Cards and panels

### When a card is right

A card is for peer items to compare or choose, or for an item that is a link (K1). Before one, climb the ladder: space, then a hairline, then a tinted well (`muted`, no border), then a card. Two levels at most; never a card in a card, never text in a box in a box.

- **Three equal cards are not page structure,** and no icon sits in a coloured tile above a title (K2). Vary the widths (`grid-template-columns: 1.1fr 1fr 0.9fr` is enough to break the stamp), lead with one, or use a list. A card layout appears twice a page at most; bento only when the brief or pattern selects it (K3). A figure is not a card on a page: a supplied one sits in the sentence it proves, or alone at display size with its unit and source (K6).
- **Other shapes for other content:** open tiles with no box for rooms, models and people; rows closed by a 1px rule for menus, prices and specifications; a `dl` for features and metadata.
- **Never tilted and never a carousel.** Rows show whole cards; press quotations stack.

### Surface and numbers

| Property | Value |
|---|---|
| Fill | `card`, one clear step off the page; or no border at all when a photograph or a flat fill is the card |
| Edge | A 1px ring, `foreground` at 8% (6 to 10). On dark, a white ring at 8% and an inner top highlight of 1px at 5 to 7% white |
| Shadow | None blurred at rest beyond `0 1px 2px` at 5%; never a border together with a wide blurred shadow; never a coloured stripe on one side (S5) |
| Radius | The preset's card radius (12 on `soft`); a panel inside takes the card radius minus the gap |
| Padding | 32px (24 on phones; 24 to 40 in range); no less than 24, and text never touches the edge. A filled panel in a split pads 48 |
| Inside | One spacing step between blocks (16px) rather than a different margin on each; header, content and footer in that order |
| Title | One line at the item-title size (24px at 1440, 20 on phones), weight 500 |
| Text | 8px under the title, at most two lines of 16px on a 24px line in `foreground`, 46ch at most. Small muted text is kept for labels (the "/ month" after a price) |
| Row | One height per row and every row full: two-up 6+6 columns, three-up 4+4+4, four-up 3+3+3+3; 24px between cards, 12 under 640 |
| Buttons | None inside a feature card; a card that leads somewhere is itself the link |

A summary card beside a diagram follows the same recipe: a white ground lifted off the paper by colour rather than shadow, a 1px hairline, and a header with one 7px round dot (ink, muted or accent) over a short list. In a diagram it pads 20px at a 6px radius.

### Linked cards

The whole card is one link and answers with one signal: a ground step, or a 1.03 zoom of its picture inside a frame that does not grow; any lift is 2px on an inner wrapper, so the hit area never moves away from the pointer (M10). A card without a link does nothing on hover. A shadow that grows on hover belongs only to a project whose one elevation style is shadow.

### Why a restrained card reads as expensive

1. The card itself almost disappears: a single step off the page, one hairline, plenty of padding. Colour lives in the panel, not the card.
2. The panel carries a real picture with light in it, never a flat two-colour gradient or a field of lines or dots. On a dark page it outshines everything else in the card.
3. On it sits the actual product at its real size, cropped by the panel's edge, so it reads as part of something bigger rather than a miniature centred in space.
4. On tech kinds a group of cards has one moving thing, and it moves inside a panel. Cards never move on their own.
5. Everything lines up: the panel's edge with the text edge, nested radii, titles level across a row.

### Card, panel, fragment

A card holds a picture and the picture holds the product: card, then panel, then fragment. That is two boxes, not three.

- A panel should look like a picture rather than a container: a soft field without borders, grids, rules or dots of its own. A card, a patterned panel and a white interface card on top of it read as three boxes nested. Never a fragment that is itself a card holding cards of text; never glass.
- A card whose panel holds interface is either open (no box at all: the words sit on the page ground, the panel below them rounded at all four corners) or runs its panel flush. An inset panel holds only a picture.
- 32px from the last line of text to the panel. One panel height per card group, with its own phone value when the cards stack (180px holds four two-line cards in two phone screens).

| Panel | Geometry |
|---|---|
| Default | Its sides line up with the text column and it bleeds past the card's bottom edge; 12 radius on the top corners; fills the lowest 60 to 65% of the card, 264 to 340px tall |
| Inset | 8px of margin all round, its radius the card's less that margin; each row holds to a single inset and a single ratio, 4:3 or 16:10. A smaller interface card placed on it is opaque, never frosted, takes 40 to 60% of the panel's width and is offset so the panel's bottom or right edge crops it |
| Flush | Runs to the card's side and bottom edges |
| Top | The panel on top with an 8px margin, the card's lines below; for tall cards |
| Device | On the card, a status row (the app's name, some muted context, a quiet status beside a still dot); below it the ground acts as the screen, radius 12, running off the bottom edge. The row is not a frame of its own |

What a panel may hold depends on the business kind (E1, I3). On tech kinds: the product's own interface on a calm ground, which is a Devault asset in a slot or flat `muted`; the layout that reviewers point at is a 2 by 2 of cards, each a title and two quiet lines over an inset panel with a bright still ground and one window running out through the panel's bottom edge. On `product` and `service`: the customer's photograph, real icons or a still diagram on a flat panel. A `place` has no feature cards. A gaming page takes no interface fragment: its cards are open, each naming one thing the player does (sail, salvage, rebuild) and showing an in-engine shot of it or a still render of the object involved.

### The fragment: a product stand-in

A fragment is the product's interface built in code and listed as a placeholder ([Imagery](imagery.md), I5).

- **Its subject is what the product works on, as its users see it.** A code-review tool, a real diff with a comment and its Apply action; a booking app, its calendar; an invoicing app, an invoice; a build service, its pipeline. Never a generic dashboard, chat or statistic card standing in. Cards show parts; the product is shown whole, big, in the hero and two more sections at most (I6). In testing, a software page whose product appeared only as small fragments centred on coloured panels scored about 3.5 points below the reference.
- **The window shows the feature with real labels** (invoice, checkout, payouts list, invite), its content running out through the bottom edge with no empty space under the last row.
- **Live markup at true size,** complete and legible, never scaled and never a flat picture: 13px text, 12px meta, nothing under 11px, weights 400 and 500. This is the one place type under 14px is right, because it depicts an interface.
- **Identity.** A real icon and app name, a real sender and a time, a believable sentence in the product's voice, true density, the product's own radius and type, on a surface that stands apart from its ground. A phone interface may keep its status bar and tab bar; a browser bar or a bezel is never added. The marks of an interface nobody designed: a white rounded card with a three-circle toolbar and a send arrow, a dark "Good morning" card with a status dot and rows of label and value, skeleton bars, zinc greys with an indigo accent, a calendar grid or a post card with invented names.
- **Data.** Realistic sample data in the brief's own field names, never lorem ipsum. Every name, number, subject, app and logo is the customer's; a third party's mark appears only as a supplied file (I2). A fragment rebuilt from the product's tokens rather than cropped from a real screen is declared as rebuilt.
- **Surface:** `background` on a light page; on a dark page one step lighter than the card (for example `#1c1d20` over a `#151517` card); a 1px border at 12%; radius 12; any layered shadow only inside the panel. The accent appears once per fragment.
- **Minimum widths** before a fragment may be placed: chat 140, checklist 160, slider 215, toggles 230, search 240, terminal 280, calendar 280, review of a diff 280, pipeline 280, statistic 285, cursor dialog 290, files 300, notifications 340, code 365, document 400, window 456. A slot takes only a fragment that fits: 324 in a 2 by 2 card at 1024, 256 in a four-column card.
- **Edges.** Every edge is either 24px clear of the panel or cut by 24px or more with a fade, checked at 1440, 1280, 1024 and 768; on a phone the fragment sits 16px in on both sides with its top 24px down, cut only at the bottom. Never a sliver of 1 to 23px. A phone mock may extend beyond its panel only where the panel crops it, and never beyond the page container. A fade never covers the point of the fragment.
- **Vary the placements** across a group: a 2 by 2 shows at least three (a rise, a corner or a device, a low stack, a right). Never one card layout four times.
- **Motion.** Fragments hold their finished picture. At motion 8 to 10 on a tech kind a panel may run a short pointer demonstration (glide, click, state change, rest): two panels on a page at most, one per row, and only one of them looping by itself (M12). Where a fragment depicts work in progress, a spinner and "Loading" are the default to avoid: a status line that resolves word by word through a blur, two shimmer passes, a wipe or a check drawn on show the work ([Motion recipes](motion-recipes.md)).

| Placement | Where the fragment sits |
|---|---|
| Corner | 28 to 40px from the top-left, cut by the right and bottom edges (the commonest: 19 of 41 sites studied) |
| Rise | Starts 24 to 56px down and leaves through the bottom (a chat, a call, a calendar) |
| Right | Anchored top-right; it narrows on a small panel rather than have its text cut |
| Low stack | A short stack such as notifications sits low, its top at `calc(100% - 180px)`, the last row cut |
| Over | A second fragment over the first one's lower-right edge; a cursor dialog only ever sits here, over a window |
| Centre | Only a small control, about 250 by 130 at most, on a focal tile; capped at the panel less 24px a side, 16 on a phone |
| Fit | Keeps its true width on a wide panel, centred between the insets, and narrows on a small one. A window stacks its rows under 540px and drops its sidebar under 420px |
| Wide | A fluid grid set wider than the panel, always 64px or more past it |
| To edge | Reaches 72px past the bottom whatever the panel's height, so it is always cut and never a few pixels short |

Three developer fragments, for tech and software pages only; each lays itself out for the width it gets, so none is ever sliced:

- **A diff under review** sits at the corner (rising instead in a wide panel), up to 480px wide (760 at most), 32 to 40px in, cut by the bottom edge under a fade and never by the right. The reviewed line, the suggestion, the comment and Apply stay within the top 250px and two more context lines carry the cut, so a 352px panel starting 36px down cuts it by 32px or more (never less than 24). Below 440px it shows a single gutter and the hunk header loses its function name; a phone gives its panel at least 340px. The file type's real mark sits on a light tile in its header; the one accent is the short bar beside the comment.
- **A terminal run** rises and stays whole, up to 440px wide (560 in a wide panel, its path column stopping at 28 characters), 32 to 40px in and down, with 24px or more of ground beneath: never cut or faded, the status line and its check one row above the bottom. The counts drop under 380px, the branch and the parent folder under 300px. Its check is the only green and the boldest mark; the meter's thin bar is the only accent; the ticks beside each file stay ink.
- **A pipeline board** rises and stays whole, up to 420px wide, 32 to 40px down, 24px or more of ground beneath and no fade. In a large panel it sits at the corner at full width (680px or more), a row of nodes over a log about 300px tall, keeping the bottom-right corner clear for the pause button. Waiting steps say "Queued", so no node is an empty box; each step shows its tool's real mark on a light tile, one treatment for all. Its cycle starts and ends on the markup as written, so that markup is the picture it rests on.

## FAQ and accordion

- Four to eight questions, six by default, each 60 characters at most; answers under 50 words that begin with the answer (O7).
- **Six or fewer stay open.** Hidden answers hide the content, and an open list needs no script.
- **More than six use native `details` and `summary`:** keyboard support, find-in-page and open state come free, with no script. The whole row is the target, 44px or taller; the marker turns 180 degrees at once or within 200ms; several answers may stay open at once.
- **A custom disclosure never animates `height`, `max-height` or padding.** It opens through grid rows, and the closed content is hidden from keyboard and screen reader as well as from the eye:

```css
.faq-body { grid-template-rows: 0fr; display: grid; transition: grid-template-rows 200ms var(--ease-out); }
.faq-inner { min-height: 0; overflow: hidden; visibility: hidden; transition: visibility 0s linear 200ms; }
.faq-body.is-open { grid-template-rows: 1fr; }
.faq-body.is-open .faq-inner { transition-delay: 0s; visibility: visible; }
@media (prefers-reduced-motion: reduce) { .faq-body, .faq-inner { transition: none; } }
```

- One column; items part by a 1px rule, not by cards; the question at weight 500, the answer at 16px on the body measure.

## Tabs, choices and rails

### Tabs

- **Only to tour a software product** (K7), showing three to six jobs in turn inside a frame that does not move. Never on a `product`, `service` or `place` page.
- **Click or key only, never timed.**
- **Markup:** a `role="tablist"` of `role="tab"` buttons (`aria-selected`, `aria-controls`, `tabindex="-1"` on the inactive ones) and `role="tabpanel"` sections, the inactive ones `hidden`. Arrow keys move between tabs. Without script every panel shows in order. Never tabs built from `div`s. The pattern is in [Accessibility](accessibility.md).
- **Every panel is one fixed height,** so the frame never resizes and the page never jumps. A panel that must change height animates grid rows, never `height`.
- **The indicator** moves to the chosen tab by transform (an x translate plus an x scale; `width` is never animated) in 200ms or less (M2). For a colour change that stays in step, duplicate the tab list styled as active and clip the copy to the active tab with `clip-path: inset(0 60% 0 20%)`, driven by that tab's position: text and ground change together because one element is revealed rather than two colours interpolated.
- **Panels swap in place.** They never slide sideways: sliding implies a hierarchy between peers.
- **A chosen tab is state, not emphasis:** it may take the accent on its glyph and label.
- **Labels never wrap.** A tab, like a footer link or a breadcrumb, may take two lines at most, and only for a real phrase that cannot be shortened. On a phone the tab list becomes rows of whole tabs. Beyond roughly seven options a tab row overflows the screen: use a grouped list, or a `select` on narrow widths.

### A choice between a few

A segmented choice is a radio group: a `fieldset` with a `legend`, each radio followed by its label. The radios stay in the flow at one pixel, never at `position: absolute; top: 0`, which makes the page jump on every click. The label is the surface: 44px tall, 16px side padding, a 1px `border`; the checked one takes the ink ground or the chosen surface, and the focused one takes the ring. Labels are in the text face, sentence case.

- **A switch** is a checkbox with the switch contract. It says on or off; for two named options use the segmented choice.
- **Colour swatches** for a product are the same group: radios, or buttons with `aria-pressed` and one pressed per group, each named with the colour's own name ("Signal red"). Choosing one swaps the product's still to that colourway.

### Rails and sliders

- **No carousel, auto slider, timed tab, rotating notice or logo marquee** (K7). Supplied logos sit in one static row, six at most, each in its own colours (W5, I2). A marquee is the one place more appear, and it is right only at motion 8 to 10 with eight or more supplied logos and a pause control.
- **When the brief asks for a carousel,** build a rail on native scrolling: the track takes `scroll-snap-type: x mandatory`, each item `scroll-snap-align: start`. The browser's physics beat a hand-rolled spring and no `touch-action` is needed. Give the track `tabindex="0"` and a label so arrow keys scroll it, `overscroll-behavior-x: contain`, five or more items, and let the edge cut the next one so it is plain there is more. It never advances by itself.
- **A before-and-after slider** stacks two pictures, and the upper picture is cropped by `clip-path: inset(0 50% 0 0)`, whose right inset tracks the drag. No extra elements are needed; drive it from a native range input so it works by keyboard.

## Plans and the billing switch

- **Plan cards are for software.** Other kinds show "from" prices in rows or on item cards, never a plan table or a monthly switch.
- **Two or three plans, real prices** (O2). "Contact sales" on every plan signals distrust.
- **The recommended plan** is marked by the page's filled button and one word: "Recommended", or "Most popular" only when the brief says so (K5). Never a different card colour. Buttons align across plans at the bottom. If the featured plan is taller, it stays a sibling in the grid, placed on explicit rows; negative margins never do it.
- **Inside a plan:** the name as its heading, the price in tabular numerals with its unit in muted small text, one line on who it is for, a list of what it includes, the button.
- **The billing switch** exists only when both prices are in the content. It is a two-option segmented choice, not an on-off switch: the visitor is choosing which, not whether. Prices swap in place in tabular numerals at a fixed width, so nothing shifts; a saving is stated only if supplied; without script both prices are printed.

```tsx
<fieldset className="inline-flex gap-1 rounded-xl bg-muted p-1">
  <legend className="sr-only">{content.billing.legend}</legend>
  {content.billing.options.map((o) => (
    <span key={o.value} className="relative">
      <input type="radio" name="billing" id={`billing-${o.value}`} value={o.value} className="peer sr-only"
             checked={period === o.value} onChange={() => setPeriod(o.value)} />
      <label htmlFor={`billing-${o.value}`}
             className="inline-flex min-h-11 cursor-pointer items-center rounded-lg px-4 text-sm font-medium
                        text-muted-foreground outline-ring peer-checked:bg-background peer-checked:text-foreground
                        peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
        {o.label}
      </label>
    </span>
  ))}
</fieldset>
```

Each pair has its own wrapper so `peer-checked` reads only its own radio; the inner radius is the outer 12 minus the 4px padding. The page's order is in [Pricing page](page-pricing.md).

## Tables and lists

- **Choose the form by the content:** a table when the same attributes are compared across items; rows closed by a 1px rule for menus, prices and specifications; a `dl` with the `dt` one weight heavier for features and metadata. If three columns of words do the job, do not draw a diagram.
- **Look:** heads in sentence case kept on one line, rules running across only, full width with no outer border and no card. The head may sit on `muted` in `muted-foreground`.
- **Alignment:** text at the start, numbers at the end in tabular numerals, actions at the end. Cell and head padding 12px by 16px; rows 48px (40 compact, 56 comfortable).
- **A comparison marks only the one or two cells per row that decide it.** A badge in every cell reads as noise.
- **In `read` mode** code, tables, notes and figures sit in the standard forms readers know, set in the page's own type and palette. Its character comes from one system applied where it earns a place, not from the same frame drawn round every element.
- **On a phone** the cell naming the row and the cell acting on it are always visible together. Restack each row as a labelled block (rows and cells as blocks, each value preceded by its column's name from a `data-label`), or pin the first column. A comparison never scrolls sideways and has no sticky header (V3). Content that only needs to collapse on a phone can use `details` and `summary`.

## Hours, address and directions

Parts a `place` needs, each built only from what the brief gives.

- **Opening hours** are a `dl` of day and time pairs that reads correctly as plain text without script. A script may mark today's row (weight 500) and print one line such as "Open now, until 16:00" or "Closed, opens Tuesday at 7:30", but only from supplied hours and the venue's own time zone. Hours the brief does not give are declared as assumed and get no open-now line.
- **No map loads with the page, and never an iframe.** "Get directions" opens a map search for the street and district (`https://www.openstreetmap.org/search?query=` followed by both, URL-encoded), with no coordinates and no route; on a phone the address opens the same search. With no street the link says "See the area" and searches the district and town. With only a town there is no map link and no directions button: a search for a whole city shows nobody the door.
- **A drawn map** appears only for a street the brief gives, as a still, with the pin on the street line and never on a building. Its card describes the walk in words ("a 5-minute walk from the Harbour tram stop") and names only the street and the district. Coordinates never reach the page. The credit "Map data © OpenStreetMap contributors" goes into the footer's single line of credits, not on the map or beneath it. With no street or no map picture, the visit shows its photograph; a contour or dot pattern passed off as a map is a fake drawing. In the product a map picture is a slot like any other image.

## Dialogs, sheets, popovers and tooltips

- **On a page the phone nav sheet is the only overlay by default.** Forms confirm inline; nothing pops up.
- **A modal is the last answer.** Not for a task that needs neither interruption nor protected focus, and never for a primary navigation flow: it breaks the visitor's path. Exhaust inline editing and disclosure first.
- **Native `<dialog>` opened with `showModal()`** gives the focus trap, Escape and `::backdrop` for free. Custom positioning can throw it into a corner, so pin it: `inset: 0; position: fixed; margin: auto; max-height: min(80dvh, 40rem); height: fit-content`. Any other overlay is centred by a fixed container with `place-items: center; display: grid`.
- **Around it:** `inert` on the page behind; it closes on Escape, on a backdrop click and on a visible close control; first focus goes to the first interactive element.
- **Dim the page to demand focus; set a panel apart to keep the flow.** A modal task comes with a scrim (black at 50%, no blur) that pushes the background back. A parallel panel that does not block takes an offset and its own edge, with no scrim. Stacked sheets dim and push back each parent in turn.
- **Popovers, menus and tooltips** use the Popover API for light dismiss, stacking and Escape, and CSS anchor positioning where it exists, otherwise `position: fixed` from `getBoundingClientRect()`. They flip near the viewport's edge.
- **Overlays escape their container.** An absolutely positioned menu inside an `overflow: hidden` or `overflow: auto` ancestor is clipped: move it out with `<dialog>`, the Popover API, a portal or `position: fixed`.
- **A tooltip** names an icon-only control or shows a value that had to be cut. It is never the only way to essential text; it waits 800 to 1000ms on hover and not at all on focus, stays while the pointer moves onto it and leaves on Escape.
- Layers: overlay 40, dialog 50 (N4).

## Notices, callouts and code blocks

- **Four kinds of feedback:** status, completion, warning and error. Ongoing work shows its status, a meaningful action gets a confirmation, a problem is warned of before it happens, and an error is reported where it occurred.
- **On a page feedback is inline.** The form's status line; a copy button whose label swaps to "Copied" for 2.5s. No toast.
- **A notice line** on a `place` (a florist's delivery cut-off, changed or holiday hours) is one still 14px line with a number, above the h1, repeated where the fact belongs. It never rotates.
- **A callout** has three levels: note, warning, open question. It marks a warning, an open question or a key caveat: a tinted well in the text column with an icon and a title, never a coloured stripe down one side. Beside it, a metric shows one number against a limit with its unit and a note, and facts are a few label and value pairs.
- **A code block** is a literal snippet with a title and a copy button. Code presented as an excerpt is the real file's lines, never authored to look real. It may scroll sideways inside its own box.

## Badges, chips, counts and keycaps

- **No "New", "Beta" or "Pro" badge and no pill over the headline** unless true and supplied, and then quiet text (K5).
- **Choose the element from the meaning.** A badge reports state and is static. A chip or tag is a value or an action: a filter chip is a button, a removable value has a remove button. Status is never colour alone.
- **Never shaped like the buttons beside it** when it cannot be clicked, and never an unlabelled icon-only control.
- **One line.** `white-space: nowrap` and `flex-shrink: 0` on the badge, and decide what yields instead. Bound only values that cannot be predicted: a shrinkable label with `min-width: 0`, plus an operable way to the full text for keyboard, pointer and touch. A fixed width that wraps or clips, or a `title` attribute as the only recovery, is a defect.
- **Collections wrap before labels shrink.** A "+n" summary is an operable disclosure, not hidden values.
- **Counts and meta are quiet text,** muted, in tabular figures, not glowing pills.
- **Keyboard shortcuts are small keycaps** (`<kbd>`).
- **Sizes** when one is needed: 28px high with 14px text on a page (the scale's smaller steps, 24 with 12px and 20 with 11px, are for application chrome).

## Avatars

- A supplied photograph of the real person, or nothing: testimonials appear only when the brief supplies them (W5), and a face is never stock or generated.
- Full radius; `flex-shrink: 0` so a long name beside it never squashes it into an oval; `object-fit: cover` for any aspect ratio.
- A broken image falls back to initials. Initials come from grapheme clusters (`Intl.Segmenter`), the first and last word, skipping suffixes (Jr, Sr, II, III), with an icon when the name yields nothing: taking the first character of the first word gives "CI" for a name ending "III" and a broken glyph for a name that begins with an emoji.
- Top-align it once the text beside it can wrap.

## Loading, empty and error

- **Loading.** A skeleton in the shape of what is coming wherever the shape is known (lists, cards, tables); never a circular spinner in the middle of content. A spinner belongs in a button's icon slot or a field's trailing slot; centred over a card or the viewport, with the content beneath at opacity 0.7, it is the fallback for an application region whose shape is not yet known. Match the indicator to the expected wait and do not flash one for near-instant work; keep layout and focus where they were and mark the region `aria-busy`. Say what is loading and give an estimate for a long operation. Cover the initial load, loading more, and refresh.
- **Empty.** Never a blank region or a bare "No results". One line names what is empty, one says why it matters, and one action fills it. Cover no items, no search results, no notifications and no data.
- **Error.** What happened, why if known, and what to do next: a retry button and, where one exists, a help link. An error with no way forward is a dead end. A network failure explains itself, offers a retry and, where it applies, an offline mode; a request that times out says so and offers the same. The visitor's input survives.
- **A missing optional value** removes its line, or the line's height is reserved on purpose. Never an orphaned dash or an empty row.

## Content that stretches

Components are judged with the worst content they will hold, not the demonstration copy ([Responsive](responsive.md) owns overflow).

- **Essential text is never cut:** headings, actions, errors, safety text and the names that tell items apart. Wrap, stack or resize, or give a visible path to the whole; never clamp meaning to make cards uniform.
- **Secondary text may be truncated** with an ellipsis and a way to expand or read it in full elsewhere: an ellipsis with nothing behind it leaves the text unreadable.
- **A button takes its width from its label.** A fixed width is the cause of every translated label that overflows.
- **Dates** are relative or in the visitor's locale, never an ambiguous `01/02/03`. **Numbers** take separators or an abbreviation (`1,234`, `1.2K`), never `1234567`. `Intl` formats both.
- **Right to left,** progress bars, sliders and steppers fill from the right.

## Controls as the direction's material

By default controls are quiet. A direction may instead make them its material: pressed card stock, keycaps, cast plates. It then says so in a fixed form: two or three lines on the control pair, links, inputs and where the accent may sit; one to three on motion (how fast, how it eases, what may move); one or two on the voice; and three to five do-nots particular to that direction's own ways of failing, never restatements of general rules.

Every such control still meets the floor (the ring, 44px, 3:1, a label that does not wrap). Hard offset shadows, pressed-in wells and springs appear only where the direction declares them (S2, M11). Faces are named here by trait, never as a licence to use them.

| Direction | Primary | Secondary and choices | Fields | Press and limits |
|---|---|---|---|---|
| Paper and ink | No colour-filled control: a hairline-outlined ink control, 3px radius, 52px tall, that fills with ink and paper text on hover | An underlined link with a slate underline. Choices on card stock are pressed in (an inset shade at the top-left); the chosen one takes a 1px ink ring | A label over a ruled line | Three weights a page (a light display serif at 300 and 400, a text face at 400); slate under 4% of a screen |
| Soft rubber | A domed rubber cap (a radial gradient lit from the top, 30% soft-light grain) in a recessed bezel well, at the left of a sheet-coloured pill with its label; its ring breathes while the product listens | A pill in the sheet colour, ringed in shade and lit along its top edge; or a pill in umber | 52px pills with a 1px muted edge; links terracotta, underlined on hover | Press sinks 1px |
| Technical drawing | A 48px square ink fill | A 1px outline, square | On the second paper tone with a 1px keyline, a white focus ring, never a glow. A form is a keylined title block: cells sized by content, label at the top-left, an ink submit at the foot | Tables are drawing registers (stage numbers in mono, a 2px rule under the head row); steps run along one dimension string (a hairline with 45 degree ticks of 14px, the value above), which only ever measures something real |
| Heavy-rule print | A solid ink button with paper text, 48 to 52px | A paper button with a 3px rule border. Neighbouring cells share one 3px rule through a negative margin, never two | Zero radius, the rule border, 52px | States flip in one frame (`transition: none`): a surface inverts to ink with paper text. Yellow is a fill only (a chosen option, a mark in text, a hovered row or link), always under ink, never type, rule or ring, never over a photograph, under 5% of a screen |
| Keycaps | A solid cobalt key: a key face 48px tall at 6px radius on a 3px bottom edge | Options are keys sitting in a sunken tray, with the chosen key held down. Each command is a chip with cut corners and a copy key that works. Status is words with one icon, never a filled chip | Cut corners (a 4px bevel), a muted border, cobalt focus | Hover lifts `translateY(-1px)`; press sinks `translateY(3px)` with an inset shadow |
| Letterpress | An ink board, 48px, 8px radius, its label pressed in (a `0.5px 0.75px` lit text shadow) | A cotton card with an edge and a cast shadow. A choice of two to four is a groove (12px radius) with a card riding to the chosen stop | 48px, 6px radius, a 1px muted border, deep coral focus | Hover lifts 1px, press sinks 1px. A lone price sets at two to three times display size, tracked -0.05em, line height 0.85 |
| Cast concrete | Orange, raised on a hard `0 3px 0` shadow in the deeper accent, pressing down 3px | Pressed in: `inset 0 2px 3px` and a 2px ink border | Pressed in like the secondary | Labels in a heavy condensed face at 700, capitals, untracked. Concrete does not move: nothing on scroll. Orange under 5% of a screen |
| Card stock | A 54px button in card stock: grain and fibres in its fill, a highlight inset along the top, and a solid 5px lip underneath in the deeper accent | The same on the edge colour. A chosen pill turns ink with paper-coloured type, and the offer may ride on a single die-cut sticker | 14px radius, 52px, a 1px muted border, a blue focus ring | Hover raises the edge to 7px, press sinks it to 1px. A spring, `cubic-bezier(0.34, 1.56, 0.64, 1)`, on the primary only; everything else on `cubic-bezier(0.22, 1, 0.36, 1)`; never `scale()` |
| Lacquer and gold | A gold fill or texture, dark text, a 1px border, 2px radius, 58px tall, padding 0 38px | Transparent with a gold border and gold text, for secondary commands only | | Hover: a slight upward move, a brighter gold, a patina border, no bounce. Focus: a patina outline at 4px offset |
| Viewer chrome (a diagram viewer's toolbar) | A compact rounded rectangle at 0.5rem (0.2rem in its drawing look), a translucent toolbar material, a 1px structural border, a mono label, padding 0.5rem 0.875rem | Transparent inside menus; never a second saturated fill. Chips are quiet bordered capsules for metadata, the chosen one in its owning colour | One continuous bordered field, 0.5rem corners, a muted placeholder; focus shifts the border and adds a 2px halo; error and disabled keep readable text with a cue besides colour | A 150ms border and ground response; a 2px focus ring at 2px offset; 32px controls on desktop, 2.75rem or more on touch |

A theme whose controls are its material describes them in this form; the themes are in [`themes.json`](../data/catalogues/themes.json), each with its signature move.

## When the task is one component

- **Signals.** The request names a single element (an avatar, a badge, a banner, a button, a card, a checkbox, a chip, a date picker, a dropdown, a form, an input, a modal, a popover, a select, a slider, a snackbar, a switch, a tab strip, a tooltip, or one nav or footer); the request is brief and about that element; the file it targets holds one component; or the user says "just the X". Two signals make it a component. When it is unclear ("a pricing section"), ask once, "One pricing card, or the whole pricing page?", and default to the component.
- **Keeps:** the project's tokens (otherwise the direction's), the type discipline of two families, and the stricter state rule: all eight states.
- **Skips:** the page shape, nav and footer, hero, imagery and the multi-section preview. A component is not entered in the record that keeps successive pages from converging.
- **Delivers** the component in the project's own convention, reading tokens by name, and the state preview described under [States](#states).

## Catalogues and how to choose

Catalogues are a fallback (house §2): the brief and the brand kit decide first, then the direction, and an open choice is drawn among the entries that fit.

| Catalogue | Entries | Organised by | Where |
|---|---|---|---|
| Button looks | solid, pill, tonal, arrow, block | One per page, set at the root | [Looks and voices](#looks-and-voices) |
| Button voices | one filled primary, an outline, an underlined word, an oversized fill, a word in a weight, the field as the action | One axis of a page's fingerprint | [Looks and voices](#looks-and-voices) |
| Nav forms | The fixed bar and the forms of bar | Destinations and genre | [Forms of bar](#forms-of-bar) |
| Panels and placements | Five panels, nine placements | What the card holds and its panel's size | [Card, panel, fragment](#card-panel-fragment) |
| Fragments | apps, calendar, chat, checklist, code, cursor, diff-review, doc, files, icons, integrations, notify, pipeline-board, search, slider, stat, terminal-run, toggles, voice, window | The product's subject; each has a size, a minimum width and a default placement. They are a vocabulary for coded stand-ins, not a kit to import | [The fragment](#the-fragment-a-product-stand-in) |
| Patterns | Every control in its eight states, an asset slot, a fact that was not supplied, a form with no endpoint yet, a single reveal, figures set for comparison, a choice among a few, a rail, a switcher, a loop with a pause, a skip link | The parts every page repeats. Take their shape, never their copy | This module |
| Component specifications | Button, Input, Card, Badge, Alert, Dialog, Table | Variants, sizes, states, anatomy | [Controls, sizes and density](#controls-sizes-and-density) |
| shadcn/ui components | Form and input: Button, Input with Label, Form, Select, Checkbox, Radio Group, Textarea, Switch, Date Picker. Layout and navigation: Card, Tabs, Accordion, Navigation Menu. Overlays: Dialog, Drawer, Popover, Toast, Command palette, Alert Dialog. Feedback: Alert, Progress, Skeleton. Display: Table, Avatar, Badge | Group; for a project already on shadcn | [Web stack](stack-web.md) |
| Theme controls | Fifty themes | Theme | [`themes.json`](../data/catalogues/themes.json); [Controls as the direction's material](#controls-as-the-directions-material) |

## Reading the components of an existing design

For an edit or a redesign, read what is there before adding to it (P7; [Reading references](reference-analysis.md)).

- **Inventory by kind,** from computed styles: buttons (`button`, `role="button"`, links dressed as buttons) with variants grouped by background (transparent is ghost, the most used fill is primary, the second is secondary); cards; inputs; links; navigation; footer; modals and dialogs; dropdowns and menus; tables (cell padding); badges and tags (small boxes of 100 to 5,000 square pixels); avatars. Record a count and the commonest base style for each.
- **Anatomy** for every kind with two or more instances: its slots (a button's label, icon and badge; a card's heading, description, media and footer; an input's leading and trailing slots), its variant names (primary, secondary, tertiary, ghost, outline, solid, destructive, danger, success, warning, link, subtle), its sizes (xs to xl, or small, medium and large), its default and disabled states, and sample text.
- **Cluster** instances by kind and structure, and treat as one variant any two whose style vectors have a cosine similarity of 0.95 or more.
- **Capture forms and states:** the input types in use; field style families (radius, padding, border); modal, drawer and sheet containers with their backdrop and panel geometry; skeleton, spinner, empty and error treatments; which toast library is present. These are the states a rebuild most often drops.

## Harness chrome

When variants or states are compared outside the product ([Process](process.md), P5), the control that switches them sits beside the thing being judged. One that looks native becomes part of what is judged, so it is deliberately outside the design system and is never shipped.

- **No project tokens, fonts or colours.** One dark neutral surface and the system font stack. It does not follow the theme: dark reads as chrome over light and dark pages alike. A tool's own chrome never adapts to the page it sits on (for example, a near-black `oklch(4% 0.004 95)` surface with a 1px `oklch(92% 0 0 / 0.13)` hairline, 8px radius and a `0 16px 36px -12px oklch(0% 0 0 / 0.6)` shadow, labels at `oklch(84% 0.035 82)`, muted icons at `oklch(63% 0.024 82)`, its active toggle a graphite pill at `oklch(27% 0 0)`).
- **A few variants: a floating pill.** The picker has one fixed specification, used unchanged in every project so that it always reads as harness chrome: a dark translucent pill fixed 24px above the bottom edge, centred, above everything else, in the system font at 13px. It is a `nav` with one button per variant, the active one marked `aria-current="true"`; a highlight slides between buttons over 250ms while the variant itself swaps at once; a hairline divider (1px by 16px, white at 12%, 4px either side) and a replay button (14px, 0 10px padding) appear only when a variant has an entrance or state animation worth running again. The one permitted change is to move it to 24px from the top when a variant occupies the bottom centre (a toast stack, a bottom sheet, a dock). It is never restyled.
- **Many variants or states: a grouped list.** Past about seven entries a tab row overflows the screen; a vertical list under group headings stays scannable at thirty. Every group has a heading even when there is one group, every heading carries the same small arrow icon, and items and groups keep the order they were written in. Items are buttons with `aria-pressed`; narrow widths get a `select` with `optgroup`s; the piece sits in a stage as wide as it is in production.
- **A toggle for worst-case data** is fixed at the bottom centre, small, neutral: a grey track, a white pill on the active segment, the system font. Switching is instant with no animation on the content, and it is finished when every state renders and a reload keeps the selection.

## For product UI

Rules for application screens (the `operate` visitor mode): a dashboard, an admin, a settings page, a tool, anything behind a sign-in that someone works in rather than reads.

### What changes

- **The bar is earned familiarity.** The tool gets out of the way of the task, and anyone who knows the category trusts it on sight. The failure is strangeness without purpose: over-decorated buttons, mismatched form controls, display faces on labels, invented affordances for standard tasks.
- **The marketing rules step aside:** no page shape, no hero or fold, no word budget per screen, no section rhythm, no stand-in photographs, no reveal on load. Everything else binds, the floor first.
- **The direction lends palette, faces, radius and surfaces,** but not layout, navigation or ornament. A single family often suffices, and a familiar or system face is fine. Type steps by a fixed ratio between 1.125 and 1.2: heads are not fluid, and labels, buttons and data never use a display face.
- **Standard controls,** as under [One system](#one-system), and the same vocabulary on every screen: the same button shape, the same form controls, the same icon style.

### Shell and navigation

- A new shell is a top bar. Only more than about seven destinations justify a sidebar, which folds into a menu below 60rem. Familiar patterns such as tabs, breadcrumbs and a command palette are better than new inventions.
- Navigation is the densest part: rows 32 to 36px tall with 2 to 4px between, icons aligned in a column and labels starting on one line. A section label is nearer its own items than the group above it (24px above, 8 below). Measure the sidebar after any pass, because that is where spacing breaks first.
- Items carry an icon and a text label; icon-only navigation hides its meaning. The current location is marked by colour, weight or an indicator.
- Primary navigation (tabs, a bottom bar) is clearly separate from secondary (a drawer, settings). Never a tab bar, a sidebar and a bottom bar at one level.
- Breadcrumbs when the hierarchy is three levels deep or more; none on a flat site.
- Core navigation stays reachable from deep screens. Dangerous destinations (delete account, log out) sit apart from ordinary items in space and in look. An unavailable destination explains why rather than vanishing. When actions outgrow the space, an overflow menu, not cramming.
- Back behaves predictably: history is pushed, never replaced; the stack is never silently reset; going back restores scroll position, filters and input.
- State lives in the address (filters, tabs, pagination), so every view can be shared and linked to.
- Search is in the top bar, offers recent or suggested queries and predictions as the visitor types (debounced), and a search with no results says so with a suggestion, never a blank screen or a bare "0 results".

### Controls, sizes and density

Density is the design: controls 32 to 40px with a 44px hit target (48 on a coarse pointer), one container recipe, tables before cards, and a table may run wider than any prose measure. Where the project has no sizes of its own, these shadcn-style defaults serve:

| Part | Sizes | Variants | States and tokens |
|---|---|---|---|
| Button | sm 32px (12 by 6 padding, 14px text, 16px icon); default 40 (16 by 8, 14, 18); lg 48 (24 by 12, 16, 20); icon 40 square (18) | default (primary fill: primary actions), secondary (grey 100, grey 900 text), outline (transparent with a border: tertiary), ghost (no border: subtle), link (primary text: navigation), destructive (red 600, white text) | Hover darker, active darkest, focus ring, disabled (muted ground and text, opacity 0.5, `not-allowed`), loading (opacity 0.7, `cursor: wait`). Radius md, text sm at weight medium |
| Field | sm 32px (8 by 12, 14px); default 40 (8 by 12, 14); lg 48 (12 by 16, 16) | default, textarea, select, checkbox, radio, switch | Default grey 300 edge on white; hover grey 400; focus a primary edge and a ring of primary at 20%; error red 500 and a red ring at 20% (2px gap, 2px ring), its message below in the error colour with an icon; disabled grey 200 on grey 100. Padding 12 by 8, radius md, text sm |
| Card | Padding: header 24 24 0, content 24, footer 0 24 24, gap 16; compact 16 | default (small shadow, 1px border), elevated (large shadow, no border: prominent content), outline (border only), interactive (shadow small to medium on hover, with border) | Ground `card`, edge `border`, radius lg |
| Badge | sm 20px high (4 by 8, 11px); default 24 (4 by 10, 12); lg 28 (6 by 12, 14) | default (primary), secondary, outline, destructive (red 600), success (green 600), warning (yellow 500, grey 900 text) | Token padding 10 by 2, full radius, 12px |
| Alert | Padding 16, radius lg | default (info icon, grey 50 with a grey 200 edge), destructive (alert icon, red 50, red 200), success (check, green 50, green 200), warning (warning icon, yellow 50, yellow 200) | Icon, title, dismiss, description |
| Dialog | sm 384px (confirmations); default 512; lg 640 (complex forms); xl 768 (data-heavy); full is 100% less 32px (phones) | | Header (title, description, close), scrolling content, footer (Cancel, Confirm). Scrim black at 50%, padding 24, radius lg, large shadow |
| Table | Row 48px (40 compact, 56 comfortable); cells and heads 12 by 16 | Rows: default, hover (grey 50), selected (primary at 10%), striped | Head on `muted` in `muted-foreground`; row hover `muted`. Text start, numbers end, status centre, actions end |

- The greys, reds, greens and yellows above belong to a generic default palette, kept so the table reads; none is written into a component. In house terms the neutrals are `muted`, `border`, `foreground` and their steps. A status colour comes only from the project's own tokens; where there is none, as inside the product, an error, a success or a warning is text and an icon, never a raw value (house §4, N2). A layered variant of the same defaults (`--button-bg`, `--button-fg`, a hover step, 16 by 8 padding; an input with a grey 300 border and 8 by 12 padding; a card with a grey 200 border, 16px padding and radius lg) is a third token layer the house does not adopt (N1).
- A generated design-system page of that kind prints one more set: primary button padding 12px 24px, radius 8px, weight 600, `transition: all 200ms ease`, hover opacity 0.9 with `translateY(-1px)`; secondary transparent with a 2px primary border; card radius 12px, padding 24px, a medium shadow, hover a large shadow with `translateY(-2px)`; input padding 12px 16px, a 1px `#E2E8F0` border, radius 8px, 16px text, focus ring `0 0 0 3px` in primary at 20%; modal scrim `rgba(0,0,0,0.5)` with `blur(4px)`, radius 16px, padding 32px, max-width 500px, width 90%. Take the sizes as a fallback and correct five things: weight 500 (T4), named transition properties (M14), 1px borders (S5), a field edge at 3:1, no blur on the scrim (E4).
- A library component is source the project owns. Extend its variants (a new variant or an `xl` size at `h-14 px-10 text-lg` in the button's variant map), change its base classes, or override one use with `className`; see [Web stack](stack-web.md).
- A password field has a show and hide control.

### Data regions and their states

- **Each region that loads data needs four states:** full; loading, as a skeleton shaped like the content on its way; empty, naming what belongs there and the one action that fills it; and error, saying what failed and what to do. Drawing only the full state is a quarter of the work. A redesign draws the states the application has logic for and lists the rest for its owner.
- **Find the states in the code.** Data: one item, a typical set, enough to scroll or paginate, empty, loading, failed, some requests back while others are pending, stale data being refetched. Account: plan tier, role and permission checks, an owner against a member. Feature: flags, trials, a limit that has been hit, a feature locked or switched off. If no code path leads to a state, it is not one.
- **Empty states teach.** A first-use empty state has five parts: what will be here, why it matters, how to start (create, or begin from a template), something to look at (an icon or the product's own stand-in, not words on a blank screen) and a contextual way to learn more. Other kinds need fewer: cleared by the user (a light touch, easy to recreate), no results (a different query, clear the filters), no permission (why, and how to get access), error (what happened, retry).
- **Permission states:** no permission to view, no permission to edit, read-only. Each says why.
- **Errors by response:** 400 shows the validation errors; 401 sends the user to sign in; 403 a permission message; 404 a not-found state; 429 a rate-limit message; 500 a general error with help offered.
- **Bulk work:** a checkbox column and an action bar, rather than the same action repeated on every row.
- **Statistic cards are numbers:** a label, a large figure, and a change with what it is compared to, in tabular numerals. No sparkline, tally, mini bars, icon tile or trend arrow nobody measured. Three or four compact cards share one height in a row. A card may show a lifelike object if that object is exactly what its figure counts (a paid receipt beside paid revenue), as long as each reads alone and none is a small chart.

### Dialogs, destructive actions, toasts

- Reach for a modal only once inline editing and disclosure have been ruled out.
- **Undo over confirm.** A reversible action runs at once and offers Undo for 5 to 10 seconds. An irreversible one (delete an account) keeps the confirmation, and the user types the name of the thing being destroyed. The button names the action; never Yes, No or OK.
- Destructive actions sit apart from primary actions and are named in words; they take the project's danger token where it has one, never a raw red. Delete takes a secondary style unless deleting is the screen's one job.
- **Toasts** are for failures and for effects the screen cannot show. Success the user can see needs none. They leave after 3 to 5 seconds, pause on hover and focus, never take focus, and stack in one corner; an error toast carries one retry and stays until acted on.
- **Styling a library toast** (Sonner, in a project that already uses it) climbs a ladder, only as far as the change needs:
  1. The defaults, plus `richColors` on the toaster for coloured success and error, or `invert` to flip it against the theme. `richColors` is Sonner's own palette: use it only where the project has status tokens to match, and the toast still carries its words and icon, never colour alone (house §4).
  2. Inline style: `toastOptions={{ style }}` on the toaster for every toast, or `style` on one call.
  3. Classes on its parts, through `toastOptions.classNames`: `toast`, `title`, `description`, `actionButton`, `cancelButton`, `closeButton`. Because the styles Sonner injects take precedence, each class needs `!important` (in Tailwind the `!` prefix, as in `!text-red-900`).
  4. Headless: `toast.custom()` with the project's own markup, keeping Sonner's positioning, stacking and swipe, wrapped in the project's own `toast()` function.

  `unstyled: true` is a halfway house. If more than a few classes would need `!important`, go straight to headless: it is the recommended end state for a design system's toast. Default icons are swapped per type with the toaster's `icons` prop, per toast with `icon`, and removed with `null`. See [Web stack](stack-web.md).
- **One details surface.** One focused item opens one compact panel that holds its identity, metadata, relationships and sources. A new capability goes there before another permanent panel is proposed.

### Onboarding and help

- **Time to value.** Reach the moment that proves the product as fast as possible: teach the fifth that delivers most of the value and leave the rest for discovery in context.
- **Show, with the real product:** working examples and real functionality, not a separate tutorial mode; one thing at a time.
- **Always skippable.** Never block access; keep "Skip" or "I'll explore on my own" easy to find, and Back as well as Skip in any sequence.
- **Welcome screen:** what the product is, what the user will accomplish, an honest time estimate, a way to skip.
- **Account setup:** the minimum now and more later; why each piece is asked; sensible defaults; sign-in through an existing account where it suits.
- **Core concepts:** one to three, in plain words with examples, interactive where possible, with progress shown ("step 1 of 3").
- **First success:** something real, from pre-filled examples or templates; a completion marked without overdoing it; clear next steps.
- **Teach at the point of use.** Empty states are the first lesson; a contextual tooltip appears the first time a feature is seen, points at its element, gives a short explanation and the benefit, can be dismissed with "Don't show again" and may link to more.
- **New features** are announced at release: what is new and why it matters, tried at once, dismissable. Progressive onboarding marks new or unused features and unlocks complexity gradually.
- **A guided tour** is for a complex interface, a significant change or a tool needing domain knowledge: a spotlight on real elements with the rest dimmed, three to seven steps, free movement, "Skip tour", replayable from help; about the workflow ("Create a project") rather than the furniture, with sample data so the actions work.
- **An interactive tutorial** is for hands-on practice, complex ideas or high stakes: a sandbox with sample data, a clear objective, step-by-step guidance, a check that it was done right, and a finish.
- **Help in the product:** contextual links, a keyboard shortcut reference, a searchable help centre, video for complex workflows; a "?" beside complex features, and the shortcut shown on the search box.
- **Remember per account.** Storage keys carry the account id and the onboarding version (`onboarding-completed:v1:<userId>`), so a shared browser never hides one account's onboarding behind another's. Show it once, track completion, respect dismissals.

### AI assistants and generated content

- Label generated content and assistants as such; never a human name with no label.
- Stream a response as it arrives rather than showing a spinner for ten seconds or more.
- Let the user respond to it: thumbs up and down, or "Regenerate"; output is not read-only.

## Checks

| id | What to verify | How to tell | Fix | Type |
|---|---|---|---|---|
| CMP-01 | One filled action per view | Count the distinct actions drawn with the `primary` fill on each screenful; two filled buttons side by side, or a second filled recipe, fail. A dialog is its own view | Demote all but the main action to the secondary style | machine |
| CMP-02 | Button heights | Each button renders 44px, or 48 in the hero, the close, beside a field, in a phone action bar and for the main action on a coarse pointer; two heights a page at most | Set `min-height`; drop vertical padding | machine |
| CMP-03 | Button label | 16px at weight 500, one to five words, one line at every width from 320 to 1920, 24px side padding (16 at the least); an icon of 16 or 20px sits 8px from the label | Shorten the words; `white-space: nowrap`; never shrink the type | machine |
| CMP-04 | Button width | No fixed `width`; full width under 640 and 16px or more inside the screen edge | Remove the width; `min-width` if a row must align | machine |
| CMP-05 | One button system | One primary and one secondary recipe, one radius preset, two buttons in a row at most; no gradient, slanted or shadowed button, no typed arrow, no `<button>` without `type` | Rebuild from the two recipes | machine |
| CMP-06 | Eight states | Rules exist for hover (inside `(hover: hover)`), `:focus-visible`, `:active` and disabled on every control; forms also show loading, error and success | Add the missing state | machine |
| CMP-07 | Focus ring | 2px outline in `ring`, 2px offset (inset allowed on a flush field), no transition on it, 3:1 against control and ground; no bare `outline: none` | Restore the ring | machine |
| CMP-08 | Disabled | Opacity 0.55 (0.38 to 0.55 in an existing system) with `cursor: not-allowed` and `disabled` or `aria-disabled="true"`; label still 3:1; no hover or press response | Add the missing channel | machine |
| CMP-09 | Press | Scale 0.97 (0.96 to 0.98; 0.98 on full-width buttons, never under 0.95), or a 1px drop | Set the value | machine |
| CMP-10 | Icon-only controls | An accessible name, a shape at 3:1, a hit area of 44 by 44 on touch (24 at least, 8px apart) | Add `aria-label`; extend with a pseudo-element | machine |
| CMP-11 | Links | No `href="#"` or empty `href`; each nav and footer link resolves to an id on the page or a page that exists; links in running text are underlined | Link it, show it disabled, or remove it | machine |
| CMP-12 | Anchor offset | `scroll-padding-top` at least the bar's height; `scroll-behavior: smooth` only inside a no-preference query; where a smoother runs, an anchor that lands under the bar or does not move the page | Add both; route anchors through the smoother at the bar's offset | machine |
| CMP-13 | Nav bar | One line, 64px (56 under 768; 56 to 80 in an existing system), `fixed`, opaque, 1px hairline, z-index 30, pixel-identical at scroll 0 and scroll 2000; three to five links; one button; with no logo, the name at 20px. On a site of several pages a panel under a word opens after 150ms of hover intent and the word's click still navigates | Rebuild to the table | machine |
| CMP-14 | Nav labels | Nothing in the bar wraps from 320 to 1920; links 14px or more, one weight in every state; one `aria-current` at most | Shorten the words | machine |
| CMP-15 | Phone nav | Under 768: wordmark, the action and a 44 by 44 menu button with `aria-expanded`; a full-height sheet with 56px rows and 16px text or larger that closes on a row tap, Escape and the button; the page behind `inert`; the menu icon changes within 200ms | Build the sheet | machine |
| CMP-16 | Nothing else floats | No other `fixed` or `sticky` element (the pinned chapter's stage, held inside its own section, excepted): no pop-up, chat bubble, back-to-top or newsletter modal. Where the direction adopts the phone action bar for a `place`, it shows under 640 only: 48px buttons, never on the first screen, never over a label or link, every section padded by its height (`64px + env(safe-area-inset-bottom)`) | Remove it | machine |
| CMP-17 | Field size | 48px tall and equal to the button beside it, text 16px or more, label 14px set 4 to 8px above, a helper line with `min-height: 1lh`, about 24px reserved at the right edge | Set the sizes | machine |
| CMP-18 | Field edge | 1px in every state and 3:1 against the ground; no `border-width`, `padding` or `height` in any transition | Hold the width; move state to colour or outline | machine |
| CMP-19 | Labels | Every field has a visible `<label>` tied by `for` or wrapping it; no placeholder as label; no floating label; placeholder text at 4.5:1 | Add the label above | machine |
| CMP-20 | Field count | A waitlist has one field. Other forms six at most, one column under 640. A one-field form is 20 to 24rem wide, its input and button two elements 8px apart | Cut fields | machine |
| CMP-21 | Field attributes | `name`, the right `type`, `inputmode` and `autocomplete` on each field; no `autocomplete="off"`; no handler that blocks paste or filters keys; values trimmed before checking | Add them | machine |
| CMP-22 | Submit at rest | The submit button is enabled before any request starts | Remove the gate; validate on submit | machine |
| CMP-23 | Errors | After a failed submit each failing field has `aria-invalid="true"` and words under it named by `aria-describedby`; focus is on the first; nothing typed is lost; no `alert()`; no check on the first keystroke | Wire the pattern | machine |
| CMP-24 | No fake send | No success text without a response from an endpoint; with none the form says nothing was sent; no `action="#"` or empty action; inside the product the section makes no network call of its own | Empty the endpoint; print the plain statement; leave the request to the kit | machine |
| CMP-25 | Status and pending | One `role="status"` element present from the first render; "Sending" only after 300ms; a pending button is `aria-disabled` and `aria-busy` and keeps its label and width; a spinner shows after 150 to 300ms and for 300ms at least | Add the region; guard repeat presses | machine |
| CMP-26 | Card use | Cards hold peer items or are links; no card in a card; no row of three equal cards with an icon above a title; a card layout twice a page at most | Use space, a hairline or a well; vary the widths | judgement |
| CMP-27 | Card surface | A ground step or a 1px ring (`foreground` at 6 to 10%); no border with a blurred shadow wider than `0 1px 2px`; no stripe on one side | Pick the one elevation style | machine |
| CMP-28 | Card metrics | Padding 32 (24 on phones; 24 to 40); preset radius; inner radius is the outer minus the gap and 4 at least; one height per row; 24px between cards (12 under 640); title 24px (20 on phones) on one line; card text 16px, two lines and 46ch at most, 8px under the title | Set the values | machine |
| CMP-29 | Card hover | Only cards that are links respond, with one signal; any lift is 2px on an inner wrapper; a picture zoom is 1.03 at most | Remove hover from static cards | machine |
| CMP-30 | Fragment legibility | Text in a product stand-in is 13px (meta 12, nothing under 11), at true size, not scaled; each edge is 24px clear or cut by 24px or more (16 on phones); no sliver of 1 to 23px; the fragment meets its minimum width; the panel starts 32px under the card's last line, and an inset panel keeps an even 8px margin | Resize the slot or move the fragment | machine |
| CMP-31 | Fragment honesty | Real-shaped data in the brief's own names; no lorem ipsum, browser bar or bezel; no third party's mark that was not supplied; listed as a placeholder | Rewrite and declare it | judgement |
| CMP-32 | FAQ | Four to eight questions of 60 characters at most; six or fewer all open; beyond six, native `details` with rows 44px or taller; no transition on `height`, `max-height` or padding; a custom disclosure opens through grid rows in 200ms | Open them, or switch to `details` | machine |
| CMP-33 | Tabs | Three to six; change only on click or key; no timer; every panel present without script; one panel height; the indicator moves by transform in 200ms or less; panels never slide | Remove the timer; fix the height | machine |
| CMP-34 | Self-moving parts and the logo row | No carousel, auto slider, rotating notice or marquee outside K7's condition (motion 8 to 10, eight or more supplied logos, a pause control); a logo row is static and holds six supplied logos at most; a notice line is one still 14px line | A static row, or a manual rail of five or more items | machine |
| CMP-35 | Plans | Two or three; the recommended plan has the only filled button and one word and shares its peers' ground; buttons level; a billing switch only with both prices in content, built as a segmented choice with segments 44px tall; no shift when prices swap | Fix the marking | machine |
| CMP-36 | Tables | Heads in sentence case on one line; horizontal rules only; numbers end-aligned in tabular numerals; no sideways scroll at 390; one or two marked cells a row in a comparison | Restack as labelled blocks | machine |
| CMP-37 | Overlays | Dialogs use `<dialog>` with `showModal()` or the kit's primitive; Escape, backdrop and a close control dismiss; the page behind is `inert`; no overlay clipped by an `overflow` ancestor; scrim at 50% with no blur; a positioned dialog is pinned with `max-height: min(80dvh, 40rem)` | Use the native element, the Popover API or a portal | machine |
| CMP-38 | Tooltips and copy feedback | A tooltip is never the only path to essential text; hover delay 800 to 1000ms, focus delay 0; dismissed by Escape. A copy button's label reads "Copied" for 2.5s, with no toast | Put the words on the page | machine |
| CMP-39 | Badges and chips | No "New", "Beta" or "Pro" unless supplied; each label on one line; a static label does not share a button's shape; a "+n" summary can be opened; badge text 14px or more on a page | Remove or restyle | judgement |
| CMP-40 | Status is text and an icon | Every error, success, warning or status has words and an icon; none is carried by colour alone; no raw colour value (a hex, a palette class such as `text-red-600`) stands in for a status token | Add the words and the icon; remove the raw colour | machine |
| CMP-41 | Truncation and formats | No ellipsis on a heading, action, error, price, date or number; cut secondary text has a visible way to the whole; dates and numbers are formatted for the locale | Wrap, or add the path | machine |
| CMP-42 | Loading | A skeleton where the shape is known; no spinner in the middle of content; the region is `aria-busy` | Swap the indicator | judgement |
| CMP-43 | Empty and error surfaces | No blank region and no bare "No results"; each says what, why and one action; errors offer a retry and keep the input | Compose the state | judgement |
| CMP-44 | Avatars | A supplied photograph or initials, never a stock or generated face; `flex-shrink: 0`; an image error falls back to initials | Fix the fallback | machine |
| CMP-45 | Place parts | Hours read correctly without script; an open-now line only from supplied hours with a time zone; no map iframe; a directions link carries no coordinates | Remove what was not supplied | machine |
| CMP-46 | Harness chrome | A variant picker or state switcher uses no project token, font or colour and is absent from the shipped page | Restyle it neutral; remove before shipping | machine |
| CMP-47 | App: control size and density | Controls 32 to 40px with a 44px hit target (48 on a coarse pointer); navigation rows 32 to 36 with 2 to 4 between, section labels 24 above and 8 below; type ratio 1.125 to 1.2 | Extend the hit area; set the rows | machine |
| CMP-48 | App: fallback sizes | Where the project sets none: buttons 32, 40 or 48; dialogs 384, 512, 640 or 768 wide; table rows 40, 48 or 56 with 12 by 16 cells | Snap to the table | machine |
| CMP-49 | App: data regions | Loading, empty, error and full exist for every region that loads data; the states come from branches the code has | Draw the missing ones or list them for the owner | judgement |
| CMP-50 | App: destructive actions | Reversible ones offer Undo for 5 to 10 seconds; irreversible ones confirm with the action named on the button; dangerous items sit apart from ordinary ones | Add the undo or the confirmation | judgement |
| CMP-51 | App: toasts | Only for failures and effects the screen cannot show; 3 to 5 seconds, paused on hover and focus; errors stay; focus never moves | Replace with inline feedback | machine |
| CMP-52 | App: shell | A sidebar only past about seven destinations, collapsing under 60rem; breadcrumbs only at three levels or more; state in the address; back restores scroll and filters | Simplify the shell | judgement |
| CMP-53 | App: onboarding | Skippable at every step; one to three concepts; a tour of three to seven steps; storage keys carry account and version | Trim, and add Skip | judgement |

## Other approaches

- **How many filled buttons** (H4). House: one filled action per view, which the nav, hero and close may all carry. Other approaches: keep the nav's action quieter than the hero's, right when the hero's button is oversized or the bar is a quiet edge-aligned one; several coloured grounds, right when they encode states or categories (status, selection).
- **Button height** (V5). House: 44, and 48 in the hero, the close and beside a field. Other approaches: 44 to 52 with two sizes at least 6px apart, right in a project that defines its own pair; 48 for every button on a place; 32 to 36 for nav buttons, 40, or a compact pill, all application chrome.
- **Button padding.** House: 24px a side, the height held at 44 or 48 by `min-height`. Other approaches: 8px by 12px around a 16px label, a control of about 40px, right in a project already built on that system or in application chrome and never a reason for a page button under 44px; 16 to 20 a side; 16 or 24. 16 is right on a phone bar.
- **Button shape** (S3). House: the preset's control radius. Other approaches: every control a pill, right when the preset is `round` or the brand does it; one look drawn from a set of five; radius as the theme's material.
- **Button colour** (C10). House: `primary`, falling back to ink when the brand colour is too pale, and the direction says when a brand colour is darkened. Another approach: an ink button always, right when the brief asks for a quiet page.
- **Arrow in a button** (W4). House: no typed arrow; a drawn arrow only when the direction's look is `arrow`, once per page style.
- **Ghost and link buttons.** House: no third style on a page. Another approach: ghost and link variants, right in an application's toolbars and menus.
- **Hover and press** (M10). House: one fill step, press to 0.97. Other approaches: a 1px step up; a lift with a shadow; a 1px drop; 0.98 or a 1px drop; exactly 0.96. A direction whose controls have a physical edge sinks instead of scaling. Detail is in [Interaction](interaction.md).
- **Disabled opacity.** House: 0.55, pointer events left alone. Another approach: 0.5 (0.38 to 0.5 cited) with `pointer-events: none`; keep an existing system's value if the label still measures 3:1.
- **Button weight and case** (T4, T6). House: weight 500, sentence case. Other approaches: 600; 700 in capitals, right when the display face or brand calls for it.
- **The bar** (O5). House: fixed, opaque, unchanged on scroll, 64px at z-index 30 (N4). Other approaches: a floating translucent pill or another of the forms of bar, right when the direction picks one at variance 8 to 10; 72px at z-index 10.
- **How many nav links.** House: three to five. Other approaches: four to six; at most five top-level items.
- **Nav link size.** House: 14px at weight 500. Other approaches: 15px; a step below body.
- **A phone action bar on a place** (O5). House: nothing else floats. Another approach: the bar required on every place, right when the direction adopts it.
- **Where the sheet begins.** House: under 768. Other approaches: an intermediate bar from 640 to 1023 and the sheet under 640; links folded away under 60rem when they no longer fit.
- **The sheet's surface** (E4). House: opaque. Another approach: a strong blur, right on a tech kind whose direction names glass chrome.
- **Icons in navigation.** House: a page's bar is words. Another approach: an icon and a label on every item, right in an application.
- **Field height** (F1). House: 48. Other approaches: match the adjacent button anywhere from 44 to 52; 40 (`h-10`), application chrome.
- **Where the label sits** (F1). House: above. Other approaches: beside, right in dense settings forms; an `aria-label`, right only for an icon-led search field in application chrome.
- **Placeholder colour.** House: it still measures 4.5:1 when it carries a format. Another approach: a light grey so it is not mistaken for a value.
- **The required mark.** House: a visible word or an asterisk explained once, consistently, never colour alone.
- **When to validate** (F2). House: on submit, then as the visitor corrects. Another approach: on blur once touched, right for forms of four fields or more.
- **The pending button.** House: `aria-disabled`, so focus is not lost. Another approach: native `disabled`.
- **Spinner or label.** House: the label stays. Another approach: the spinner replaces the label.
- **Success feedback** (F3). House: inline, only after a real response. Other approaches: a brief message, a checkmark, a toast or a colour flash; silent success where the result is visible. Toasts are for applications.
- **A form with no endpoint** (F3). House: it says nothing was sent. Another approach: post to a `mailto:` on an example domain as a stand-in, which is still an invented address.
- **Focus on a field.** House: the same 2px ring, 2px off; inset is right for a flush field. Other approaches: an inset ring; a soft 3px halo; a border shift with a halo in place of the outline. A halo alone is not a ring.
- **Cards at all** (K1, K2, K3). House: restricted, and never three equal cards. Another approach: a card for most content.
- **Card edge and shadow** (S1). House: a ring at 6 to 10%, no blurred shadow. Other approaches: `rounded-lg shadow-md p-6` growing on hover, right in a project whose elevation style is shadow; a hairline at 8 to 14% with a hard unblurred offset at rest and a soft shadow on hover, kept for a direction that declares them.
- **Card radius and padding.** House: the preset (12 on `soft`) and 32px, 24 on phones, item title 24 (20). Other approaches: a 20px radius (18 on phones) with padding stepping 32, 28 under 1024, 24 on phones and a 20px title (18 on phones); 8 or 12 with 24px; 6 with 20px.
- **FAQ** (O7). House: open up to six, `details` beyond. Other approaches: all open, always; an accordion of six to twelve.
- **Tab timing** (M2). House: 200ms. Other approaches: 250, 240 or 220ms.
- **Tabs on a phone.** House: rows of whole tabs. Another approach: scroll the row sideways, right in an application with many tabs.
- **Carousels** (K7). House: none; a scroll-snap rail when the brief asks for one.
- **Tables on a phone** (V3). House: restack as labelled blocks. Other approaches: pin the first column; turn rows into cards.
- **Confirm or undo.** House: undo for what can be undone, confirm only what cannot. Another approach: confirm before every destructive action.
- **Toasts** (F3, B3). House: none on a page. In an application, 3 to 5 seconds, or 4 to 6; library advice is in [Web stack](stack-web.md).
- **Loading indicators.** House: skeletons over spinners. Other approaches: a spinner centred over a card or the page, right only where no shape is known; no spinner ever, a film rule that carries over only to product stand-ins.
- **Empty-state pictures** (I4). House: an icon or the product's own stand-in. Another approach: an illustration.
- **Badges** (K5). House: none unless true. Another approach: six badge variants, application chrome.
- **Counts in mono** (T2). House: muted, in tabular figures of the text face; mono only for code and compared figures. Another approach: counts often in muted mono.
- **Status colours** (house §4, N2). House: the fourteen tokens include none yet, so state is text and an icon, never colour alone and never a raw value; a project with its own status tokens uses them. Another approach: define error, success and warning colours.
- **Component tokens** (N1). House: two layers. Another approach: a third layer per component.
- **Small type in fragments** (T10). House: 13 and 12px inside product stand-ins only, because they depict an interface.
- **Material controls** (S2, M11). House: hard offset shadows, inset wells and a spring only in a direction that declares them.
- **Tooltip delay.** House: 800 to 1000ms on hover, none on focus (CMP-38).
- **Tab indicator.** House: transform only, 200ms or less (M2, M14).
