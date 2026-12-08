# Motion recipes

> Working code for the motions a page uses, in CSS first and in Motion (`motion/react`) where CSS cannot do the job and the work is component state: entrances, staggers, reveals, exits, hover and press, accordion, tabs, menus, dialogs and sheets, tooltips, text and image reveals, count-up, marquee, skeletons, icon swap, line draw, view transitions, scroll-driven CSS and `@starting-style`. Read it at the build step, after [Motion](motion.md) has settled whether something moves and how much: that module owns the budget, the dial thresholds and the reasons, and this one owns the code. Every new page carries GSAP and Motion (HOUSE.md D5): what is tied to the scroll or to time is written in GSAP as [GSAP](motion-gsap.md) teaches; component state and interaction (menus, dialogs and sheets, tabs, accordions, press, swaps, exits) take the Motion code here; the CSS here holds on every page. It leaves hover and press rules to [Interaction](interaction.md), component anatomy and states to [Components](components.md), ARIA and keyboard to [Accessibility](accessibility.md), cost to [Performance](performance.md), pinned stories, parallax, smooth scrolling and WebGL to [Scroll and 3D](scroll-3d.md), GSAP, the engine for the scroll and time, to [GSAP](motion-gsap.md), film to [Film](video.md) and the product's own motion components to [Kit](kit.md).

Every code block below was run in Chromium 157 or type-checked against `motion` 13.2 and React 19.2 when this module was written (November 2026), and the Tailwind classes were compiled with Tailwind 4.3.

## Contents

- [Essentials](#essentials)
- [Before the recipes](#before-the-recipes): the tool, shared values, what may animate, nothing hidden at rest, reduced motion, `motion` in practice
- [Entrance on load](#entrance-on-load) · [Staggered group](#staggered-group) · [Reveal once on scroll](#reveal-once-on-scroll)
- [Enter and exit](#enter-and-exit) · [`@starting-style`](#starting-style)
- [Hover and press](#hover-and-press) · [Accordion and height](#accordion-and-height) · [Tabs indicator](#tabs-indicator)
- [Menu and dropdown](#menu-and-dropdown) · [Dialog and sheet](#dialog-and-sheet) · [Tooltip](#tooltip)
- [Text reveals](#text-reveals) · [Image reveal with `clip-path`](#image-reveal-with-clip-path) · [Count-up](#count-up)
- [Marquee](#marquee) · [Skeleton, shimmer and spinner](#skeleton-shimmer-and-spinner) · [Icon swap](#icon-swap) · [Line draw](#line-draw)
- [View transitions](#view-transitions) · [Scroll-driven CSS](#scroll-driven-css) · [A typed custom property](#a-typed-custom-property) · [Scripted motion without a library](#scripted-motion-without-a-library) · [Pointer follow](#pointer-follow)
- [For product UI](#for-product-ui)
- [Checks](#checks) · [Other approaches](#other-approaches)

## Essentials

1. **Take the cheapest tool that does the job.** A CSS transition for state, `@starting-style` for something appearing, CSS keyframes for a run-once sequence; scripted motion in GSAP for scroll and time ([GSAP](motion-gsap.md)), in Motion for component state (D5). CSS runs on the compositor while the page loads; a library does not.
2. **Two curves and `linear`.** `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` enters, opens, responds and exits; `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` travels on screen; `linear` is for loops, progress and scroll-linked motion. Never `ease-in`, never the bare `ease` keyword. A Tailwind `transition-*` class with no easing class runs `cubic-bezier(0.4, 0, 0.2, 1)`.
3. **Durations by kind.** Press 100ms in and 150 out; hover and colour 150; menu, tooltip, switch, disclosure and tab 200; dialog, sheet and layout 300; entrance and reveal 500; one focal moment 700. An exit takes 60 to 70% of its enter, on the same curve, over half the distance.
4. **Move `transform` and `opacity`.** Colour, `clip-path`, one shadow step and a blur of 8px or less are allowed when bounded. Never `width`, `height`, `top`, `left`, `margin`, `padding`, `transition: all` or `backdrop-filter`. Name every property.
5. **Nothing is hidden at rest.** A hidden state lives in a `from` keyframe with `animation-fill-mode: both`, in `@starting-style`, or under an attribute the script itself sets. `motion`'s `initial={{ opacity: 0 }}` is written into the server's HTML, so it is for elements that mount later, never for content present at load.
6. **Each recipe carries its reduced-motion form.** State changes keep a fade of 150ms or less; entrances and reveals show their end state at once; loops, parallax and scroll-linked motion stop on a still. Movement goes inside `@media (prefers-reduced-motion: no-preference)`.
7. **The hero enters once:** headline, sub-line, action, visual, 500ms each, 80ms apart, 1.1s in all at most, rising 12px; in CSS here, as one timeline over a CSS start state on a GSAP page. The picture never starts at opacity 0; it settles by scale. Nothing below the hero moves on load.
8. **Stagger 40ms, six items at most, 300ms of delay in all;** later items arrive with the sixth. Never a parent entrance plus staggered children.
9. **One scroll reveal a page:** fade and 12px rise, 500ms, once, when a fifth is visible, on a section's visual or group. Arm it only for what is still below the fold; observe the frame, never the clipped element.
10. **Interactive state uses transitions, never keyframes.** An interrupted transition turns round where it is; an interrupted keyframe animation restarts. In `motion`, a state swap wrapped in `AnimatePresence` takes `initial={false}`, and anything leaving a flow takes `mode="popLayout"`.
11. **Hover inside `(hover: hover)`, one signal each:** links colour or underline, buttons a fill step, linked cards a 1.03 picture zoom inside the frame or a 2px lift on an inner wrapper. Press scales to 0.97. Never move the hovered element.
12. **Height opens through grid rows:** native `details` with `grid-template-rows: 0fr` to `1fr`, 200ms. Never `height: auto` or a `max-height` trick; padding goes on a child inside the clipped element.
13. **Surfaces grow from where they came from.** Menus and tooltips scale from 0.96 with `transform-origin` at the trigger; a dialog stays centred. Nothing starts at `scale(0)`.
14. **A loop has to earn its place:** motion 8 or more on a tech kind, `linear`, a cycle of 8s or longer, paused off screen, a visible pause control past 5 seconds, a still row under reduced motion.
15. **Scroll-driven CSS sits inside `@supports (animation-timeline: view())` and the no-preference query,** with `animation-timeline` declared after the `animation` shorthand, `linear` easing and the finished layout as the base style. Motion 6 and up, once a page; ScrollTrigger on a GSAP page.
16. **A count-up keeps its final figure in the HTML,** runs once on a supplied figure at motion 6 and up, and reserves its width.

## Before the recipes

### Choose the tool

Walk down and stop at the first row that fits. CSS and `@property` come first, for state and for whatever CSS can say alone. Scripted motion takes two engines on every new page, each for its work: GSAP for timelines, scroll-scrubbed and pinned sequences, smooth scrolling, split text, SVG morphing and drawing, and layout transitions; Motion for component state, presence, gestures and springs ([HOUSE.md](../HOUSE.md) section 7, D5, G2 and G3).

| Need | Tool |
|---|---|
| Hover, press, colour, any state toggled by a class or attribute | CSS transition |
| An element appearing when it is inserted or shown, with no script | `@starting-style` |
| A run-once sequence that must stay smooth while the page is busy loading (the hero, on a page with no scripted engine or whose engine is `motion`) | CSS keyframes |
| A value CSS cannot interpolate by itself (a gradient stop, an angle) | `@property` plus a transition |
| Scripted control with CSS performance and no dependency | The Web Animations API, `element.animate()` |
| The hero entrance as one timeline; the reveal family, the scrubbed effect and the pinned chapter; smooth scrolling; a sequence of more than about six coordinated tweens, or one that needs labels; split text that re-splits; morphing; stroke drawing across many paths; FLIP across the layout | GSAP, the default scripted engine: [GSAP](motion-gsap.md). On its page it also does whatever `motion` would have done |
| The exit of an unmounting React element, layout change, shared layout, drag, springs, scroll values, on a page that needs none of the row above (a single component, product UI, a project already built on `motion`) | `motion` |

Do not add a dependency for a fade. If the task is really a component (a dialog, a drawer, a menu, a toast), use the kit's primitive or the project's: hand-rolling one loses focus handling long before the animation matters ([Components](components.md)).

### Shared values

The recipes write the two house curves as `var(--ease-out)` and `var(--ease-in-out)`. Tailwind v4 uses the same names for its `ease-out` and `ease-in-out` utilities, so defining them once makes both spellings agree.

```css
@theme {
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
}
```

`--ease-out` is for arriving, opening, answering a press and leaving; `--ease-in-out` is for moving from one place on screen to another.

Inside the product the generated theme carries them and a section never writes `@theme` ([Kit](kit.md)). In a project whose other pages must not change, declare the two variables on the page's root element instead ([Web stack](stack-web.md)). In an existing project that already has motion tokens, use and extend those; a second, parallel set is a defect.

In GSAP the same curves are the eases [GSAP](motion-gsap.md#easing) maps to them. In `motion`, each snippet declares what it uses, so it stays self-contained:

```ts
// arriving, opening, answering a press, leaving
const EASE_OUT = [0.22, 1, 0.36, 1] as const;
// moving from one place on screen to another
const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
```

| Kind | Enter | Exit | Range | Tailwind |
|---|---|---|---|---|
| Press | 100ms in | 150ms out | 90 to 150 | `duration-100`, `duration-150` |
| Hover, colour | 150ms | 150ms | 120 to 180 | `duration-150` |
| Menu, tooltip, switch, disclosure, tab | 200ms | 130ms; symmetric pairs 200 | 160 to 250 | `duration-200`, `duration-130` |
| Dialog, sheet, layout change | 300ms | 200ms | 250 to 400 | `duration-300`, `duration-200` |
| Entrance, reveal | 500ms | n/a | 400 to 600 | `duration-500` |
| One focal moment | 700ms | n/a | 600 to 1000 | `duration-700` |

- **Easing by job.** Entering or exiting: `ease-out`. Moving or morphing on screen: `ease-in-out`. Hover and colour: `ease-out`. Constant motion (a marquee, a progress bar, anything scrubbed): `linear`. When unsure: `ease-out`.
- **Never `ease-in` on interface motion.** It starts slowly, which delays exactly the moment the visitor is watching; a 300ms `ease-in` dropdown feels slower than a 300ms `ease-out` one.
- **Do not invent a curve.** The keyword curves are too soft to look intended, and a bezier tuned by eye is seldom better than a tested one. When a project needs another curve, take a stronger version of a standard easing from a published easing set and store it as a token named in the project's own pattern.
- **Anything a visitor triggers repeatedly** (the nav, tabs, a switch, a disclosure) takes 200ms or less with no stagger. The longer durations are for things seen once ([Motion](motion.md)).
- **Tailwind's defaults are not the house's.** A `transition-*` class alone means 150ms on `cubic-bezier(0.4, 0, 0.2, 1)`; always add `ease-out` or `ease-in-out` and a `duration-*`. Any whole number works (`duration-130`, `delay-80`, `scale-97`), so no bracket value is needed for a house number.

### What a recipe may animate

| Class | Properties | Note |
|---|---|---|
| Always | `transform` and its separate forms `translate`, `scale`, `rotate`; `opacity` | They skip layout and paint and run on the GPU |
| Bounded | Colour properties on hover; `clip-path` for wipes; one `box-shadow` step; `filter: blur()` of 8px or less during an entrance; a mask; `grid-template-rows` for height | Fair when they stay smooth on that element alone. Keep any animated blur under 20px: heavy blur is costly, in Safari most of all |
| Inside the page's one moment | `clip-path` for a wipe; `filter` for a picture coming into focus; text colour for words that light up one by one; on tech kinds only, `background-position` for a picture seen moving through the letters | Each named in the plan |
| Never | `width`, `height`, `top`, `left`, `margin`, `padding`, `transition: all`, `backdrop-filter` | They run layout on the CPU every frame and stutter on weak devices |

- **Name the properties.** `transition-colors`, `transition-[transform,opacity]`, `transition-property: scale, opacity`. A catch-all lets unrelated style changes ride along.
- **The one guard for margin and padding:** a morph whose outer height does not change, such as a nav that tightens on scroll.
- **Never from `scale(0)`.** A real object does not grow out of a point. Start at 0.9 or more together with `opacity: 0`, so the shape is already there as it fades in. Starts between 0.9 and 0.97 all work, 0.95 being common; the house start is 0.96.
- **A percentage inside `translate()` measures the element itself.** `translateY(100%)` shifts it down by exactly its own height, however tall its content makes it: that is how a toast waits just below the screen and a drawer waits off its edge. Use percentages, not pixels, for anything that travels its own length.
- **`scale()` scales the children too,** which is why a pressed button reads as one physical thing.
- **`transform-origin` is the anchor every transform runs from.** It defaults to the centre; set it to where the trigger is. A dialog is exempt: it is not anchored to anything.
- **Tailwind v4 writes `scale-*`, `rotate-*` and `translate-*` to the separate properties,** so `transition-transform` covers them, and a mixed list needs `transition-[opacity,scale]` ([Web stack](stack-web.md)).

### Nothing hidden at rest

A page must be whole when a script fails, when JavaScript is off and before hydration. Three shapes are safe:

1. **Hide only under something the script itself sets.** The reveal recipes arm an element with `data-reveal="armed"` from the same code that later shows it, so a script that never runs hides nothing. A second form: an inline script in the head adds a `js` class to `<html>`, and the hiding rule is written under it (`.js .reveal { opacity: 0 }`).
2. **A CSS animation whose hidden state lives in the `from` keyframe,** with `animation-fill-mode: both`. An animation that never runs leaves the element visible, and reduced motion removes it.
3. **`@starting-style`.**

Never put `opacity: 0` or `visibility: hidden` in a base rule that only a script or an animation undoes. In React this includes `motion`: `initial={{ opacity: 0 }}` is server-rendered as an inline style and stays until hydration. Use it for what mounts later on the client (a panel, a menu, a list that changes), and CSS for what is in the page from the start.

### Reduced motion

| Kind | Under `prefers-reduced-motion: reduce` |
|---|---|
| State change (a menu, a dialog, a panel, an icon swap, a tab) | A fade of 150ms or less; no movement, scale or blur |
| Entrance, stagger, reveal, text and image reveals | The end state at once |
| Loop, marquee, parallax, scroll-linked motion, autoplay | Off, on a still |
| Loader | Stays; it is information |
| Press | A deeper tone in place of the scale |

- **CSS:** state the fade for everyone and add movement inside the no-preference query. Tailwind: `motion-safe:` on movement, scale and blur utilities, `motion-reduce:` to undo.

```css
/* Everyone: a short fade. */
.drawer-body { transition: opacity 150ms var(--ease-out); }

/* Only visitors who have not asked for less motion get the travel. */
@media (prefers-reduced-motion: no-preference) {
  .drawer-body {
    transition-duration: 300ms;
    transition-property: opacity, filter, scale, translate;
  }
}
```

- **GSAP:** create every movement, pin, scrub and the smoother inside `gsap.matchMedia()` under `(prefers-reduced-motion: no-preference)`. Under `reduce` none of it is created, so each element stands at its end state and the page scrolls natively ([GSAP](motion-gsap.md#breakpoints-and-reduced-motion-gsapmatchmedia)).
- **`motion`:** wrap the page once. It turns off transform and layout animation under the preference and keeps opacity. Blur still runs, so a recipe that animates `filter` branches on `useReducedMotion()`.

```tsx
"use client";
import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
```

- **No global kill.** A blanket rule such as `* { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important }`, which some generated motion files include, also removes the fades and the loader a visitor still needs. Each recipe below carries its own form.

### `motion` in practice

These notes hold where `motion` is the page's engine: a single component, product UI, a project already built on it. The recipes below that use `motion` are right there. On a default page the engine is GSAP, and the same effects are written in GSAP as [GSAP](motion-gsap.md) teaches; the CSS recipes stay CSS on every page.

- Import from `"motion/react"` (inside the product, from the kit: [Kit](kit.md)). A component that uses it is a client component.
- **What runs off the main thread.** On HTML elements, `motion` hands its `x`, `y`, `scale` and `rotate` shorthands to the compositor from version 14.2; older versions step them on `requestAnimationFrame`, and they stutter whenever the page is busy. Look at the installed version first: before 14.2, animate the full `transform` string instead (for example `animate={{ transform: "translateY(-8px)" }}`), which every version accelerates. These stay on the main thread in any version: `layout` and `layoutId`; anything with `onUpdate` or `transformTemplate`; inertia; and any value a motion value feeds frame by frame, as in drag or `useTransform`.
- **So predetermined motion goes to CSS.** A tab indicator built on shared layout dropped frames during page loads in a large dashboard until it was rewritten as a CSS transition.
- **`initial={false}`** on `AnimatePresence` is for anything that already shows its default state when the page loads: toggles, tabs, segmented controls and swapped icons. Around a first-time entrance it skips that entrance, so check on a full refresh before adding it.
- **A missing `key`** is the first thing to check when an exit does not play.

## Entrance on load

**Use when** the hero arrives: once, on load, at motion 4 and up. One entrance per container; nothing below the hero.

This is the CSS form, for a page with no scripted engine or whose engine is `motion`. On a GSAP page, the default, the same values run as one timeline, the headline split by SplitText, the blocks hidden only under a class an inline head script sets (with a head timer that lifts it at 700ms) and brought in with `autoAlpha` ([Motion](motion.md#the-hero-entrance), [GSAP](motion-gsap.md#timelines)).

```css
/* The resting styles are the finished hero; only the first frame hides. */
@keyframes rise-in {
  from { transform: translateY(12px); opacity: 0; }
}
@keyframes settle-in {
  from { scale: 1.05; }
}
@media (prefers-reduced-motion: no-preference) {
  .hero-block {
    animation: rise-in 500ms var(--ease-out) both;
    animation-delay: calc(var(--i, 0) * 80ms);
  }
  .hero-picture {
    animation: settle-in 500ms var(--ease-out) 240ms both;
  }
}
```

```tsx
import type { CSSProperties, ReactNode } from "react";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

type HeroContent = { headline: string; lede: string; action: { label: string; href: string } };

export function Hero({ content, visual }: { content: HeroContent; visual: ReactNode }) {
  return (
    <section className="bg-background text-foreground">
      <h1 className="hero-block text-balance" style={at(0)}>{content.headline}</h1>
      <p className="hero-block text-muted-foreground" style={at(1)}>{content.lede}</p>
      <a className="hero-block" style={at(2)} href={content.action.href}>{content.action.label}</a>
      <figure className="overflow-hidden rounded-xl">
        <div className="hero-picture">{visual}</div>
      </figure>
    </section>
  );
}
```

- **Values.** Four blocks, 500ms each, 80ms apart (60 to 120), done in 740ms and never past 1.1s. Rise 12px (8 to 16; 24 at motion 8 to 10). An optional `filter: blur(4px)` in the `from` keyframe, 8px at most. A photograph settles inside its frame from `scale: 1.05`; a framed product window from 0.98.
- **Why it is written this way.** `both` is required: `backwards` holds the first keyframe during the delay, so a later block does not flash its final state, and `forwards` keeps the end. Leaving out `to` makes the keyframe animate to the element's own styles. The hidden state is in the keyframe, so the hero stands if the animation never runs. No script is involved, so it plays before hydration.
- **Reduced motion.** No animation: the hero stands as written.
- **Mistakes.** Starting the picture at `opacity: 0`: it is usually the largest paint on the page, and hiding it delays the page's main content. A loader, a replay on scroll, a typed or scrambled headline. Using `motion` here, which hides the hero until hydration. On a GSAP page, a `from()` with no CSS start state, which shows the finished hero and then snaps it away. A second entrance on the section below.

## Staggered group

**Use when** like items appear together and the order carries meaning: a list seen occasionally, never one scrolled past all day, and never a routine interaction.

```css
@media (prefers-reduced-motion: no-preference) {
  .in-turn > * {
    animation: rise-in 500ms var(--ease-out) both;
    /* items 7 and later start with item 6 */
    animation-delay: calc(min(var(--i, 0), 5) * 40ms);
  }
}
```

Each child carries its index in `--i`; `min()` gives the seventh item and every later one the sixth item's delay, so the group never takes longer than 200ms to start. It reuses the `rise-in` keyframes above.

In `motion`, where it is the engine, for a group that mounts on the client (on a GSAP page a tween's `stagger` does the same: [GSAP](motion-gsap.md#stagger)):

```tsx
"use client";
import { motion, useReducedMotion, type Variants } from "motion/react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const STEP = 0.04; // seconds between items
const LAST_DELAYED = 5; // the sixth item; later ones start with it

const row: Variants = {
  before: { y: 12, opacity: 0 },
  after: (index: number) => ({
    y: 0,
    opacity: 1,
    transition: { ease: EASE_OUT, duration: 0.5, delay: STEP * Math.min(index, LAST_DELAYED) },
  }),
};

export function Results({ rows }: { rows: { id: string; label: string }[] }) {
  const calm = useReducedMotion();
  return (
    <ul>
      {rows.map((r, index) => (
        <motion.li key={r.id} variants={row} custom={index} animate="after" initial={calm ? false : "before"}>
          {r.label}
        </motion.li>
      ))}
    </ul>
  );
}
```

- **Values.** 40ms between items (30 to 60), six delayed items at most, 300ms of delay in all. A longer step feels slow and a shorter one reads as simultaneous.
- **Roles, when the group is not uniform.** Give each role its own distance and duration and let the stagger decide only when each starts: the lead travels 12px over 0.5s, support 6px over 0.4s, decoration fades only, over 0.3s. With a parent variant, `delayChildren: stagger(0.04)` sets the step (older `motion` versions call it `staggerChildren`); `stagger(0.05, { from: "center" })` radiates from the middle, and a numeric index radiates from the item the visitor touched.
- **Never block interaction** while a stagger plays; it is decoration.
- **Reduced motion.** The end state at once, in both forms: the CSS never runs, and `initial={false}` renders the items where they finish.
- **Mistakes.** A parent that fades in while its children stagger. A uniform stagger down a long list, where item 20 waits twenty steps. Staggering the nav or a tab change. Replaying on every visit to a view the visitor uses daily.

## Reveal once on scroll

**Use when** the page's one reveal family shows a section's visual or group as it arrives: motion 6 and up, three sections at most ([Motion](motion.md)).

```css
/* Hidden only once the script has armed it. */
.reveal[data-reveal="armed"] { transform: translateY(12px); opacity: 0; }
.reveal[data-reveal="in"] {
  transition-property: transform, opacity;
  transition-duration: 500ms;
  transition-timing-function: var(--ease-out);
}
```

```tsx
"use client";
import { useEffect, useRef } from "react";

export function useRevealOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight) return; // already on screen: leave it alone
    el.dataset.reveal = "armed";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "in";
        io.disconnect();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}
```

Use it as `const ref = useRevealOnce<HTMLDivElement>()` and `<div ref={ref} className="reveal">`. On a page without React the same lines run as one script at the end of `body`. The same hook drives the statement and the image wipe further down; only the CSS differs. On a GSAP page, the default, the same reveal is ScrollTrigger (`start: "20% bottom"`, `once: true`, `ScrollTrigger.batch()` for a group) with the same values and the same rule that only what is still below the fold is armed ([GSAP](motion-gsap.md#scrolltrigger)).

- **Values.** Fade and 12px rise, 500ms, once, when a fifth of the element is visible (`threshold: 0.2`).
- **Why it is safe.** The element is hidden only by the code that will show it, and only if it is still below the fold, so nothing flashes and nothing depends on a script that failed.
- **Reduced motion.** Never armed; the content is simply there.
- **Mistakes.** Revealing card by card, or every section. Observing an element taller than five screens with a ratio threshold, which can never be met: observe the visual or group, or use `rootMargin: "0px 0px -20% 0px"` with no threshold. A scroll listener in place of the observer. Reversing the reveal when the visitor scrolls back. `whileInView` with a hidden `initial` on server-rendered content: it is the short form in `motion` (`viewport={{ once: true, amount: 0.2 }}`), but its hidden state is in the HTML before any script runs.

## Enter and exit

**Use when** something appears or leaves in answer to the visitor: a panel, a result, a notice.

CSS, for an element toggled with the `hidden` attribute. It needs no script beyond the toggle:

```css
.note {
  transition-property: opacity, translate, display;
  transition-duration: 300ms;
  transition-timing-function: var(--ease-out);
  transition-behavior: allow-discrete;
}
.note[hidden] {
  display: none;
  opacity: 0;
  translate: 0 6px;
  transition-duration: 200ms;
}
@starting-style {
  .note:not([hidden]) {
    opacity: 0;
    translate: 0 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .note,
  .note[hidden] {
    translate: none;
    transition-duration: 150ms;
  }
  @starting-style {
    .note:not([hidden]) { translate: none; }
  }
}
```

The state being entered sets the duration: showing takes the 300ms on `.note`, hiding takes the 200ms on `.note[hidden]`, and `display` flips only when the fade has finished.

In `motion`, where it is the engine, for an element React mounts and unmounts (on a GSAP page the CSS form above serves an element that leaves, and a list that reflows uses Flip: [GSAP](motion-gsap.md#flip)):

```tsx
"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function Panel({ open, children }: { open: boolean; children: ReactNode }) {
  const calm = useReducedMotion();
  // Under reduced motion only the fade is left, at 150ms both ways.
  const shown = { y: 0, opacity: 1, transition: { ease: EASE_OUT, duration: calm ? 0.15 : 0.3 } };
  const before = calm ? { opacity: 0 } : { y: 12, opacity: 0 };
  const after = calm
    ? { opacity: 0, transition: { duration: 0.15 } }
    : { y: 6, opacity: 0, transition: { ease: EASE_OUT, duration: 0.2 } };
  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div key="panel" initial={before} animate={shown} exit={after}>
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
```

When an item leaves a row or a list, it must stop taking space at the moment of removal, so its siblings close the gap while it fades and not after:

```tsx
"use client";
import { AnimatePresence, motion } from "motion/react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const LEAVE = { scale: 0.96, opacity: 0 };

type Filter = { id: string; label: string };

export function ActiveFilters({ filters, onRemove }: { filters: Filter[]; onRemove: (id: string) => void }) {
  const chip = (f: Filter) => (
    <motion.li layout key={f.id} exit={LEAVE} transition={{ ease: EASE_OUT, duration: 0.2 }}>
      <button type="button" onClick={() => onRemove(f.id)}>{f.label}</button>
    </motion.li>
  );
  // popLayout takes a leaving chip out of the flow at once, so the rest close up while it fades.
  return (
    <ul className="flex flex-wrap gap-2 relative">
      {/* the ul is the positioned parent popLayout needs */}
      <AnimatePresence initial={false} mode="popLayout">
        {filters.map(chip)}
      </AnimatePresence>
    </ul>
  );
}
```

- **Values.** Enter 300ms over 12px; exit 200ms over 6px, back along the path it came in by, never delayed. A symmetric pair (a tab, a switch, a disclosure) uses one duration both ways.
- **The three presence modes.** `sync`, the default, keeps the old and new in the layout together until the exit ends, which stacks them. `popLayout` lifts the exiting element out of the flow at once: use it for removal and for swapping views in one container, where the old fades while the new arrives. `wait` finishes the exit first: the safe choice when a container changes width and height between dense views. Without a library, read the element's offset, set `position: absolute` at that `top` and `left` (the parent needs `position: relative`), then fade it.
- **Travel the whole way out only when where it goes tells the visitor something,** such as a card going back to its list or a drawer returning to its edge: `exit={{ x: "-100%", opacity: 0, transition: { ease: EASE_OUT, duration: 0.2 } }}`. Any other exit stays small, and an exit that tells nothing is no exit: the element is simply removed.
- **Mistakes.** A dramatic exit that steals attention, such as `translateY(-100%) scale(0.5)` with `transition: all 400ms`. An exit longer than its entrance. An exit that waits. Leaving out `initial={false}`, so the default state animates in on page load.

## `@starting-style`

**Use when** an element should animate in as it is inserted, or as it comes out of `display: none` (a popover, a dialog), with no script and no `mounted` flag.

On insertion, the two lines are enough; in Tailwind v4 the `starting:` variant writes them:

```tsx
import type { ReactNode } from "react";

export function Notice({ children }: { children: ReactNode }) {
  return (
    <p className="transition-[opacity,translate] duration-300 ease-out starting:opacity-0 motion-safe:starting:translate-y-3 motion-reduce:duration-150">
      {children}
    </p>
  );
}
```

An element coming out of `display: none` has no earlier computed style, so a transition has nothing to start from. `@starting-style` gives it one; `transition-behavior: allow-discrete` lets `display` (and `overlay`) wait until the fade-out has run:

```css
/* closed: also the style the close transitions to, in 130ms */
[popover] {
  transition: opacity 130ms var(--ease-out), display 130ms allow-discrete, overlay 130ms allow-discrete;
  opacity: 0;
}
/* open: 150ms on the way in, starting from the nested style */
[popover]:popover-open {
  transition-duration: 150ms;
  opacity: 1;
  @starting-style { opacity: 0; }
}
```

- **The open state's duration applies on the way in, the closed state's on the way out.** That is how one rule set gives a slower open and a faster close.
- **Support.** `@starting-style` and discrete `display` transitions are Baseline 2024. `overlay` is Chromium only. A browser without them shows and hides at once, which is an acceptable fallback.
- **Where it is not available,** the older pattern still works everywhere: `useEffect(() => { setMounted(true) }, [])` and a `data-mounted` attribute the transition keys on.
- **Mistake.** Nesting matters: inside a rule, `@starting-style { opacity: 0 }` refers to that rule's element; on its own it needs a selector. Forgetting `display` in `transition-property`, so the close has nothing to wait for.

## Hover and press

**Use when** a control answers the pointer. One hover signal per element; [Interaction](interaction.md) decides which.

```css
.btn {
  background-color: var(--color-primary);
  color: var(--color-primary-foreground);
  transition: background-color 150ms var(--ease-out), scale 150ms var(--ease-out);
}
.btn:not(:disabled):active {
  scale: 0.97;
  transition-duration: 150ms, 100ms;
}
@media (hover: hover) {
  /* one fill step toward the text colour */
  .btn:not(:disabled):hover { background-color: color-mix(in oklab, var(--color-primary) 90%, var(--color-foreground)); }
}
/* Reduced motion: the press deepens the fill instead of scaling. */
@media (prefers-reduced-motion: reduce) {
  .btn:not(:disabled):active {
    background-color: color-mix(in oklab, var(--color-primary) 80%, var(--color-foreground));
    scale: 1;
  }
}
```

The same button in Tailwind, where `hover:` is already wrapped in `(hover: hover)`:

```tsx
import type { ReactNode } from "react";

export function PressButton({ children, disabled }: { children: ReactNode; disabled?: boolean }) {
  return (
    <button
      disabled={disabled}
      className="rounded-md bg-primary px-6 py-3 text-primary-foreground transition-[background-color,scale] duration-150 ease-out hover:bg-primary/90 enabled:active:scale-97 enabled:active:duration-100 motion-reduce:enabled:active:scale-100 motion-reduce:enabled:active:bg-primary/80 disabled:opacity-50"
    >
      {children}
    </button>
  );
}
```

Links and linked cards:

```css
.link {
  text-decoration-line: underline;
  text-underline-offset: 0.2em;
  text-decoration-color: color-mix(in oklab, currentColor 30%, transparent);
  transition: text-decoration-color 150ms var(--ease-out);
}
.nav-link { position: relative; }
.nav-link::after {
  content: "";
  position: absolute;
  inset-inline: 0;
  bottom: -4px;
  height: 1px;
  background-color: currentColor;
  scale: 0 1;
  transform-origin: left;
  transition: scale 150ms var(--ease-out);
}
.nav-link:focus-visible::after { scale: 1 1; }
.card-media { overflow: hidden; }
.card-media > * { transition: scale 500ms var(--ease-out); }
.card-surface { transition: translate 150ms var(--ease-out); }

@media (hover: hover) {
  .link:hover { text-decoration-color: currentColor; }
  .nav-link:hover::after { scale: 1 1; }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .card:hover .card-media > * { scale: 1.03; }
  .card:hover .card-surface { translate: 0 -2px; }
}
@media (prefers-reduced-motion: reduce) {
  .nav-link::after { transition: none; }
}
```

- **Values.** Press `scale: 0.97` (0.96 to 0.98; 0.98 on a full-width button; never under 0.95), 100ms in, 150ms out. Hover and colour 150ms. Picture zoom 1.03 over 500ms inside a frame with `overflow: hidden`. Lift 2px, on an inner wrapper.
- **`:active` needs no hover gate:** it is a real press on touch. `:hover` does: on touch it latches after a tap and reads as a stuck state. Tailwind v4's `hover:` and `group-hover:` are gated already.
- **Of a real underline, only the colour can be animated dependably.** Moving it in any other way takes a separate element, as the nav link's drawn line does; that line only works on a link that stays on one row.
- **Anything with a hover state transitions into it** (`hover:bg-muted transition-colors` plus the curve and a duration). An instant jump looks broken and a long change looks like lag: on a control, stay between `duration-150` and `duration-300`; a second-long change on a control is never right.
- **Reduced motion.** Colour still changes; a press shows as a deeper tone; the underline appears without travelling; nothing zooms or lifts.
- **Mistakes.** `transition-all`. `hover:scale` on a card, or anything that moves more than a few pixels: the card's edge slides out from under a pointer near it and the hover flickers, so keep the hit area still and move a child. A bounce on hover. The same lift on every card. A 500ms entrance animation replayed on every row hover. A disabled button that still scales.

## Accordion and height

**Use when** a FAQ has more than six questions, or a region must fold. Six or fewer stay open ([Sections](sections.md)).

Native `details` works without script. Where the browser supports `::details-content`, it opens through grid rows; elsewhere it opens at once:

```html
<details class="faq" name="faq">
  <summary>
    Do you offer refunds?
    <svg class="faq-chevron" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" />
    </svg>
  </summary>
  <div class="faq-panel">
    <p class="faq-answer">Yes, within 14 days of any payment</p>
  </div><!-- the clipped track -->
</details>
```

```css
.faq summary { list-style: none; }
.faq summary::-webkit-details-marker { display: none; }
.faq-chevron { transition: rotate 200ms var(--ease-out); }
.faq[open] .faq-chevron { rotate: 180deg; }
.faq-answer { padding-block: 0 16px; }

@supports selector(::details-content) {
  @media (prefers-reduced-motion: no-preference) {
    /* content-visibility waits for the close to finish before hiding */
    .faq::details-content {
      transition: content-visibility 200ms allow-discrete, grid-template-rows 200ms var(--ease-out);
      grid-template-rows: 0fr;
      display: grid;
    }
    .faq[open]::details-content { grid-template-rows: 1fr; }
    .faq-panel {
      min-height: 0;
      overflow: hidden;
    }
  }
}
@media (prefers-reduced-motion: reduce) {
  .faq-chevron { transition: none; }
}
```

A shared `name` makes the group exclusive: opening one closes the other, and both animate. Leave it out to let several stay open.

A hand-built disclosure, for a region that is not a `details`:

```css
.disclosure-panel {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 200ms var(--ease-out), visibility 0s 200ms;
}
.disclosure-panel[data-open] {
  grid-template-rows: 1fr;
  visibility: visible;
  transition-delay: 0s;
}
.disclosure-panel > div {
  min-height: 0;
  overflow: hidden;
}
@media (prefers-reduced-motion: reduce) {
  .disclosure-panel { transition: none; }
}
```

```tsx
"use client";
import { useState, type ReactNode } from "react";

export function Disclosure({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((was) => !was);
  const track = <div>{children}</div>;
  return (
    <section>
      <button type="button" onClick={toggle} aria-controls={id} aria-expanded={open}>
        {label}
      </button>
      {/* the inner div is the clipped track; padding belongs inside it */}
      <div className="disclosure-panel" id={id} data-open={open ? "" : undefined}>
        {track}
      </div>
    </section>
  );
}
```

- **Values.** 200ms, `ease-out`, the same both ways; the chevron turns 180 degrees on the same clock. No stagger.
- **Why grid rows.** A row can go from `0fr` to `1fr` without the browser knowing the content's height, so nothing is measured and nothing animates to `auto`. It still costs layout on every frame, which is the reason to keep it short.
- **The delayed `visibility`** takes the closed panel's links out of the tab order and away from assistive technology once it has finished closing; a `details` does that by itself.
- **Reduced motion.** Opens and closes at once.
- **Mistakes.** `height: auto`, or `max-height: 999px`, whose easing runs over a distance that is not there. Padding or a border on the element that has `overflow: hidden`, which leaves a strip showing when closed: put it on a child. A hand-built accordion on a marketing page whose answers cannot be reached without script. A duration over 200ms.

## Tabs indicator

**Use when** a software page tours a product through tabs: click-only, never timed ([Sections](sections.md)).

One indicator moves by `translate` and `scale`, never `width` or `left`. It is 1px wide and scaled to the tab's width, so nothing lays out:

```css
.tabs-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 1px;
  height: 2px;
  background-color: var(--color-foreground);
  transform-origin: left;
  transition: translate 200ms var(--ease-in-out), scale 200ms var(--ease-in-out);
}
@media (prefers-reduced-motion: reduce) {
  .tabs-bar { transition: none; }
}
```

```tsx
"use client";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

type Tab = { id: string; label: string; panel: ReactNode };

export function Tabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].id);
  const list = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const placed = useRef(false);

  useLayoutEffect(() => {
    const place = (animated: boolean) => {
      const tab = list.current?.querySelector<HTMLElement>('[aria-selected="true"]');
      if (!tab || !bar.current) return;
      bar.current.style.transitionDuration = animated ? "" : "0s";
      bar.current.style.translate = `${tab.offsetLeft}px 0`;
      bar.current.style.scale = `${tab.offsetWidth} 1`;
    };
    place(placed.current); // first paint: put it there, do not travel
    placed.current = true;
    const still = () => place(false);
    addEventListener("resize", still);
    document.fonts.ready.then(still);
    return () => removeEventListener("resize", still);
  }, [active]);

  return (
    <div>
      <div ref={list} role="tablist" className="relative flex gap-6 border-b border-border">
        {tabs.map((entry) => (
          <button
            key={entry.id}
            role="tab"
            type="button"
            id={`tab-${entry.id}`}
            aria-selected={entry.id === active}
            aria-controls={`panel-${entry.id}`}
            tabIndex={entry.id === active ? 0 : -1}
            onClick={() => setActive(entry.id)}
            className="py-3 text-muted-foreground transition-colors duration-150 ease-out aria-selected:text-foreground"
          >
            {entry.label}
          </button>
        ))}
        <span className="tabs-bar" ref={bar} aria-hidden="true" />
      </div>
      {/* every panel in one cell: the block keeps the tallest panel's height */}
      <div className="grid">
        {tabs.map((tab) => {
          const shown = tab.id === active;
          const fade = shown ? "opacity-100 delay-100 duration-100" : "opacity-0 duration-100";
          return (
            <section
              key={tab.id}
              id={`panel-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${tab.id}`}
              inert={!shown}
              className={`col-start-1 row-start-1 transition-opacity ease-out ${fade}`}
            >
              {tab.panel}
            </section>
          );
        })}
      </div>
    </div>
  );
}
```

- **Values.** Indicator 200ms on `ease-in-out`, because it travels. The outgoing panel fades in 100ms and the incoming one follows in 100ms, 200ms in all.
- **Every panel sits in the same grid cell,** so the block is as tall as the tallest panel and the page never jumps when a tab changes. A panel that must change height opens through grid rows, never `height`.
- **With `motion`,** put `<motion.span layoutId="tab-indicator" transition={{ type: "spring", duration: 0.2, bounce: 0 }} />` inside whichever tab is active and `motion` measures both ends for you. It runs on the main thread, so keep the CSS form where the page is busy.
- **When the tab's text and fill must change in step,** as with an ink pill whose label inverts, timing two colour transitions never quite lands. Duplicate the list, style the copy as the active state, hide it from assistive technology, and clip it to the active tab with `clip-path: inset(0 R 0 L)`, animating the clip. Text and ground change together because they are one element being uncovered.
- **Reduced motion.** The indicator jumps to its place; the panels cross-fade.
- **Mistakes.** Animating `width` and `left`. Letting the indicator fly in from the left edge on first paint or drift after a resize or a font swap. Tabs that advance by themselves. Arrow keys left out: complete the keyboard pattern from [Accessibility](accessibility.md), or use the kit's `Tabs`.

## Menu and dropdown

**Use when** a surface opens from a trigger: a menu, a popover, a select. On a page that is usually the phone navigation; a desktop nav has plain anchors ([Sections](sections.md)).

```css
/* Closed, and the target of the 130ms close. A fade for everyone. */
.menu {
  transition: opacity 130ms var(--ease-out), display 130ms allow-discrete, overlay 130ms allow-discrete;
  opacity: 0;
}
.menu:popover-open { transition-duration: 150ms; opacity: 1; }
@starting-style {
  .menu:popover-open { opacity: 0; }
}
/* The scale from the trigger's corner, for visitors who allow motion. */
@media (prefers-reduced-motion: no-preference) {
  .menu {
    transform-origin: top left;
    scale: 0.96;
    transition-property: opacity, scale, display, overlay;
  }
  .menu:popover-open { transition-duration: 200ms; scale: 1; }
  @starting-style {
    .menu:popover-open { scale: 0.96; }
  }
}
```

In `motion`, where it is the page's engine (on a GSAP page a menu stays the CSS form above):

```tsx
"use client";
import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const FOLDED = { scale: 0.96, opacity: 0 };

export function Menu({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="menu"
          initial={FOLDED}
          animate={{ scale: 1, opacity: 1, transition: { ease: EASE_OUT, duration: 0.2 } }}
          exit={{ ...FOLDED, transition: { ease: EASE_OUT, duration: 0.13 } }}
          style={{ transformOrigin: "top left" }} // the corner nearest the trigger
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
```

- **Values.** Open 200ms, close 130ms, scale from 0.96, `ease-out` both ways. Under 300ms always.
- **The origin is the whole point.** The default centre is wrong for almost every popover: the panel should look as if it came out of the thing that was pressed. Set `transform-origin` to the corner nearest the trigger. A headless primitive supplies it: `var(--transform-origin)` in Base UI, with `[data-starting-style]` and `[data-ending-style]` as the hooks for the hidden state.
- **The phone navigation sheet** is a menu the visitor opens repeatedly: fade and 12px rise in 200ms, out in 130ms, links arriving together.
- **Reduced motion.** Fade only, 150ms in and 130 out.
- **Mistakes.** `ease-in`, or anything over 300ms: a dropdown that feels sluggish is nearly always one of the two. Growing from the centre. Opening column after column instead of as one surface. A `<div>` menu with no focus handling.

## Dialog and sheet

**Use when** a surface sits over the page: a dialog (a video, a confirmation) or a sheet (a filter drawer, a detail panel). A page rarely needs a dialog; try inline first ([Components](components.md)). The phone navigation is opened repeatedly, so it takes the menu's faster values above, not these.

```css
/* Dialog and its backdrop fade as one surface: 150ms for everyone. */
.modal,
.modal::backdrop {
  transition: opacity 150ms var(--ease-out), display 150ms allow-discrete, overlay 150ms allow-discrete;
  opacity: 0;
}
.modal::backdrop { background-color: color-mix(in oklab, var(--color-foreground) 40%, transparent); }
.modal[open],
.modal[open]::backdrop { opacity: 1; }
@starting-style {
  .modal[open],
  .modal[open]::backdrop { opacity: 0; }
}
/* With motion allowed: 300ms in, 200ms out, the dialog scaling from 0.96. */
@media (prefers-reduced-motion: no-preference) {
  .modal { transition-property: opacity, scale, display, overlay; scale: 0.96; }
  .modal[open] { scale: 1; }
  .modal,
  .modal::backdrop { transition-duration: 200ms; }
  .modal[open],
  .modal[open]::backdrop { transition-duration: 300ms; }
  @starting-style {
    .modal[open] { scale: 0.96; }
  }
}
```

Open a `<dialog class="modal">` with `showModal()`, which supplies the backdrop, the focus trap and Escape; a `<form method="dialog">` button closes it.

A sheet is a transition on a state, so it can be caught and reversed mid-way:

```css
/* visibility flips after the close, taking the sheet out of focus order */
.sheet {
  transition: visibility 0s 150ms, opacity 150ms var(--ease-out);
  visibility: hidden;
  opacity: 0;
}
.sheet[data-open] { transition-delay: 0s; visibility: visible; opacity: 1; }
@media (prefers-reduced-motion: no-preference) {
  /* parked below the screen by its own height; it slides instead of fading */
  .sheet { transition: visibility 0s 200ms, translate 200ms var(--ease-out); translate: 0 100%; opacity: 1; }
  .sheet[data-open] { transition: visibility 0s, translate 300ms var(--ease-out); translate: 0 0; }
}
```

- **Values.** Dialog and sheet 300ms in, 200ms out; dialog scale from 0.96 with `transform-origin: center`. The backdrop fades on the same clock so the two read as one surface. `translate: 0 100%` hides a sheet by its own height whatever its content; a side sheet uses `-100% 0`.
- **A transition, never a keyframe.** `.drawer.open { animation: slideIn 200ms ease-out forwards }` snaps when the visitor closes it mid-way; a transition on the same property reverses from where it is.
- **Reduced motion.** Both fade in 150ms; nothing slides or scales.
- **Mistakes.** Toggling the `open` attribute by hand, which gives no backdrop and no focus trap. A sheet that scrolls the page behind it: add `overscroll-behavior: contain`. A bounce on close. A dialog used for a task that needs neither interruption nor protected focus.

## Tooltip

**Use when** a control with no visible label needs one. Rare on a marketing page, where touch has no hover and nothing essential may hide in one.

```css
/* Hidden state, and the 130ms way out (never delayed). */
.tip {
  transition: scale 130ms var(--ease-out), opacity 130ms var(--ease-out);
  pointer-events: none;
  opacity: 0;
}
/* The delay belongs to the shown state only: 800ms on hover, none on focus. */
.has-tip:hover .tip,
.has-tip:focus-visible .tip { transition-delay: 800ms; transition-duration: 150ms; opacity: 1; }
.has-tip:focus-visible .tip { transition-delay: 0s; }
@media (prefers-reduced-motion: no-preference) {
  .tip { transform-origin: bottom center; scale: 0.97; }
  .has-tip:hover .tip,
  .has-tip:focus-visible .tip { transition-duration: 200ms; scale: 1; }
}
```

- **Values.** In 200ms, out 130ms, scale from 0.97, origin on the side facing the trigger. The delay sits on the shown state only, so leaving is never delayed; focus shows it at once ([Interaction](interaction.md) owns the delays).
- **Once one tooltip in a group is open, its neighbours open instantly:** no delay and no animation. The first delay prevents accidental activation; after it, skipping both makes a whole toolbar feel faster. With a primitive, `.tooltip[data-instant] { transition-duration: 0ms }`.
- **Reduced motion.** Fade only.
- **Mistakes.** A delay and an animation on every tooltip in a row. A tooltip that grows from its centre. One that holds the only copy of something the visitor needs.

## Text reveals

### A headline out of word masks

**Use when** a type-led hero names this reveal as its signature. It replaces the plain rise of the headline in [Entrance on load](#entrance-on-load); it is never added to it.

On a GSAP page, the default, SplitText makes the masks (`mask: "lines"` or words) and re-splits when the width or the font changes, with the values below unchanged ([GSAP](motion-gsap.md#splittext)). The CSS form is for a page with no scripted engine or whose engine is `motion`.

```css
.mask {
  display: inline-block;
  overflow: clip;
  vertical-align: bottom;
}
.mask-word { display: inline-block; }
@media (prefers-reduced-motion: no-preference) {
  .mask-word {
    animation: mask-rise 700ms var(--ease-out) both;
    animation-delay: calc(var(--i) * min(40ms, 240ms / max(var(--n) - 1, 1)));
  }
}
@keyframes mask-rise {
  from { translate: 0 100%; }
}
```

```tsx
import type { CSSProperties } from "react";

export function MaskedHeadline({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <h1 className="text-balance">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" style={{ "--n": words.length } as CSSProperties}>
        {words.map((word, i) => (
          <span key={i} className="mask">
            <span className="mask-word" style={{ "--i": i } as CSSProperties}>{word}</span>{" "}
          </span>
        ))}
      </span>
    </h1>
  );
}
```

- **Values.** Each word starts wholly under its own mask and rises its own height in 700ms; 40ms between words, capped so the last starts no more than 240ms after the first; the whole entrance still ends within 1.1s.
- **Why two copies.** Inline-block words become separate stops for some screen readers, so the real sentence is read from the hidden copy and the split copy is `aria-hidden`.
- **Reduced motion.** The headline stands as written.
- **Mistakes.** A typed or scrambled headline. Splitting by letters. A mask that cuts descenders: give the line a little room with `padding-block-end` on `.mask` if the face needs it.

### A statement lit word by word

**Use when** the page's one moment is a large statement in its own section, set at display size, two lines or more. Its words go from the muted tone to full ink in reading order.

```tsx
"use client";
import type { CSSProperties } from "react";
import { useRevealOnce } from "./use-reveal-once";

export function Statement({ text }: { text: string }) {
  const words = text.split(" ");
  const ref = useRevealOnce<HTMLParagraphElement>();
  return (
    <p ref={ref} className="statement text-balance" style={{ "--n": words.length } as CSSProperties}>
      {words.map((word, i) => (
        <span key={i} className="word" style={{ "--i": i } as CSSProperties}>
          {word}{" "}
        </span>
      ))}
    </p>
  );
}
```

Once, when the statement is a fifth on screen (motion 4 and 5):

```css
.statement .word { color: var(--color-foreground); }

.statement[data-reveal="armed"] .word { color: var(--color-muted-foreground); }
.statement[data-reveal="in"] .word {
  /* word i of n starts at i/n of 400ms, so any length lights up in 700ms */
  transition-delay: calc(400ms * var(--i) / var(--n));
  transition: color 300ms var(--ease-out);
}
```

Scrubbed to the scroll (motion 6 and up, so at the default dial). Add the class `is-scrubbed` and leave the hook out. On a GSAP page the same slices are one ScrollTrigger with `scrub` and `ease: "none"` over the words ([GSAP](motion-gsap.md#scrolltrigger)):

```css
@keyframes word-lit {
  from { color: var(--color-muted-foreground); }
}
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .statement.is-scrubbed { view-timeline: --statement block; }
    /* each word owns an equal slice of the 25% to 55% stretch */
    .statement.is-scrubbed .word {
      animation: word-lit linear both;
      animation-timeline: --statement;
      animation-range:
        cover calc(25% + 30% * var(--i) / var(--n))
        cover calc(25% + 30% * (var(--i) + 1) / var(--n));
    }
  }
}
```

- **Values.** Once: each word 300ms, the starts spread over 400ms, 700ms in all whatever the length. Scrubbed: the words take equal slices of the stretch between 25% and 55% of the statement's passage through the screen, so every word is lit by the time it reaches the middle.
- **Start from `muted-foreground`, never from a faint tint.** The unlit words are still text, and they must hold their contrast at every step.
- **Plain inline spans need no hidden copy:** only colour changes, so the sentence is read as written.
- **Reduced motion, no script, no support.** The whole statement in ink.
- **Mistakes.** Flipping the whole block at once. Using it on body text. Two of them on a page. Easing a scrubbed version: scrubbing is `linear`.

## Image reveal with `clip-path`

**Use when** one large picture below the hero is the page's moment, or the page's reveal family is a wipe.

`clip-path: inset(top right bottom left)` eats into an element from each side: `inset(0 100% 0 0)` is fully hidden from the right, `inset(0 0 100% 0)` from the bottom, `inset(0 0 0 0)` fully visible.

```css
/* the frame is observed; its child is clipped */
.wipe[data-reveal="armed"] > * { clip-path: inset(0 0 100% 0); }
.wipe[data-reveal="in"] > * {
  transition: clip-path 700ms var(--ease-in-out);
  clip-path: inset(0);
}
```

The frame takes the hook from [Reveal once on scroll](#reveal-once-on-scroll) and the picture is its child: `<div ref={ref} className="wipe">{picture}</div>`.

- **Values.** 700ms on `ease-in-out` as the moment, because the edge travels the whole picture; 500ms when it is the page's reveal family. A headline wiped the same way is shorter and uses `ease-out` at 500ms.
- **Clip the child, observe the frame.** An element clipped to nothing never intersects, so an observer watching it never fires.
- **Reduced motion.** Never armed; the picture is there.
- **Mistakes.** Wiping the hero picture: it is the page's largest paint and it must never be hidden. A soft fade added on top of the wipe. A many-sided `polygon()` where a real asset belongs.

## Count-up

**Use when** one supplied figure deserves it: motion 6 and up, once a page, on open ground. No count-up by default ([Sections](sections.md)).

Written in `motion`, for a page whose engine it is. On a GSAP page the same count tweens a plain number on the house curve, writes it as text on each update and starts from a ScrollTrigger with `once: true` ([GSAP](motion-gsap.md#tweens)); every rule below holds.

```tsx
"use client";
import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function CountUp({ to, locale = "en-GB" }: { to: number; locale?: string }) {
  const live = useRef<HTMLSpanElement>(null);
  const inView = useInView(live, { once: true, amount: 0.2 });
  const reduce = useReducedMotion();
  const text = new Intl.NumberFormat(locale).format(to);

  useEffect(() => {
    const el = live.current;
    if (!el || reduce) return;
    const format = new Intl.NumberFormat(locale);
    if (!inView) {
      el.textContent = format.format(0); // wait at zero, set by the code that will count
      return;
    }
    const run = animate(0, to, {
      duration: 0.7,
      ease: EASE_OUT,
      onUpdate: (value) => {
        el.textContent = format.format(Math.round(value));
      },
    });
    return () => run.stop();
  }, [inView, reduce, to, locale]);

  return (
    <span className="relative inline-block tabular-nums">
      <span className="opacity-0">{text}</span>
      <span ref={live} aria-hidden="true" className="absolute inset-0 select-none">{text}</span>
    </span>
  );
}
```

- **Values.** 700ms (600 to 1000; 1.2s is the ceiling), with the ease-out applied to the value, formatted by `Intl.NumberFormat`.
- **The final figure is in the HTML.** The invisible copy reserves the width and is what assistive technology reads; the visible copy counts over it, and it drops to zero only from the script that will count it back up. Without script, on a still and under reduced motion the figure is simply there.
- **Where.** On load in the hero, or as the page's moment in a section given to it. Not in a card or panel. Not on a figure that is a label rather than a quantity: a year, a price, a phone number. Only a real, supplied figure. On a live counter, only the final one to three digits ever change.
- **Reduced motion.** The final figure at once.
- **Mistakes.** Counting on every scroll past. Two counts on a page. A figure whose width changes as it counts and shoves its neighbours. Counting from zero to an invented number.

## Marquee

**Use when** motion is 8 to 10 on a tech kind and there are eight or more supplied logos, or a row of real words. Otherwise the row stands still ([Sections](sections.md)).

```css
.marquee {
  position: relative;
  overflow: hidden;
}
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 40s linear infinite paused;
}
.marquee-track > ul {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}
.marquee-track li {
  padding-inline-end: 4rem;
  white-space: nowrap;
}
.marquee[data-running="true"] .marquee-track { animation-play-state: running; }
.marquee:hover .marquee-track,
.marquee:focus-within .marquee-track { animation-play-state: paused; }
@keyframes marquee {
  to { translate: -50% 0; }
}
@media (prefers-reduced-motion: reduce) {
  .marquee-track {
    animation: none;
    width: auto;
  }
  .marquee-track > ul {
    flex-wrap: wrap;
    justify-content: center;
  }
  .marquee-track > ul[aria-hidden="true"],
  .marquee-toggle { display: none; }
}
```

```tsx
"use client";
import { useEffect, useRef, useState } from "react";

type Labels = { pause: string; play: string };

export function Marquee({ items, labels }: { items: string[]; labels: Labels }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState<boolean | null>(null);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="marquee" data-running={seen === true && !held}>
      <div className="marquee-track">
        <ul>{items.map((label) => <li key={label}>{label}</li>)}</ul>
        <ul aria-hidden="true" inert>{items.map((label) => <li key={label}>{label}</li>)}</ul>
      </div>
      {seen !== null && (
        <button type="button" className="marquee-toggle" onClick={() => setHeld((value) => !value)}>
          {held ? labels.play : labels.pause}
        </button>
      )}
    </div>
  );
}
```

- **Values.** `linear`; one cycle of 8s at the least, slower for a longer row so the speed stays the same; a pause control because it runs past 5 seconds.
- **The loop is seamless because the track is two identical lists** and each item carries its own trailing space as padding, so half the track is exactly one list and `-50%` lands the copy where the original began.
- **It holds still until the script runs,** stops off screen, pauses on hover and focus, and under reduced motion becomes a wrapped, centred row with no copy.
- **For any loop of your own:** drive every keyframe from one cycle-length custom property, decide which frame is the still shown when it stops, and keep a 48px band free for the pause control. Name them in one family, for example `[data-loop]`, `--loop-cycle`, `--loop-still` and `--loop-clear`.
- **Mistakes.** Invented logos. A marquee on a product, service or place page. No pause control. A gap in the seam from a `gap` on the track. Two loops on one screen.

## Skeleton, shimmer and spinner

**Use when** something is truly loading: a form in flight, an embed. A static page has nothing to load, so most pages need none.

```tsx
export function ResultSkeleton() {
  return (
    <div aria-busy="true" className="space-y-3">
      <div className="h-6 w-2/3 rounded-md bg-muted animate-pulse motion-reduce:animate-none" />
      <div className="h-4 w-full rounded-md bg-muted animate-pulse motion-reduce:animate-none" />
      <div className="h-4 w-5/6 rounded-md bg-muted animate-pulse motion-reduce:animate-none" />
    </div>
  );
}
```

A sweep, when a pulse is too quiet. It moves a pseudo-element by `translate`, never a `background-position`:

```css
.skeleton {
  background-color: var(--color-muted);
  overflow: hidden;
  position: relative;
}
@keyframes sweep {
  from { translate: -100% 0; }
  to { translate: 100% 0; }
}
@media (prefers-reduced-motion: no-preference) {
  /* a light band crossing the block, moved by translate only */
  .skeleton::after {
    animation: sweep 1.5s linear infinite;
    background: linear-gradient(90deg, transparent, color-mix(in oklab, var(--color-background) 60%, transparent), transparent);
    content: "";
    inset: 0;
    position: absolute;
  }
}
```

- **Shape the skeleton like the layout it stands for,** with the same dimensions, so nothing shifts when the content arrives. Never a circular spinner in place of content.
- **Use Tailwind's built-in `animate-pulse`, `animate-spin` and `animate-ping` for the simple cases** before writing keyframes: `animate-pulse` is 2s, `animate-spin` 1s `linear`. They do not stop by themselves under reduced motion: add `motion-reduce:animate-none`.
- **A spinner that turns faster makes the same wait feel shorter.**
- **Values.** The sweep's 1.5s is a starting value, not a measured one; tune it by eye. Content replaces the skeleton with a fade of 150ms.
- **Reduced motion.** The blocks hold still; the spinner keeps turning, because it is information.
- **Mistakes.** A pulse, ping or shimmer on something that is not live: a heading, a badge, a dot. `animate-bounce` on anything that stays on screen, and never five bouncing things at once. A loop left running after the content has arrived.

## Icon swap

**Use when** an icon changes with a state the visitor sets now and then: play and pause, copy and copied, menu and close. Not for hover-revealed actions, tab icons or decoration.

Written in `motion`, for a page whose engine it is. An icon swap is state, so on a GSAP page CSS does it, with these values as a transition between two icons kept in the page.

```tsx
"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const SPRING = { type: "spring", duration: 0.3, bounce: 0 } as const;
const FADE = { duration: 0.15 } as const;

export function IconSwap({ active, on, off }: { active: boolean; on: ReactNode; off: ReactNode }) {
  const calm = useReducedMotion();
  // the slot's two looks: tucked away (small, blurred, clear) and in place
  const away = calm ? { opacity: 0 } : { scale: 0.25, filter: "blur(4px)", opacity: 0 };
  const here = calm ? { opacity: 1 } : { scale: 1, filter: "blur(0px)", opacity: 1 };
  const which = active ? "on" : "off";
  return (
    // popLayout lets the leaving icon stop holding the slot at once
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span key={which} initial={away} animate={here} exit={away} transition={calm ? FADE : SPRING}>
        {active ? on : off}
      </motion.span>
    </AnimatePresence>
  );
}
```

With no animation library, keep both icons mounted and stacked in a single grid cell. Then the arriving and the leaving icon both transition, and the slot takes the size of the bigger one:

```tsx
import type { ReactNode } from "react";

const stacked =
  "col-start-1 row-start-1 transition-[opacity,filter,scale] duration-300 ease-out motion-reduce:scale-100 motion-reduce:blur-none motion-reduce:duration-150";
const inPlace = "opacity-100 scale-100 blur-none";
const tucked = "opacity-0 scale-25 blur-xs";

export function IconSwapCss({ active, on, off }: { active: boolean; on: ReactNode; off: ReactNode }) {
  const onLook = active ? inPlace : tucked;
  const offLook = active ? tucked : inPlace;
  return (
    <span className="inline-grid place-items-center">
      <span className={`${stacked} ${onLook}`}>{on}</span>
      <span className={`${stacked} ${offLook}`}>{off}</span>
    </span>
  );
}
```

- **Values.** From scale 0.25, opacity 0 and a 4px blur to scale 1, full opacity and no blur. In `motion`, a spring of 0.3s with `bounce: 0` (never any bounce); in CSS, 300ms. On a control pressed repeatedly, such as the nav toggle, 200ms.
- **This is the one place a scale starts below 0.9.** Two glyphs of 24px or less trade places in one slot; at 0.9 it would read as a plain fade.
- **Never add a library just for this;** follow the import the project already uses.
- **Reduced motion.** An opacity cross-fade of 150ms, no scale or blur.
- **Mistakes.** A bounce. Swapping instantly on a state the visitor just caused. Animating the icons of a tab bar.

## Line draw

**Use when** a stroke should draw itself once: a tick on a real success, a line in a diagram of a real system.

One simple path stays this CSS on every page. On a GSAP page a stroke beyond that (a segment, several paths in order, a drawing tied to the scroll) is DrawSVG ([GSAP](motion-gsap.md#drawsvg)).

```html
<svg class="done-mark" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24">
  <path d="M5 12.5l4.5 4.5L19 7.5" pathLength="100" fill="none" stroke="currentColor" stroke-width="2" />
</svg>
```

```css
/* one dash as long as the whole path: drawn at rest */
.done-mark path { stroke-dasharray: 100; }
@keyframes draw {
  from { stroke-dashoffset: 100; }
}
@media (prefers-reduced-motion: no-preference) {
  .done-mark path { animation: draw 500ms var(--ease-in-out) both; }
}
```

- **`pathLength="100"` makes the numbers round:** a dash of 100 is the whole path whatever its real length, so nothing is measured.
- **Two strokes in sequence:** start the second 100ms before the first ends (`animation-delay` of the first duration less 100ms), so the handoff reads as one gesture.
- **Values.** 500ms on `ease-in-out`; the drawn state is the base style.
- **Reduced motion.** The finished stroke.
- **Mistakes.** A celebratory draw for something the visitor can already see happened. Hiding the stroke in the base style and relying on the animation to show it.

## View transitions

**Use when** the page changes a view in place and continuity is the point: a billing switch that changes prices, a filter, a theme. One page has no routes, so only the same-document form applies; it is supported in every current browser, and the cross-document form is not in Firefox.

```tsx
import { flushSync } from "react-dom";

export function swapView(update: () => void) {
  if (!document.startViewTransition) return update();
  document.startViewTransition(() => flushSync(update));
}
```

```css
::view-transition-group(*) {
  animation-duration: 300ms;
  animation-timing-function: var(--ease-in-out);
}
::view-transition-old(*),
::view-transition-new(*) {
  animation-duration: 300ms;
  animation-timing-function: var(--ease-out);
}
.plan-price { view-transition-name: plan-price; }

@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*) { animation: none; }
  ::view-transition-old(*),
  ::view-transition-new(*) { animation-duration: 150ms; }
}
```

- **What it gives.** The browser snapshots before and after and cross-fades them; an element with a `view-transition-name` on both sides morphs from its old box to its new one. A list item growing into a detail view and a button becoming a dialog are the classic uses.
- **Values.** 300ms; the group travels on `ease-in-out`, the fade is `ease-out`.
- **Reduced motion.** The 150ms cross-fade stays; nothing travels.
- **Mistakes.** Two visible elements with the same `view-transition-name`, which cancels the transition. No feature check. A transition longer than 300ms: the page does not answer the pointer while it runs. Using it for scrolling to an anchor.

## Scroll-driven CSS

**Use when** motion is 6 or more and one structural element should track the scroll, such as a progress line, a display headline or a pinned sequence (motion 8 to 10). Once a page, never on body text. [Scroll and 3D](scroll-3d.md) owns when and how much.

This is the CSS form, for a page with no scripted engine or whose engine is `motion`. On a GSAP page, the default, the scrubbed effect and the pinned chapter are ScrollTrigger (`scrub`, `ease: "none"`, `pin`) and smooth scrolling is ScrollSmoother, all inside `gsap.matchMedia()` with the same limits and the same finished layout as the base ([GSAP](motion-gsap.md#scrolltrigger)).

Anchors, on every page. Where the smoother runs, anchor links are routed through it so they land at the same offset ([GSAP](motion-gsap.md)); the rule below serves every visitor the smoother is off for (touch, below 768px, reduced motion) and every page that scrolls natively:

```css
html { scroll-padding-top: 4rem; }
@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
}
```

A progress line, a scrubbed headline and a pinned sequence:

```css
@keyframes read-fill { from { scale: 1 0; } }
/* A typed edge, so the wipe interpolates (a shape does not blend with none). */
@property --wipe-edge { syntax: "<percentage>"; inherits: false; initial-value: 0%; }
@keyframes wipe-across { from { --wipe-edge: 100%; } }
@keyframes step-up { from { transform: translateY(8px); opacity: 0.2; } }

/* 1. A reading line down the left edge, filled by the page's scroll. */
.read-line { display: none; }
@media (prefers-reduced-motion: no-preference) and (width >= 40rem) {
  @supports (animation-timeline: scroll()) {
    .read-line { background: var(--color-border); width: 2px; left: 16px; inset-block: 0; position: fixed; display: block; }
    .read-line::after {
      background: var(--color-primary);
      content: "";
      inset: 0;
      position: absolute;
      transform-origin: top;
      animation: read-fill linear both;
      animation-timeline: scroll(root); /* after the shorthand, which resets it */
    }
  }
}

/* 2. A display headline wiped open while it crosses the screen. */
@media (prefers-reduced-motion: no-preference) and (width >= 40rem) {
  @supports (animation-timeline: view()) {
    .wipe-on-scroll {
      clip-path: inset(0 var(--wipe-edge) 0 0);
      animation: wipe-across linear both;
      animation-range: entry 20% cover 45%;
      animation-timeline: view();
    }
  }
}

/* 3. A pinned pane whose three steps take slices of a tall track's timeline. */
@media (prefers-reduced-motion: no-preference) and (width >= 48rem) {
  @supports (animation-timeline: view()) {
    .story-track { view-timeline: --story block; min-height: 280vh; }
    .story-pane { top: 6rem; position: sticky; }
    .story-steps > li {
      animation: step-up linear both;
      animation-timeline: --story;
      animation-range: contain var(--slice-start) contain var(--slice-end);
    }
    /* the three slices of the track's timeline */
    .story-steps > li:first-child { --slice-start: 5%; --slice-end: 30%; }
    .story-steps > li:nth-child(2) { --slice-start: 30%; --slice-end: 55%; }
    .story-steps > li:last-child { --slice-start: 55%; --slice-end: 80%; }
  }
}
```

- **Write the timeline after the shorthand.** `animation` sets `animation-timeline` and `animation-range` back to their initial values, so either one written above it is thrown away without a warning, and the effect just runs once on load as an ordinary animation.
- **The easing is `linear`.** A scrubbed effect turns scroll distance into progress at a fixed rate; any curve makes the page drift ahead of or behind the visitor's hand.
- **The base style is the finished layout.** Everything above sits inside `@supports` and the no-preference query, so a browser without scroll timelines, a phone and a visitor who asked for less motion all get the complete page. Scroll timelines are not yet in every browser: Chrome, Edge and Safari have them, Firefox only behind a flag.
- **A pinned pane cannot drive its own `view()`,** because it is not moving. The tall track owns a named timeline and the steps inside the pane take slices of it. The track's height is the length of the pin: 280vh is under three screens. The track and the pin are inside the queries too, so without them the section is an ordinary list at its natural height.
- **The one fallback** where scripting is present and `animation-timeline` is not is the reveal-once: `if (!CSS.supports("animation-timeline: view()"))`, run [Reveal once on scroll](#reveal-once-on-scroll). Never a scroll listener and never a scrub polyfill.
- **In `motion`,** scroll values are `useScroll()` and `useTransform()`: `const { scrollYProgress } = useScroll()` and `style={{ scaleX: scrollYProgress }}` draw the same progress line. They are driven every frame on the main thread, so prefer the CSS form where it exists.
- **Reduced motion and phones.** Off: the finished layout. Pinning is also off below 768px.
- **Mistakes.** A second scrubbed effect on the page. Scrubbing the hero headline, whose entrance is the load reveal. Prose that moves under the reader. A fixed progress bar across the top as chrome.

## A typed custom property

**Use when** a transition has to run through something CSS cannot interpolate: a gradient stop, an angle, a share of a ring. `@property` registers the variable with a type, and then it animates. It is supported in every current browser.

```css
@property --share {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 0%;
}
.ring {
  border-radius: 50%;
  background: conic-gradient(var(--color-primary) var(--share), var(--color-muted) 0);
  transition: --share 700ms var(--ease-out);
}
.ring[data-on] { --share: 72%; }
@media (prefers-reduced-motion: reduce) {
  .ring { transition: none; }
}
```

- **Mistakes.** Drawing a figure nobody supplied. Animating an unregistered variable, which flips at the half-way point instead of moving.

## Scripted motion without a library

**Use when** the motion needs JavaScript to start it or to await it, but not a dependency. The Web Animations API gives script control at CSS performance: hardware-accelerated, interruptible, cancellable, reversible and composable, in every browser, at no bundle cost.

```ts
const TRAVEL = "cubic-bezier(0.77, 0, 0.175, 1)"; // the house ease-in-out
const ASKED_FOR_LESS = "(prefers-reduced-motion: reduce)";

export function wipeIn(el: HTMLElement): Animation | undefined {
  // Under reduced motion nothing runs and the element is already whole.
  if (matchMedia(ASKED_FOR_LESS).matches) return undefined;
  // closed from the bottom edge, then fully open
  return el.animate({ clipPath: ["inset(0 0 100% 0)", "inset(0)"] }, { easing: TRAVEL, duration: 700 });
}
```

- With no `fill`, the element returns to its own style when the animation ends, so nothing lingers. Use `fill: "forwards"` only when the base style is the start state.
- The returned `Animation` has `finished` (a promise), `cancel()` and `reverse()`, which is all most sequencing needs.

## Pointer follow

**Use when** the brief asks for a decorative element that leans toward the pointer, at motion 8 to 10 on a tech kind. No custom cursor, tilt or magnetic button by default ([Scroll and 3D](scroll-3d.md)).

Written in `motion`, for a page whose engine it is; on a GSAP page `gsap.quickTo()` gives the same lag ([GSAP](motion-gsap.md#performance)).

```tsx
"use client";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { ReactNode } from "react";

export function PointerDrift({ children }: { children: ReactNode }) {
  const x = useMotionValue(0);
  const drift = useSpring(useTransform(x, (value) => value * 0.1), { stiffness: 100, damping: 20 });
  const reduce = useReducedMotion();
  return (
    <div
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - box.left - box.width / 2); // distance from the centre of the area
      }}
    >
      <motion.div style={{ x: reduce ? 0 : drift }}>{children}</motion.div>
    </div>
  );
}
```

- **Do not bind a visual straight to the pointer position.** A value that follows instantly has no momentum and feels artificial; put a spring between them.
- **Decoration only.** It is acceptable because it serves no function. A graph or figure the visitor is reading gets no such motion.
- **Values.** `stiffness: 100, damping: 20` settles without overshoot.
- **Reduced motion and touch.** Nothing follows.

## For product UI

App screens are used all day, so the frequency gate bites harder and gestures matter. These recipes do not belong on a marketing page. Product UI is where `motion` is the engine (G2), unless the project is already built on another, so the code here is written for it.

### Frequency and stagger

- A row hover gets a minimal transition (`background-color` in 100 to 150ms on `ease-out`), never a replayed entrance.
- A stagger step is 30 to 80ms and the whole stagger stays near 300ms; in a long list only the first few items are staggered and every later one arrives with them. Rows a visitor scrolls past all day get no entrance at all.
- In React Native the same budget is `FadeInDown.duration(250).delay(index * 40)`, built in `useMemo` or outside the component ([Native](native.md)).

### Toast

```css
.toast {
  transition-property: transform, opacity;
  transition-duration: 300ms;
  transition-timing-function: var(--ease-out);

  /* where a newly inserted toast starts: one toast-height down, clear */
  @starting-style {
    transform: translateY(100%);
    opacity: 0;
  }
}
```

- It rises by its own height and leaves the way it came. Because toasts arrive in bursts it must be a transition: a keyframe restarts when the next toast pushes the stack.
- When stacked toasts reflow, the opacity change has to work against the height change. There is no formula; adjust until it sits right and look again the next day.
- A page uses inline messages instead ([Components](components.md)).

### Sheet with drag

- **Use a library for a draggable sheet.** Momentum, an overlay tied to progress, velocity-aware dismissal, focus and Escape are weeks of edge cases.
- **The edge-attached sheet curve** is `cubic-bezier(0.32, 0.72, 0, 1)` over 500ms: so steep at the start that 500ms still feels quick, with a spring-like settle. A small floating drawer that does not touch the screen edge takes 0.2s on `cubic-bezier(0.165, 0.84, 0.44, 1)`, for the drawer's `transform` and the overlay's `opacity` alike; whatever drawer library the project uses, mark the controls inside it as not draggable, so that pressing one does not start a drag. Height changes and content cross-fades inside it stay in the same timing family, or the component stops feeling like one thing.
- **While the finger is down, the element is the finger:** no easing, no spring. When it lifts, a spring finishes the motion at the release velocity.

```tsx
"use client";
import { animate, motion, useMotionValue, type PanInfo } from "motion/react";
import type { ReactNode } from "react";

const CLOSE_AFTER_PX = 160; // dragged this far down, it closes
const FLICK_PX_PER_S = 500; // or flicked this fast

export function DragSheet({ onDismiss, children }: { onDismiss: () => void; children: ReactNode }) {
  const offset = useMotionValue(0);
  const release = (_event: unknown, { offset: moved, velocity }: PanInfo) => {
    const far = moved.y > CLOSE_AFTER_PX;
    const fast = velocity.y > FLICK_PX_PER_S;
    if (far || fast) return onDismiss();
    // not far or fast enough: spring home, starting at the finger's speed
    animate(offset, 0, { velocity: velocity.y, bounce: 0, duration: 0.5, type: "spring" });
  };
  return (
    <motion.div
      style={{ y: offset }}
      drag="y"
      dragMomentum={false}
      dragElastic={0.2}
      dragConstraints={{ top: 0 }}
      onDragEnd={release}
    >
      {children}
    </motion.div>
  );
}
```

- `dragMomentum` is on by default: right for a flung card, wrong for a reposition, and off here because the release is handed to its own spring. The release spring is `bounce: 0`; a release with some bounce is under [Other approaches](#other-approaches).
- **Dismiss on distance or on velocity,** never distance alone: a flick faster than about 0.11px per millisecond (500px a second in `motion`) is enough.
- **No hard stops.** Past a boundary the element moves less the further it is dragged.
- **Project where a flick was going,** then snap to the target nearest that point, not nearest the release point: small input, big output.

```ts
// How far a flick would carry by itself. pxPerSecond: the release speed.
// keepPerMs: the share of speed kept each millisecond; 0.998 matches ordinary
// scrolling, 0.99 stops sooner.
export function flickReach(pxPerSecond: number, keepPerMs = 0.998): number {
  const pxPerMs = pxPerSecond / 1000;
  return (pxPerMs * keepPerMs) / (1 - keepPerMs);
}
// Snap to the point nearest (position + flickReach(speed)), and spring there
// starting at that same speed.
```

  This is the exponential-decay projection the system scroll uses, not the textbook v²/(2a).

### Springs

| Term | Meaning |
|---|---|
| Damping ratio | 1.0 is critically damped: no bounce. Below 1.0 it overshoots, and lower is bouncier |
| Response | Seconds to reach the target; lower is snappier. It is not a duration |
| `bounce` and `duration` in `motion` | Map closely to damping and response. `motion`'s own `damping` option is a physics coefficient, not this ratio, so think in `bounce` and `duration` |

| Situation | Config |
|---|---|
| The default for anything interruptible | `animate(panel, { x: 0 }, { duration: 0.3, bounce: 0, type: "spring" })` |
| After a flick, a throw or a drag release | `{ type: "spring", bounce: 0, duration: 0.5, velocity }`, carrying the release velocity |
| One moment of a direction declared playful, motion 6 and up, never a close | `bounce` 0.1 to 0.3, for instance `{ bounce: 0.2, duration: 0.5, type: "spring" }`; the same feel in physical terms is `{ type: "spring", stiffness: 100, damping: 10, mass: 1 }` |
| Values Apple has shipped, as damping and response | Move or reposition (picture in picture) 1.0 and 0.4; rotation 0.8 and 0.4; drawer or sheet 0.8 and 0.3 |

- **Reach for a spring when** the motion is a drag with momentum, an element that should feel alive (the Dynamic Island), a gesture the visitor can interrupt or reverse, or decorative pointer tracking. A spring simulates physics and settles by its parameters, not by a clock.
- **A finger dragging, flinging or releasing uses a spring; a press is a discrete state change and uses timing; everything else uses timing.** A fixed-duration script cannot answer new input; a spring retargets and stays continuous, carrying its velocity through the interruption.
- **Never CSS transitions or keyframes on something a gesture drives:** they cannot be grabbed and reversed mid-flight.
- **Hand the velocity over.** When a gesture ends, the animation continues at the finger's exact release velocity, so there is no seam. On a reversal, blend the velocity; a hard cut reads as hitting a wall. `motion` takes absolute pixels per second through `velocity`; an API that wants relative velocity takes `gestureVelocity / (targetValue - currentValue)` (at y = 50 heading for 150 at 50px a second, 0.5).
- **Decompose two-dimensional motion into separate X and Y springs.** One spring on the distance goes out of step when the two velocities differ.
- **Interface motion runs at a damping ratio of 1.0, `bounce: 0`, drag release included.** A menu that overshoots after fading in looks broken. Native platforms drop to about 0.8 (a `bounce` of 0.1 to 0.3) when the gesture carried momentum, such as a flicked card or a drag to dismiss; the house keeps that for one moment of a direction declared playful at motion 6 and up, and for native work ([Native](native.md)).

### Views that change

- **Steps with a direction.** New content enters from the side the visitor is heading for and the old leaves the other way: `x: 110 * d + "%"` in, `x: -110 * d + "%"` out, with opacity, on `{ type: "spring", duration: 0.5, bounce: 0 }` set once in a `MotionConfig`.

```tsx
"use client";
import { AnimatePresence, MotionConfig, motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

// heading: 1 going forward, -1 going back
const offstage = (side: number) => ({ opacity: 0, x: `${side * 110}%` });

const slide: Variants = {
  arriving: (heading: number) => offstage(heading),
  current: { opacity: 1, x: "0%" },
  leaving: (heading: number) => offstage(-heading),
};

const SETTLE = { duration: 0.5, bounce: 0, type: "spring" } as const;

export function Steps({ step, heading, children }: { step: number; heading: 1 | -1; children: ReactNode }) {
  return (
    <MotionConfig transition={SETTLE}>
      {/* custom on the presence too, so the leaving step reads the new heading */}
      <AnimatePresence mode="popLayout" custom={heading} initial={false}>
        <motion.div key={step} variants={slide} custom={heading} initial="arriving" animate="current" exit="leaving">
          {children}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
```

  `custom` goes on both `AnimatePresence` and the child, or the leaving view uses the direction it had when it mounted. Buttons below take `layout` to follow the height. For small or similar views, replace the 110% slide with a cross-fade, an 8px shift and a light blur.
- **A container that resizes as its content swaps.** Measure the content's height (a resize-observer hook such as `react-use-measure` does it) and animate the container to it over 0.3s on `EASE_OUT`, clipped with `overflow: hidden`. The content itself swaps through `AnimatePresence initial={false} mode="popLayout"`, leaving and arriving at `{ opacity: 0, scale: 0.96 }` on `EASE_OUT`, and its fade lasts longer the further the height moves: `clamp(delta / 500, 0.15, 0.3)` seconds. This measured height, taken from a library or a primitive, is the only height animation the house allows (the Height entry under [Other approaches](#other-approaches)). Inside a drawer, match the drawer's own opening duration to it.
- **Two rich states that differ in both width and height.** Let the old view finish leaving before the new one comes (`mode="wait"`): it never goes wrong. If the two must cross-fade, mount the view twice. The first copy only ever arrives. The second sits `position: absolute` at opacity 0 and shows only while it leaves, through a keyframe from 1 to 0, with a transform of its own: growing when the next state is bigger, shrinking when it is smaller, and pulled in by `scaleX` when the container gets narrower. With few states, write those values out for each pair and hand them over through `custom`, at `bounce: 0`. Smaller states may take a little bounce only in a direction declared playful.
- **Steering a shared-layout animation.** The path a `layoutId` element takes is not adjustable, but the box it lands in can move. Put the targets inside a wrapper that moves itself, for example `<motion.div transition={{ ease: EASE_OUT, duration: 0.3, delay: 0.13 }} animate={{ y: 73 }}>`: the items morph into place and travel down with it. Bring in anything drawn on top of them only once they have nearly arrived.
- **Several elements across several events** (`useAnimate`). Keep the running animations in a ref and `stop()` them before each new play, so sequences never stack. Target `[data-animate="…"]` selectors inside the scope. A worked set: icon `y: -4` over 0.3s; lines `strokeDashoffset: [1.05, 0]` over 0.5s with `times: [0.7, 0.9]` and a delay of 0 for the second line and 0.04 for the others; a click `scale: [1, 0.96, 1.02, 1]` over 0.4s; on leave, await the reset and only then start the idle loop (`delay: 2.5, repeat: Infinity, repeatDelay: 6`). Await `Promise.all` when the durations differ.

## Checks

| Id | What to verify | How to tell | Fix | Kind |
|---|---|---|---|---|
| MR-01 | Only the two house curves and `linear` | A `cubic-bezier` other than (0.22, 1, 0.36, 1) and (0.77, 0, 0.175, 1); the keywords `ease`, `ease-in`, `ease-in-out`; a Tailwind `transition-*` class with no `ease-out` or `ease-in-out` | Use the token; add the class | machine |
| MR-02 | No `ease-in` on interface motion | `ease-in` on any transition or animation of a control or surface; always a finding | `ease-out` | machine |
| MR-03 | No entrance on a weak curve | An entrance on the bare `ease` or on `linear` (a toast in a project whose toasts already run on `ease` excepted) | `ease-out` | machine |
| MR-04 | Durations by kind | Outside the ranges in Shared values; any interface duration over 300ms that is not a dialog, sheet, drawer, toast or entrance; `duration-1000` or longer on a control | The value for its kind | machine |
| MR-05 | Properties are named | `transition: all`, `transition-all` | List the properties | machine |
| MR-06 | No layout property animates | `width`, `height`, `top`, `left`, `margin` or `padding` in a transition or keyframe. Guard: `grid-template-rows` for height; a morph whose outer height does not change | `transform`, `opacity`, grid rows | machine |
| MR-07 | No entrance from nothing | `scale(0)`; any scale start under 0.9 other than the icon swap's 0.25 | 0.96 with `opacity: 0` | machine |
| MR-08 | Entrances have a body | An entrance that is a pure fade with no starting transform | Add the 12px rise | judgement |
| MR-09 | Popovers start at their trigger | `transform-origin: center`, or none, on a menu, popover or tooltip anchored to a trigger. A dialog's centre origin is correct and is not a finding | The corner nearest the trigger, or the primitive's variable | judgement |
| MR-10 | Every pressable answers a press | A button or linked control with no `:active` state | `scale: 0.97` | machine |
| MR-11 | Hover is gated | A `:hover` rule outside `@media (hover: hover)` in plain CSS | Wrap it | machine |
| MR-12 | Hover does not move its own target | `hover:scale` or a hover transform on a card or link itself; a lift over 2px; more than one hover effect on an element | Move a child; one signal | judgement |
| MR-13 | Nothing hidden at rest | `opacity: 0` or `visibility: hidden` in a base rule that only a script or an animation undoes; `initial` with opacity 0 on server-rendered content | A `from` keyframe with `both`, `@starting-style`, or arming from the script | machine |
| MR-14 | A reduced-motion form exists | A keyframe or a transform transition with no `prefers-reduced-motion` path; `motion` components with no `MotionConfig` or `useReducedMotion`; GSAP movement, a pin, a scrub or the smoother created outside a `gsap.matchMedia()` no-preference branch | Add the form from the recipe | machine |
| MR-15 | The reduced-motion form is the right one | Render with the preference on: a state change fades in 150ms or less; entrances and reveals are at their end state; no loop, scroll effect or autoplay runs | Per the table in Reduced motion | machine |
| MR-16 | Hero entrance | Neither CSS nor one GSAP timeline over a CSS start state set by a head script with its 700ms timer; longer than 1.1s in all; blocks not 500ms and 80ms apart; the picture starts at `opacity: 0`; anything below the hero animates on load | Entrance on load | machine |
| MR-17 | Stagger budget | A step outside 30 to 60ms; more than six delayed items; more than 300ms of delay; a parent entrance plus staggered children | Cap with `min()`; one entrance per container | machine |
| MR-18 | One reveal recipe | Two different reveal treatments on one page; a reveal that reverses or replays; card-by-card reveals | One, once, on the visual or group | judgement |
| MR-19 | Interactive state is a transition | `animation:` set on `:hover`, `.open` or another toggled class or attribute; keyframes on a toast or a toggle | A transition on the same properties | machine |
| MR-20 | Exits are smaller and faster | An exit slower than 70% of its enter, delayed, or travelling further than it came in | 60 to 70%, half the distance, no delay | machine |
| MR-21 | Presence is set up | No `initial={false}` on an `AnimatePresence` around a state swap; `initial={false}` around an intended entrance; a removed item that holds its space until it has faded | Per Enter and exit | judgement |
| MR-22 | Height | `height: auto` or a `max-height` trick in a transition; padding or border on the element with `overflow: hidden`; a disclosure over 200ms; closed content still focusable | Accordion and height | machine |
| MR-23 | Tabs | The indicator animates `width` or `left`; it travels on first paint; panels of different heights move the page | Tabs indicator | machine |
| MR-24 | Tooltips in a group | A delay and an animation on every tooltip in a toolbar | Instant after the first | judgement |
| MR-25 | Loops | No pause control on something moving past 5 seconds; still running off screen; running under reduced motion; an ambient cycle under 8s; a loop below motion 8 | Marquee | machine |
| MR-26 | Built-in loops | `animate-pulse`, `animate-ping` or a shimmer on something that is not live; five or more `animate-bounce` elements; an `animate-*` class with no `motion-reduce:animate-none` | Remove, or add the guard | machine |
| MR-27 | Count-up | The final figure is not in the HTML; more than one a page; the figure is a year, a price or a phone number; its width changes as it counts; longer than 1.2s | Count-up | machine |
| MR-28 | Scroll-driven CSS | Outside `@supports`; `animation-timeline` declared before the `animation` shorthand; an easing other than `linear`; on body text; a scroll listener or a polyfill; a second scrubbed effect | Scroll-driven CSS | machine |
| MR-29 | View transitions | Two visible elements sharing a `view-transition-name`; no feature check; longer than 300ms | View transitions | machine |
| MR-30 | Blur | An animated blur over 8px in an entrance, or 20px anywhere | 4px | machine |
| MR-31 | Springs | A bounce above 0 outside one declared playful moment; a bounce on a close; a bounce outside 0.1 to 0.3 | `bounce: 0` | machine |
| MR-32 | Gestures (product UI) | Keyframes or a fixed-duration tween in a drag handler; dismissal on distance alone, with no velocity test at about 0.11px per millisecond; a hard stop at a boundary; identical timing on a press-and-hold and its release | Sheet with drag | judgement |
| MR-33 | Each engine does its own work | A new page without both GSAP and Motion; Motion doing GSAP's work (a timeline, a scroll-linked or pinned sequence, the smoother, split text); GSAP taken for a hover, a press, a menu, a dialog or other component state; one property moved by both | Rewrite in the engine whose work it is (D5), or in CSS | machine |
| MR-34 | Clip reveals | The observed element is the one being clipped; a wipe on the hero picture | Clip the child; leave the hero picture visible | machine |
| MR-38 | No literal colour in a recipe | A hex value, `rgb()` or a named colour in a recipe's rules | The theme token the recipe names | machine |

## Other approaches

Each entry gives the house position first, then the other ways of doing it and when each is the right one.

- **The ease-out curve.** House: `cubic-bezier(0.22, 1, 0.36, 1)` (M6). Another approach: `cubic-bezier(0.23, 1, 0.32, 1)`, kept with the same `ease-in-out` and a drawer curve, `cubic-bezier(0.32, 0.72, 0, 1)`, modelled on the iOS sheet. It is the same shape, so the house curve stands wherever a recipe asks for that one; right to keep it in a project that already defines it.
- **Easing by job.** House: `ease-out` for hover and colour, as for everything that answers the visitor. Other approaches: hover and colour on the `ease` keyword; or a state table that gives colour and background 150ms `ease-in-out`, transforms 200ms `ease-out`, opacity 150ms `ease` and shadows 200ms `ease-out`. The durations agree with the house and the keywords do not; right in a project whose tokens already say so.
- **Exit easing.** House: the curve of the enter (M8). Another approach: entering on an ease-out, leaving on an ease-in at 60 to 75% of the enter, toggling on an ease-in-out. An accelerating exit is right only for something that leaves the screen untriggered, in 200ms or less.
- **Duration scale.** House: six kinds from 100 to 700ms (M7). Other approaches: three steps of 120, 220 and 420ms, right inside a theme built on them; a slower set (500ms for layout and position, 300ms for colour or opacity on hover, never under 200ms), right when the brand's motion is stated as calm; a row hover at 100ms, right in dense app lists.
- **Springs.** House: timing curves by default; a `motion` spring only for a drag release and an interruptible layout change, at `bounce: 0`; overshoot of 0.1 to 0.3 in one moment of a direction declared playful at motion 6 and up, never on a close (M11). Other approaches: springs for everything a visitor can touch, or spring curves throughout for a natural feel, which is the native convention ([Native](native.md)), right in app screens and native work; springs set by mass, tension and damping, through `motion`, a hand-written solver or GSAP ([GSAP](motion-gsap.md)); a drag release at `bounce: 0.2`, and 0.1 to 0.3 whenever the gesture carried momentum, right in native work and in a playful direction's one moment.
- **Resizing container.** House: 0.3s on the house `ease-out`, the content's fade `clamp(delta / 500, 0.15, 0.3)`. Another approach: the height over 0.27s on `[0.25, 1, 0.5, 1]`, the content on the `"easeOut"` keyword, the fade capped at 0.27. Inside the house's layout range; right in a project that already uses those values.
- **Press.** House: `scale: 0.97`, 100ms in and 150ms out. Another approach: one 160ms transform both ways. Both sit inside the house range.
- **Hero and group entrance.** House: 12px, 500ms, 80ms between hero blocks (M3, M9). Other approaches: a 10px rise over 0.6s on `ease`, the title and first paragraph together, the supporting paragraph at 120ms and the actions at 200ms; on a hero or personal site seen once a visit, 100 to 150ms steps on 0.5 to 0.6s entrances that read as a wave, right at motion 8 to 10; opacity, a 4px blur and 12px over 300ms on `ease-out`, 100ms apart (a short display headline split into words 80ms apart), right for a view's first load in an app.
- **Stagger.** House: 40ms, even, six items (M9). Another approach: 30 to 80ms with shrinking gaps (items at 0, 50, 90 and 120ms, so gaps of 50, 40 and 30), each rising 8px over 300ms, the items after the fifth taking its delay so the group stays near 300ms. Uneven gaps read as a wave rather than a metronome; right at motion 8 to 10.
- **Reduced motion for an entrance.** House: the end state at once (M13). Another approach: keep the entrance's fade and drop only its movement. That gentler form is the house's for state changes, not for entrances.
- **Reduced motion, the mechanism.** House: a form in each recipe. Another approach: one global block cutting every animation and transition to 0.01ms, one iteration and `scroll-behavior: auto`, often shipped with default durations (150, 300 and 500ms) and keyframes for a fade, a 16px slide, a scale from 0.96 and a pop (0.9, then 1.03 at 60%, then 1). Right only as a last resort, in a codebase too large to guard recipe by recipe.
- **Scroll reveal.** House: 12px, 500ms, once, when a fifth is visible, on a visual or a group (M4). Other approaches: 8px over a long step (about 420ms), children 40ms apart, observed with a bottom margin of -10% (-20% in a scroll fallback); `useInView` with `once` and a -100px margin; deck reveals (a 30px rise, a scale from 0.9, a 50px slide from the left or a 10px blur, over 0.6 to 0.8s on an expo curve), right for a slide seen once at stage size ([Slides](slides.md)). On a page those deck values exceed the house's 16px, 0.9 and 8px limits.
- **Exit.** House: 60 to 70% of the enter, half the distance, back along the way it came (M8). Other approaches: carrying on upward, 12px with a 4px blur over 150ms on `ease-out`, never travelling the container's height; a removed chip shrinking to 0.95 over 0.2s. Both right in app screens, where an exit is routine.
- **Height.** House: grid rows, or native `details`. Other approaches: a measured `height` with opacity over 200ms on `ease-out`, the height taken from a script or a headless primitive and never animated to `auto`, kept short because it lays out every frame; right when the kit's or the project's accordion primitive already supplies the measured height. Or no height animation at all, every answer open, which is the house's rule for six questions or fewer.
- **Tabs.** House: 200ms on `translate` and `scale`. Other approaches: 220 to 240ms, the outgoing panel fading in about 120ms; a clipped copy of the tab list whose `clip-path: inset(0 60% 0 20%)` follows the active tab, 250ms on `ease-in-out`, right when the label's colour must change in step with a filled pill.
- **Menu.** House: scale from 0.96, 200ms in, 130ms out. Other approaches: a scale from 0.95 over 200ms with the origin from the primitive's variable; a popover fading 300ms in and 150ms out while rising 12px; the links of an open phone menu arriving in reading order, each rising 24px, 60ms apart, all within 400ms, right only at motion 8 to 10 when the direction makes the opening menu its moment (the house allows no stagger on something opened repeatedly).
- **Dialog.** House: scale from 0.96, 300ms in, 200ms out. Another approach: 250ms on opacity and transform from 0.96, the backdrop on the same 250ms so they read as one surface; inside the house range.
- **Sheet.** House: 300ms in, 200ms out, on `ease-out`. Other approaches: 500ms on the drawer curve from `translateY(100%)`, right for a full-width, edge-attached, draggable sheet in an app; a side drawer from `translateX(-100%)` in 200ms on `ease-out`.
- **Tooltip.** House: 200ms in, scale from 0.97. Other approaches: 125ms on transform and opacity from 0.97, the origin from the primitive, right in a dense toolbar.
- **Toast.** House: none on a page; in an app, 300ms on `ease-out`. Other approaches: 400ms on `ease` from `translateY(100%)`, calmer than the interface budget and tuned to the component's character, right where the project's toasts already move that way.
- **Count-up.** House: 700ms, once, motion 6 and up, on a supplied figure. Another approach: 1000ms (1.2s at most), on tech kinds only, in the hero on load or as a moment of its own, never in a card or panel, and shown uncounted on phones.
- **Icon swap.** House: from scale 0.25 with a 4px blur, 300ms on the house `ease-out`, 200ms on a control pressed repeatedly. Other approaches: 300ms on `cubic-bezier(0.2, 0, 0, 1)` without a library, right in a project that already uses that curve.
- **Image wipe.** House: a picture 700ms on `ease-in-out`; a headline 500ms on `ease-out`. Other approaches: 600ms on `ease-in-out`, or 1000ms held at its end in a scripted version; a direction whose one motion is the hero headline wiping upward once by `clip-path: inset()`, over a long step (about 420ms) on `ease-out`, never a soft fade, with nothing else on the page moving.
- **Word reveal, the starting tone.** House: `muted-foreground`. Another approach: starting the unlit words at 25 to 35% of the text colour's opacity, which the floor rules out: every step must hold 4.5:1.
- **Pointer follow.** House: `{ stiffness: 100, damping: 20 }`. Another approach: damping 10, which overshoots; right in a direction declared playful at motion 6 and up.
- **Line draw.** House: 500ms on `ease-in-out`, the drawn stroke as the base style. Another approach: a box drawn over 0.6s on `cubic-bezier(0.645, 0.045, 0.355, 1)`, then the tick over 0.4s on the same curve after 0.5s, the hidden stroke as the base style; the house keeps the drawn state as the base so nothing depends on the animation running.
- **Built-in animations.** House: use them, guarded. Another approach: trusting Tailwind's built-ins to honour reduced motion, which is never right: the compiled `animate-pulse` has no guard. Pulse, ping, shimmer, floating and breathing loops come off anything that is not live.
- **Marquee.** House: motion 8 to 10, eight or more supplied logos, a pause control. Another approach: a row of real words only, never logos; right on a page with few logos.
- **Which library.** House (D5, G2, G3, B1): CSS for plain state; on every new page GSAP for the hero's timeline, the reveals, the scrubbed effect, the pinned chapter and smooth scrolling, the hero's start state in CSS so it reads without script, and Motion for component state and interaction ([HOUSE.md](../HOUSE.md) section 7). Other approaches: one engine a page, GSAP by default, an earlier house default; CSS for everything decided in advance, the hero included, and `motion` for the rest, the earlier house default, right on a page with no scripted engine, in product UI and in a project built on `motion`; CSS with `@property` before anything else, `motion` for choreographed entrances in React, and GSAP kept for work where the timeline itself is the product.
