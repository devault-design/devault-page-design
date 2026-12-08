# Accessibility

> The WCAG 2.2 AA floor in practice for one web page: what must be true of the markup, the keyboard path, focus, contrast, target size, motion, zoom, forms, images and announcements, the ARIA patterns for the widgets a marketing page uses, and how to test the result. Read the Essentials while building (step 5) and the whole module at review (step 7). This is the floor of the house decisions, so nothing here yields to a brief, a brand kit, a dial, a mode or a waiver. It leaves the contrast method and palette repair to [Colour](color.md), hover and press behaviour to [Interaction](interaction.md), component anatomy and the full form recipe to [Components](components.md), motion design and timing to [Motion](motion.md), breakpoints and overflow to [Responsive](responsive.md), the wording of labels, errors and alternative text to [Copy](copy.md), figures to [Diagrams and charts](diagrams-charts.md) and native apps to [Native](native.md).

## Contents

- [Essentials](#essentials)
- [What the floor requires](#what-the-floor-requires)
- [Document and structure](#document-and-structure)
- [Native elements and ARIA](#native-elements-and-aria)
- [Names and labels](#names-and-labels)
- [Keyboard](#keyboard)
- [Focus](#focus)
- [Widget patterns](#widget-patterns)
- [Contrast and colour](#contrast-and-colour)
- [Target size and pointer](#target-size-and-pointer)
- [Motion, autoplay and time](#motion-autoplay-and-time)
- [Zoom, reflow and readable text](#zoom-reflow-and-readable-text)
- [Forms](#forms)
- [Images, icons and media](#images-icons-and-media)
- [Announcing change](#announcing-change)
- [Styles that raise the risk](#styles-that-raise-the-risk)
- [Testing](#testing)
- [For product UI](#for-product-ui)
- [Checks](#checks) · [Other approaches](#other-approaches)

## Essentials

1. **Native element first.** `<a href>` goes somewhere, `<button>` does something, `<div onClick>` is neither. Add ARIA only where HTML has no element: assistive technology believes a wrong role.
2. **Every control has a name, and its visible words are in it.** An icon-only button takes `aria-label` in the page's language, with the icon `aria-hidden="true"`. A link's text names its destination. Never `aria-hidden` on or above anything focusable.
3. **Structure is navigation.** `<html lang>`, a specific `<title>`, one `<main>`, labelled landmarks, one `<h1>`, headings that step down one level at a time, and a "Skip to content" link as the first focusable element when a nav comes before the content.
4. **Everything works from the keyboard, in reading order.** DOM order is visual order; only `tabindex="0"` and `"-1"`; Escape closes whatever opened last; nothing is reachable by hover alone. Smooth or pinned scrolling still answers keys, anchors and find, and never traps.
5. **Focus shows at once.** `:focus-visible`, a 2px outline in `ring` with a 2px offset, no transition, 3:1 against every colour it crosses. Never `outline: none` without a verified replacement, and never hidden under the fixed bar (`scroll-padding-top` at the bar's height).
6. **Contrast is measured, not judged.** Text 4.5:1 (aim for 7:1 on body). Large text (24px, or 18.67px bold), icons that carry meaning, focus rings and field edges 3:1. On the real surface at its worst point, in every state. A failing pair is fixed at the token.
7. **Text on a surface uses that surface's `-foreground` pair.** A label on `primary` reaches 4.5:1 or the fill moves a step within the same hue. Muted text is for meta and captions and still reaches 4.5:1.
8. **Colour never carries meaning alone.** Required, selected and current add a word, an icon or an underline. The fourteen tokens hold no status colour, so an error or a success is text and an icon, never a hex value written into a section.
9. **Targets are 24 by 24 CSS pixels at least, 44 by 44 for primary actions on touch.** Buttons 44px tall, fields 48px; small links and icon buttons extend their hit area to 44 with a pseudo-element. Hit areas never overlap, and decorative layers take `pointer-events: none`.
10. **Reduced motion removes movement and keeps meaning.** Under `prefers-reduced-motion: reduce`, state changes keep a fade of 150ms or less, entrances show their end state at once, scrolling is native, and parallax, pins, scrubs, loops and autoplay stop on a still. Every animation ships with its own guard; no global kill.
11. **Nothing moves by itself for more than 5 seconds without a visible pause control**, and it pauses on hover, on focus and off screen. No sound on autoplay. Nothing flashes more than three times in a second.
12. **The page is whole without script or animation.** No content hidden at rest waiting for JavaScript; an entrance never hides a headline.
13. **Zoom is never locked.** No `user-scalable=no` or `maximum-scale=1`. Everything survives 200% text and a 320px viewport with no sideways scroll; text boxes take `min-height`, never a fixed `height`.
14. **Every field has a visible `<label>`**, never a placeholder alone. Errors are text beside the field, tied with `aria-invalid` and `aria-describedby`; a failed submit moves focus to the first invalid field. Submit is never disabled at rest, paste is never blocked, and fields about the visitor carry `autocomplete`.
15. **Every `<img>` has `alt`**: empty for decoration, the meaning for information, the action for a linked image. Decorative SVG and canvas are `aria-hidden="true"`; a drawn mock is `role="img"` with a label; video with speech has captions.
16. **Overlays manage focus.** Use `<dialog>` with `showModal()` or the kit's primitive: focus moves in on open and back to the trigger on close, and the page behind is inert. A menu button states `aria-expanded`. Site navigation is `<nav>` with a list, never `role="menu"`.
17. **Changes are announced without moving focus**: `role="status"` for results and counts, `role="alert"` for urgent errors only, and the region exists before its text changes.
18. **Prove it with two walks**, keyboard only and then the accessibility tree or a screen reader, plus an automated audit. A check not run is reported as not verified.

## What the floor requires

- **The standard is WCAG 2.2 at Level AA.** Over 2.1 it adds focus not obscured (2.4.11), dragging movements (2.5.7), target size (2.5.8), consistent help (3.2.6), redundant entry (3.3.7) and accessible authentication (3.3.8).
- **Criteria, not conventions.** A finding at the floor quotes the number of the WCAG 2.2 criterion (Level A or AA) it breaks, or describes a task an assistive-technology user cannot complete. AAA criteria and pattern conventions are targets and are reported as recommendations, never dressed as AA failures. Two house rules sit in the floor although AA does not ask for them: 44 by 44 for primary actions on touch, and real headings (heading elements, not styled text, on every section). The one-step outline is how a page is built; a skipped level found at review is a `fix`, not a blocker.
- **Nothing overrides it.** The brief decides every aesthetic question and no accessibility one. A check here is never waived; a look that cannot meet it is changed until it does.
- **What it means in one paragraph.** Contrast is verified by measurement, never by eye. Every function works from the keyboard, with visible focus, a logical order, managed focus in overlays and a way past long chrome. Controls have names, changes are announced, images have alternatives, and the markup is semantic HTML first with ARIA as a supplement, never as a workaround. Every animation respects reduced motion. State has a cue besides colour. If the page has two themes, both pass. Narrow screens get safe containment and usable controls within the same page, not a separate mobile product, and the page reflows down to 320 pixels wide with no sideways scroll. Nothing needs a viewer state, an animation or an interaction to be understood: the still page is complete. Copy aims at about an eighth-grade reading level, with jargon only where it is the precise term ([Copy](copy.md)).
- **Where to start.** Accessibility outranks every other category of rule. Its four essentials are contrast at 4.5:1, alternative text, keyboard navigation and labels; its two commonest failures are a removed focus ring and an icon-only button with no label. Start there on any page that has had no attention.

The criteria that bite on a one-page marketing site, and where this module handles each:

| Criterion | Level | On a page it means | Section |
|---|---|---|---|
| 1.1.1 Non-text content | A | Every image has the right `alt`; decoration is hidden | Images |
| 1.2.1, 1.2.2, 1.2.5 Time-based media | A, AA | A transcript for audio, captions for video with speech, a description where the pictures carry what the sound does not | Images |
| 1.3.1 Info and relationships | A | Headings, lists, tables and labels exist in the markup, not only in the look | Document, Forms |
| 1.3.2 Meaningful sequence | A | DOM order is reading order | Keyboard |
| 1.3.5 Identify input purpose | AA | `autocomplete` on fields about the visitor | Forms |
| 1.4.1 Use of colour | A | A second cue beside colour | Contrast |
| 1.4.2 Audio control | A | No sound on autoplay | Motion |
| 1.4.3 Contrast (minimum) | AA | 4.5:1, or 3:1 for large text | Contrast |
| 1.4.4 Resize text | AA | Works at 200% text | Zoom |
| 1.4.5 Images of text | AA | Words are text, not pictures of words | Images |
| 1.4.10 Reflow | AA | 320px wide with no sideways scroll | Zoom |
| 1.4.11 Non-text contrast | AA | 3:1 for control boundaries, states, meaningful graphics and the focus ring | Contrast, Focus |
| 1.4.12 Text spacing | AA | Survives the reader's own spacing | Zoom |
| 1.4.13 Content on hover or focus | AA | A hover panel can be dismissed, hovered and does not vanish | Widget patterns |
| 2.1.1, 2.1.2 Keyboard, no trap | A | Everything operable; focus is never stuck | Keyboard |
| 2.2.1 Timing adjustable | A | Nothing needed disappears on a timer | Motion |
| 2.2.2 Pause, stop, hide | A | A pause control past 5 seconds | Motion |
| 2.3.1 Three flashes | A | No more than three flashes in any second | Motion |
| 2.4.1 Bypass blocks | A | The skip link | Document |
| 2.4.2 Page titled | A | A `<title>` that says what the page is | Document |
| 2.4.3 Focus order | A | Tab follows the reading order | Keyboard |
| 2.4.4 Link purpose | A | Link text names its destination | Names |
| 2.4.6 Headings and labels | AA | Headings and labels describe what they head | Document, Forms |
| 2.4.7 Focus visible | AA | A visible indicator on every stop | Focus |
| 2.4.11 Focus not obscured (minimum) | AA | The focused control is not fully under sticky chrome | Focus |
| 2.5.1 Pointer gestures | A | Swipe and pinch have a single-pointer alternative | Target size |
| 2.5.2 Pointer cancellation | A | Actions fire on release, so a press can be abandoned | Target size |
| 2.5.3 Label in name | A | The visible label is in the accessible name | Names |
| 2.5.7 Dragging movements | AA | Every drag has a single-pointer alternative | Target size |
| 2.5.8 Target size (minimum) | AA | 24 by 24 CSS pixels, or an exception | Target size |
| 3.1.1, 3.1.2 Language | A, AA | `lang` on the page and on a passage in another language | Document |
| 3.2.1, 3.2.2 On focus, on input | A | Focusing or changing a control never moves the visitor | Keyboard |
| 3.3.1, 3.3.2, 3.3.3 Errors and labels | A, AA | Errors named in text with a suggestion; fields labelled | Forms |
| 3.3.7 Redundant entry | A | Nothing is asked for twice | Forms |
| 3.3.8 Accessible authentication | AA | Paste and password managers work | For product UI |
| 4.1.2 Name, role, value | A | Controls expose a name, a role and their state | Native elements, Names |
| 4.1.3 Status messages | AA | Results are announced without a focus move | Announcing change |

Targets beyond the floor, worth meeting when they cost nothing: contrast 7:1 for text and 4.5:1 for large text (1.4.6), the whole focused component visible (2.4.12), a focus indicator of a 2px perimeter at 3:1 (2.4.13), 44 by 44 targets everywhere (2.5.5).

## Document and structure

- **Language.** `<html lang>` names the page's language, taken from the brief or else from its market (`de` for a German page). Screen readers choose their pronunciation from it, and hyphenation relies on it (with `hyphens: auto`, breaking words of ten letters or longer). A passage in another language carries its own `lang`. Brand names and code tokens keep out of machine translation with `translate="no"` ([Typography](typography.md)). Direction comes from `dir`, never from `lang` ([Responsive](responsive.md)).
- **Title.** A `<title>` in the page's own words that says what the page is (2.4.2). For a marketing page: the name, then what it is and for whom. A product with several views matches the title to the current one ([For product UI](#for-product-ui)). The one-sentence description and the rest of the head belong to [Performance](performance.md).
- **Landmarks.** `<header>`, `<nav>`, `<main>`, `<aside>` and `<footer>` are the regions a screen-reader user jumps between; `<nav>`, `<main>` and `<article>` instead of a `<div>` for everything is what makes a page make sense read aloud. Expose one visible primary `<main>`. When a kind of landmark appears twice, label each so they can be told apart: `aria-label="Primary"` on the main `<nav>`, `aria-label="Footer"` on the footer's, and so on.
- **Who owns the shell.** The one `<main id="main">` and the skip link belong to whatever assembles the page (the page shell in the product, the layout file elsewhere), never to a section. The `nav` section is the `<header>` with its `<nav>`, the `footer` section the `<footer>`, and each section between is a `<section>` that opens with its heading. A section component adds no second `<main>`, no `<h1>` outside the hero and no skip link of its own.
- **Skip link.** When repeated navigation or chrome comes before the content, "Skip to content" is the first focusable element, in the page's language, pointing at `<main id="main">`. Without it a keyboard user tabs through the whole nav on every visit. It takes no room until the first Tab and then shows on top of the logo, so the logo never gets shoved off the left line.

```tsx
const skipLink =
  "sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:start-4 focus-visible:top-4 " +
  "focus-visible:z-50 focus-visible:rounded-lg focus-visible:bg-foreground focus-visible:text-background " +
  "focus-visible:px-4 focus-visible:py-2";

<a href="#main" className={skipLink}>{copy.skipToContent}</a>
```

- **Other spellings of the skip link.** In plain CSS: `.skip-to-content { position: absolute; inset-inline-start: -999px; }` and `.skip-to-content:focus-visible { inset-block-start: 16px; inset-inline-start: 16px; }`, with the link first in `<body>`. Another way parks it above the viewport (a negative `top` at least its own height, a high z-index, ink on paper) and brings it down to a small `top` on `:focus-visible`. A third makes it the first child of the header's wrapper rather than of `<body>`. Any of them works; what matters is first in focus order, visible when focused, no layout shift. `start-4` (or `inset-inline-start`) keeps it on the leading side under right-to-left.
- **Headings are structure, not styling.** They describe their sections and form a coherent outline, because screen readers navigate by them. Choose the level by rank and style it with CSS; never pick a tag for its size. One `<h1>` (the hero's headline), then levels step down one at a time inside `main`: h1, h2, h3, never h1 then h4. Section heads are `h2`, item titles `h3`, and a footer's column heads are `h3`. A big figure or a label is not a heading.
- **Lists and tables.** A set of peers (features, plan inclusions, nav links, footer links) is a `<ul>` or `<ol>`; term-and-value pairs are a `<dl>`. A comparison is a real `<table>` with `<th scope="col">` and `<th scope="row">` headers and a `<caption>`, which may be visually hidden when the heading above already says it.
- **Reading order.** DOM order is visual order at every width. A CSS `order` or grid placement that re-sequences content breaks both the reading order and the Tab order. The page stays scannable: readable sizes, a logical reading order, a heading structure that means something, links that describe their destination.
- **Images in the document.** Each `<img>` carries `width` and `height` and points at a file that really exists: a broken image is also a broken alternative ([Performance](performance.md) for the layout-shift half).

## Native elements and ARIA

| Element | Use for | What it gives free |
|---|---|---|
| `<a href>` | Going somewhere: any control that leads elsewhere or changes the URL | Cmd, Ctrl and middle-click, right-click to copy the link, Enter. A real link must support all of them |
| `<button>` | Actions: submit, toggle, open, delete | Focus, Enter and Space, form semantics. Give it an explicit `type` inside a form |
| `<div onClick>` | Nothing | It has no role, no focus and no keyboard; a screen reader sees plain text |

- A "button" that navigates is a styled `<a>`; something that looks like a link but does a thing is a `<button>` styled as one. In the kit that is `<Button asChild><a href="…">`.
- Where a native element is truly impossible, replacing it takes `role="button"`, `tabindex="0"` and handlers for both Enter and Space, so the native element always costs less code.
- **The four rules of ARIA.** (1) If a native element has the semantics and behaviour, use it. (2) Do not change native semantics unless you must. (3) Every interactive ARIA control is keyboard-operable: a role promises the full keyboard model, its states and its behaviour. (4) Every interactive element has an accessible name. No ARIA is better than bad ARIA. In doubt, prefer what the platform already does to a custom rebuild, and take ARIA away rather than add more.

| Mistake | Why it fails |
|---|---|
| `aria-label` on a bare `<div>` or `<span>` | ARIA 1.2 forbids naming the generic role, and most screen readers drop the name |
| `<button role="button">` | The role repeats what the element already is: noise with no gain |
| `aria-labelledby` or `aria-describedby` naming an id that is not in the page | Yields no name or description, and nothing warns you |
| `role="menu"` on a navigation list | `menu` promises application-style arrow-key behaviour; site navigation is `<nav>` with a list |
| `role="button"` or `role="tab"` with no key handler | The role promised a keyboard model the element does not have |

**Disabled.**

- Native `disabled` brings the platform's full behaviour: the control leaves the tab order, cannot be activated, matches `:disabled`, and as a form control is left out of the submission. Use it when a control is genuinely unavailable.
- `aria-disabled="true"` only announces the state. It changes neither focusability, behaviour nor styling. Use it only when the control should stay discoverable in the tab order, or a custom control cannot take `disabled`. Then block pointer and keyboard activation in the handler, prevent form submission, style the state explicitly (forced-colours mode included) and say nearby why the action is unavailable.
- Never set both on one element.
- Never disable submit to gate validation; validate on submit ([Forms](#forms)).
- Because a natively disabled control ignores the pointer and is out of the tab order, a tooltip attached to it can never open for keyboard or touch users. Give the reason in visible text next to it, or use `aria-disabled="true"` instead.
- Disabled controls are exempt from the contrast minimums.
- Besides focus, every interactive element needs its `:active` and `:disabled` states. That may be waived only for an element that is not a form control, on a page where nothing uses `aria-disabled` (a plain link has no disabled state). The full set of eight states is in [Components](components.md).

## Names and labels

- **Every link, button, field, tab and toggle has a name** (4.1.2). Precedence when several are present: `aria-labelledby`, then `aria-label`, then the native label (`<label>`, text content, `alt`), then `title`.
- **Prefer visible text or `aria-labelledby` to `aria-label`.** `aria-label` cannot be seen, falls out of step with the interface, and translation tools treat it unevenly.
- **A button that is only an icon** still needs a name, given by `aria-label` on the button while the icon carries `aria-hidden="true"`; the name is in the page's language and says what the button does ("Close menu", "Close dialog"). A visually hidden `<span className="sr-only">Close menu</span>` inside the button does the same job. With visible text beside the icon, keep the icon hidden and let the text name the control. In a native app the equivalent is `accessibilityLabel` ([Native](native.md)).
- **Label in name** (2.5.3). The visible label appears in the accessible name, best at its start. A button that shows "Send" with `aria-label="Submit message"` fails a voice-control user who says "click Send".
- **Descriptions.** For a consequential action, point `aria-describedby` at a visually hidden sentence that states the consequence (a delete button described as permanent and not undoable).
- **Link text names the destination** (2.4.4): never "Click here", and a repeated generic label gets a suffix that tells the links apart. A link that opens a new tab says so: `<span className="sr-only">Opens in new tab</span>`.
- **Visually hidden text.** Tailwind ships it as `sr-only`. The recipe: `position: absolute; height: 1px; width: 1px; margin: -1px; padding: 0; border: 0; overflow: hidden; white-space: nowrap; clip-path: inset(50%);`, with `clip: rect(0 0 0 0)` added for older browsers. The box is 1px, not 0, because some screen readers skip zero-sized elements, and `nowrap` stops the words being read as one run. Use it for context a sighted visitor gets from the layout: "Opens in new tab", a table caption, the label of an icon-only control where `aria-label` is not an option. Never `display: none` or `visibility: hidden` for something assistive technology should read: both remove it entirely.
- **`aria-hidden="true"`** removes an element and its whole subtree from assistive technology. It suits decorative icons and content repeated only for looks. Keep it off focusable elements and their ancestors, or the keyboard lands on stops that a screen reader says are not there. To hide something interactive, also take it out of the tab order (`hidden`, `inert`, or `tabindex="-1"` on each control).

## Keyboard

- **Parity.** Every pointer interaction has a keyboard path, following the ARIA Authoring Practices: Tab moves between widgets, arrow keys move within a composite widget, Enter and Space activate buttons, Escape closes overlays. Test every action without a pointer. There are no unreachable controls and no traps: focus that enters a widget can always leave it by Tab or Escape, and the only place it is held is an open modal dialog.
- **Nothing is hover-only.** Every hover affordance has a focus equivalent: actions that appear on `:hover` also appear on `:focus-within`, and the only way to an action is never a hover.
- **Order.** Tab order is the reading order, which is the DOM order. Fix the DOM, never the `tabindex`.
- **`tabindex`.** `0` puts a custom interactive element into the natural order, and is only for elements that are not natively focusable. `-1` makes an element focusable from script only: a heading you move focus to, a modal container, the inactive members of a roving group. A positive value is never right: it hijacks the order for the whole page.
- **One Tab stop per composite.** Tabs, menus, toolbars and radio groups take one stop: the active item has `tabindex="0"`, the rest `-1`, and arrow keys move both focus and the `0`, wrapping at the ends.

```tsx
<div role="tablist" aria-label={copy.tourLabel} onKeyDown={stepWithArrows /* left and right move the active tab, wrapping */}>
  {views.map((view) => {
    const isActive = view.id === activeId;
    return (
      <button key={view.id} id={`tab-${view.id}`} role="tab" aria-selected={isActive}
              aria-controls={`panel-${view.id}`} tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveId(view.id)}>
        {view.name}
      </button>
    );
  })}
</div>
```

- **Escape** dismisses whatever opened last: tooltip, then menu, then dialog. Every overlay and every multi-step flow also has a visible way out: close, cancel or back.
- **Enter.** In a single-line input it submits the form natively; in a `<textarea>` it inserts a newline, and Cmd or Ctrl with Enter submits only if you implement it. So a form is a real `<form>` with a submit button, and Enter is never hand-rolled.
- **No surprises** (3.2.1, 3.2.2). Nothing navigates, submits or opens merely because a control took focus or changed value.

## Focus

### The ring

- **Every interactive element has a `:focus-visible` state, and it appears instantly.** The house ring is 2px in `ring`, offset 2px, with no transition. In Tailwind v4 that is `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`; in CSS:

```css
:focus-visible {
  outline: 2px solid var(--color-ring);
  outline-offset: 2px;
}
```

- **`:focus-visible`, not `:focus`.** Keyboard users get the ring and a mouse click does not paint one; `focus:ring-2` shows on every click too. The browser still shows it in text inputs on click, which is correct.
- **It never animates.** A ring that fades in arrives after the user has already looked for it. A `transition` that covers `outline-color` or `box-shadow` (as `transition: all` and some colour-transition utilities do) makes it fade: keep outline properties out of the transition list, or set the ring's colour at rest so only its width changes.
- **3:1 against every colour it crosses** (1.4.11): the element's own fill and the surface around it, and where relevant images, gradients and the hover and selected states. A token passes only when that rendered check does.
- **Never remove it bare.** `outline: none` or `focus:outline-none` with nothing in its place leaves a sighted keyboard user with no idea where they are. A page that replaces the ring puts a change of the same strength in its place.
- **Fields.** The ring is an `outline`, never a change of border width, and sits inside the field (a negative `outline-offset`) so it cannot collide with a neighbour. Reserve it at rest so nothing shifts: `outline: 2px solid transparent; outline-offset: -3px;` and set only `outline-color` on `:focus-visible`. `:focus-within` lights a wrapper while an inner input has focus (a search box with an icon inside its edge).
- **Rings drawn with `box-shadow`.** shadcn's `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`, and the same thing written out as two spread shadows (2px in `--color-background` under 4px in `--color-ring`), put a 2px gap in the surface colour inside a 2px ring. That is acceptable in a project that already ships it, with one condition: forced-colours mode drops every `box-shadow`, so a transparent outline must stay underneath (`outline: 2px solid transparent`, which Tailwind v4 calls `outline-hidden`; `outline-none` in v4 removes the outline even there). shadcn's link variant adds an underline to the ring on focus (`focus-visible:ring-2 focus-visible:ring-primary focus-visible:underline`), which is a second cue worth keeping.
- **Forced colours.** Keep the default colour adjustment or name a system colour such as `Highlight`. `forced-color-adjust: none` freezes the authored colour, so use it only where the control has been checked to stay perceivable.
- **The AAA target** (2.4.13, focus appearance) asks for an indicator at least as large as a 2 CSS pixel perimeter with a 3:1 change of contrast between the focused and unfocused states; a thin low-contrast `box-shadow: 0 0 1px` is the failure it describes, and visible focus alone does not satisfy it. The house ring meets it whenever `ring` holds 3:1. It is a target: never report it as an AA requirement.

### Not obscured

- **Minimum (2.4.11, AA).** Sticky chrome, overlays and banners must not fully hide the control that has keyboard focus. Offset the scroller by the chrome's height: `scroll-padding-top: var(--header-height)`. With the house's 64px bar, use 80px so the ring has air. A bar fixed at the foot needs `scroll-padding-bottom` of its height. Dismiss or move persistent overlays; a header, footer, banner or chat widget never fully covers focus.
- **Enhanced (2.4.12, AAA).** The whole focused component stays visible: close a persistent overlay before focus moves behind it. A sticky footer covering half the focused button passes AA and fails this. A target, not the floor.
- **Anchor targets.** In-page anchors take `scroll-margin-block-start`, such as 80px under a sticky header, so the heading jumped to is not under the bar (`scroll-mt-20`).

### Trap and restore

- **Prefer `<dialog>` opened with `showModal()`.** It makes everything behind inert, handles Escape and gives a `::backdrop`. On close, `dialog.close()` and then return focus: `triggerRef.current?.focus()`.
- **A custom overlay that cannot be a `<dialog>`** needs `role="dialog"`, `aria-modal="true"` and a name through `aria-labelledby`, with `inert` on everything behind it, which removes the background from the tab order and from assistive technology in one move. The overlay must live outside whatever is made inert (a portal or a sibling element), since `inert` on one of its ancestors would switch the dialog off as well.
- **On open,** focus the first focusable element (an `[autofocus]` if there is one). For a destructive confirmation, focus the least destructive action instead.
- **On close,** focus goes back to the trigger, or, if the trigger no longer exists, to the closest sensible container.
- **Ways out.** Escape, a click on the backdrop and a visible close control all close it.
- **Let a primitive do it.** A Radix dialog traps focus, closes on Escape, cycles Tab through its focusable elements and returns focus to the trigger; a modal with no focus trap and no return of focus is the failure. In React, focus is moved into a field from an effect (`useEffect`), never during render.

## Widget patterns

Native elements first (`details`, `dialog`, the popover attribute), then the kit's primitive (`Accordion`, `Tabs`, `Sheet`, `Switch`). The shadcn components sit on primitives that follow the WAI-ARIA patterns, with keyboard handling, announcements, focus management and ARIA attributes applied for you: keep what they ship and never override it. Hand-build a widget only when neither exists, and then build the whole pattern.

| Widget on a page | Markup and state | Keys | Notes |
|---|---|---|---|
| Site navigation | `<nav aria-label="Primary">` holding a `<ul>` of links; `aria-current="page"` on one link at most | Tab, Enter | Never `role="menu"` or `menuitem`: it is a list of links |
| Menu button (phones) | `<button aria-expanded aria-controls>` named "Menu"; script flips `aria-expanded` | Enter, Space; Escape closes | 44 by 44. Keep the name fixed and let `aria-expanded` carry the state. A full-height sheet is a dialog (see Focus). While closed the sheet is `hidden` or `inert`, so nothing in it takes focus |
| Panel under a nav word | The word is a `<button aria-expanded>`, or a link followed by a small disclosure button | Enter, Space; Escape closes and returns to the trigger | A panel that opens on hover also opens from the keyboard, stays while the pointer is over it and can be dismissed without moving the pointer (1.4.13) |
| Disclosure, accordion (FAQ) | Each header is a `<button aria-expanded>` inside its heading, with `aria-controls`; or native `<details>` and `<summary>` | Enter and Space toggle | The kit's accordion trigger sets `aria-expanded` and `aria-controls` itself. `<details>` needs no script, works from the keyboard as it comes and can be opened by the browser's find-in-page. Six questions or fewer simply stay open. Collapsed content is hidden for real, not just clipped |
| Tabs | `role="tablist"`, `role="tab"` with `aria-selected`, `role="tabpanel"` with `aria-labelledby` its tab | Arrow keys move between tabs, wrapping; Tab exits to the panel; Home and End jump to first and last | Automatic activation (the panel switches as the arrow lands) when panels render instantly, manual (Enter or Space) when switching is expensive. A sliding indicator is decoration: `aria-hidden`. Tabs are click-only, never timed |
| Dialog | See [Trap and restore](#trap-and-restore) | Tab and Shift+Tab cycle inside, wrapping at the ends; Escape closes | The scrim that closes on click is a control, not decoration |
| Toggle chip, filter pill | A `<button aria-pressed>` whose text names the filter ("Vegan only") | Enter, Space | A native role, a name, a state that matches the visible label, keyboard operation and visible focus. Never a clickable `<div>`, never an action that only shows on hover |
| Switch (a billing period) | A checkbox with `role="switch"`, or `<button role="switch" aria-checked>` | Space; Enter too on a button | The label says what is on; both prices are in the text, not implied by the knob |
| Radio group, segmented choice | Native radios in a `<fieldset>` with a `<legend>` | Arrow keys move the selection; one Tab stop for the group | |
| Tooltip | The trigger points at it with `aria-describedby` | Shows on focus as well as hover; Escape dismisses | Never the only home of something the visitor needs; never on a natively disabled control |
| Carousel, marquee | Previous, next and a play or pause button | The buttons | None by default on a page. If the brief has one: it stops on focus, on hover and under reduced motion, and a duplicated marquee track is `aria-hidden` with nothing focusable in it |
| Badge | Plain text | None | Its meaning is in its words, never in its colour alone; a live count needs context (see [Announcing change](#announcing-change)) |
| Checkbox with a helper line | `aria-describedby` links the helper text | Space | A custom select's trigger needs `aria-label` when it has no visible label; an alert box is `role="alert"` and is announced at once |

## Contrast and colour

The method (how a ramp is built, APCA, how a dark theme is derived) is in [Colour](color.md). This section says what must pass.

| What | Minimum | Notes |
|---|---|---|
| Text (1.4.3) | 4.5:1 | Aim for 7:1 on body text |
| Large text: at least 24px, or 18.67px bold (1.4.3) | 3:1 | |
| UI component boundaries, states and meaningful graphics (1.4.11): field edges, icons that carry meaning, focus rings | 3:1 | Against the colour beside them |
| Disabled controls, logos | Exempt | The reason a control is disabled is written in text that passes |
| AAA, a target and not the floor | 7:1 text, 4.5:1 large text | Some brand guides also ask 4.5:1 of UI components at this level: an aim of their own, not a criterion |

- **Measure, never eyeball.** The ratio is `(L1 + 0.05) / (L2 + 0.05)` with the lighter colour first, where each sRGB channel is `c = value / 255`, linearised as `c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ^ 2.4`, and `L = 0.2126 R + 0.7152 G + 0.0722 B`.
- **On the real surface, in every state.** Against the computed background, not the token the designer had in mind: hover, focus, selected, error and success states each pass (in a project that has error and success colours, text in them reaches 4.5:1), and so does each theme if there are two.
- **Worked values.** `#999` on white is 2.8:1 and fails. `#333` on white passes with room (it is sometimes quoted as 7:1; measured, it is 12.6:1). In Tailwind's greys, `text-gray-400` on a light ground and `gray-600` on a dark one fail: secondary text uses `text-muted-foreground`.
- **Pairs.** Text on a surface uses that surface's paired token: `primary-foreground` on `primary`, `card-foreground` on `card`, `secondary-foreground` on `secondary`, `accent-foreground` on `accent`. Four failures recur: a button label within 5% lightness and 0.05 chroma of its fill; the paired ink missing where the accent carries text (here `primary-foreground`); a dark panel that keeps the text colour meant for a light ground; grey text on a coloured surface. The fix is always the paired token.
- **Text on the brand colour.** A label on `primary` is `primary-foreground` and reaches 4.5:1. If the brand value fails with its label, the fill takes a darker or lighter step of the same hue and the direction says so; if the colour is too pale to fill, the button is ink and `primary` keeps links, focus and marks. The same colour used as text on a light surface needs 4.5:1 too, so links use a darker step there.
- **Muted text** is for meta and captions only and still reaches 4.5:1 on its surface. Body text uses `foreground`, never the muted colour.
- **Large coloured words.** The brand colour used for display-size words needs 3:1 on its ground (in film frames, ink on ground is checked at 4.5:1 and accent words set at 7 to 11% of the frame height at 3:1).
- **Gradients.** If the brief asks for a gradient heading, measure contrast where the gradient is lightest, not where it is darkest.
- **Text on a photograph** stands on a flat band of page ground or on a calm, dark area of the picture, reaching 4.5:1 (3:1 for display text), measured on the pixels behind it. A scrim is used only when the direction names that treatment, and is then measured the same way ([Imagery](imagery.md)).
- **Text on an effect** goes on its calm area alone and keeps a contrast of 4.5:1 or better. Content never sits on a noise or fog ground.
- **Texture** never lowers text contrast below these thresholds: measure on the textured result, not the flat token. A static texture ships identical under reduced motion, because nothing in it moves.
- **No other element ever covers text.** A line of text hidden beneath an opaque box, an image or a second run of text is a floor failure (sticky and fixed chrome excepted). Move the text to its own space, or give it a surface of its own on top of whatever covers it.
- **Translucent colours are composited before they are measured.** A scanner that skips pairs whose foreground or background alpha is under 0.9 has not checked them.
- **What an automated contrast pass does, and where it is blind.** It scores only elements that bear real text, each against its computed background, as passing elements over all elements, and lists the worst pairs first (keeping the worst 50 is enough). It can claim a pass only when every style on the page was in what it scanned: styles injected by script, or linked or imported from another host, are not verified, and neither is a project too large to scan in full.
- **Repair.** For each failing pair, propose the nearest palette colour that passes the rule that applies (4.5 normal, 3 large; 7 and 4.5 if the target is AAA) as the foreground, taking the highest resulting ratio. Fix it at the token or the style, and prefer darkening a shared token to a one-off override. Fix the colour, never the check. In the product a token change applies only if it passes the contrast check ([Kit](kit.md)).
- **APCA as a second reading:** Lc 60 for body, Lc 45 for large text, icons, rings and field edges. The floor is decided in WCAG 2 ratios ([Colour](color.md)).
- **Field edges.** A field's edge needs 3:1, which a hairline never has. With the house tokens the hairline `border` is for dividers and card edges, which carry no meaning; a field's edge takes `muted-foreground`, or the field takes a fill that itself holds 3:1 against the page.

**Not by colour alone** (1.4.1).

- Status needs a redundant cue beside its colour: an icon, a word, an underline, a weight change or a pattern.
- **On a page built with the fourteen tokens there is no status colour**: no error, success or warning token yet. An error or a success is carried by text and an icon in `foreground`. It is never colour alone, and a red or a green is never brought in as a hex value, an arbitrary value or a palette class in a section.
- **Where a project has its own functional colours** (error red, success green), they still come with an icon or text: red text with an error icon passes, a red border alone does not, and red against green as the only difference is the classic failure.
- Links inside running text are underlined, not only coloured.
- Test the page in greyscale. About 8% of men have a colour-vision deficiency.
- **Logos.** A supplied mark is exempt and is never recoloured to pass. A name set in type by the page is text and meets the text rule.

**Other preferences the visitor may have set.**

- `prefers-contrast: more`: near-solid backgrounds and a defined, contrasting border.
- `prefers-reduced-transparency: reduce`: translucent surfaces go solid. Raise the background's opacity and drop the blur (`backdrop-filter: none`).
- Forced colours (Windows high contrast mode): test in it. Shadows vanish and system colours replace yours, so anything that relied on colour alone or on a shadow for its edge disappears; borders, outlines and text survive.

## Target size and pointer

| Standard | Minimum |
|---|---|
| WCAG 2.5.8 (AA) | 24 by 24 CSS pixels, with exceptions |
| WCAG 2.5.5 (AAA) | 44 by 44 CSS pixels |
| Apple HIG | 44 by 44 pt |
| Material Design | 48 by 48 dp |

- **The house sizes.** Every target is at least 24 by 24 CSS pixels, and a primary action on touch at least 44 by 44. In practice: buttons 44px tall (48 in the hero and the close, and for the main action on a coarse pointer); fields 48px, and a button beside a field 48px; inline links and icon buttons 24px with 8px between them, their hit area extended to 44 on touch. The two floor numbers block a page; the rest are the defaults a page is built to.
- **CSS pixels, not native units.** 44pt and 48dp are platform guidance for native apps ([Native](native.md)); they do not define what a web page must do. The web criterion is `min-width: 24px; min-height: 24px` or a named exception, and tiny adjacent icon buttons fail whichever unit is quoted.
- **Exceptions to check before calling a target undersized:** spacing, an equivalent control elsewhere on the page, inline (a link in a sentence), user-agent (an unstyled browser control) and essential (the size is the point).
- **The spacing exception.** A target smaller than 24px still passes if a 24px circle centred on its box touches neither another target nor the circle of another small target. For two 20px targets side by side that means a 4px gap.
- **Visible size and hit size are separate.** What shows may stay small; what must be large is the area that takes the hit. Anything that looks clickable is clickable across its whole visual extent: a card that looks like a link is one link, and a checkbox and its text share one target with no dead zone between them.
- **Extend the hit area with a pseudo-element** on the `<button>`, or on the `<label>` that wraps an input. Never on the `<input>` itself, because form controls do not render `::before` or `::after` reliably, and never on a wrapper that is not the input's `<label>`, which takes the click and toggles nothing.

```tsx
<button type="button" aria-label={copy.markDone}
        className="relative grid size-5 place-items-center after:absolute after:-inset-3">
  <CheckIcon aria-hidden="true" />   {/* 20px, and the ::after reaches 12px past each side: 44 */}
</button>
```

```css
/* the <label> that wraps the input, drawn as a 20px box, with a 44px hit area */
.check-label { position: relative; inline-size: 20px; block-size: 20px; }
.check-label::before {
  position: absolute;
  inset: -12px;   /* 12 + 20 + 12 = 44, centred in either direction without a transform */
  content: "";
}
```

- **Or give the box real size** where the layout can afford it: `.icon-only { display: inline-grid; place-items: center; min-inline-size: 44px; min-block-size: 44px; }`.
- **Hit areas never overlap.** Where an extended area would cover another interactive element, reduce the pseudo-element to the biggest size that stays clear of its neighbour.
- **Decorative layers must not swallow clicks.** A gradient scrim, a glow, a blurred sheen or a full-bleed `::after` painted over interactive content absorbs every pointer event its box covers, and the control beneath looks live and does nothing. Give each one `pointer-events: none` (`pointer-events-none`), and `aria-hidden="true"` as well when it is an element: `.sheen { pointer-events: none; position: absolute; inset: 0; }`. A layer the visitor is supposed to click keeps its pointer events: a scrim that closes the modal when clicked is a control.
- **Touch has no hover.** A touch screen fires hover on tap, so hover motion sits inside `@media (hover: hover)`; Tailwind v4's `hover:` variant already compiles to that ([Interaction](interaction.md)).
- **Act on release.** Use `click`, not `pointerdown`, so a press can be abandoned by sliding off (2.5.2).
- **Dragging** (2.5.7). Every drag the page defines has a single-pointer alternative that reaches the same result, with keyboard operation kept: buttons, a menu or tap-to-move. Dragging is never the only way to reorder, resize or select. On a page that means a before-and-after slider is a native range input or has buttons, and a swipeable row has previous and next.
- **Gestures** (2.5.1). Anything done with several fingers or along a path, a pinch or a swipe, can also be done with a single pointer and no path.

## Motion, autoplay and time

[Motion](motion.md) decides what moves and how. This section is what every moving thing owes the visitor.

### Reduced motion

Reduced motion targets vestibular triggers, not feedback. It is a state of the page that every recipe names, not an afterthought, and it means fewer and gentler animations, not none: opacity and colour changes that aid comprehension stay, movement and position changes go, and the feedback that confirms an action stays legible. What happens under `prefers-reduced-motion: reduce`, by kind:

| Kind | Under reduced motion |
|---|---|
| State change: menu, dialog, tab, accordion, hover colour, press | A fade of 150ms or less and no travel. Colour changes remain and menus fade; a press deepens the tone rather than moving; the switch knob and the tab indicator snap into place; a tick appears at full size; an underline appears without travelling |
| Entrance, scroll reveal, word-by-word text | The end state at once. The hero stands as written; a tagline shows at full colour immediately with no word-by-word animation |
| Movement: slide, scale, zoom, spring, overshoot | Replaced by an opacity cross-fade or a static change; elastic and overshoot dropped |
| Choreography | Collapsed, not shortened: drop the delays and the movement, keep the opacity, and show the whole group at once. Where the sequence itself does the explaining (a step-by-step illustration), cut straight from frame to frame |
| Parallax, pinning, scroll-linked motion, scroll-jacking, smooth scrolling | Off. Scrolling is native, the pinned chapter lies flat as its steps in order, each at its end state, and anchors jump instantly |
| Loops, marquees, ambient effects, autoplaying video and GIFs, spinning or large movement across the screen | Stopped on a still: every loop, effect and scene shows its finished frame, a marquee stands as a still row, numbers show their final text, and pause buttons are hidden |
| Gestures | Tracking stays, because the visitor is producing the motion. Momentum flings, bounce and decoration around the gesture reduce; on release, settle with a short opacity or position change, not a bouncy spring |
| Scroll-scrubbed film | No clips are loaded: stills cross-dissolve on scroll, with no scale on the stills, no travel on the copy, seek smoothing off, particles not built, the wheel animation off and jumps made without smooth behaviour. Check that it falls back to stills, with no video and no particles ([Scroll and 3D](scroll-3d.md)) |
| WebGL or canvas scene | No auto-rotation, particle animation or camera movement; a still |
| Loading spinners and progress, the focus ring, instant state changes, brief press feedback | Kept |

Writing it:

- **The guard ships with the animation, every time, and is never removed.** A keyframe animation or a transform transition without a reduced-motion path fails the floor (`transition: all` over a hover transform counts). Everything that moves counts: CSS animations and transitions, the Web Animations API, Svelte directives, `motion` components and Tailwind's `animate-*` classes. A commented-out guard does not count. Slide decks owe the same ([Slides](slides.md)).
- **Keeping the state-change fade.** Under reduced motion, limit `transition-property` to opacity and colours on the things that otherwise travel: links, the tab indicator, the switch knob, the tick. They then change state without moving.
- **Opt in.** Wrap movement in `@media (prefers-reduced-motion: no-preference)`, so a visitor who asked for less gets the static version with no override to forget. In Tailwind: `motion-safe:transition-transform motion-safe:hover:-translate-y-1`. For a loop or a transition that must simply stop: `motion-reduce:animate-none`, `motion-reduce:transition-none`.
- **Or replace.** For a state change that should still fade, swap the keyframes for opacity only and cap the duration:

```css
@media (prefers-reduced-motion: reduce) {
  .sheet { animation-name: appear; animation-duration: 150ms; } /* opacity only, no transform */
}
@keyframes appear { from { opacity: 0; } }
```

- **In `motion`:** `const prefersLess = useReducedMotion(); const hiddenX = prefersLess ? 0 : "-100%";`. Setting `reducedMotion="user"` on `MotionConfig` does the same for a whole tree: transforms stop, opacity and colour remain.
- **In script, read the preference live.** `const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)"); let calm = motionQuery.matches; motionQuery.addEventListener("change", (event) => { calm = event.matches; });`. Reading `.matches` once at load is a snapshot that ignores a change of setting during the visit. A scripted animation then skips itself or runs with a duration of 0, so it lands on its end state.
- **On a GSAP page**, the default for scripted motion (house G2, G3), the guard is `gsap.matchMedia()`: create the animations inside `mm.add()` with a `reduceMotion: "(prefers-reduced-motion: reduce)"` condition, and when it is true use `duration: 0` or skip the animation. matchMedia reverts what it made when the query stops matching, so the setting is followed live; call `mm.revert()` when the component leaves, and nest no `gsap.context()` inside it. The full pattern is in [GSAP](motion-gsap.md).
- **No global kill.** A blanket rule that forces every duration to nothing also erases the fades that tell a visitor something happened, and never reaches motion driven by script.

For everyone, not only on request: avoid moving backgrounds that fill the whole viewport, slow oscillations that loop at about 0.2 Hz (one cycle every 5 seconds) and abrupt jumps in brightness (ease a change between dark and light themes). Make a large moving object semi-transparent while it travels, and fade a big surface out during a large reposition and back in once it has settled.

Reviewing it: compare the same interaction in its normal and reduced states. Spatial movement must be removed or substantially reduced while state, feedback and meaning stay visible. Full-length movement is a finding even when it is smooth, and a shorter duration alone proves nothing: look at the distance and the frames. An opacity or colour alternative that preserves the meaning passes. Hunt for three things: movement with no reduced-motion handling, hover motion that is not gated, and a reduced mode that removed all feedback. Also flag flashing above the threshold and any motion that blocks focus, reading or the task.

### Content comes before motion

- **Visible without script.** Nothing is hidden at rest waiting for JavaScript to reveal it: hide only under a class that script itself adds, or animate from the visible state with `@starting-style`. A script that fails must leave a readable page, and with script off every loop, effect and moment shows the same finished frame it shows under reduced motion.
- **Words are in the HTML in their finished place.** A signature moment never hides a headline on load.
- **Nothing moving crosses words being read**, and a statement reads whole at every rest.
- **An entrance never gates interaction.** The element is usable as soon as it is there. For anything a visitor waits on repeatedly, use a skeleton, not a drawing-on animation.
- **Text split into pieces for animation still reads as one string.** Split by word where possible. If letters are split, hide the pieces with `aria-hidden="true"` and give the whole string once: an `aria-label` on a heading, or a visually hidden copy beside the pieces for a paragraph or anything with links inside. Text that must re-split when its width changes is done with GSAP's SplitText on a page whose engine is GSAP (G3; [GSAP](motion-gsap.md)): keep its `aria` option at `"auto"`, the default, which puts `aria-label` on the split element and `aria-hidden` on each line, word and character element. `"hidden"` hides all of it from readers, right only for decorative text; `"none"` leaves ARIA as it was, and then needs a visually hidden duplicate where nested links or other semantics must be exposed.
- **An animated number exposes its final value as text** from the start; the rolling digits are decoration.
- **On a phone** heavy things take the same stills: loops in cards and effects stop on their finished picture or poster, heavy canvases turn into stills, and there are no hover states or pointer simulations. Scrolling is native and the pinned chapter lies flat. The hero entrance and the lighter moments still run.

### Smooth scrolling and the pinned chapter

At the house's default `motion` of 9 a page smooths the wheel and holds one pinned chapter whose animation the scroll drives (house X2, X3; [Scroll and 3D](scroll-3d.md) and [GSAP](motion-gsap.md) build them). Neither may cost the visitor control of the page.

- **Where the smoother runs.** Only with a wheel or trackpad, at 768px and wider, and with no reduced-motion preference: create it inside that condition, `(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)` (through `gsap.matchMedia()` on a GSAP page), so that it is removed the moment the condition stops holding. Touch, narrow screens and reduced motion scroll natively. A 1440px window at 200% zoom is 720 CSS pixels wide, so zoom too brings back native scrolling and the chapter's stacked form.
- **The keyboard still scrolls** (2.1.1, 2.1.2). Space and Shift with Space, Page Up and Page Down, Home and End and the arrow keys move the page as they would without a smoother, and carry it through the pinned chapter at the same rate. Nothing calls `preventDefault()` on `wheel`, `touchmove`, `keydown` or `scroll` to hold the page, and nothing holds it once the chapter's three screens are spent.
- **Focus is followed** (2.4.3, 2.4.11). Tab to a link below the fold brings it on screen, its ring clear of the bar. Inside the chapter a focused control is in the step on screen: scroll the chapter to the step that holds focus on `focusin`, or keep controls out of the steps that move. Never make the chapter's text `inert` to hide it: a screen reader reads the chapter without scrolling it.
- **Anchors and the skip link land.** An in-page link goes through the smoother's own scroll call with the bar's offset (and `scroll-margin-block-start` stays set for when the smoother is off), then moves focus to its target, which takes `tabindex="-1"` if it is not focusable. Under reduced motion the jump is instant.
- **Find still finds.** The browser's find, given a word from the last section, brings it on screen. A smoother that fails this is wrong for the page: scroll natively instead.
- **Everything passed is readable.** A visitor who flings past a section, or jumps over it by an anchor or End, finds every word at its end state on looking back: reveals finish when passed (ScrollTrigger's `fastScrollEnd`), and no text is left at `opacity: 0`.
- **The chapter reads without its motion.** Its text is in the DOM in reading order, all of it. Under reduced motion, below 768px and with scripts off it lies flat: its steps stacked in order, each at its end state, nothing pinned.

### Things that run on their own

- **The rule (2.2.2).** Moving, blinking or scrolling content that starts by itself and lasts more than 5 seconds needs a visible control to pause, stop or hide it, a muted looping hero video included. Content that updates by itself needs one however long it runs; a control over how often it updates counts.
- **The contract for a loop.** It stays still until its script has run, stops when off screen or under reduced motion, pauses while hovered or focused, and has a visible pause control. That covers demo panels, a dithered object, a prompt glow, a globe, a light sweeping a logo, call and import previews. Under reduced motion the loop holds one state and the button is hidden. Stills (a map, a band) need none.
- **Auto-rotating content** (a carousel, timed tabs) needs pause or stop controls and stops on focus and under reduced motion. Where the slides are content, it starts paused under reduced motion and keeps its previous and next controls.
- **Off screen or hidden, a nonessential loop stops.** Respect the visitor's autoplay and sound preferences.
- **Sound.** Never autoplay with sound (1.4.2), and always render the media controls.
- **Flashing.** Nothing flashes more than three times in any one second (2.3.1).
- Below motion 8 a page has none of this. At the default of 9 a tech kind carries one ambient loop, which owes all of it ([Motion](motion.md)).

### Timers and toasts

- **Nothing the visitor needs runs on a timer.** Automatic dismissal suits low-stakes confirmations and nothing else. A toast that carries an action, an error or information someone may need stays until it is dismissed; an undo toast carries an action, so it stays.
- Where a toast must time out, it lasts at least 5 seconds and its timer pauses for as long as the pointer rests on it or it has focus.
- Critical information never lives in a timed element alone: when a toast holding the only undo link disappears, that is data loss on a schedule.
- A marketing page shows results inline and has no toast at all ([Forms](#forms)).

## Zoom, reflow and readable text

- **Never lock zoom.** No `maximum-scale=1` and no `user-scalable=no` in the viewport meta: `width=device-width, initial-scale=1` is the whole of it. iOS zooms on focus because the input's text is under 16px; the fix is a 16px input, not a locked viewport.
- **200% text** (1.4.4). All content and every function survive text scaled to 200%.
- **Reflow** (1.4.10). The page reflows down to 320 pixels wide: at 400% zoom on a 1280px viewport, which equals a 320px one, it works with vertical scrolling alone. Content that is genuinely two-dimensional (a code block, a map) scrolls inside its own box; a comparison table restacks as labelled blocks on a phone instead ([Responsive](responsive.md)).
- **Text boxes take `min-height`, never `height`.** Text must stay available at narrow widths, under zoom and under the reader's own spacing: fluid sizes, a height driven by content and a unitless line height. Right: `.lede { max-inline-size: 65ch; block-size: auto; line-height: 1.5; }`. Wrong: `.lede { width: 720px; height: 48px; overflow: hidden; }`.
- **Text spacing** (1.4.12). Nothing is lost when a reader sets line height to 1.5 times the font size, paragraph spacing to 2 times, letter spacing to 0.12 times and word spacing to 0.16 times.
- **Orientation.** Nothing locks the page to portrait or landscape.
- **Readable sizes.** Body at least 16px. Small text at least 14px and not for long content. 12px sparingly: on a page, legal lines only. No weight under 400 at small sizes, no capitals for long text, no justified text, and enough line spacing ([Typography](typography.md)).

## Forms

[Components](components.md) has the whole form recipe and [Copy](copy.md) the wording. What the floor needs:

- **Labels.** Every control has a programmatic label: a `<label for>` matching the input's `id` (`htmlFor` in React), or a `<label>` that wraps it. On a page the label is visible, sits above the field and does not move. A placeholder is never the label: it vanishes on the first keystroke and usually fails contrast, so it shows a format at most. Label and control share one hit target.
- **Hints and groups.** A hint is tied to its field with `aria-describedby` (in shadcn the hint is `FormDescription` and the error `FormMessage`). Related fields sit in a `<fieldset>` with a `<legend>` (shadcn sets it `text-lg font-semibold mb-4`).
- **Required.** The native `required` attribute, or `aria-required`, and a visible word, never colour alone. The usual form is an asterisk, hidden from readers, followed by the word "required" in `sr-only` text, and explained once per form. shadcn colours the asterisk `text-destructive`; the house tokens have no such colour, so on a page it takes `foreground`.
- **Errors.** The failing field gets `aria-invalid="true"` (in React, `aria-invalid={!!fieldState.error}`), removed once it is fixed, and `aria-describedby` pointing at its inline message. The message is text beside the field, with an icon, and says what to type. A red border alone is a colour-only cue and announces nothing. The fourteen tokens hold no error colour, so on a page the message and its icon carry the state in `foreground`, the field's edge may step to `foreground`, and no hex or palette red is written into the section.
- **After a failed submit,** focus moves to the first invalid field, which is itself the announcement, and the status line says how many problems there are. Focus never moves on blur.
- **An error summary** suits a long form, where a failing field can be off screen. It sits at the top of the form, takes focus on its heading or container after the failed submit, links each item to its field, and adds to the inline errors rather than replacing them with something only visual: `<div role="alert" tabindex="-1" aria-labelledby="form-problems"><h2 id="form-problems">Two answers need fixing</h2><ol><li><a href="#signup-email">Add an email address</a></li></ol><p>Everything else you typed is kept.</p></div>`, one list item per problem. With a summary and several errors, focus goes to the summary; without one, to the first invalid field. A toast with no links and nothing to focus is not a summary. A page's forms have six fields at most and do without one.
- **Announcing.** An error tied to a field is announced through `aria-describedby` when focus lands on the field. An error tied to no field (the request failed) goes through a live region, `aria-live` or `role="alert"`. An error is never visual only.
- **Timing.** Validate on submit; afterwards the failing fields re-check as the visitor types. Submit is never disabled at rest.
- **While sending.** Keep the button's label and put the spinner beside it: the label is what tells assistive technology which button is busy. Mark it `aria-disabled="true"` and ignore repeat clicks, since the native `disabled` attribute on the focused button sends focus back to `<body>`.
- **The result.** One status line under the button, present from the start and announced as its text changes: "Sending" once 300ms have passed, then either the confirmation or the failure. On failure everything typed survives, and success shows only after a real response, as a sentence with an icon, not as a colour.
- **Purpose** (1.3.5). Fields about the visitor carry `autocomplete` and the right `type`: `type="email" autocomplete="email"`, `autocomplete="name"`, `type="tel" autocomplete="tel"`, in a real `<form>` with a `name` on each field, so autofill and password managers work. Text is 16px, so iOS does not zoom.
- **Never block paste,** and never filter characters as they are typed: accept the text, trim it, validate after.
- **Never ask twice** (3.3.7). What was already given in the same process is reused unless re-entry is essential: no "confirm your email" field.

```tsx
<label htmlFor="signup-email" className="text-sm font-medium text-foreground">{copy.emailLabel}</label>
<input
  id="signup-email" name="email" type="email" autoComplete="email" required
  aria-invalid={problem ? true : undefined}
  aria-describedby={problem ? "signup-email-problem" : undefined}
  className="h-12 w-full rounded-md border border-muted-foreground bg-background px-4 text-base text-foreground"
/>
{problem && (
  <p id="signup-email-problem" className="mt-1 flex items-center gap-2 text-sm text-foreground">
    <AlertIcon aria-hidden="true" /> {problem}
  </p>
)}
<p role="status" className="mt-2 text-sm text-muted-foreground">{status}</p>
```

## Images, icons and media

Choose the alternative by what the image is for, not by what it looks like. The words themselves are [Copy](copy.md)'s; in the product they live in content beside the slot.

| Purpose | `alt` | Example |
|---|---|---|
| Decorative, or redundant with the text beside it | `alt=""`, empty but present | A logo next to the company's name in text; a picture whose subject is named beside it |
| Informative | The meaning it adds; for a content photograph, what it shows | `alt="Ticket QR code"`, `alt="Dog playing in park"` |
| Functional: the image is the link or the button | The action or the destination | A search icon is `alt="Search"`, not "magnifying glass" |
| An image of text | Its words, exactly; real text is better still | `alt="50% off everything"` |
| Complex: a chart or a diagram | A brief summary in `alt`, with the complete data as a table or text close by | `alt="Sign-ups by month, details below"` |
| A drawn mock or stand-in | `role="img"` with an `aria-label` on its container | A coded product screen |

- **A missing `alt` is worse than an empty one:** the screen reader falls back to reading the file name. An empty `alt` on a content image is the opposite failure.
- **No visible captions by default; alternative text always.**
- **Icons take their treatment from their use, not from the icon.** Decorative beside visible text: `aria-hidden="true"`. Meaningful with no equivalent text nearby: a text alternative. Inside an interactive control: the control gets the accessible name and exposes any state that applies (`aria-pressed`, `aria-expanded`). Any icon can serve any of the three; no icon is tied to one use.
- **SVG.** Decorative: `aria-hidden="true"`, no title needed. Meaningful and inline: `role="img"` with `aria-label`, or a `<title>` placed first inside it and referenced by `aria-labelledby`. In the simple case the most dependable route is an `<img>` with its own `alt`.
- **Hide it or name it.** A decorative `<svg>`, `<canvas>` or piece of CSS art with neither `aria-hidden="true"` nor a label fails the floor.
- **Canvas and WebGL.** A screen reader receives nothing from a canvas, so its label is the only description there is: `role="img"` and a descriptive `aria-label` on the canvas element (in three.js, `renderer.domElement`), for example "Interactive 3D product viewer. Drag to rotate. Scroll to zoom."
- **Video and audio.** Prerecorded video needs captions (1.2.2) and prerecorded audio a transcript (1.2.1); where the pictures carry something the soundtrack does not, add a description. Never autoplay with sound (1.4.2), and always render controls.
- **Figures.** A chart or diagram on a page follows the "Accessible figures" rules in [Diagrams and charts](diagrams-charts.md).

## Announcing change

Take the first of these that applies:

1. **Focus is going there regardless** (a dialog that opens, the first invalid field): add nothing, because moving focus announces it.
2. **It belongs to a control** (a field error, a character count): `aria-describedby` on the control, so it is read with the control.
3. **It belongs to no control and is not urgent** (a toast, "Saved", a result count, loading): `role="status"`, a polite live region.
4. **It belongs to no control and is urgent** (a form-level failure, a session that expired): `role="alert"`, which nothing else uses.

| Mechanism | Equals | Behaviour | Use for |
|---|---|---|---|
| `role="status"` | `aria-live="polite"` plus `aria-atomic="true"` | Speaks at the next pause | Toasts, "Saved", how many results, progress of a load |
| `role="alert"` | `aria-live="assertive"` plus `aria-atomic="true"` | Interrupts at once | Errors and urgent problems only |

- **The region exists before the message.** For polite updates that recur, render an empty region once, leave it in the DOM and change only its text. A region inserted along with its content is read out unreliably: `{notice && <div role="status">{notice}</div>}` is the bug; `<p role="status" className="sr-only">{notice}</p>`, present from the first render, is the fix.
- **Silent updates are the failure.** `<p aria-live="polite">{notice}</p>` is read out; a plain `<p>{notice}</p>` is not. A toast component with its own live region already does this.
- **Default to polite.** Assertive interrupts whatever is being read. A dynamically inserted `role="alert"` is usually announced, but behaviour varies: test it on the browser and screen-reader pairs you target.
- **Short and self-contained.** `aria-atomic="true"` re-reads the whole region on every change.
- **A toast never takes focus.** It is announced, and focus stays wherever the visitor was working.
- **Loading.** Set `aria-busy="true"` on the region that is updating, say "Loading…" politely, then say how it ended ("12 results loaded"). On a single control: `aria-busy="true"` with `aria-describedby` pointing at a hidden "Loading…".
- **Counts and badges.** A changed count or status is announced as a complete phrase with its context, without moving focus, through one region: `<span role="status" aria-atomic="true">Basket: 2 items</span>`. Never a bare number (`<span aria-live="polite">2</span>`), and never every badge as its own competing live region.

## Styles that raise the risk

Some looks fight the floor harder than others. Every style carries the same four requirements: text contrast at 4.5:1, keyboard operation, visible focus and reduced motion (a platform-native style adds semantic controls and 44px targets). What changes from style to style is how hard the look pushes against them. Judge any style from the catalogue ([`styles.json`](../data/catalogues/styles.json)) by the family it belongs to:

| Risk | Families |
|---|---|
| High | soft extruded shadows (neumorphism); hyperreal 3D; retro-futurist and vaporwave looks; deep layering; kinetic type; parallax storytelling; HUD and sci-fi interfaces; maximalist chaos; cursor-driven design; chromatic aberration and RGB split |
| Conditional | glass, liquid glass included; vivid block colour; clay; aurora and mesh gradients; motion-led looks; Y2K and Memphis; pixel art; spatial interfaces; deformable, tactile UI; Bauhaus; cinematic dark; terminal looks; neo-brutalism; poster-scale type; cyberpunk HUDs; crypto dashboards; the big platform systems (Fluent 2, Polaris, Spectrum) |
| Low | most other styles |

How to use it. A brief may choose a high-risk look; the floor does not bend for it, so plan the cost at direction time ([Direction](direction.md)). The level is not the reason, but the reason follows from the look: soft-shadow styles lose the 3:1 edge of their controls, glass and aurora styles put text on a ground that shifts, motion-led styles are only as good as their reduced-motion still, cursor-led styles need a keyboard path that does the same job, and distortion styles cost text contrast. A conditional style passes when those specific points are designed first.

## Testing

- **Two walks.** Keyboard only: every flow completes without a mouse. Then screen reader, or the accessibility tree: every control announces a name, a role and its state.
- **Without a browser,** check in the code: an accessible name on every interactive element, key handlers on any control that is not native, focus styles, a reduced-motion guard on everything that moves, and labels bound to their inputs.
- **With one:** tab the flow in order, check each name and role the accessibility tree computes, make sure every stop shows a visible focus indicator, and run an automated audit. On a page that smooths or pins its scroll, also scroll it by keys alone, follow an anchor and the skip link, find a word from the last section, and fling past the chapter and look back. Review the render at 390, 768 and 1440 pixels wide, check that it reflows down to 320, and look once with reduced motion on.
- **One observable outcome at a time.** Name the outcome and check that: the semantic one first (does the error summary validate and link), then the component (is the decorative icon hidden, does the icon button have a label), then the stack's spelling. The same for "focus not obscured", "dragging movements" and "accessible authentication". A general "it is accessible" says nothing about a specific interaction or criterion.
- **The audit list.** Contrast under 4.5:1 (3:1 large; 7:1 if AAA is the target). Reduced motion with an intentional alternative that keeps state change and hierarchy; a global 0.01ms kill that destroys useful feedback; flashing above the threshold; motion that blocks focus, reading or the task. Missing roles, labels or states. Missing focus indicators, an illogical tab order, traps. Heading hierarchy, landmarks, `<div>`s standing in for buttons. Missing or poor alternative text. Inputs without labels, poor error messages, missing required marks.
- **Before anything ships:** text 4.5:1 and large text 3:1; visible focus on everything interactive; colour never the only signal; alternative text on every image; a layout that scans, sizes that read, a logical reading order, a heading structure that means something, and links that describe where they go.
- **Things only a setting reveals.** Windows high contrast mode (forced colours), increased contrast, reduced transparency, 200% text, a 320px viewport.
- **Touch on a real phone.** Emulation does not reproduce sticky hover, tap delay, safe areas or the on-screen keyboard ([Responsive](responsive.md)).
- **Screen readers.** NVDA or JAWS with a Windows browser, VoiceOver on Apple devices, TalkBack on Android. Live regions and inserted alerts are the parts that differ between them. A short pass: hear the title; list the landmarks and headings and ask whether the outline alone tells the offer; Tab through every control for its name, role and state; submit the form empty and hear the error; open and close the menu and any dialog, following where focus goes.
- **What an automated audit can and cannot do.** It finds missing names, missing `alt`, unlabelled fields, flat-colour contrast and broken ARIA references. It cannot judge focus order, whether an `alt` says the right thing, text over images, or what is announced. It is the start of a review, never the verdict.
- **Severity.** A broken floor rule is `blocking`: a missing accessible name, a missing focus indicator, a pointer path with no keyboard path, motion that ignores reduced motion, loss of content at 320px or at 200%, meaning carried by colour alone, failing contrast, a primary action under 44 by 44 on touch. A missed AAA target or convention is `polish`. Scores are advisory: on a scale of 0 to 4, 0 fails Level A, 2 is some effort with significant gaps, 3 is AA mostly met and 4 is AA fully met and approaching AAA. [Review](review.md) has the report format.
- **Evidence.** A pass is claimed only for what was inspected. Every check that could not be run is listed as not verified, never as passed.

## For product UI

Rules for application screens and for sites of more than one page. A marketing page needs none of them unless it embeds such a widget.

- **Combobox.** DOM focus stays in the input; `aria-activedescendant` on the input points at the id of the highlighted option and updates on the arrow keys. ArrowDown opens the list or moves into it, Enter accepts, Escape closes and returns to the input, and typing filters. A plain listbox behaves like a radio group: arrow keys move the selection and the whole list is one Tab stop.
- **Menu button.** Enter, Space or ArrowDown opens it and focuses the first item; ArrowUp opens it and focuses the last; arrows move; Escape closes and puts focus back on the button. In shadcn's dropdown menu Space and Enter open, the up and down arrows navigate, Escape closes, and Tab closes and moves focus on. A command palette: type to filter, arrows to move, Enter to select, Escape to close.
- **Route changes.** Client-side navigation resets nothing and announces nothing. Update `document.title` to match the current context, most specific first (for a product screen, "Billing · Settings · Acme"; 2.4.2), then send focus to the new view's `<h1>` (with `tabindex="-1"`) or to `<main>`. Bring back the scroll position on back and forward; scroll to the top on a new navigation.
- **Drag.** Move-up and move-down buttons beside the drag handle of a sortable row; a menu on a kanban card.
- **Authentication** (3.3.8, AA). Signing in must not depend only on a cognitive test. Allow password managers and paste; offer passkeys, OAuth or another method that needs no memorising or transcribing. Never block paste (`onpaste` with `preventDefault`) and never require a one-time code to be typed by hand with no alternative. `autocomplete="current-password"` on the field. The enhanced AAA criterion is beyond this.
- **Consistent help** (3.2.6, A). Help that repeats across a set of pages (contact, self-help, an automated assistant) keeps the same relative place on each: a shared help menu in the header, not a different spot per page.
- **Redundant entry in a flow.** Fill in what was already given, or let the user pick it: reuse the confirmed shipping address, do not show the whole form again.
- **Long forms** use the error summary described under [Forms](#forms).
- **Enter while composing.** A handler that sends on Enter (a chat box, a search field) ignores the key while an input method is composing (`event.isComposing`, or the legacy `keyCode === 229`), keeps Shift+Enter for a newline, submits with `form.requestSubmit()` and keeps a visible send button for on-screen keyboards. Otherwise Japanese, Chinese and Korean typists send half-written text.
- **Toasts** follow [Timers and toasts](#timers-and-toasts) and are announced politely without taking focus.
- **Dense screens.** 24 by 24 with the spacing exception is the floor; aim for 40 by 40 on a fine pointer and 44 by 44 on touch where density permits. Controls of 32 to 40px keep a 44px hit area (48 on a coarse pointer).

## Checks

| Id | What to verify | How to tell | Fix | Kind |
|---|---|---|---|---|
| A11Y-01 | Native elements | `<div onClick`, `<span onClick`; `role="button"` or `role="tab"` with no key handler | `<button>`, or `<a href>` when it navigates; else the full key map | machine |
| A11Y-02 | Every control has a name | An interactive element whose accessible name computes empty (an icon-only button, a linked image with no `alt`) | `aria-label`, hidden text or `alt` | machine |
| A11Y-03 | Label in name | An `aria-label` that does not contain the visible text | Start the name with the visible words | machine |
| A11Y-04 | Nothing focusable is hidden | `aria-hidden="true"` on a button, link or input, or on anything containing one | Take it off, or make that subtree `inert` instead | machine |
| A11Y-05 | ARIA is sound | `aria-labelledby`, `aria-describedby` or `aria-controls` naming a missing id; `aria-label` on a plain `div` or `span`; `role="menu"` on navigation; a role repeating the element's own | Correct the reference; remove the ARIA | machine |
| A11Y-06 | Document basics | `<html lang>` set; a non-empty `<title>`; exactly one visible `<main>`; exactly one `<h1>` | Add or merge | machine |
| A11Y-07 | Heading outline | A level skipped inside `main`; a section with no heading | Re-rank; style the level with CSS | machine |
| A11Y-08 | Landmarks | Two landmarks of one type without distinguishing labels | `aria-label` on each | machine |
| A11Y-09 | Skip link | A nav before `main` with no skip link as the first focusable element, or a target id that does not exist | Add it, pointing at `#main` | machine |
| A11Y-10 | No positive `tabindex` | Any `tabindex` above 0 | Fix the DOM order; use 0 or -1 | machine |
| A11Y-11 | Order | Tab order differs from visual order at 390 or 1440 | Reorder the DOM, not the CSS | judgement |
| A11Y-12 | Keyboard walk | Every action completes without a pointer; no trap; Escape closes the last thing opened; every overlay has a visible way out | Add the missing path | judgement |
| A11Y-13 | Nothing hover-only | Content or an action shown on `:hover` with no `:focus-visible` or `:focus-within` equivalent | Add the focus path | machine |
| A11Y-14 | Focus ring exists | `outline: none` or `outline-none` with no `focus-visible` replacement; an interactive element with no `:focus-visible` style | Restore it | machine |
| A11Y-15 | Focus ring quality | 2px, 2px offset, 3:1 against every colour it crosses, no transition on it | The `ring` token; take outline out of the transition | machine |
| A11Y-16 | Focus not obscured | At any Tab stop the focused control is fully under fixed or sticky chrome; an anchor target lands under the bar | `scroll-padding-top` at the bar's height (80px for a 64px bar); `scroll-margin-block-start` on targets | machine |
| A11Y-17 | Overlay focus | On open focus is inside; Tab cycles; Escape closes; on close focus is back on the trigger; the page behind is inert | `<dialog>` with `showModal()` or the kit's primitive | judgement |
| A11Y-18 | Menu button | `aria-expanded` matches the open state; the closed panel holds no focusable element | Flip the attribute; `hidden` or `inert` | machine |
| A11Y-19 | Text contrast | Any text under 4.5:1, or large text (24px, or 18.67px bold) under 3:1, on its computed background, in each state and theme | Fix the token | machine |
| A11Y-20 | Non-text contrast | A field edge, a meaningful icon, a control boundary or a focus ring under 3:1 | A stronger token (`muted-foreground` for a field edge) | machine |
| A11Y-21 | Paired tokens | Text on `primary`, `card`, `secondary` or `accent` not using the matching `-foreground`; grey text on a coloured surface; a label within 5% lightness and 0.05 chroma of its fill | The paired token | machine |
| A11Y-22 | Text over pictures and effects | Text over an image, gradient, effect or texture measured at its worst point (the lightest end of a gradient, the textured result); translucent colours composited first | Move the text to a calm area or its own band | machine |
| A11Y-23 | Text not covered | A line of text under an opaque box, an image or other text (sticky chrome excepted) | Its own space or surface | machine |
| A11Y-24 | Not colour alone | A state (error, success, required, selected, current) or a link in text told apart only by colour; the page read in greyscale | Add a word, icon or underline | judgement |
| A11Y-25 | Target size | A target under 24 by 24 that fails the spacing exception (24px circles intersect); a primary action under 44 by 44 at 390; a button under 44px or a field under 48px tall; small targets closer than 8px | Enlarge, or extend the hit area | machine |
| A11Y-26 | Hit areas | Extended hit areas that overlap; a decorative layer over a control without `pointer-events: none` | Shrink the pseudo-element; add the property | machine |
| A11Y-27 | Drag and gesture | `onDragStart`, a drag library, a swipe or a pinch with no button reaching the same result | Add the single-pointer path | machine |
| A11Y-28 | Reduced-motion guard | A keyframe animation, transform transition, Web Animation, `motion` component or `animate-*` class with no `prefers-reduced-motion` path; a commented-out guard; a global kill used as the method | A guard per animation | machine |
| A11Y-29 | Reduced-motion result | With the preference on: any parallax, loop or autoplay still running; an entrance not at its end state; a state change that travels or fades for more than 150ms | Stop it on a still; fade only | machine |
| A11Y-30 | Things that run alone | Anything moving by itself for more than 5 seconds with no visible pause control, or that does not pause on hover, on focus and off screen; a video autoplaying with sound | The pausable-loop contract; `muted` | judgement |
| A11Y-31 | Flashing | More than three flashes in any one second | Remove it | judgement |
| A11Y-32 | Whole without script | Content kept at `opacity: 0` or `visibility: hidden` by a reveal class that only script removes; a headline hidden on load; the page read with JavaScript off | Visible by default | machine |
| A11Y-33 | Zoom not locked | `maximum-scale=1` or `user-scalable=no` in the viewport meta | Remove it; 16px inputs | machine |
| A11Y-34 | Reflow and resize | Sideways scroll or clipped content at 320px; loss of content or function at 200% text | `min-height`, wrapping, restacking | machine |
| A11Y-35 | Text boxes | A fixed `height` with `overflow: hidden` on anything holding text | `min-height`, `height: auto` | machine |
| A11Y-36 | Readable sizes | Text meant to be read under 14px (12px on anything but a legal line); body or input text under 16px | Raise it | machine |
| A11Y-37 | Field labels | An input with no `<label for>` or wrapping `<label>`; a placeholder as the only label | Add a visible label | machine |
| A11Y-38 | Field errors | An error shown by colour or border alone; `aria-invalid` without an `aria-describedby` that resolves; focus not on the first invalid field after a failed submit | Text, the two attributes, the focus move | judgement |
| A11Y-39 | Form behaviour | `disabled={!isValid}` on submit; a paste handler that prevents default; no `autocomplete` on email, name or phone; a field asked for twice | Enable, allow, add, remove | machine |
| A11Y-40 | Images | An `<img>` with no `alt` attribute; a file name or "image" as `alt`; an empty `alt` on a content image | Empty if decorative, else the purpose | machine |
| A11Y-41 | Decoration hidden or named | An `<svg>`, `<canvas>` or piece of CSS art that is neither labelled nor marked `aria-hidden="true"`; a canvas with no `role="img"` and label | Hide it or name it | machine |
| A11Y-42 | Media | Video with speech and no captions; audio with no transcript; media with no controls | Add them | machine |
| A11Y-43 | Live regions | A region mounted together with its text; `aria-live="assertive"` or `role="alert"` on a success; a bare number announced; focus moved to a toast | An empty region first; `role="status"`; a full phrase | machine |
| A11Y-44 | Disabled | `disabled` and `aria-disabled` on one element; a tooltip on a natively disabled control | One or the other; visible text | machine |
| A11Y-45 | Timers | Something needed that disappears by itself; a timed toast under 5 seconds or one that does not pause on hover and focus | Keep it until dismissed | judgement |
| A11Y-46 | Preferences | The page in forced colours, with increased contrast and with reduced transparency: an edge, a state or a ring that disappears | A real border or outline; solid surfaces | judgement |
| A11Y-47 | Evidence | Both walks done; every check not run listed as not verified | Run it or say so | judgement |
| A11Y-48 | State without a status colour | An error, success or warning marked by a raw hex, an arbitrary colour value or a palette class (`text-red-500`, `border-green-600`) in a section; a state with no text beside it | Text and an icon in `foreground`; a status token only where the project defines one | machine |
| A11Y-51 | Split text | GSAP SplitText with `aria: "hidden"` on text meant to be read, or `aria: "none"` with no hidden duplicate; GSAP animations made outside `gsap.matchMedia()` with no reduced-motion path | `aria: "auto"`; the matchMedia condition | machine |
| A11Y-52 | Scrolling stays the visitor's | On a page with a smoother or a pin: a scroll key (Space, the Page keys, Home, End, the arrows) that does not move the page or carry it through the chapter; Tab to a control off screen or inside the chapter that leaves it hidden or under the bar; `preventDefault` on wheel, touch, scroll or those keys outside an open modal; an anchor or the skip link that misses its target or leaves focus behind; find that cannot reach a word in the last section; text left at `opacity: 0` after a fling or a jump past it; a smoother running on touch, or a smoother, pin or scrub below 768px or under reduced motion | Native scrolling for what fails; create them under the media condition; the anchor through the smoother's scroll call, then a focus move; reveals that finish when passed | judgement |

## Other approaches

- **Which standard.** House: WCAG 2.2 AA. Another approach: 2.1 AA, a subset of it; nothing restores the older floor.
- **What "large text" means.** House: 24px, or 18.67px bold. Other approaches: 24, or 18 bold, rounded; 18px and up, or 18px or 14px bold, which read points as pixels and are right only for a tool that reports sizes in points.
- **Target size.** House: 24 by 24 everywhere and 44 by 44 for primary actions on touch, both blocking; buttons 44, fields 48; small links and icon buttons reach 44 on a page by an extended hit area. Other approaches: 44 (touch) and 40 (dense desktop) as working figures that never block, right for dense product UI on a fine pointer; 44 for everything a finger reaches; 44pt and 48dp, which are native units and never the web rule.
- **Gap between small targets.** House: 8px between 24px targets. The criterion's spacing exception needs only that 24px circles do not intersect (a 4px gap between 20px targets): that is the floor in dense product UI.
- **The form of the focus ring.** House: a 2px `ring` outline, 2px offset, instant; an action colour or a focus token maps to `ring`. Other approaches: the browser's own indicator with only `outline-offset: 2px` added, right in a project with no verified ring token; 2 to 4px, wider being right when the direction's strokes are heavy; shadcn's `ring-2 ring-offset-2` or a two-layer `box-shadow` ring, right where the project already ships them, with a transparent outline kept for forced colours.
- **`outline-none` beside a ring.** House: in Tailwind v4 the outline under a shadow ring is `outline-hidden`. Another approach: `focus-visible:outline-none focus-visible:ring-2`, the v3 spelling, which in v4 removes the forced-colours fallback.
- **`currentColor` for the ring.** House: the `ring` token, since `currentColor` may fail against what the ring crosses. Another approach: `outline: 2px solid currentColor; outline-offset: 2px`, right only on a text link whose own colour already holds 3:1 against its ground.
- **AAA criteria.** House: targets, never reported as AA failures. The house ring and the aim of 7:1 on body text meet two of them anyway.
- **How much remains under reduced motion.** House: split by kind. State changes keep a fade of 150ms or less; entrances show their end state; movement stops. Other approaches: gentler, not zero, for everything; the end state at once for everything (`transition: none` on each recipe). Both hold, each for its kind.
- **GSAP's reduced motion.** House: M13 on every page; on a page whose engine is GSAP it is written through `gsap.matchMedia()`, GSAP's own method (G2, G3).
- **A global kill.** House: none; each animation carries its guard. Other approaches: every animation and transition duration forced to 0.01ms with `!important` and every animation cut to one iteration, on all elements; or animations forced near zero while transitions are held at 0.2s, on all elements and pseudo-elements. Right only inside a slide deck ([Slides](slides.md)); on a page it erases the feedback fades and misses scripted motion.
- **Length of the remaining fade.** House: 150ms or less. Another approach: an opacity-only fade at the animation's own timing, or `animation: fade 0.2s ease` and `transition: opacity 200ms ease`, acceptable for a sheet or dialog in a project that already times them so, with the `ease` keyword replaced by the house curve.
- **Opt in or override.** House: opt in (`motion-safe:`, `no-preference`) for decorative and spatial motion, and a `reduce` override where a gentler form replaces it. Other approaches: always opt in; always override under `reduce`. Either passes when nothing is left without a path.
- **The pause control under reduced motion.** House: decoration holds a still and hides its button; a carousel of content starts paused and keeps its controls.
- **Smooth scrolling and the pinned chapter.** House: on by default (X2, X3), the smoother on wheel and trackpad at 768px and wider only, both off under reduced motion, with keys, anchors and find working as they do natively ([Smooth scrolling and the pinned chapter](#smooth-scrolling-and-the-pinned-chapter)). Another approach: native scrolling with no smoother and no scroll-jacking, which carries the least risk to the floor; right at motion 7 or less, in `read` and `operate` modes, and when the brief asks for a plain page.
- **Autoplaying hero video.** House: none below motion 8; above it, muted (`autoplay muted loop playsinline` with a pausable loop), with a pause control past 5 seconds, stopped under reduced motion.
- **Hover gating.** House: `@media (hover: hover)`. Another approach: add `and (pointer: fine)`, right for hover movement (a lift, a zoom), which misfires on coarse pointers that can still hover.
- **The heading outline.** House: always built (one `h1`, no skipped level); at review a skipped level is `fix`, and only missing headings or tags chosen for size block. Other approaches: fail it at a gate; list it as a finish check; treat it as a recommendation that is never high severity.
- **When a skip link is needed.** House: whenever a nav precedes the content; a page whose first focusable element is already its content needs none. The target id is `main`. Other approaches: always; only when repeated chrome or a heavy nav precedes `main`; a target of `top` or `main-content`.
- **Tab order by `tabindex`.** House: never a positive value. Another approach: `tabIndex` for a custom order, right only as 0 or -1.
- **`disabled` and `aria-disabled` together.** House: never both. Another approach: `<button disabled aria-disabled="true">`; no condition makes the pair useful.
- **Contrast of a disabled control.** House: exempt, as WCAG says. Another approach: 3:1, a fair aim when the disabled label is the only explanation on screen.
- **The busy submit button.** House: `aria-disabled="true"` and ignored clicks, so focus is not lost. Another approach: native `disabled` while the request runs, right when focus is moved on purpose, as when the form is replaced by its result.
- **When to validate.** House: on submit, then the failing fields re-check on input. Another approach: on blur once a field has been touched, right for forms of four fields or more.
- **How a field error is announced.** House: `aria-describedby` plus the focus move, with `role="alert"` kept for errors tied to no field. Another approach: `aria-live` or `role="alert"` on every error message, inline ones included, right for a single form-level message; several alerts firing together talk over each other.
- **Error summary.** House: none on a page form of six fields or fewer; focus goes to the first invalid field. Another approach: a focusable summary, focused first when there are several errors, right for long forms in product UI.
- **A field with no visible label.** House: every field has a visible label. Another approach: an `aria-label` on an unlabelled input, right only for a search field beside a visible Search button.
- **Politeness of a live region.** House: polite by default. Another approach: `aria-live="assertive"` for urgent errors, the same thing as `role="alert"`, and only for those.
- **A toast with an action.** House: it stays until dismissed, and a page has no toast at all. Another approach: Undo for 5 to 10 seconds, right when the same action stays reachable somewhere else.
- **Text over a photograph.** House: on a calm area, measured on the pixels. Other approaches: a flat band or the calm dark part, never a scrim or gradient over a photograph; a 40 to 70% scrim on the darkest part. A scrim is right when the direction names that treatment.
- **Which contrast metric.** House: WCAG 2 ratios decide the floor. Another approach: APCA as an alternative (Lc 60, Lc 45), useful as a second reading, above all on dark themes.
- **A brand colour that fails under its label.** House: step the fill within the hue and say so; too pale, an ink button; the brand is never darkened quietly. Other approaches: a darker shade for the action token with the text kept white; dark text, right for a light brand colour whose paired foreground is dark.
- **Status colours.** House: there is none among the fourteen tokens, so an error or a success is text and an icon, and never a hex value in a section. Another approach: `text-destructive`, a red border and state colours at 4.5:1, or an error token, right in a project that defines a status token, with the text and the icon kept.
- **Logos.** House: a supplied mark is exempt and untouched. Another approach: 4.5:1 for a logo's colours, right when a mark is being designed ([Brand and collateral](brand-collateral.md)) or a name is set as text.
- **Two-dimensional content at 320px.** House: a comparison table restacks; code and maps may scroll. Another approach: tables, maps and code all scroll in their own box.
- **ARIA state patterns.** House: a loading control with `aria-busy="true"` described by a hidden "Loading...", a disabled button with a single attribute, and a field with `aria-invalid="true"` whose inline message has no `role="alert"`. Another approach: both disabled attributes, and `role="alert"` on each inline message.
- **Reading level.** House: an eighth-grade level as a default aim, decided in [Copy](copy.md); the criterion behind it is AAA.
