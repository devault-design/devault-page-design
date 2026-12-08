# Scroll and 3D

> Decides how a page's motion follows the scroll (scrubbing, pinning, parallax, a horizontal section, smooth scrolling, a scene, a scroll-scrubbed film) and whether it carries a canvas (3D, WebGL, shaders), and how each is built so that the page is still whole without it. It applies by default: at the default `motion` 9 a marketing page carries one pinned, scroll-driven chapter (its scrubbed effect), a parallax pair and smooth scrolling, so read it for every such page, for a brief that asks for scroll storytelling, a film hero or 3D, and when reviewing a page that has any of them. On a tech kind at 8 to 10 the direction names one effect family, of which a 3D scene is one (E1, E7). Whether to animate at all, the reveal-once and the motion budget are [Motion](motion.md); the everyday recipes are [Motion recipes](motion-recipes.md); which business kinds may carry effects is [Imagery](imagery.md); what a frame, a canvas and a clip cost is [Performance](performance.md); film craft is [Video](video.md). Each effect is given in the form for the page's one engine, chosen with the direction: ScrollTrigger, with ScrollSmoother for the smoothing, on a GSAP page, which is the default (its full reference is [Motion with GSAP](motion-gsap.md)); CSS first, then `motion` scroll values, with Lenis for the smoothing, on a page whose engine is `motion` or that scrolls natively. Inside the product the kit has no WebGL, no Three.js and no video component, so only the scroll forms apply there ([The kit](kit.md)).

## Contents

- [Essentials](#essentials)
- [What a page may carry](#what-a-page-may-carry)
- [Words used here](#words-used-here)
- [Rules for anything tied to scroll](#rules-for-anything-tied-to-scroll)
- [Reveal on enter, in one paragraph](#reveal-on-enter-in-one-paragraph)
- [Scroll-driven CSS](#scroll-driven-css)
- [The same in `motion`](#the-same-in-motion)
- [The same with ScrollTrigger](#the-same-with-scrolltrigger)
- [Pinning](#pinning)
- [Parallax](#parallax)
- [Horizontal sections](#horizontal-sections)
- [Smooth scrolling, snapping and scroll-jacking](#smooth-scrolling-snapping-and-scroll-jacking)
- [Scroll moments and big scenes](#scroll-moments-and-big-scenes)
- [Scroll-scrubbed film](#scroll-scrubbed-film)
- [3D and WebGL on a page](#3d-and-webgl-on-a-page)
- [Three.js on a page](#threejs-on-a-page)
- [Shaders](#shaders)
- [Reading a scroll or canvas effect in a reference](#reading-a-scroll-or-canvas-effect-in-a-reference)
- [For product UI](#for-product-ui)
- [Checks](#checks) · [Other approaches](#other-approaches)

## Essentials

1. **On by default.** At `motion` 9 a page carries one pinned, scroll-driven chapter (its scrubbed effect), a parallax pair and smooth scrolling (X1 to X3); every new page carries one Three.js scene (D6, E7). Native scrolling, nothing pinned: motion 7 or less, `read` or `operate` mode, or a plain-page brief.
2. **The dial is the gate.** Nothing tied to scroll below 6; one scrubbed effect at 6 to 7; from 8, the pinned chapter, two parallax layers at 10%, smooth scrolling and, from supplied clips, a scrubbed film. One of each kind; below 8, three kinds beyond feedback at most.
3. **The business kind is the second gate.** `product`, `service` and `place` carry no shader or pointer effect unless the brief asks, their one canvas is D6's quiet scene (a model, or a Devault asset given depth); on tech kinds the scene is the effect family (E1).
4. **One of each, on structure:** one scrubbed effect, one pinned chapter (which may be the scrub), one parallax pair; never on body text, a card, a row, pricing, an FAQ, a quotation or the footer.
5. **The finished page is the base state.** Plain CSS draws the complete layout; choreography sits behind a guard (`gsap.matchMedia()`, or `@supports (animation-timeline: view())`) wanting no reduced-motion preference. No script, a phone, reduced motion and an older browser get the whole page.
6. **Scrubbed means linear, reversible and finished at both ends:** an eased curve detaches the page from the thumb; the section reads complete above and below.
7. **Text stays text.** Real words in reading order, at 4.5:1 at every step (3:1 for display type). A statement that lights up starts from `muted-foreground`, not from 30% opacity.
8. **Drivers by engine.** On a GSAP page ScrollTrigger (`scrub`, `ease: "none"`) drives everything, since under the smoother CSS timelines and `sticky` follow a wrapper that never scrolls. Natively: CSS `animation-timeline`, then `motion` scroll values, then one passive listener.
9. **A pin is held while the scroll drives it:** three screens at most, under the nav, compact to fit a 680px window at 1024 and wider, in equal bands that change whole, never snapped, each title a button to its band; a flick carries through. Check hold and release, both ways.
10. **Smoothing comes from the page's engine** (ScrollSmoother on GSAP, Lenis on `motion`), for a wheel or trackpad at 768 and wider. Anchors, keys and find still move the page; nothing captures the wheel, leaves passed content hidden, or snaps unless the direction names it.
11. **Parallax moves decoration only:** background slowest, the wrapper clipped, never text or a control.
12. **A horizontal section is the page's one pin:** three panels at most, linear, a vertical stack on phones; focus brings its panel on screen.
13. **The hero entrance stands apart:** no element carries both a load and a scroll animation; a scrubbed heading is mid-page, never the h1.
14. **Calm around it:** a calm section either side; no second effect beside a scene; a scene's section one or two screens at rest.
15. **A scrubbed film needs supplied clips:** frame-identical seams, clips loaded whole, the still as poster, a portrait clip or the still on phones, no clip under reduced motion.
16. **One Three.js scene on every new page** (D6), from the subject's own material, a model or a Devault asset, never generic objects; built from [Three.js](threejs.md); photographs before renders; labels by [A scene behind the page](#a-scene-behind-the-page).
17. **One canvas, one renderer,** loaded only where it runs: pixel ratio 2 at most; paused and hidden off screen; a pause button for what moves alone; disposed on removal; labelled, or hidden with the scene told in words.
18. **Always a picture:** a poster first, and a still under reduced motion, below 1024 for a scene beside the words, without WebGL, on a failed shader or a lost context; its labels HTML, 12px or more.
19. **No custom cursor, tilt or magnetic button.** One pointer effect at most, where the brief asks or as a tech hero's scene (D6).
20. **Review it moving:** both directions and a fast flick, at 390, 768, 1366 by 680 and 1440, on touch, under reduced motion and without script.

## What a page may carry

**By the `motion` dial**

| `motion` | Tied to scroll | Canvas and film |
|---|---|---|
| 1 to 3 | Nothing. Anchor links may scroll smoothly | None |
| 4 to 5 | Nothing tied to scroll position. The page's one moment may start once when its section arrives | None |
| 6 to 7 | One reveal recipe on three sections at most ([Motion](motion.md)); one scrubbed effect, structural; native scrolling | None |
| 8 to 10, the default 9 | Add one pinned, scroll-driven chapter (three screens at most), parallax on two decorative layers (10% travel) and smooth scrolling | Tech kinds: one effect family (E1), a canvas among them. Any kind: a scrubbed film from supplied clips |

Below motion 8, never more than three kinds of motion beyond state feedback on one page; from 8, one of each kind, all on ([Motion](motion.md)). A scrubbed effect, a pin and parallax each count as one, and a pinned chapter whose scrub is its own animation counts once. Smooth scrolling is how the page scrolls, not a kind of motion.

**By business kind**

| Kind | Scroll effects | Canvas, WebGL, shader, pointer effect | Lead picture |
|---|---|---|---|
| `software`, `gaming`, `hardware` | As the dial allows | One effect family a page; one canvas at motion 8 to 10 or when asked | The interface; a device's photographs; a game's own art |
| `product`, `service` | As the dial allows, carried by photographs and type | None, unless the brief asks for 3D: then the product's own render or model, as its picture | The customer's photographs |
| `place` | As the dial allows, carried by photographs and type | None | The customer's photographs |

**By visitor mode.** `persuade` is the default and everything here is written for it. `experience` (a showpiece, a portfolio) may page in `100svh` steps and may be a film from top to bottom. `read` may carry a progress spine. `read` and `operate` scroll natively, and `operate` carries none of this.

**The subject before the effect.** Where the visitor expects to see the product, the device or the world of the game, no effect takes its place. Tested pages bear this out: an industrial robot arm rendered as a flowing silk shader next to its order form, and a game left unnamed and shown only as an abstract effect, both lost to plain pages that showed the real thing; a cargo bike page with no bike on it rated 3 out of 10.

## Words used here

| Term | Meaning |
|---|---|
| Scroll reveal | An element fades or slides into place as it enters the viewport. Time-based, runs once |
| Scroll-driven, scroll-linked, scrubbed | Progress is tied to the scroll position, so it runs back when the visitor scrolls up |
| Parallax | Background and foreground move at different speeds while scrolling, which reads as depth |
| Pin | An element held in place while the page scrolls a set distance past it |
| Track and stage | The tall element whose height is the pin's duration, and the sticky element inside it that is held |
| Horizontal section | A pinned stage whose content moves sideways as the page scrolls down |
| Scroll moment | The page's one memorable motion, when it follows the scroll inside its own section |
| Big scene | One stretch where the whole screen becomes a scene driven by scroll |
| Scrubbed film | A pre-rendered clip whose `currentTime` follows the scroll |
| Smooth scrolling | Smoothing laid over native scrolling, so the page follows the wheel with a short ease. ScrollSmoother on a GSAP page, Lenis on a `motion` page |
| Scroll-jacking | In the house, the pinned, scroll-driven chapter: while it holds, the scroll drives its animation instead of moving the page. Never a script that takes the wheel or the touch away (trapping, forced paging, a changed flick), which no page does |
| Page transition, view transition | Motion between routes or states; a view transition is the browser morphing from one state or page to the next, connecting the elements the two share. Not a scroll effect, and one page has no routes ([Motion recipes](motion-recipes.md)) |

## Rules for anything tied to scroll

**Budget**

- **On by default from motion 8.** At the default 9 the page carries one pinned chapter and one scrubbed effect (often the same section) beside the reveal-once in [Motion](motion.md). Give the chapter the content with a real sequence: how it works, a process, a before and after.
- **One of each.** One pinned chapter, one scrubbed effect, one pair of parallax layers: a second of any family competes for the same attention. Each counts as one kind, a pinned and scrubbed chapter once; below motion 8 a page has three kinds beyond feedback at most.
- **Everywhere else, scrolling moves nothing:** cards, rows and tiles do not reveal (no fade, rise, stagger or mask wipe), nothing drifts, the ground does not change tint with the scroll, no marker tracks the current section, and no number counts up as it comes into view. That is the strict reading; the house allows its single reveal recipe beside the pattern at motion 6 and up.
- **Calm around it.** The effect's own section and its neighbours hold no moment. A tech page has three beats at most (the effect, the scene, the moments); two never sit in adjacent sections, a calm section separates them, and the last third of the page is calm before the close.

**Targets**

- **Structural only:** a pinned section, one display element, a hairline, figures. Never prose.
- **Never a card, a photograph that is content, pricing, an FAQ, a quotation or the footer.** Nothing on a card moves on scroll.
- **Never the hero h1,** whose entrance is the load animation. No element carries both.
- **Animate only transform, opacity and `clip-path`, on layers whose size is fixed.** Never `width` or `height`, and never an SVG clip that has to repaint on each frame.

**The finished state**

- **Base CSS is the complete page.** Everything the effect shows is real text and real pictures in the markup, in reading order, and the finished composition says all of it. Reduced motion, a small screen, no script, a failed module and a browser without support all show that composition, which is also the effect's last frame.
- **Finished at both ends.** At the top and at the bottom of its section a scrubbed effect shows a complete state, so any screenshot of the section is a whole section. A strict form completes every transition before the section's top has travelled a fifth of the way down the screen.
- **Text is live at every step:** opacity 1 and 4.5:1 while it is on screen. Nothing moving crosses words being read, and a statement reads whole at every rest.
- **No caption explains the effect,** under it or beside it. No card chrome, chips or labels fly with the scroll. A data scene's labels on its own points are part of the picture, not chrome ([A scene behind the page](#a-scene-behind-the-page)).

**The mapping**

- **`linear`.** Scrubbing maps scroll distance to progress one to one.
- **Reversible.** Visitors scroll up, so every move also plays backwards. That is free and expected; test it.
- **A scrubbed change takes about half of its share of the scroll and holds for the rest,** so the visitor can rest on each state.
- **The visitor's own scroll, smoothed or not.** The stage holds while the scroll drives it; nothing captures the wheel, and a flick carries straight through.

**Where it runs**

- **Not below 768, and not under reduced motion,** for pins, parallax, horizontal sections, film, canvas and smooth scrolling (which also stays off on touch): there the page is the finished composition, scrolled natively. A light scrubbed change (one paragraph's colour, one picture's clip) may run on a phone.
- **Height stays in rhythm.** A section with a scroll effect is one or two screens at rest, like any other, and is never padded to a height for the effect's sake.

**Mechanics**

- **Reveals and threshold states:** `ScrollTrigger.batch()`, once, on a GSAP page; IntersectionObserver elsewhere.
- **On a GSAP page, ScrollTrigger** for everything the scroll position drives, at every width. With the smoother running, CSS `animation-timeline` and `position: sticky` follow its wrapper, which never scrolls, so neither is used there.
- **On a page that scrolls natively, CSS `animation-timeline`** when the scroll position itself is the input; then `motion` scroll values where CSS cannot sequence the effect or a browser without `animation-timeline` must still get it. Never two engines on one page.
- **A passive, frame-throttled scroll listener** only where neither can say it (direction, a value another element needs), written to a custom property once a frame. No work ever hangs on a raw `window` scroll handler: it fires for every frame of scrolling and is what makes phones stutter.

## Reveal on enter, in one paragraph

A reveal is not scroll-linked: it is a short timed animation that an observer or a ScrollTrigger starts once. The house recipe is one a page: a fade and a 12px rise over 500ms, once, when a fifth of the element is visible, on a section's visual or group and never card by card, with the content present without script ([Motion](motion.md), [Motion recipes](motion-recipes.md)); on a GSAP page it is one `ScrollTrigger.batch()` ([The default page](motion-gsap.md#the-default-page)). Two other forms are worth knowing. A picture can be uncovered from the top: it starts clipped to nothing with `clip-path: inset(0 0 100% 0)` and transitions to `inset(0 0 0 0)` in 600ms on the travel curve, started by an IntersectionObserver or by `useInView` with `once: true` and a `-100px` margin. It belongs on marketing pages, never in an interface used every day, and it runs a single time: replaying it on every pass makes the page fight the person reading it. The other form lifts every section 32px with a fade over 600 to 800ms, also once and not replayed on the way back up; the house keeps the "once" and rejects both the distance and the "every section".

## Scroll-driven CSS

`animation-timeline` ties a CSS animation's progress to scrolling, with no script.

These forms are for a page that scrolls natively: one whose engine is `motion` (Lenis keeps the native scroll), one at motion 7 or less, or one whose direction records native scrolling. On a GSAP page each is written with ScrollTrigger instead ([The same with ScrollTrigger](#the-same-with-scrolltrigger)): under the smoother, `view()` and `position: sticky` follow the nearest scroll container, the smoother's wrapper, which never scrolls, so an effect would hold its first frame and a stage would never stick.

- **`scroll()`** follows a scroll container's position: `animation-timeline: scroll(root)` runs from the top of the page to the bottom.
- **`view()`** follows an element's own passage through the viewport. `animation-range` picks the slice: `entry 20% cover 45%`, `contain 5% contain 30%`, `entry 0% entry 60%`.
- **A named timeline** lets children follow their container: the ancestor declares it (`view-timeline: --run block`) and each descendant reads it (`animation-timeline: --run`). Anything inside a pane that is stuck in place cannot use its own `view()`, because it is not travelling through the viewport.
- **Order matters.** The `animation` shorthand resets `animation-timeline` and `animation-range`, so declare those after it.
- **Support.** Chrome, Edge and Safari have it; Firefox keeps it behind a flag. Always give the static fallback, which here is simply the base CSS.
- **No polyfill for scrubbing.** A browser that runs script but lacks `animation-timeline` gets at most the reveal-once: an observer sets a class, and the hidden starting state is written only under a class that script puts on the root. A browser with neither script nor support already shows the static layout, which is the finished page.

```css
/* Scroll choreography is written in this block and nowhere else */
@media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    /* rules that follow the scroll */
  }
}
```

The width condition may be dropped only for a light scrubbed change on one element (a paragraph's colour, one picture's clip), which a phone can afford; the other two conditions always stay.

Five patterns follow: a scrubbed heading, a statement that lights up, a pinned chapter, a progress spine and a sticky diptych. A page uses one as its scrubbed effect, and the pinned chapter or the diptych as its one pin.

### A scrubbed heading

One display element a page: a mid-page statement, never the hero h1. At rest it is fully drawn; the guarded rule wipes it in from the left as it crosses the viewport.

```css
.say-big { /* nothing here: at rest the heading is complete */ }

@media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .say-big {
      animation-name: say-big-draw;
      animation-timing-function: linear;
      animation-fill-mode: both;
      animation-timeline: view();
      animation-range-start: entry 20%;
      animation-range-end: cover 45%;
    }
  }
}

@keyframes say-big-draw {
  0%   { clip-path: inset(0 100% 0 0); translate: -0.25em 0; }
  100% { clip-path: inset(0);          translate: 0 0; }
}
```

### A statement that lights up, word by word

One candidate for the page's one moment (some approaches put it on every landing page; the house does not). A large statement of two lines or more stands below the hero in a section of its own. Its words change from a muted tone to full colour in reading order, one at a time as each passes a trigger line, never the whole block together; under reduced motion it is at full colour from the start.

- **Start from `muted-foreground`,** a tone that already meets contrast. Starting words at 25 to 35% opacity, or dimming a step to 0.2, leaves text on screen nobody can read; a careful version rests near 4:1 for that reason.
- **Two honest drivers.** Triggered: as each word passes the line it takes a short `ease-out` colour transition (an observer per word, or one listener coalesced to a frame). Scrubbed: each word is given its own slice of the section's scroll range, mapped linearly, so it reverses on the way up. The triggered form is the one that may ease; once progress follows the scrollbar, the scroll rules above require the scrubbed, linear form.
- A fuller form sets one strong word in `primary` and keeps the statement between 12 and 40 words. The working recipe is in [Motion recipes](motion-recipes.md).

### A pinned chapter

While the section is held, its steps light up one after another. The tall track declares a named timeline and each step reads one slice of it. Being a pin, it appears from motion 8 (so by default), as the page's single pinned chapter of three screens at most, and never under reduced motion, below 1024 wide or 680 tall ([Pinning](#pinning)). This is the form for a page that scrolls natively; on a GSAP page ScrollTrigger pins it ([The same with ScrollTrigger](#the-same-with-scrolltrigger)).

The markup: a `section.walk` (the track, labelled by its h2) wraps one `div.walk-hold` (the stage), which holds the h2 and an `ol.walk-list` of the three steps, each a short line of real text.

```css
/* At rest: the heading and the list, as tall as they naturally are */

@media (min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .walk      { height: 300svh; view-timeline: --walk block; }   /* track length = how long it holds */
    .walk-hold { position: sticky; top: 6rem; }                    /* 64px nav plus 32px of air */
    .walk-list > li {
      animation: walk-step linear both;
      animation-timeline: --walk;
    }
    .walk-list > li:nth-child(1) { animation-range: contain 0% contain 33%; }
    .walk-list > li:nth-child(2) { animation-range: contain 33% contain 66%; }
    .walk-list > li:nth-child(3) { animation-range: contain 66% contain 100%; }
  }
}

@keyframes walk-step {
  0%, 15% { color: var(--color-muted-foreground); translate: 0 8px; }
  50%, 100% { color: var(--color-foreground); translate: 0 0; }
}
```

Each step changes in the first half of its slice and holds for the rest, as the mapping rules ask. The track and the sticky stage live inside the guards, never in base CSS: a phone and a reduced-motion visitor then get a section of natural height, not two screens of a held list. Steps change colour rather than fade from a low opacity, so every word stays readable.

### A progress spine

How far the reader has got, drawn as a 2px hairline along the page's edge rather than a bar in the chrome. It reports a quantity, so `linear` is the honest mapping. Below 768 it is not drawn, since it would take the gutter.

```css
.read-rail {
  display: none;
}

@media (min-width: 768px) {
  .read-rail {
    display: block;
    position: fixed;
    top: 0;
    bottom: 0;
    inset-inline-start: max(1rem, 2vw);
    inline-size: 2px;
    background: var(--color-border);
  }
  .read-rail-fill {
    block-size: 100%;
    background: var(--color-primary);
    transform-origin: 50% 0;
    scale: 1 0;
  }
}

@media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: scroll()) {
    .read-rail-fill {
      animation: read-rail-run linear both;
      animation-timeline: scroll(root);
    }
  }
}

@keyframes read-rail-run {
  100% { scale: 1 1; }
}
```

The markup is a `<div class="read-rail" aria-hidden="true"><div class="read-rail-fill"></div></div>`: decoration that repeats what the scrollbar already says. It suits `read` mode only (a long article, documentation). On a `persuade` page the nav is the only thing that floats or sticks, and a stricter reading forbids the progress line altogether.

### A sticky diptych

A split with one side held: text on the left stays while figures scroll past on the right, or one visual stays while three or four short panels pass and change what it shows (a state, a crop, a step).

```css
.pair {                                   /* at rest: one column, nothing held */
  display: grid;
  gap: 1.5rem;
}

@media (min-width: 1024px) {
  .pair      { grid-template-columns: 5fr 7fr; align-items: start; }
  .pair-flow { display: flex; flex-direction: column; gap: 4rem; }
  .pair-flow > figure { aspect-ratio: 16 / 10; min-block-size: 440px; }
}

@media (min-width: 1024px) and (prefers-reduced-motion: no-preference) {
  .pair-keep { position: sticky; top: 6rem; }   /* under the 64px nav */

  @supports (animation-timeline: view()) {
    .pair-flow > figure {
      animation-name: pair-arrive;
      animation-timing-function: linear;
      animation-fill-mode: both;
      animation-timeline: view();
      animation-range-start: entry 0%;
      animation-range-end: entry 60%;
    }
  }
}

@keyframes pair-arrive {
  0%   { opacity: 0.3; translate: 0 12px; }
  100% { opacity: 1;   translate: 0 0; }
}
```

- Proportions: five columns held against seven that scroll; each scrolling figure 16:10 and 440px tall or more; a single column with nothing held below 1024; the held side docks under the sticky nav. A narrower cut-off near 60rem is also in use; the house breakpoint is 1024.
- The scrolling figures move, so their own `view()` timelines work; the held side holds from one diptych to the next.
- Seen as a composition: a visual that keeps its place across six or seven columns while three or four short panels travel by beside it. It is a pin, so it follows the pinning rules below: from motion 8 (so by default), the page's one pinned chapter of three screens at most, and nothing held under reduced motion or below 768 (two columns start at 1024, so it holds only from there). On a GSAP page the held column is pinned by ScrollTrigger (`pin` on the column, `pinSpacing: false`, since the scrolling side already makes the height), because a sticky column does not hold inside the smoothed content. This is the "Pinned" composition [Layout](layout.md) offers; those conditions come with it.

## The same in `motion`

Use `motion` where it is the page's engine (a page that needs none of GSAP's work, or a project built on `motion`) and CSS cannot express the effect, or where a browser without `animation-timeline` must still get it. On a GSAP page, the default, the ScrollTrigger form below replaces this one. One guard covers width and reduced motion for every form below; on the server it answers `false`, so the static page is what renders first.

```tsx
"use client";

import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { motion, useMotionTemplate, useScroll, useTransform, type MotionValue } from "motion/react";

const GUARD = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

function useMedia(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", notify);
      return () => mq.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

type StepProps = Readonly<{ progress: MotionValue<number>; from: number; to: number; live: boolean; children: ReactNode }>;

function Step({ progress, from, to, live, children }: StepProps) {
  const y = useTransform(progress, [from, to], [8, 0]);
  const ink = useTransform(progress, [from, to], [0, 100]);
  const color = useMotionTemplate`color-mix(in oklab, var(--color-foreground) ${ink}%, var(--color-muted-foreground))`;
  return <motion.li style={live ? { y, color } : undefined}>{children}</motion.li>;
}

type StepListProps = Readonly<{ steps: readonly string[]; progress: MotionValue<number>; live: boolean }>;

function StepList({ steps, progress, live }: StepListProps) {
  const share = 1 / steps.length;
  return (
    <ol className="walk-list mt-12 grid gap-6 text-xl">
      {steps.map((step, i) => (
        <Step key={step} progress={progress} from={i * share} to={(i + 0.5) * share} live={live}>
          {step}
        </Step>
      ))}
    </ol>
  );
}

type ChapterProps = Readonly<{ heading: string; steps: readonly string[] }>;

export function Chapter({ heading, steps }: ChapterProps) {
  const track = useRef<HTMLElement>(null);
  const live = useMedia(GUARD);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  return (
    <section ref={track} className="walk bg-background text-foreground">
      <div className="walk-hold mx-auto max-w-7xl px-6">
        <h2 className="text-5xl font-medium">{heading}</h2>
        <StepList steps={steps} progress={scrollYProgress} live={live} />
      </div>
    </section>
  );
}
```

- **CSS still owns the layout:** the track's height and the sticky stage are the two rules from the pinned chapter, inside the same media guard and without the `@supports` wrapper. `motion` only supplies the values.
- **`useScroll({ target, offset })`** gives progress from 0 to 1 across the track; `["start start", "end end"]` runs from the track's top reaching the top of the viewport to its bottom reaching the bottom. `["start end", "end start"]` covers an element's whole passage, which is what parallax wants.
- **`useTransform`** maps progress to a value with no easing in between, which is the linear mapping a scrub needs. Each step uses the first half of its share and holds for the second. The colour is mixed in CSS from the two tokens, so no raw colour enters the component and the step is readable from its first frame.
- **Never set React state from scroll.** Motion values update outside React's render; state per frame re-renders the tree ([Performance](performance.md)).
- **Without a library:** one passive listener, coalesced through `requestAnimationFrame`, writing `--progress` on the element that reads it. The pattern is in [Performance](performance.md).

## The same with ScrollTrigger

On a page whose engine is GSAP, which at the default `motion` 9 is every marketing page ([Motion with GSAP](motion-gsap.md#when-gsap-is-the-engine)), ScrollTrigger drives every effect in this module and ScrollSmoother smooths the scroll. The rules of this module do not change; only the spelling does.

```js
const mm = gsap.matchMedia();

const navHeight = () => document.querySelector(".nav")?.offsetHeight ?? 0;

mm.add("(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)", () => {
  gsap
    .timeline({
      defaults: { ease: "none" },                                  // scrubbed means linear
      scrollTrigger: { trigger: ".walk", start: () => `top ${navHeight()}px`, end: "+=200%", pin: true, scrub: true },
    })
    .fromTo(".walk-list > li", { "--lit": 0, y: 8 }, { "--lit": 1, y: 0, duration: 1, stagger: 1 });
});
```

- **The guard is `gsap.matchMedia()`.** Outside its query nothing is created, and when the query stops matching everything made in it is reverted, so a phone and a reduced-motion visitor get the static section. Revert it with `mm.revert()` when the component leaves.
- **The track is the trigger's range, not a tall element.** `pin: true` holds the section and `pinSpacing` (on by default) adds the spacer; `end: "+=200%"` holds it for two more screens, three in all, the house ceiling. There is no tall track in the CSS, so the base layout is already the natural-height section.
- **Dock under the nav:** the trigger starts at the nav's height, the section brings its own top padding, and every anchor to it lands on that line. A chapter of cards rather than lit lines uses equal bands and a button per step ([Pinning](#pinning)).
- **The steps read without script.** Each step's colour is mixed from `muted-foreground` and `foreground` through `--lit`, which is 1 when unset; the rule is in [Motion with GSAP](motion-gsap.md#a-timeline-driven-by-scroll).
- **A ScrollTrigger sits on the timeline,** never on a tween inside it; `scrub` and `toggleActions` are never on one trigger. Refresh after fonts and images settle, and create triggers top to bottom.
- **ScrollTrigger at every width, not CSS first.** Under the smoother, CSS `animation-timeline` and `position: sticky` follow a wrapper that never scrolls, so on a GSAP page every scroll-linked effect is ScrollTrigger's: one code path then serves the smoothed page, the native one on touch and the static one under reduced motion.
- **The smoother is made first,** before any of these triggers, so that a pin is made for it ([ScrollSmoother](motion-gsap.md#scrollsmoother)).

## Pinning

A pin holds a stage in place while the page travels the length of its track, and the scroll drives what happens inside it. On a GSAP page, the default, it is ScrollTrigger's `pin`; on a page that scrolls natively it is `position: sticky` inside a tall parent, which needs no script. Neither ever takes the scroll away.

**The house limits**

- On by default from motion 8 (so at the default 9); one pinned, scroll-driven chapter a page; three screens at most (`end: "+=200%"` on a GSAP page, a `300svh` track on a native one; a slightly shorter 280vh track is also common).
- While it holds, the scroll drives it. The scroll is never captured: a flick or the End key carries straight through, and the chapter's last state is what remains.
- On at 1024 and wider and 680 tall, when its compact form fits; off otherwise and under reduced motion: no track, no sticky, the content at its natural height, each card under its step.
- It counts as one of the page's kinds of motion, and is its one pinned chapter.

**Building it**

- **The track is the duration.** A track of N screens holds the stage for N minus one screens of scroll. Put the other way, the track is the hold plus one screen: a section that stays live for two screens holds for one (1800px of track on a 1440 by 900 screen), which is the usual default.
- **At rest the section is one or two screens,** with its words under the nav like any other section. Give the stage a minimum height, not a fixed height: a fixed height cuts the composition and runs it over the next section.
- **Dock under the nav.** `top` is the nav's height plus a gap (64 plus 32 above); a stage at `top: 0` slides under the fixed bar. On a GSAP page the trigger starts at the nav's height and the section brings its own top padding; every anchor to it lands on that same line.
- **Compact, so it pins on a laptop.** A 13-inch window is 680 to 800 pixels tall, and a chapter that shows every step's text needs about 850: it falls back to a list on most laptops, and the moment the direction chose is lost there. Pinned, the heading steps down, the lead and every step's text but the current one's are kept for screen readers only, the cards stack in one corner, and the stage is one screen exactly. Measure the fit when the pin is made (heading and steps under the nav, with air) and fall back to the list if it fails. Check at 1280 by 800 and 1366 by 680.
- **Equal bands that change whole.** Each step owns an equal share of the track (the current step is `floor(progress × steps)`), and its card and text change whole as its band begins, never by a crossfade the scroll can stop half-way. A camera or a drawing may move continuously across the boundary between two bands and rest through the rest of each.
- **No snap, and a way to every step.** Never snap the chapter: under a smoother the snap reads the trailing position and pulls a flick, Page Down or End back a step. The Page keys move most of a screen and will pass some bands, so each step's title is a button (`aria-current="step"` on the current one) that scrolls to the middle of its band.
- **Animate what is inside the stage,** never the stage.
- **A deterministic height.** Fonts and images that arrive late move where the pin starts and ends; reserve their space.
- **Sticky needs room and no clipping ancestor.** A parent with `overflow: hidden` or `auto` between the stage and the page scroller stops it sticking; use `overflow: clip` where clipping is needed. Under a smoother, sticky does not hold at all: a GSAP page pins with ScrollTrigger.
- **Release matters as much as hold.** A pinned scene is its scroll distance and how it lets go, not just `position: sticky`: watch it enter, hold and leave in both scroll directions, and on a phone.
- **Order and focus.** DOM order is the visual order. When focus lands on something inside the sequence that is not on screen, scroll the page to that step's point on the track, so the focused element is visible.
- **How long each state gets.** In a run of photo chapters, about two thirds of a screen of scroll per chapter works: the change uses less than half of that and the picture rests for the remainder.

**Variants worth knowing**

| Variant | What holds | What changes |
|---|---|---|
| Pinned chapter | A heading and a list | Steps light up in slices of the track |
| Sticky diptych, pinned composition | One side of a split, six or seven columns wide | Three or four panels scroll past; the held visual changes state, crop or step |
| Pinned chapters | A feature section, for two screens | Two to four steps open one at a time on the left; one frame on the right changes whole to each step's picture as its band begins |
| Photo chapters (for `place`, `product` and `service`) | A page-wide photograph under an h2 | Three to five photographs, each uncovered from its foot; a panel at the lower left changes to that chapter. Three screens live, four with four or five chapters |
| Horizontal section | A viewport-sized stage | A row of panels moves sideways ([below](#horizontal-sections)) |

The sticky track above is the path for a page that scrolls natively. On a GSAP page, the default, ScrollTrigger pins instead, because a sticky stage does not hold inside the smoothed content: `pin: true` on the timeline's trigger with `start` at the nav's height, `end: "+=200%"` (three screens in all) and `scrub: true`, `pinSpacing` left on, the children tweened and never the pinned element, all inside `gsap.matchMedia()` with the guard above ([The same with ScrollTrigger](#the-same-with-scrolltrigger), [Pinning in Motion with GSAP](motion-gsap.md#pinning)).

## Parallax

Layers that move at different speeds as the page scrolls. Depth comes from the difference in speed, not from the amount of travel.

**The house limits**

- From motion 8 (so by default), one pair: two decorative layers at most; 10% of travel.
- Off below 768 and under reduced motion. Parallax is one of the motions most likely to disorient, so it is used sparingly and removed, not shortened, for those visitors.

**Rules**

- **Decoration only.** Background and decorative layers; never text, never a control, never the picture a section is about. Parallax on body copy hurts reading and can cause motion sickness.
- **Background slowest, foreground fastest.**
- **Clip the wrapper** and give the layer bleed at least as large as its travel, so no edge shows.
- **Mark the layer `aria-hidden`:** it is decoration.
- **The wider range** in common use is 5 to 15% of travel on three or four layers at most; past that each layer adds cost and little depth. The house takes the middle of the range and half the layers.
- **Film numbers, for scale.** Measured layered pans in professional film move neighbouring layers at speed ratios of 2 to 2.4 (a middle layer peaking at 0.05 to 0.06 of the frame's width per frame against 0.025 for the layer behind it), with exits staggered (one layer clipped at 1.54s, the next at 1.92s) and some layers not scaling at all (one keeps its own scale through a 3.7x cut; a label travels a quarter as far as the figure beside it). Those are film values ([Video](video.md)); on a page the ratio between two layers is set by the 10% ceiling.

```css
.depth {
  position: relative;
  overflow: clip;
  view-timeline: --depth block;
}
.depth-back {                      /* decoration, aria-hidden in the markup */
  position: absolute;
  top: -6%;
  bottom: -6%;                     /* 6% of bleed each way covers 5% of travel */
  left: 0;
  right: 0;
}

@media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .depth-back {
      animation-name: depth-drift;
      animation-timing-function: linear;
      animation-fill-mode: both;
      animation-timeline: --depth;
    }
  }
}

@keyframes depth-drift {
  0%   { translate: 0 -5%; }
  100% { translate: 0 5%; }
}
```

On a GSAP page, the default, the drift is one scrubbed tween inside the `gsap.matchMedia()` guard: `gsap.fromTo(".depth-back", { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: ".depth", start: "top bottom", end: "bottom top", scrub: true } })`, one trigger for both layers where they share a band ([Motion with GSAP](motion-gsap.md#scrolltrigger)). It runs with or without the smoother, which is why the smoother's own `data-speed` is not used. The CSS above is the form for a page that scrolls natively; in `motion`: `useScroll({ target, offset: ["start end", "end start"] })`, then `useTransform(scrollYProgress, [0, 1], ["-5%", "5%"])` on the layer's `y`, applied only while the guard above is true.

## Horizontal sections

A pinned stage whose row of panels moves sideways while the page scrolls down. It is a pin, so it is the page's one pinned chapter, from motion 8. The CSS and `motion` forms below are for a page that scrolls natively; on a GSAP page, the default, it is ScrollTrigger's (last paragraph).

- **Three panels at most:** three screens of track.
- **Linear.** Sideways position must follow scroll one to one, or the two drift apart; this is the most common mistake with the pattern.
- **Move a wrapper inside the stage,** never the stage.
- **The base is a vertical stack.** Below 768, under reduced motion and without script the panels are ordinary blocks, one under another.
- **No sideways page scroll.** Size panels from the stage (`100%`), never `100vw`, and clip the stage.
- **Focus.** A clipped stage cannot scroll a focused element into view by itself: on focus inside a panel, scroll the page to that panel's point on the track.
- **Nothing inside reveals card by card.** A figure inside a panel may respond to the sideways movement once.

```css
.h-row { display: grid; gap: 1.5rem; }                              /* base: a stack */

@media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
  .h-track { height: calc(var(--panels) * 100svh); }                /* --panels is set on the track; three at most */
  .h-stage { position: sticky; top: 0; height: 100svh; padding-top: 4rem; overflow: clip; }   /* clears the 64px nav */
  .h-row { display: flex; gap: 0; height: 100%; }
  .h-row > * { flex: 0 0 100%; }
}
```

```tsx
const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${(panels.length - 1) * 100}%`]);
// <motion.ul className="h-row" style={live ? { x } : undefined}>…</motion.ul>
```

On a GSAP page the row moves by a scrubbed tween of a wrapper's `x` with `ease: "none"` (required: any other ease breaks the one-to-one mapping), pinned by its section, with `invalidateOnRefresh: true` so a resize re-reads the distances; anything reacting to the sideways movement names that tween as `containerAnimation` and can neither pin nor snap. The recipe is [Horizontal sections in Motion with GSAP](motion-gsap.md#horizontal-sections); its `matchMedia` guard keeps the vertical stack below 768 and under reduced motion.

## Smooth scrolling, snapping and scroll-jacking

- **Smooth scrolling is on by default from motion 8** (X3), through ScrollSmoother, since GSAP holds the scroll on every new page (D5; [ScrollSmoother](motion-gsap.md#scrollsmoother)); Lenis only in a project that already ships it. Only for a wheel or a trackpad at 768 and wider: on touch, below 768 and under reduced motion the page scrolls natively, and a page at motion 7 or less, in `read` or `operate` mode, or under a brief that asks for a plain page scrolls natively everywhere.
- **What smoothing must keep.** Anchors land on their target under the nav, change the address and move focus there. The keyboard moves the page: Space, the Page keys, the arrows, Home and End, and Tab brings a focused element on screen. The browser's find brings its match on screen. Assistive technology reads the page in order. Test each with the smoother on; where one fails and cannot be fixed, the page scrolls natively.
- **Scroll-jacking, in the house sense, is the pinned chapter:** while it holds, the scroll drives its animation instead of moving the page. That is all it means. Nothing captures the wheel or the touch, nothing changes how far a flick travels, nothing pages the visitor without asking, a flick or the End key carries straight through the chapter, and content scrolled past quickly is never left hidden.
- **Lenis on a `motion` page** keeps the native scroll position and moves it with an ease, so `position: sticky`, CSS `animation-timeline`, the keyboard and find work under it as they do without it. Create it only where the same media query allows (a wheel or trackpad, 768 and wider, no reduced-motion preference), leave its touch smoothing off, and destroy it when the query stops matching. The kit carries no Lenis: a page on `@kit/motion` scrolls natively ([The kit](kit.md)).
- **No page-wide snapping** unless the direction names it. `scroll-snap-type` on the page scroller, or paging in `100svh` steps, belongs to a direction that declares it, at variance 8 to 10 or in `experience` mode. Snap inside a small scrolling row that the visitor drags (a row of cards on a phone) is a component matter ([Components](components.md)); snapping to the pinned chapter's own steps is the direction's call.
- **Anchors.** Where the smoother runs they go through `smoother.scrollTo` ([The default page](motion-gsap.md#the-default-page)), and the root's `scroll-behavior` stays `auto`, since ScrollTrigger and the smoother set the scroll position themselves. On a page with no ScrollTrigger they may glide: `scroll-behavior: smooth` on the root, inside `@media (prefers-reduced-motion: no-preference)`. On every page `scroll-margin-top` on targets keeps a heading from landing under the fixed nav.

```css
@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }   /* only on a page with no ScrollTrigger */
section[id] { scroll-margin-top: 5rem; }       /* the 64px nav plus a gap */
```

- **Spotting it in a reference.** Sites published with Framer smooth their scrolling with Lenis, which gives itself away as a `lenis` class on the `html` element or a `lenis` object on `window`, where its settings can be read. Knowing what the reference does is not a reason to copy it.
- **An edit to a project that already ships a smoother** leaves it alone until a redesign is asked for. A GSAP page takes ScrollSmoother and never a `scrollerProxy` onto another library: the smoother comes from the page's one engine. ScrollToPlugin is seldom needed, since the smoother's `scrollTo` carries anchors where it runs.

## Scroll moments and big scenes

Two kinds of scroll storytelling are described here as Devault's own vocabulary: moments, which live inside one section, and big scenes, which take over the screen. Neither comes with code; build them from [Motion recipes](motion-recipes.md) and the rules below.

### Scroll moments

A scroll moment lives inside a section of its own that is one or two screens tall; if it holds anything, it does so with `position: sticky` inside that section and nowhere else. It is scrubbed, so it reverses as the visitor scrolls back up, and both its first and last frames are complete. A moment that begins when its section arrives instead of following the scrollbar (a photograph developing) plays once, in 1.6 to 1.8s. Its words are real and readable with the motion off. On a phone only the light moments run, those that change a transform, a clip, a filter or a colour on one picture or one paragraph; the rest show their still there, as they do under reduced motion. A strict reading treats as a phone anything narrower than 640px, or a touch screen held sideways and shorter than 500px.

| Moment | As the visitor scrolls | It needs | On a phone and under reduced motion |
|---|---|---|---|
| Statement lights up | A big statement waits in a half-strength tone near 4:1 and darkens to full ink word after word as each reaches mid-screen; one key word takes the accent | 12 to 40 words | Runs on a phone; under reduced motion it is in full ink |
| Giant type, picture passing | Two to four words set at 12vw act as a window onto a photograph, tinted 35% with the ink colour, that slides upward through the letters | A detailed photograph in middle to dark tones; tech kinds | The photograph stays put inside smaller letters |
| Letters assemble | Two to five very large words (around 28 letters) whose letters fly in and settle into a line, complete before the line reaches mid-screen | The statement and one or two lines below it | The statement, set normally |
| Line carries the colour | The next section's new ground is revealed as a one-pixel accent line rises from the bottom of a panel still in the old ground; each block shows complete once the line is past it | A section whose ground differs from the one above | The section on its own ground |
| Iris opens | As above, but a disc grows from the centre with a thin accent ring at its rim | As above | As above |
| Closing lift | The final content section lifts away like a sheet of paper to uncover the closing photograph, on which the closing line and the action fade in | A closing photograph, a line of 3 to 7 words, one action | An ordinary closing section |
| Pinned chapters | See [Pinning](#pinning) | Two to four steps, each a title and two lines with its own picture | Nothing held: the steps as static rows |
| Photo chapters | See [Pinning](#pinning) | Three to five photographs of one place, product or job that appear nowhere else on the page | May run on an upright phone at least 600px tall; under reduced motion the chapters sit side by side |
| Window parallax (no longer offered) | A wide photograph framed in a window travels slightly slower than the page around it | One photograph | The photograph, still |

How the house reads the table: the first six are scrubbed effects, open from motion 6 as the page's one moment. The chapters and the window are pins and parallax, so from motion 8 (on by default at 9), and off under reduced motion and below 768 (running photo chapters on an upright phone is the other approach, not the house's); chapters count as the page's one pinned chapter of three screens at most. No moment hides a headline on load or sits inside a card, and nothing in one blinks, bounces or overshoots.

### Big scenes

A big scene is a single stretch of a tech page in which the scroll turns the whole screen into a scene.

**Who gets one**

- **Tech kinds only** (`software`, `gaming`, `hardware`). A place, a service and an ordinary product are shown in photographs.
- **One a page at most,** and only if the brief supplies what that scene needs: the customer's own photographs, screen and words. For a game, key art and in-engine captures count as photographs. If a need is missing there is no scene, and a scene never replaces pictures the customer should supply. A game without art puts its name in large type over photographs of the game's setting, not over an effect.
- **Chosen by a draw** from the scenes whose section, kind and needs fit, weighted, and skipping the last three the account used; the plan names the scene and its section ([Direction](direction.md)).
- **It is the page's only effect.** No shader ground and no second WebGL anywhere. One moment may still appear (two on a page of eight sections or more), but not in the scene's section or next to it.
- **The hero is one screen at rest.** Only a scene whose rest height is one screen may be the hero; a scene that rests at two screens sits below the hero as a two-screen section under its own h2.
- **The two object scenes** draw something the customer's own business deals in (for a card-game engine, a deck; for an edge network, a globe), never something borrowed from a different business.

**Rules**

- **Complete without the motion.** Everything the scene says is also in the markup as real text, in reading order, and in its finished composition.
- **The visitor's scroll only,** smoothed where the page smooths it. The stage holds while the scroll drives it; the wheel is never captured. On a GSAP page the stage is pinned by ScrollTrigger.
- **Height.** While live, the section is its hold plus one screen, which is two by default. At rest its rest height is a minimum, never a fixed height. At 390 wide, a resting composition that fills less than half its screen looks empty: check it.
- **Below 768, a still or the light version, never the whole scene.** Every scene shows its finished composition on a phone, apart from the two type scenes marked light, which run flat with nothing overlapping.
- **Reduced motion, no script, or a module that fails to load:** the finished composition, which is the same frame the hold ends on. Object scenes show a still of the object and never start WebGL.
- **WebGL:** one context per scene at most. It exists only while its section is live and no more than one screen away; when the section moves out of range it is destroyed. A still always sits underneath, for when WebGL or the shader fails.
- **Text on a photograph** sits on a solid band of the page's ground or on a calm, dark area of the picture, at 4.5:1 (3:1 for display sizes). No scrim and no gradient over the picture.
- **Cost:** only `transform`, `opacity` and `clip-path`, on layers of fixed size.
- **Demo content is temporary:** in a shipped scene every picture, word and object belongs to the customer.

**The eleven scenes**

In the Kinds column, "tech" means a technical product, hardware or a network: the house kind `hardware`, or a `software` business about infrastructure.

| Scene | Family | What the scroll does | Needs | Kinds | Rest | Phone | WebGL |
|---|---|---|---|---|---|---|---|
| Descend through the weather | Camera through space | A photograph from above sinks through layers of cloud onto a second photograph of the place below; a band of the page's ground carries the name, a line and the action, then a statement | Two photographs of the customer's own site or world, one from high up, one from below with a calm lower half; a one-word name, a sentence of 8 to 14 words, a line of 3 to 7 words, a two-line statement | tech, gaming | 2 screens, below the hero | Finished | 0 |
| Shaped window over a fixed world | Mask and reveal | One still, full-bleed photograph behind a shutter in the page's ground; two windows widen, join, and the shutter scales past the screen so the reader pushes through | One wide photograph of the customer's site or world; a title of 3 to 7 words, one word of 6 to 12 letters, a lede of 18 to 32 words, one action | tech, gaming | 2, below the hero | Finished | 0 |
| Fixed hero object | Object scrub | A single product, held on a layer of its own, rotates as the page scrolls; one to four chapters of copy and specifications travel underneath it | An object render or the customer's cut-out photograph; a title, a line, an action; chapters of a heading, two lines and 3 to 6 specification rows | tech, gaming | 2, below the hero | The still, chapters as sections | 1 |
| Powers-of-ten pull-back | Camera through space | Opens on the product's interface filling the screen; the camera pulls back at a steady rate (scale eased in log space) until it is a device on the page's ground and the copy arrives beside it | The interface at true size (a 16:10 screenshot or HTML); a label, a heading, a line, an action | software, tech | 1; never the hero, because its first screen has no headline or action | Copy over the device | 0 |
| Product assembles into its action | Object scrub | The product's working screen builds itself in the order of its story, then folds back into its one action, which stands alone | The real screen as HTML with each part marked by its step; 4 to 6 real steps of 4 to 10 words; a closing line of 4 to 8 words | software | 1 | Copy and steps above the finished screen | 0 |
| Parts lock into the whole | Grid reassembly | One huge word steps back into the interface while its panels fly in from the four edges and lock; detail layers ink in; the screen settles in a column at least 580px wide beside the heading | The real screen as HTML cut along its own panels, 2 to 4 detail layers; one word; a heading and 3 or 4 specification rows | software | 1 | The finished screen | 0 |
| Fly into the shape | Mask and reveal | The brand's own mark, holding the next chapter's photograph, rises, turns, and the camera flies into it until the photograph fills the page; a band rises with the title | The customer's mark as one closed path, never a plain circle; one photograph with a calm, dark middle; a title of 2 to 6 words; a sentence of 10 to 18 words | software, tech, gaming | 1 | Finished | 0 |
| Letter physics | Type choreography | A bold claim flies apart letter by letter in depth while its one-sentence answer arrives whole | A claim of 12 to 36 characters and an answer of 16 to 60; optionally one dark photograph | software, tech, gaming | 1 | Light: letters fade and drift | 0 |
| Object through giant type | Type choreography | A short quotation in huge capitals; one object falls down the wall, each line parting round it and turning from muted to ink | A quotation of 10 to 18 words in 3 to 5 lines of 9 to 13 characters; a credit of 5 words at most; one object | tech, gaming, software | 1 | Finished | 1 |
| The dot becomes the full stop | Type choreography | A large dot drops and the claim grows out of it one word at a time until the dot is the sentence's own full stop | One claim of 4 to 6 words ending in a full stop; optionally a line of 8 to 16 words | software, tech, gaming | 1 | Light | 0 |
| Letter bar floods the ground | Colour and ground | The camera zooms on a straight-stemmed letter (l or I) until its stem widens into the next section's ground | A statement of 2 to 4 words with an l or an I near its middle; the next statement of 4 to 8 words; an inverse section after it | software, tech, gaming | 1 | Finished | 0 |

Ids for the plan are these names in kebab case (`powers-of-ten-pullback`, `dot-becomes-the-full-stop`). Each scene is also wrong in particular places, and clashes with scenes and moments that resemble it (scenes in the second column, moments in the third, never on one page with it):

| Scene | Not when | Not beside |
|---|---|---|
| Descend through the weather | The customer has no pictures of its own site from above and below; the product is a screen (the hero already shows it); a place or local business; stock cloud pictures. Never the hero | Fixed hero object, pull-back, fly into the shape, shaped window. A headline with an entrance effect of its own, a pointer spotlight, window parallax |
| Shaped window over a fixed world | The product is a screen; a place or local business; the two windows would show two different pictures; the word is shorter than four letters. Never the hero | Descend, fly into the shape, fixed hero object. The same three moments as descend |
| Fixed hero object | Readouts (a dial, a number, a frame count) under the object; text on top of it; another moving ground behind it; a thing from a different business; a print effect on a product page. Never the hero | Object through giant type, pull-back, descend, shaped window. A headline with its own entrance, a pointer spotlight, a liquid hover |
| Powers-of-ten pull-back | As the hero; a stock room photograph standing for the place; a drawn device with a notch, keyboard or stand (a thin bezel is enough); two devices | Product assembles, parts lock. A headline with its own entrance, a pointer spotlight |
| Product assembles into its action | A screenshot sliced into parts; a counter or progress bar; a heading whose step count is wrong; next to the hero's product window; any page whose product is not the screen itself | Pull-back, parts lock. Lines rising into place |
| Parts lock into the whole | A drawn illustration or a screenshot cut into tiles; a screen without meaningful parts; a caption under it; any page whose product is not the screen itself | Pull-back, product assembles. Lines rising into place |
| Fly into the shape | A mark given depth, bevel or shading; a generic circle or square standing in for the mark; a light, bright photograph; text on the picture anywhere but the band | Descend, shaped window. Line carries the colour, closing lift |
| Letter physics | A glow or blur under the answer; a claim longer than 40 characters; a calm or clinical brief; a page about a physical product | The dot, letter bar. Statement lights up, giant type, letters assemble |
| Object through giant type | An archive or black-and-white photograph as the object; a line over 13 characters; an eyebrow over the quotation; an object from another trade; a place or local business | Fixed hero object, letter physics. Giant type, statement lights up, letters assemble |
| The dot becomes the full stop | The dot in the accent colour; a claim longer than six words; straight after another type scene | Letter physics, letter bar. Statement lights up, a rolling counter |
| Letter bar floods the ground | The accent on the stem; a stem letter with a curl, bar or serif; a light section after it | The dot, letter physics. Line carries the colour, statement lights up, giant type, letters assemble, iris opens |

A scene that rests at two screens cannot be the hero: whenever it does not run (a phone, reduced motion, no script) the hero would be two screens tall. It goes below the hero, in the place a statement section would take. Inside the product a scene's pictures arrive through slots and its object must be supplied; a scene that needs an object the customer has not supplied is not chosen.

## Scroll-scrubbed film

A landing page where scroll drives the playhead of a pre-rendered film: the camera dives from outside a scene into its interior and flows on to the next with no cuts. It is the technique behind scroll-through product pages: the camera really travels in the footage, and the scroll only moves the clock.

### When, and what must be supplied

- **Motion 8 to 10, and clips the customer supplies.** This skill generates no stills or clips and calls no paid image or video service. In the product a film exists only when the customer uploads it, and a generated film is an upload like any other.
- **How much of the page.** On a `persuade` page the film is the hero's sequence and obeys the pin limit: three screens of scroll, which is one dive or two short scenes, with ordinary sections after it. A whole page of five to seven scenes is an `experience` page, and right when the brief asks for exactly that.
- **The mechanic is fixed:** one continuous flight. If the brief wants cuts, chapters or paging, it wants a different page.
- **Never ship a film whose seams show.** If the footage cannot be made seamless, use its stills.

**What to ask the customer, or their film-maker, for**

| Item | Specification |
|---|---|
| Scenes | 5 to 7 for a whole-page film, taken from the subject's own chain of work, the last one the product and the action; 1 or 2 for a hero |
| Clip count | Dive and connector: N dives and N minus 1 connectors (2N minus 1 clips). Continuous take: N legs. Doubled when phones get their own chain |
| Desktop clips | 16:9, 1080p, one continuous camera move with no cuts, no text in frame, no audio. A dive or leg about 8 seconds, a connector about 5 |
| Stills | One per scene, 3:2, about 2,000px wide. They are the posters, the loading state and the reduced-motion page, so keep them |
| Phone clips | A second chain rendered natively at 9:16 (each scene composed on a 1080 by 1920 canvas, the subject at about 94% of the width, its visual centre at about 45% of the height). Never a centre crop of the landscape film: a crop shows only the middle of the frame |
| Framing | The focal subject horizontally centred with a little headroom, nothing essential at the far left or right: every clip is shown `object-fit: cover` |
| Seams | Each clip begins on the exact last frame of the clip before it (below) |
| One look | One generator or renderer for the whole chain, and one for all the stills |

### The camera

How the camera moves between scenes is the largest quality lever. There are two architectures and one variant.

| | Continuous forward take | Dive and aerial connector |
|---|---|---|
| For | Grounded, realistic or walkthrough worlds: real estate, hospitality, a factory, a shop | Diorama, miniature or god's-eye worlds only |
| How | One camera that only ever glides forward, first scene to last. Each leg starts from the previous leg's actual last frame and is given no end frame | A dive into each scene, then a connector that pulls up and out, flies over, and arrives above the next scene |
| Seams | Frame-identical, and the camera never reverses | Frame-identical, but direction reverses at every seam (a forward dive, then a backward pull-out) |
| Reads as | A single take | "Zoom out to the map, fly to the next island" in a miniature; a rewind or a stutter in a grounded world |
| Cost | Legs must be made one after another, so it is slower; interiors are refused more often by generators' content filters, so allow three attempts a leg | Dives can be made in parallel |
| Wiring | No connectors; a small crossfade, about 0.08 | Connectors between sections; crossfade 0.12 |

- **Why no end frame in a forward take.** An end frame that is a wide establishing shot forces the camera to pull back to reach it, which is the commonest cause of stutter. The legs still arrive in distinct places, because the description steers the content.
- **Locked isometric** is the forward take with the view pinned: the same high angle throughout, no rotation, orbit or tilt, the world sliding past beneath. The calmest look and the cheapest to redo. Long legs drift a little, so check each last frame for a turned view.
- If someone asks for the dive-and-connector form on a photoreal direction, say that it will read as a stutter, and confirm before anything is made.

**Seam physics**

- **Position continuity** comes from the frame handoff: the next clip starts on the previous clip's actual last frame.
- **Velocity continuity** means the camera never reverses across a seam. That reversal is the rewind stutter.
- **Inside one leg the camera is free.** A leg is one continuous render with no seam in it, so an orbit, a crane-up, a lateral track, even a push-in that eases back out, are all safe. "Forward only" is the seam's rule, not the leg's.
- **The handoff contract.** In its final second each leg eases into a slow, steady drift forward toward the next destination, and the next leg opens by carrying that same drift on.
- **Scroll is a scrubber,** so every move also plays in reverse. A seam whose velocity flips reads as a stutter in both directions.

**Choose the move from the concept**

| Concept | Move within a leg |
|---|---|
| Product, luxury retail | A slow half-orbit round the hero object, keeping it centred, then on past it |
| Real estate, hospitality | A steadicam glide through doorways; a gentle crane-up in an atrium |
| Industrial, process, logistics | A low lateral track alongside the line, foreground objects sliding past |
| Travel, outdoors, campus | A rise and reveal, then a descending swoop |
| Food, craft, detail | A push in close to the craft moment, an ease back, then on |
| Playful miniature | Dives and aerial hops: the connector is the grammar |

The safe default is a simple glide forward, and it is enough where the scene is the attraction. The more expressive the move, the likelier the leg ends off a clean forward drift, so inspect each leg's final frame before making the next: it should look like a still from a calm forward glide, without sideways blur or an orbit caught halfway. One bad handoff frame spoils every leg that follows.

**The seam law**

- **Both ends of a connector are the actual rendered frames of its neighbours:** it starts on the last frame of the dive before it and ends on the first frame of the dive after it. Never the original still. Every render of the same scene comes out slightly different, so a connector that ends on a fresh render of "the kitchen" will not match the next clip's own render, and the seam pops.
- **One generator for the whole chain.** Mixing them keeps position continuity, but each has its own motion, colour and grain, and the change reads as a small pop. The one tolerable exception is a single stubborn clip; a slight shift on one five-second connector beats a missing connector.
- **Only a generator that can start from a given frame can hold a seam,** and connectors also need one that can end on a given frame. One that only takes reference images conditions a shot; it cannot continue one.
- **The crossfade is insurance, not the method.** End frames land close, not pixel-perfect, so the engine dissolves a few frames at each seam. Frame-matched ends plus a small crossfade give no visible cut. A crossfade alone cannot hide a jump in content.
- **A missing connector is allowed.** Two dives crossfade directly, so a page can still be completed.

### Encoding

Scrubbing is setting `video.currentTime` from the scroll. Two things decide whether it works.

- **Seekability, not keyframe density.** Many static hosts do not serve byte ranges, which pins `video.seekable` to `[0, 0]`, clamps every seek to the first frame, and leaves the clip looking frozen. Fetch each clip whole as a Blob and play it from an in-memory object URL: a Blob is always seekable. That is also why the film does not need to be all-intra.
- **Do not trade quality for smooth seeks.** Encode at the native resolution, never downscaled or upscaled, at CRF about 20, with a short GOP of 8 instead of all-intra (all-intra swells an eight-second clip to about 25 MB; GOP 8 gives about 8 MB and scrubs well from a Blob), no audio track, fast-start, and a light sharpen, because video is softer than the stills. Encode every clip with the same settings.
- **Phone clips** are the portrait chain at 720 wide, GOP 4 and CRF 23: twice the keyframes roughly halves the decoding a seek needs, and a phone's seek cost grows with GOP length. If a low-end phone still stutters, shorten the GOP to 2 or go all-intra for those files, or raise the CRF to 24 to 26.
- **Stills** as WebP at quality 84, 1800px wide.
- The exact encoder flags are in [Performance](performance.md).

### How the engine behaves

No engine ships with this skill. This is how a working scroll-film engine behaves, with its numbers, for anyone building one.

| Part | Behaviour |
|---|---|
| Chain | Segments interleave: dive 0, connector 0, dive 1 and so on to the last dive |
| Track | Each segment is given some viewport heights of scroll, a dive 1.3 by default (a section may override it; an opening scene of 1.6 with a linger of 0.45 works well), a connector 0.9. The track is the sum of those plus one more viewport height, so the last flight completes. Recomputed on resize, orientation change and load |
| Loading | A clip is fetched as a Blob (muted, inline, preloaded) when the scroll comes within 1.6 viewport heights before its segment's start or after its end; a failed fetch can retry. Under reduced motion no clip is loaded. Clips stay in memory as object URLs |
| Scroll to time | Per frame, `current += (target - current) * 0.18`; `currentTime` is `current`, capped at 0.999, times the duration. A seek is issued only when the difference exceeds 0.008s (0.02s on phones), and never while the video is still seeking |
| Idle | Segments off screen whose value is within 0.002 of its target are skipped |
| Crossfade | 0.12 of a viewport height by default. A scene's opacity is a smoothstep (`x * x * (3 - 2x)`) of its distance outside its own segment; the current segment sits on top |
| Linger | Per section, 0 to 1 and at most 0.6. It bends the time curve so that the camera slows in the middle of the scene, just as the copy reaches full strength, and hurries on toward the next seam: with `c = x - 0.5`, `f(x) = (1 - L) * x + L * (4c³ + 0.5)`. It is monotone, `f(0) = 0` and `f(1) = 1`, so seam frames are untouched |
| Copy | One block per section. The first greets on landing and fades out over the first 62% of its segment; the last fades in over the first 40% and holds the action; the others peak at their midpoint. Copy drifts 4vh across its segment and takes pointer events only above half opacity |
| Active section | A dive's own section; during a connector it flips to the next section at 50%. The active state drives the section markers and the accent |
| Jump | A marker scrolls to the midpoint of that section's dive: smooth, or instant under reduced motion |
| Poster | Until a clip has painted, the still shows, scaling from 1.03 by a further 0.14 across the segment and shifted 2vw to one side above 860px and 2vw the other way at 860px and below (`translateX` of stageX minus 2vw, stageX being 4vw above 860px and 0 otherwise; no scale under reduced motion). It is hidden only on the video's first `seeked` event |
| Progress and hint | A 3px bar at the top filled by scroll progress; a scroll hint that fades over the first half viewport height; a particle layer that drifts at 5% of the scroll |
| Phones | A coarse pointer or 860px and narrower: phone clips and portrait posters when supplied; seek coalescing; each video primed on first touch (a muted play, then pause) so that iOS paints a sought frame; height-only resizes ignored, so the page does not jump when the URL bar slides; safe-area insets under the copy |
| Reduced motion | No clip is ever loaded. The stills cross-dissolve on scroll, with no scale, no copy drift, no smoothing and no particles |

**Its configuration, for reference.** For the film: the scroll per dive (1.3), per connector (0.9) and the crossfade (0.12). For each section: a still, a clip, optional phone versions of both, its own scroll and linger, an accent, and its copy. Then a list of connectors one shorter than the list of sections, with an optional phone list of the same length; an empty slot crossfades the two dives.

**Pacing.** Give the hero and the finale more scroll and some linger; keep transit scenes brisk. Prefer expressive motion in the footage and restraint in the scrub mapping: the two compound.

**The core, in a few lines**

```ts
// one clip in one track; `clip` is muted, playsinline, and shows the still as its poster
clip.src = URL.createObjectURL(await (await fetch(src)).blob());   // whole clip in memory: always seekable

let target = 0;
let current = 0;

addEventListener("scroll", () => {
  const box = track.getBoundingClientRect();
  target = Math.min(1, Math.max(0, -box.top / (box.height - innerHeight)));
}, { passive: true });

function frame() {
  current += (target - current) * 0.18;                             // ease toward the scroll position
  const time = Math.min(current, 0.999) * clip.duration;
  if (!clip.seeking && Math.abs(clip.currentTime - time) > 0.008) clip.currentTime = time;
  requestAnimationFrame(frame);
}
```

None of this runs under reduced motion, and the frame loop stops while the track is off screen.

### On a house page

A ready-made scroll-film engine tends to bring its own chrome: a frosted pill-shaped nav, a rail of dots, an eyebrow and tag pills on each block, a big numeral, a scroll hint, floating particles. On a page built to this skill:

- **The page's own nav, tokens and type.** No second nav, no eyebrow, no pills, no particles, no scroll hint beyond a plain cue in the first screen ([Tells](tells.md)).
- **The first block is the hero:** the h1, one sentence and the action, readable in the first screen. The last block is the close, with the same action.
- **Copy per scene:** a heading of three to six words and one plain sentence. It stands on a panel in `background` beside the calm side of the frame, or on the frame's calm part, and it measures 4.5:1 at the start, the middle and the end of its segment, because the picture under it changes.
- **All copy is real text in reading order,** present before any clip loads.
- **Phones:** the supplied portrait clips, or the stills. Never the landscape film cropped.

### Checking it

- **Seams.** Take a screenshot either side of each seam, just before and just after: the two frames must be almost identical. Judge by composition, not by a signal-to-noise figure: a correctly locked seam at 720p or 1080p can measure only 18 to 25 dB from detail shimmer, while a real mismatch shows as different composition or props.
- **Seeking.** `video.seekable.end(0) > 0`, no console errors, and `currentTime` tracks the scroll across each clip's range.
- **Phones.** An emulated or real phone with the processor throttled four to six times, scrolled fast: the clip tracks without freezing. The first scene shows at once and the video takes over the moment the page scrolls; test iOS Safari in particular. The portrait file is the one served (`videoWidth < videoHeight`), its poster matches its first frame, the page does not jump as the URL bar collapses, and rotating recomposes cleanly.
- **Reduced motion.** Stills only: no clip request in the network log, no particles.

| Symptom | Cause | Fix |
|---|---|---|
| A pop between scenes | The connector's ends were stills, not its neighbours' real frames | Take the real last and first frames |
| The camera seems to jump backwards | Velocity reverses at the seam | A continuous forward take |
| Frozen on the first frame | The host serves no byte ranges | Load the clip as a Blob |
| Very large files | All-intra encoding | GOP 8 and a Blob |
| Soft picture | Downscaled or over-compressed | Native resolution, CRF 20 or lower, a light sharpen; the stills remain the sharpest fallback |
| A pop only on some seams | Generators were mixed mid-chain | One for the whole chain |
| A phone stutters or freezes on a flick | The 1080p master is too heavy and seeks pile up | Phone encodes and seek coalescing |
| A blank scene on iOS | A muted video that never played will not paint a sought frame | Keep the still until the clip paints; prime on first touch; keep `muted` and `playsinline` |
| The page jumps while scrolling on a phone | Layout re-runs when the URL bar resizes the viewport | Ignore height-only resizes; keep the orientation path |
| Copy hidden by the notch or the URL bar | No safe-area offset | `env(safe-area-inset-bottom)`, and `viewport-fit=cover` in the viewport meta |
| The scene cropped to its middle on a tall phone | A landscape clip on a portrait screen | The native portrait chain |

## 3D and WebGL on a page

### When

- **One scene on every new page** (D6, E1, E7), written from [Three.js](threejs.md): the product's own idea in 3D on a tech kind; a supplied model on a product, the photographs still leading; on every other page a quiet scene made from one of D3's assets. It sits in the pinned chapter as its scrubbed effect, or in the hero's visual column when made from the hero's Devault asset (D3), and runs live only where it has a column or a band of its own ([A scene behind the page](#a-scene-behind-the-page)). An edit adds none, a clone only the one its inspiration has, and a brief can turn it off.
- **What it shows is the subject's own:** its screens, its data, its structure, a model the customer supplied, or a Devault asset; never a generic shape ([Tells](tells.md), depth as craft). Anything modelled in code that stands for a real thing is declared as a placeholder.
- **Photographs come first.** A physical product appears in photographs before anything else: the customer's own, a cut-out, or a CAD view supplied with the brief. A render of the product is used only when a model is supplied or the brief asks for one; without either, the page's scene is the quiet one, never a stand-in for the product built in code. A page carried by a render and a stock set of props looks like a scatter of random 3D objects.
- **One strong object moment a page,** never beside a second effect and never over a moving ground. On a product page with photographs, the photograph leads.
- **Never beside a photograph.** On a place only the quiet scene, in a band of its own. Never a second focal visual beside the product's picture; on a tech page the one effect may sit behind a render as its ground, never beside it.

### Reach for the lightest tool

| Tool | Good for | Notes |
|---|---|---|
| CSS 3D transforms | Orbits, flips, tilted planes, depth between a few layers | `rotateX()` and `rotateY()` with `transform-style: preserve-3d` are real 3D with no script. An orbit: `translate(-50%, -50%) rotateY(0) translateZ(72px) rotateY(360deg)` animated to the reverse rotations |
| SVG filter chains | Organic distortion: displacement maps, turbulence, morphology | Animatable from CSS |
| Canvas 2D, OffscreenCanvas | Custom drawing, pixel work; heavy drawing moved to a worker | No GPU context to budget |
| WebGL | Shader effects, post-processing and particle systems that CSS cannot express | In every browser. Libraries: Three.js, OGL (light), regl |
| WebGPU | More than WebGL can do | Chrome and Edge; Safari 26 and later; Firefox on Windows and macOS, behind a flag on Linux and Android. Always fall back to WebGL2: gate it on API detection and on a non-null `navigator.gpu.requestAdapter()`, so a blocklisted or headless GPU still reaches the fallback. A page seldom needs it |

Every technique degrades to something good: a CSS-only fallback that still looks right. Propose two or three directions and get a choice before building anything of this kind; it has the highest chance of producing something that must be thrown away ([`overdrive` in Modes](modes.md#overdrive)).

### What the one canvas may show

| Shows | When | Condition |
|---|---|---|
| The product itself, as a model | The product is a 3D thing and the visitor turns or inspects it | The model, or a render, is supplied. A model assembled in code from the brief's measurements is a stand-in: listed as a placeholder |
| A real system drawn from data | A globe of the customer's actual regions, a network that exists | The data is the brief's; it is a diagram of a real system ([Diagrams and charts](diagrams-charts.md)) |
| An effect ground or a shader | A tech direction that names it | One effect family a page ([Imagery](imagery.md)); [Shaders](#shaders) below |
| An object of the subject's own kind modelled in code | A tech page whose idea is a physical thing, or a brief that asks for 3D with no model | Under the rules below, and declared as a placeholder |
| A Devault asset given depth | A product page without a model, and every service and place page (D6) | One of D3's assets as the scene's material (a curved plane, a slow fold, layers that part), moved by the scroll; it counts as that asset's placement |

### Objects, renders and prints

Objects built in code come in a few families, plus a builder for a specific product. No code for them ships with this skill; these are the rules an object must meet to earn its place.

| Family | Entries | What it is |
|---|---|---|
| Print objects | cup, wheel, lamp, globe, cards | A common object built in code and shown either as a studio render (true materials, the accent on a single part, soft shadow) or printed (halftone, engraving, dither, type). It rotates slowly, inclines toward the pointer, and moves one small step when clicked |
| Photo prints | halftone, engraving, dither | One real photograph printed by a shader, the photograph showing under the pointer |
| Scene objects | split-reveal, dither-sequence, dot-object, exploded-layers, product-turntable | Photographs (or, for the turntable, a generic form) through a print effect, alive under the pointer |
| Dither objects | headphones, chair, camera, drone | A lit 3D form printed in ordered dither in the page's tones (ground, shade, ink, accent, deep accent). Idle it sways; under the pointer it turns toward it, is lit from it, and answers with its own working part: sound rings from the cups, the seat swivels on a fixed base, the lens zooms, the rotors spin up and the drone lifts |
| Product render | a builder, no fixed object | Any physical product composed from a specification of its own parts, sizes and materials, rendered as a studio still, live only when asked |

**Whose object**

- **Always the subject's own kind of thing.** A lamp maker gets a desk lamp, a tableware maker a cup, a wheel maker a wheel. A wheel cannot represent a whole bicycle nor a cup a coffee machine; a product no stock object matches is shown in its own photographs or its own render, not the closest stock object and not mood imagery.
- **On a tech page** an object is the single moment on a feature card or in a wide frame, and it depicts what that card is about: a globe beside regions, playing cards beside a games feature. This is where a print belongs.
- **Prints (halftone, engraving, dither, type) only on software, AI, developer-tool and gaming pages.** A product page shows the render. The one exception is the page's shader (D8): a halftone or dither of the scene's own Devault asset that resolves to the clean asset as the chapter scrolls, on any kind.
- **A dithered object** is allowed only when the product actually is or sells that object (a drone, a camera, headphones from a hardware maker), only one a page, only while no photograph exists, and only as the hero picture or the visual of one split section. The heading or copy names the thing and states one real fact supplied by the customer. It depicts the product; it is never a filter laid on something. Use the dithered print, not a smooth shaded render of the same form: at one sample per CSS pixel a smooth render's edges stair-step, and beside a real product shot its forms read as toys. Without WebGL it falls back to a line drawing of the same object with its accent part filled.
- **A scene object is a real thing the product works with:** for a photo or design tool, a photograph it would edit; for a hardware company, its device; for a game, its key art. A sequence is two to six photographs that belong together, never a random or mood set. A cut-out needs an object shot on a seamless plain ground. A turntable shows a generic example, never the customer's own product, on a card about a category the software deals with (a camera for an equipment-rental stock list, a chair for a furniture marketplace). Layers pulled apart are labelled only in the customer's own words for what its software works on, or not at all, never with the names of the print techniques. A scene object paints its own ground, so it sits in a plain panel, never over an effect ground.
- **No page prints, dithers or grades a photograph.** Tested at every width, a halftone over a hero photograph looked broken and low-resolution. A printed photograph is right only as the one named treatment of a tech direction, once (a row of three only on a page that is about printing), never over the hero photograph or a section's main photograph, and never on a café, guesthouse, shop or other local business. It wants one clear subject on a plain ground in clear light, and on a dark page a darker photograph: a pale one prints as a large light plate.
- **A game without art** sets its name large over photographs of its setting; an effect may have a section of its own but never replaces key art.

**How it sits**

- **Big, and on the page's own ground.** A render has a transparent background and stands, with its floor shadow, directly on the section's ground; it never sits in a grey box. It takes 0.84 to 0.9 of its frame (hero 0.88, stage 0.86, tile 0.84, card 0.9). In the hero and in one further section the product's longest side reaches 80 to 100% of the frame, or a close-up lets it run past the edges; in a product hero its widest view covers at least 80% of the content width at 1440 (a bicycle seen side-on at 1046 of 1280 pixels, and at 818 from three-quarter, is a worked example).
- **Placement by box.** In a card: large, cut by the panel's bottom-left edge, the bottom-right corner kept clear. In a square tile: whole, standing low. In a wide hero frame: large and right of centre, the text in the clear left half; on a phone, smaller and low, under the text. Never centred dead with even ground all round. Text sits above or beside the frame, never over the object.
- **A different view in every section.** The product whole in three sections at most, no view twice: the widest view in the hero (a bicycle's side, a lamp's three-quarter), another angle by the specifications, a close-up on the part a section talks about, the loaded or in-use view where the copy promises what it carries. Write each section's view on its plan line.
- **Whatever a headline promises, a picture shows:** the child seat with its belts, the four crates for "takes four crates". No prop otherwise; a photograph of use is better than a prop.
- **A close-up** centres the named parts and lets the rest of the product run off the frame's edges, clipped by the frame, never cut hard inside it. To hold a wide tile the shot itself is made wide, up to twice as wide as tall, still cropped evenly round the parts' centre.
- **Standard views** are three-quarter, side (a long product's widest, so its hero), side-left, front, rear, top and low, plus close-ups on named parts. Offer a view only after looking at its still: a bicycle from above reads as lying on its side.
- **Colour.** The accent belongs on a single part, whichever one a maker would paint (a cup's glaze, a wheel's hub, a lamp's shade and base, the backs of cards); metal and rubber keep their own colour; shadowed faces take a deeper accent, not grey. Everything else takes the page's tokens. A globe's sea is the accent, so give it a blue or a teal.
- **Colourways.** Colour buttons swap the stills; one of the group stays pressed (`aria-pressed`); every colour offered is shown once. One picture per view and colour, never the same view twice on a page in two sizes.
- **Craft.** Model from real measurements, because proportion is most of what makes a thing read as itself, and include the details that name it: a bicycle's spokes, chain, mudguards and saddle springs; a lamp's springs, knobs and cord; a robot's caps, seams and gripper pads. A curved shell is rounded boxes, cylinders and fillets at real size. If it still looks cheap after two honest tries, drop it.
- **Beyond a render built in code:** lettering or logos on the product, clear glass, draped fabric, free organic shells (shoes, car bodies, faces, animals), and details finer than roughly a pixel. Those need the customer's photographs or renders. A game composes machines, buildings and props, never a character.

**How it moves**

- **By the scroll, the pointer and a click.** The page's scene (D6) is moved by the scroll, GSAP scrubbing its turn, its camera or its clip, and draws only then. An object on a card turns slowly by itself only when the brief asks for objects, under the rules below.
- **One mover per group.** Only the first object in a card group or section turns by itself; the others hold still until the pointer reaches them. At most two objects in view.
- **A pause control** (a 32px disc works) in the frame's bottom-right corner on anything that turns or loops, once it has drawn and never on a poster; keep that corner clear ([Accessibility](accessibility.md)).
- **Still at rest.** A static object draws once and again only while the pointer moves it; a stepping object draws only while it steps (30 frames a second at most) and nothing while it holds. A turntable steps once every 1.7s.
- **A supplied model is the page's scene** (D6): live in a band of its own, turned by the scroll, its joints moving only while it turns. Every other view of the product is a prepared still, and a phone and reduced motion show the rest pose.
- **Reduced motion:** one still frame, no pause control; the pointer may still move a comparison line or a loupe at once.

**Never**

- A caption beneath it, or any wording on the page that calls it a render, drawing, illustration, model, sample or stand-in. The heading names the thing; its `aria-label` names it plainly ("A desk lamp, switched on"). That it is a stand-in is said in the report to the user, not on the page.
- An interface fragment laid over it, or a second effect beside it.
- A hero that holds only an order form where the product's picture should be.
- A credit under the picture. Photographs a print or a scene shows are credited once, in the footer's one credit line; a render needs none.
- Over the hero photograph, or in place of the customer's photographs.
- Empty: a failed shader or missing WebGL leaves its poster.

### Fallbacks

- **A poster shows at once,** drawn ahead of time in the page's palette, and the live picture fades in over it.
- **The poster or still stays** when WebGL2 is missing, the shader fails its check or fails to compile or link, the context is lost, a frame throws, or the first frame comes out empty or one flat colour. A photograph-based effect falls back to the plain photograph, cropped at its focus.
- **Phones and reduced motion get one sharp still** and no context. The house line is 768 and narrower, or a coarse pointer, unless the scene was measured holding 60 frames a second on a mid-range phone (then pixel ratio 1.5), and 1024 for a scene that sits beside the words (below it there is no column for it and it would sit behind them); a product render may use 700. The still is the same scene drawn once (an SVG from the same data), its labels in HTML at 12px or more, never SVG text that shrinks with the figure.
- **Never an empty frame,** at any width, before the first frame, or while a canvas is released off screen.
- **Serve pictures from the site itself.** A host that sends no CORS headers cannot be drawn into a canvas.

### A scene behind the page

A tech direction's 3D scene usually lives behind the hero and the pinned chapter, so the camera can fly through it while the chapter holds. These rules come from building one.

- **Its own column, or a still.** The scene runs only where it has a column of its own beside the words: 1024 and wider, motion welcome, WebGL working. Below 1024 it would sit behind the words, and a scrim dark enough to keep them legible leaves it mud; tablets and phones get the still under the words instead.
- **One fixed layer, behind everything.** The canvas sits in a `position: fixed` layer at `z-index: -1`, outside the smoother's wrapper. The page's ground goes on `html` only: a background on `body` paints over a layer below zero. The hero and the pinned chapter have no ground of their own, so the scene shows through them; every section after them has one, so it slides over the scene like a curtain. A scrim (a tone fade in the ground's own hue) keeps the words' column legible.
- **Hidden as well as paused off screen.** When the chapter releases, stop the render loop and set the layer's `visibility: hidden`; a frozen last frame otherwise shows through any sub-pixel seam between later sections.
- **Driven through numbers.** The scene reads a few plain numbers every frame (the hero's lead-in, the chapter's flight, the entrance), and GSAP tweens those numbers, one per trigger, never the scene's objects from two places ([GSAP with Three.js](motion-gsap.md#gsap-with-threejs)).
- **The ambient part can be stopped.** A drift, a twinkle or a pulse that runs on its own past 5 seconds has a visible pause button with `aria-pressed` near the scene; pausing freezes the scene's own clock and leaves the scroll-driven camera to the scroll. Any pulse runs no faster than once in 8 seconds (M12).
- **Labels on a scene.** A data scene names its points in HTML pills positioned from the projected points every frame, and each pill follows three rules. It sits right of its point, or left of it where it would cross the right edge; it never covers the words (read the boxes of the hero's text, the chapter's heading and its steps before writing any label, so no layout is forced); and it never covers another label. Where neither side is free it waits, faded out. Measure the viewport with `document.documentElement.clientWidth`, not `innerWidth`, so a classic scrollbar does not push labels under it; measure the pills again once the real font has loaded.
- **Loaded only where it runs.** Import the scene (Three.js and the scene's own code) with a dynamic `import()` behind the same media query that mounts it; phones, tablets and reduced motion never download it.
- **The still is the same scene.** Draw it once from the same data (an SVG of the same points and route from about where the hero's camera stands), with its labels as HTML at 12px or more, placed in per cent over the figure, never SVG text, which shrinks with the figure to unreadable sizes on a phone.

### The budget

- **One live canvas a page** is the house rule. For a page whose brief asks for more, the hard ceiling is four live contexts in all; the full price list is in [Performance](performance.md).
- **Pixel ratio 2 at most;** 1.5 for a full-frame effect that animates continuously.
- **Mounted only near the screen,** paused off screen and in a hidden tab, released when it leaves.
- **Caps inside that ceiling:** one scene object a screen and two a page; one object per card group and two in view; one live context for a product render. A raymarched model of about 20 parts costs like a simple object, 60 to 70 parts is fine on a laptop GPU and slow on a CPU, and a specification stays under 90.
- **Aim for 60 frames a second; below 50, simplify.** Test on a mid-range phone and a cheap laptop, not the development machine.

### Pointer effects

- **None by default:** no custom cursor, no tilt, no magnetic button, no cursor follower. The one exception is the page's scene in a tech hero, which may follow the pointer by a few degrees (D6), never on touch.
- **One at most, where the brief asks:** an object that turns to the pointer, a hover light, a liquid hover. Never two, and nothing on touch.
- **Dragging a model to turn it is a control, not an effect.** It needs a visible affordance, a keyboard path or an equivalent set of still views, and touch handling.
- **Smooth following is a lerp:** `value += (target - value) * alpha` each frame, with alpha 0.03 to 0.1.

## Three.js on a page

Every new page's scene (D6) is written from [Three.js](threejs.md), the module for three r186 (`three@0.186.1`; React Three Fiber 9.8 and drei 10.7 in React): its Essentials at step 5, then the sections the scene needs. This module decides whether a canvas runs, where, and how large; that one decides how it is built. Outside the product only: the kit has no Three.js.

## Shaders

- **Where.** On every new page, as the material of the page's scene (D8), written from [Shaders](shaders.md) and wired as [Three.js](threejs.md#shaders-and-tsl) shows: on a tech kind it is the page's single effect, on the others the quiet scene's depth. Not on a fixed layer, not under body text, not on a canvas as long as the page.
- **Still or moving.** A ground that does not move is drawn once and kept as a picture. Halftone and dither are still grounds, never a treatment over a photograph; under D8 they may also resolve the scene's Devault asset, ending on it clean, as the chapter scrolls. Ray marching only on a dark page, at half resolution.
- **Colour.** All of it is taken from the page's tokens and mixed in OKLab: no hard-coded hue, and no fallback to violet or lavender. Any text over an effect meets 4.5:1 and stays on the effect's calm area; a noise or fog ground carries no content at all.
- **Motion.** Once it has assembled, an effect settles: nothing churns constantly. Another approach allows an ambient cycle from 4s (the house loop is 8s or longer, and only at motion 8 to 10); drift stays at a few pixels a second, with 2 to 10% of pixels changing over 0.9s. It is still at rest or has a pause control. Never sound on entry; pointer play is off on touch.
- **Blend modes** serve a purpose inside the effect, such as a glint, and are never applied to text.
- **Keep shader source small.** Chrome on Windows compiles shaders through a compiler that inlines every function call, so a helper used 16 times once took 40 seconds to compile. A loop counted by a uniform avoids it.
- **Reserved words.** Never use a GLSL ES reserved word or qualifier as a name (`flat`, `smooth`, `sample`, `filter`, `input`, `output`), never a double underscore, never a name that hides a built-in function or an unknown `gl_` name. A software renderer compiles some of these, so a screenshot from a test browser never proves a shader builds on a real GPU: a struct field named `flat` once left a hero empty on real hardware. After any shader change, search each shader's source for these names (by eye or with a project's own linter; this skill runs no script on source), and make every WebGL piece fall back to its still when its shader does not compile. Where a project mounts effect grounds through one shared script, a page script never mounts one itself.
- **Every shader has a still** that shows when it fails.
- The resolution, frame-rate and context numbers are in [Performance](performance.md); which effect a direction may name is in [Imagery](imagery.md).

## Reading a scroll or canvas effect in a reference

When a reference moves, find what drives it before describing or rebuilding it ([Reading references](reference-analysis.md)).

| Driver | What to record | Usual implementation |
|---|---|---|
| Scroll reveal | The entry boundary, the start and end positions, whether it replays in reverse | IntersectionObserver and CSS |
| Continuous scroll | Progress, pin duration, the speed of each layer | Scroll progress written to CSS variables, or a library |
| Pointer or canvas | The response, and what renders it (a canvas, a video, which library) | A matched renderer, or an approximation that is disclosed as one |

Observe both scroll directions and a phone. A pinned scene is its scroll distance and its release, not just a sticky position. An animated visual may simply be a video. A click-through that imitates a scroll-driven section is a different thing: say so. Name any shader or canvas behaviour that was not rebuilt, rather than showing a still as proof.

## For product UI

- **No scroll reveals and nothing scroll-linked in an interface someone uses every day.** These are marketing devices; in a tool they hold content back from someone who has seen it a hundred times.
- **A 3D viewer or configurator inside an application** follows the Three.js rules above, with orbit controls, picking feedback and a list of still views as the keyboard path.
- **Large data on a canvas** (charts with tens of thousands of points, virtualised tables) is a performance matter, not a storytelling one ([Performance](performance.md), [Diagrams and charts](diagrams-charts.md)).

## Checks

| Id | What to verify | How to tell | Fix | Kind |
|---|---|---|---|---|
| S3D-01 | The dial allows what the page carries | Anything tied to scroll position below motion 6; a pin, parallax, film or canvas below motion 8 | Remove it, or raise the dial with the user | machine |
| S3D-02 | The business kind allows it | A canvas, WebGL, shader or pointer effect on `product`, `service` or `place` with no request in the brief, other than D6's quiet scene (a supplied model or a Devault asset given depth) | Photographs and type, and the quiet scene | machine |
| S3D-03 | One of each | Count per page: scrubbed effects at most 1; pinned chapters at most 1; parallax pairs at most 1; below motion 8, kinds of motion beyond feedback at most 3, a pinned and scrubbed chapter counting once | Keep the one the content needs | machine |
| S3D-04 | Targets are structural | A scroll-linked animation on body text, a card, a row, a content photograph, pricing, an FAQ, a quotation or the footer | Move it to a heading, a figure or a section's stage, or delete it | machine |
| S3D-05 | The finished page is the base | Render with script off, with reduced motion, at 390 wide, on touch and in a browser without `animation-timeline`: all text present, no section taller than two screens, no held empty stage | Move the track, the sticky rule and every hidden start inside the guards | machine |
| S3D-06 | The guards are in place | On a GSAP page, scroll choreography or the smoother made outside a `gsap.matchMedia()` branch wanting 768 and wider and no reduced-motion preference (the smoother also a fine pointer); in CSS, choreography outside `@supports (animation-timeline: …)` or outside `@media (prefers-reduced-motion: no-preference) and (min-width: 768px)` (the width condition may be absent only on a light scrubbed change to one element); `animation-timeline` declared before the `animation` shorthand; CSS `animation-timeline` or `position: sticky` choreography inside smoothed content | Wrap it; reorder; move it to ScrollTrigger | machine |
| S3D-07 | Scrubbed motion is linear | Any timing function but `linear` on an animation with `animation-timeline`; an eased mapping in script | `linear` | machine |
| S3D-08 | Text holds contrast at every step | Measure at the start, the middle and the end of the effect: 4.5:1, or 3:1 for display type | Start from `muted-foreground`; move words off the busy part of a picture | machine |
| S3D-09 | The pin is within limits | Track over three screens (`300svh`, or `end` past `+=200%`); stage not docked under the nav (`top`, or the section's top padding, below the nav's height); a fixed height on a stage whose content can grow; anything pinned below 768; a sticky stage inside smoothed content | Shorten; dock it; use a minimum height; guard it; pin with ScrollTrigger | machine |
| S3D-10 | Parallax is within limits | More than 2 layers; travel over 10%; a layer holding text or a control; a wrapper that does not clip; a layer without `aria-hidden` | Reduce; clip; mark as decoration | machine |
| S3D-11 | The horizontal section is sound | More than 3 panels; panels sized in `100vw`; the page scrolls sideways (`scrollWidth` greater than `clientWidth`); focus can land on a panel that is off screen; not stacked below 768 | Fix each | machine |
| S3D-12 | The hero is left alone | A scroll animation on the h1, or on any element that also has a load animation | Remove the scroll animation | machine |
| S3D-13 | The page is calm around the effect | A moment in the effect's section or a neighbouring one; two beats in neighbouring sections | Move or remove one | judgement |
| S3D-14 | Smooth scrolling and scroll-jacking are done right | A smoother that is not the page's engine's (Lenis or Locomotive on a GSAP page, ScrollSmoother on a `motion` page, or two); one running on touch, below 768 or under reduced motion, or on a page at motion 7 or less, in `read` or `operate` mode, or under a brief that asks for a plain page; an anchor, Space, the Page keys, the arrows, Home, End, Tab to a focused element or the browser's find leaving its target off screen; a `wheel` or `touchmove` handler that prevents default; `scroll-snap-type` on the page scroller or page-wide snapping the direction did not name; `scroll-behavior: smooth` outside a no-preference query, or on a page with ScrollTrigger | Use the engine's smoother inside its guard; fix the anchor, focus or find path, or scroll natively; remove the capture; drop the snap; guard | machine |
| S3D-15 | No work in a raw scroll handler | A scroll listener that is not passive or not coalesced to one write per frame; a reveal driven by a scroll listener | ScrollTrigger on a GSAP page; otherwise IntersectionObserver, `animation-timeline` or one coalesced listener | machine |
| S3D-16 | It works in both directions, at any speed | Scroll down then up: a scrubbed effect returns to its start, a reveal does not replay, a pin releases cleanly both ways. A flick or the End key carries through the pinned chapter, and afterwards every section shows its finished state, nothing left hidden | Fix the mapping or the trigger; show what was passed | judgement |
| S3D-17 | The film is supplied and seamless | Clips not from slots; frames either side of a seam differ in composition; `seekable.end(0)` is 0; `currentTime` does not track the scroll; an audio track; no `muted` or `playsinline` | Supplied clips; real-frame seams; Blob loading; strip audio | machine |
| S3D-18 | The film is encoded for scrubbing | Not native resolution; CRF well above 20; all-intra, or a GOP far from 8; an eight-second clip near 25 MB rather than about 8; phone files not 720 wide with GOP 4 and CRF 23 | Re-encode | machine |
| S3D-19 | The film falls back | On a phone: a landscape clip (`videoWidth` not less than `videoHeight`) or no poster. Under reduced motion: any clip request in the network log | Portrait clips or stills; fetch nothing | machine |
| S3D-20 | The film's length fits the mode | More than three screens of scrubbed film on a `persuade` page with no request for it | Cut to the hero's dive; or make it an `experience` page with the user | judgement |
| S3D-21 | One canvas | A live canvas other than the page's scene (D6) that the brief did not ask for; no scene on a new page whose brief did not turn D6 off; more than 1 live canvas on a page, without a brief that asks; more than 4 live contexts in any case | The one scene; stills for the rest | machine |
| S3D-22 | The renderer is set up once and correctly | More than one `WebGLRenderer`; pixel ratio uncapped or above 2; `antialias` set after construction; sized from the window; no resize handling; a stale camera aspect | One renderer; `Math.min(devicePixelRatio, 2)`; `ResizeObserver` on the container | machine |
| S3D-23 | The loop is sound | `setInterval` or `setTimeout` driving frames; fixed per-frame increments; no pause when hidden or off screen; reduced motion read once | `setAnimationLoop`; delta time; observers; a `change` listener | machine |
| S3D-24 | Nothing leaks | Geometry, material or texture created in the loop; no `dispose()` on unmount; a renderer per mount | Create once; dispose all; reuse | machine |
| S3D-25 | There is always a picture | Force each case (no WebGL, a shader that fails, a lost context, a phone, a tablet for a scene beside the words, reduced motion): an empty frame in any; a still's labels under 12px | A poster in the markup; keep it on failure; label the still in HTML | machine |
| S3D-26 | The canvas is described | No `role="img"` and `aria-label` on a meaningful canvas; a decorative one not hidden; a draggable model with no keyboard path or still views | Add them | machine |
| S3D-27 | The object earns its place | Not the subject's own kind; smaller than 80% of its frame's long side in the hero; in a grey panel; captioned; the same view twice; more than three whole views; two movers in one group; no pause control on a turning object | Fix each, or use photographs | judgement |
| S3D-28 | Scene numbers are in range | Field of view outside 45 to 75; particles above 3,000 untested or above 50,000 at all; 50 or more identical meshes not instanced; background geometry above 16 segments | Bring into range | machine |
| S3D-29 | Shader source is portable and on palette | A reserved word, a double underscore or a shadowed built-in used as a name; a fixed hue; text on the effect below 4.5:1 | Rename; take colours from tokens; move the text | machine |
| S3D-30 | No pointer gimmicks | A custom cursor, a tilt on hover, a magnetic button, a cursor follower; more than one pointer effect; a scene following the pointer outside a tech hero, by more than a few degrees, or on touch | Remove | machine |
| S3D-31 | The 3D dependency is pinned | A floating version, a legacy global script, or core and add-ons on different releases | Pin one exact release | machine |
| S3D-32 | The pinned chapter fits and every step is reachable | At 1512 by 800, 1280 by 680 and 1366 by 650 it does not pin, or overflows the screen while pinned; a step that changes by a crossfade the scroll can stop half-way; a `snap` on it; no button to each step's band; a step the Page keys pass with no other way to reach it | The compact form, equal bands that change whole, a button per step ([Pinning](#pinning)) | judgement |
| S3D-33 | Labels on a scene keep clear | A label over a heading, the hero's text or a step; two labels overlapping; a label cut by the right edge or under a scrollbar | Place by the rules in [A scene behind the page](#a-scene-behind-the-page) | judgement |
| S3D-34 | A scene behind the page never shows where it should not | The scene visible behind a section after the chapter; a frozen frame through a seam; the canvas behind the words below 1024; Three.js downloaded on a phone | A ground on every later section, the layer hidden off screen, the still below 1024, a dynamic import | machine |

## Other approaches

- **Scroll-linked motion at all.** House (X1, X2): on by default, one scrubbed effect from motion 6 and one pinned chapter from 8, so both at the default 9; nothing tied to scroll below 6. Other approaches: nothing tied to scroll and native scrolling, an earlier house default and still right at motion 5 or less, in `read` and `operate` modes and when the brief asks for a plain page; one scroll pattern on any page whose content has a real sequence, whatever the dial; only the page's drawn moment and scene follow the scroll and everything else is forbidden, the progress line and counting on view included, which is right at motion 6 to 7; presets that scrub and pin freely at their upper tiers, right only as a generic fallback when nothing else decides.
- **Reveals on every section.** House: one recipe, 12px, 500ms, three sections at most ([Motion](motion.md)). Other approaches: every section rising 32px over 600 to 800ms, right only when the brief asks for a heavily animated page at motion 8 to 10; per-section fade-ups deleted as decoration, with at most one reveal kept on a marketing page; no reveals at all.
- **Pinning.** House: one chapter of three screens, on by default from motion 8. Other approaches: a pinned chapter (280vh) or a sticky diptych as the page's one pattern at any dial; pinned chapters for two screens on every business kind and photo chapters for three or four, right for a place, product or service whose brief asks for a story told in photographs; one or two pinned sections a page.
- **Where the pin lives in the CSS.** House: the track and the sticky stage sit behind the width and motion guards, so a phone never scrolls through an empty hold. Another approach: both in base CSS; never right here, for that reason.
- **Dimmed text.** House: the contrast floor decides, so a step or a word starts from `muted-foreground`. Other approaches: a pinned step starting at `opacity: 0.2`, or words at 25 to 35%, which fail contrast and are not used; text at full opacity and 4.5:1 at every step, which the house meets.
- **The curve of a word-by-word reveal.** House: linear when the words follow the scrollbar, `ease-out` when each word is triggered. Another approach: the base `ease-out` curve and never linear, right for the triggered form only.
- **Parallax.** House: one pair of decorative layers, 10%, from motion 8 (so by default). Other approaches: three or four layers at 5 to 15%, right only for a brief that asks for a deep layered scene; no parallax at all (window parallax is no longer offered), which is the house answer below motion 8.
- **A progress indicator.** House: `read` mode only. Other approaches: a 2px spine as a pattern for any page; no progress line ever.
- **Where "phone" begins.** House: 768, and 1024 for a two-column pin. Other approaches: 40rem for effects and 60rem for a diptych; 768 for scenes, 640 for moments and 700 for a live render; 860 for a scrubbed film, the line the film engine itself uses ([How the engine behaves](#how-the-engine-behaves)).
- **Motion on phones.** House: pins, parallax, horizontal sections, film without portrait clips and canvases are off below 768; a light scrubbed change on one element may run. Another approach: every light moment runs on a phone, right for the light moments in [Scroll moments](#scroll-moments).
- **Smooth scrolling.** House (X3): on by default from motion 8, from the page's engine (ScrollSmoother on a GSAP page, Lenis on a `motion` page), for a wheel or trackpad at 768 and wider; native on touch, below 768 and under reduced motion. Other approaches: native scrolling with no library, an earlier house position and still right at motion 7 or less, in `read` and `operate` modes and when the brief asks for a plain page; smoothing on touch as well, not taken, because it fights the platform's own momentum; another library's smoother on a GSAP page through `scrollerProxy`, right only in an existing project during an edit.
- **A film, and who makes it.** House: the customer supplies the clips, no generation service is called, and on a `persuade` page the film is the hero's three screens. Another approach: generated stills and clips, with the whole page as the film; the whole-page film is right in `experience` mode or when the brief asks for it.
- **The film's chrome.** House: the page's own nav and tokens, nothing more. Another approach: an engine's own frosted pill nav, eyebrows, tag pills, dot rail and particles; never right on a house page.
- **Phones and film.** House: a native 9:16 chain when the customer supplies one, stills otherwise. Another approach: a portrait chain always made alongside the landscape one, right when the customer's film-maker can deliver it.
- **When 3D is allowed.** House (D6, E1, E7): one Three.js scene on every new page, the effect family of a tech kind and a quiet scene on the others, live where it has a column or a band of its own. Other approaches: only when the product is 3D and the visitor handles it (the house's first question); on tech pages as the one effect, a product render only when asked and an object only of the customer's own trade; one 3D hero, spent once (a film rule); wherever it makes the interface extraordinary, proposed first, right in [`overdrive`](modes.md#overdrive); Three.js rules with no gate at all.
- **Objects modelled in code.** House: imagery rules let code draw icons, charts, diagrams of real systems and plain geometry, not objects above icon size; the page's scene (D6) is built from the subject's own material, a supplied model or a Devault asset, so it needs none. Another approach: a set of stock objects and a builder, right only when the brief asks for 3D and no model is supplied, and then declared to the user as a placeholder.
- **A product with no photographs.** House: the floor allows only slots, so with nothing supplied the order is a fitting Devault asset, a coded stand-in declared as a placeholder, then a type-led composition ([Imagery](imagery.md)). Another approach: stand-in photographs of the same kind of thing fetched from a licensed photo library and listed in the report; not used, since pictures come only from slots.
- **Printing a photograph.** House: photographs as they are, from slots; one named treatment only when a tech direction names it. Other approaches: one printed photograph allowed on any tech page; no photo prints on pages at all; a library photograph fetched to print.
- **How many contexts.** House: one canvas. Other approaches: four live contexts a page, two of them for objects, right as the hard ceiling for a brief that asks for more; one renderer for the page, which the house keeps.
- **Pixel ratio.** House: 2. Another approach: 1.5 for anything animating and 2 for a still, right for a full-frame effect that animates continuously ([The budget](#the-budget)).
- **Pointer effects.** House: none by default, except the scene in a tech hero following the pointer by a few degrees (D6); dragging a model is a control and keeps its feedback. Other approaches: one a page, where an object that turns to the pointer counts as the one; smooth pointer follow and cursor feedback on 3D objects, right for a viewer the visitor handles.
- **Loops.** House: no loop below motion 8, then 8s or longer. Another approach: ambient cycles from 4s at any dial; not used on a house page.
- **Multi-step 3D sequences.** House: on a GSAP page, the default, a timeline scrubbed by ScrollTrigger ([Motion with GSAP](motion-gsap.md#gsap-with-threejs)); with no library, the path driven from scroll progress. Another approach: a path driven by hand from scroll progress on every page, right only where no animation library ships.
- **Which tool drives a scroll effect.** House: on a GSAP page, the default, ScrollTrigger for every scroll effect at every width, since the smoother holds still the scroller CSS reads; on a page that scrolls natively, CSS `animation-timeline` first, then `motion` scroll values. Another approach: CSS `animation-timeline` first on every page, right wherever the page scrolls natively (a `motion` page, motion 7 or less, a plain page).
- **WebGPU.** House: WebGL2 is the default and a page seldom needs WebGPU. Another approach: WebGPU with a WebGL2 fallback, right when an effect needs more than WebGL can do.
