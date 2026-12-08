# Motion with GSAP

> This is the one module that teaches GSAP: tweens, easing, timelines, ScrollTrigger, ScrollSmoother, the plugins, React and the other frameworks, cleanup, performance and the utility functions. GSAP is on every new page beside Motion (HOUSE.md D5): CSS comes first for plain state, GSAP does the work it is best known for (the hero timeline, scroll reveals, scrubbed and pinned sequences, smooth scrolling, split text, SVG morphing and drawing, layout transitions), and Motion does component state and interaction ([When GSAP is the engine](#when-gsap-is-the-engine)). The split is chosen with the direction and recorded in it; at the default `motion` 9 a marketing page is built as [The default page](#the-default-page) shows. Read this module for every new page. Whether and how much to animate is [Motion](motion.md); the CSS recipes for state and the `motion` forms are [Motion recipes](motion-recipes.md); the design rules for scroll storytelling, pinned chapters, smooth scrolling and 3D are [Scroll and 3D](scroll-3d.md); what a frame costs is [Performance](performance.md); how GSAP is set up in each web stack is [Web stack](stack-web.md). Everything here obeys those modules: GSAP changes how a motion is written, never how much of it a page may carry.

**The licence, in two lines.** GSAP comes under its own standard licence: no charge, every plugin included, and one condition aimed at products whose customers compose animations in a visual editor. Writing GSAP code into the pages a project ships counts as using GSAP; no visual animation editor is ever built on it ([The licence, the decision and installing](#the-licence-the-decision-and-installing)).

## Contents

- [Essentials](#essentials)
- [When GSAP is the engine](#when-gsap-is-the-engine)
- [The licence, the decision and installing](#the-licence-the-decision-and-installing)
- [When GSAP earns its place](#when-gsap-earns-its-place)
- [The default page](#the-default-page)
- [Tweens](#tweens)
- [Transforms and CSS properties](#transforms-and-css-properties)
- [Easing](#easing)
- [Stagger](#stagger)
- [Timelines](#timelines)
- [Breakpoints and reduced motion: `gsap.matchMedia()`](#breakpoints-and-reduced-motion-gsapmatchmedia)
- [ScrollTrigger](#scrolltrigger)
- [Plugins](#plugins)
- [React](#react)
- [Vue, Nuxt and Svelte](#vue-nuxt-and-svelte)
- [GSAP with Three.js](#gsap-with-threejs)
- [Performance](#performance)
- [Utilities: `gsap.utils`](#utilities-gsaputils)
- [A preset table by dial tier](#a-preset-table-by-dial-tier)
- [Common snippets not to copy](#common-snippets-not-to-copy)
- [For product UI](#for-product-ui)
- [Checks](#checks) · [Other approaches](#other-approaches)

## Essentials

1. **GSAP and Motion on every new page (HOUSE.md D5, G2).** CSS for plain state; GSAP for the hero timeline, reveals, scrubbed and pinned sequences, smooth scrolling, split text, SVG and Flip; Motion for component state, presence and gestures. The split is recorded in the direction.
2. **The motion budget does not change.** The dial, the frequency gate and the house numbers in [Motion](motion.md) hold: at the default 9, the hero timeline, one reveal family, one pinned chapter, a parallax pair, on a tech kind an ambient loop, and smooth scrolling ([The default page](#the-default-page)). In seconds: press 0.1, hover 0.15, menus 0.2, dialogs 0.3, entrances 0.5 (at 8 to 10 the hero's words 1.1, reveals 0.9), focal moment 0.7.
3. **Three eases:** `power4.out` for entering, opening, responding and exits; `power3.inOut` for travel; `"none"` for loops, progress and scroll. No `back`, `elastic` or `bounce` outside one declared playful moment at motion 6 or more.
4. **Animate through the aliases:** `x`, `y`, `xPercent`, `yPercent`, `scale`, `rotation`, and `opacity` for fades; never `width`, `height`, `top`, `left`, `margin` or `padding`. `autoAlpha` sets `visibility: hidden` at 0, which drops an element from Tab, screen readers and find: never on a reveal.
5. **Load only the plugins the page uses, and register each once, before first use,** at module or app level: `gsap.registerPlugin(ScrollTrigger, useGSAP)`. An unregistered plugin throws or is silently ignored.
6. **Sequence with a timeline and the position parameter,** not chained `delay`; shared `duration` and `ease` go in its `defaults`. The hero entrance is one timeline, its steps on labels.
7. **`from()` applies its start state when created.** When two `from()` or `fromTo()` tweens touch one property of one element, the later ones take `immediateRender: false`. Two scrubbed tweens never write one value, and a scrubbed timeline uses `fromTo` with `immediateRender: false`: a refresh re-reads a `to()`'s start.
8. **Content is visible without script.** CSS holds the finished state and `from()` moves away from it; the one CSS start state is the hero's, under a class script sets, with keyframes that finish the entrance if the timeline never starts.
9. **A ScrollTrigger goes on the timeline or a top-level tween,** never on a tween inside a timeline; `scrub` or `toggleActions`, never both.
10. **Pin the section, animate its children.** Never tween the pinned element itself, and leave `pinSpacing` on unless the layout already reserves the space.
11. **Fake horizontal scroll needs `ease: "none"`** on the moving tween, or scroll and position drift apart; triggers inside it name it as `containerAnimation` and neither pin nor snap.
12. **Create triggers top to bottom,** or set `refreshPriority`; call `ScrollTrigger.refresh()` after fonts, images or late content move the layout.
13. **The scroll limits are the house's.** Nothing scroll-linked below motion 6; then one scrubbed effect; from 8, one pinned chapter of three screens at most, in equal bands, never snapped, and parallax on two decorative layers at 10%. Parallax from 768 wide, the pin from 1024 wide and 680 tall when it fits; none under reduced motion.
14. **ScrollSmoother from motion 8,** created before any ScrollTrigger, for a wheel or trackpad at 768 and wider, `smoothTouch: false`. Fixed elements sit outside its wrapper; anchors scroll first and focus after, with `onFocusIn` standing aside while a link steers; keys and find still move the page; nothing captures the wheel; no snapping.
15. **Reduced motion through `gsap.matchMedia()`:** entrances, reveals, scrubs, pins, parallax, loops and the smoother are not created, since the page already shows their end state; a state change keeps a fade of 0.15 or less.
16. **In React, `useGSAP()` with a `scope`;** handlers that create tweens go through `contextSafe`; no GSAP during server rendering. Without `@gsap/react`: `gsap.context(fn, scopeRef)` in an effect returning `() => ctx.revert()`.
17. **Split text only at headline length,** after the fonts load (`autoSplit: true`, the animation returned from `onSplit`), with `aria: "auto"`, a padded line mask that keeps descenders, and a revert on unmount.
18. **Nothing from development ships:** no `markers: true`, no GSDevTools, no MotionPathHelper.
19. **Kill what the page no longer shows:** `repeat: -1` tweens, off-screen loops, the triggers of removed elements; stray ones keep writing styles.

## When GSAP is the engine

The split is chosen once, with the direction, and recorded in it. Every new page carries GSAP beside Motion (HOUSE.md D5): at the default `motion` 9 the page has a hero timeline, scroll reveals, a scrubbed and pinned chapter and smooth scrolling, and each of those is a case below and GSAP's; component state and interaction are Motion's. Motion alone only for a single component or product UI with none of these cases.

| Case | Why CSS or `motion` falls short | Read |
|---|---|---|
| The hero entrance as one timeline, its headline split by line (the default) | CSS keyframe delays cannot be re-split when a font lands or sought as one piece, and `motion` splits no text | [The default page](#the-default-page) |
| A sequence of more than about six coordinated tweens, or one that needs labels, overlaps or scrubbing | CSS keyframe delays cannot be paused, reversed or sought as one piece, and a chain timed by hand drifts apart whenever one duration moves | [Timelines](#timelines) |
| Scroll reveals, a scroll-scrubbed effect or a pinned, scroll-driven chapter (on by default: reveals and the scrub from motion 6, the pin from 8) | CSS `animation-timeline` is behind a flag in Firefox, cannot sequence a timeline and stops under a smoother; a `motion` scroll value drives one value at a time, and a pin must be built by hand as a sticky track | [ScrollTrigger](#scrolltrigger) |
| Smooth scrolling (on by default from motion 8) | `motion` has no smoother, and a separate smoothing library is one more dependency that ScrollTrigger must then be bridged to | [ScrollSmoother](#scrollsmoother) |
| Text split into lines, words or characters that must re-split when the width or the font changes | Spans written by hand keep their old line breaks after a resize or a late font, and neither CSS nor `motion` re-splits | [SplitText](#splittext) |
| One SVG shape turning into another | No CSS form tolerates shapes with different point counts | [MorphSVG](#morphsvg) |
| An SVG stroke drawing itself beyond one simple path: a segment, or several shapes in order | `stroke-dashoffset` with `pathLength` draws one path from its start and nothing finer | [DrawSVG](#drawsvg) |
| A FLIP transition across the layout: a grid filtering, a list reordering, an element moving to a new parent | A CSS transition cannot animate between two layouts; `motion`'s `layout` prop covers its own components only, inside a React tree | [Flip](#flip) |
| A project that already uses GSAP, or a brief that asks for it | Writing its work in a second library doubles the weight and lets two libraries write the same styles | This module |

CSS keeps plain state (a colour or ground step, focus rings); Motion keeps component state and interaction (press and lift, menus and disclosure with their exits, tabs, swaps, drag). GSAP does the work above because it does it best (G6), not by habit.

## The licence, the decision and installing

**The decision.** GSAP is cleared for use: a page that carries GSAP calls and ships them as ordinary code is using GSAP, and so is a tool that generates such pages. Offering customers a visual timeline or animation editor of their own would be another kind of product, and the licence condition below would put the question back on the table.

**Where this module applies**

| Situation | What to do |
|---|---|
| Inside the product | GSAP and `motion` are both in the kit and a new page imports both, each for its work; the direction records the split ([The kit](kit.md)) |
| A project that already uses GSAP | Follow this module, and the project's own conventions before it |
| A project already built on `motion` | Keep it for component state and add GSAP for the scroll and time (D5); a smoother it already ships (Lenis) stays until a redesign ([Scroll and 3D](scroll-3d.md#smooth-scrolling-snapping-and-scroll-jacking)) |
| A project with neither | Add both, `gsap` and `motion` (D5); say what to install and let the user run it |
| The brief asks for GSAP | GSAP is the engine; follow this module |

**Loaded with care.** Only the plugins the page uses, each registered once. Every animation is created inside `useGSAP` or a `gsap.context()` (or a `gsap.matchMedia()` handler) and reverted when its component leaves. Nothing is hidden at rest that a failed script would leave hidden.

**Cost.** Since Webflow bought GSAP, nothing in it is paid: every plugin is free, commercial use included, and Club GSAP is no longer a paid membership. No plugin asks for a membership, a licence key or an auth token, including the ones that used to be for members only (SplitText and MorphSVG among them). What follows from that:

- A project that has chosen GSAP takes all of it from the public npm package, `gsap` (the user runs the install or asks for it; this skill installs nothing on its own), and imports each plugin from a path inside it: `gsap/SplitText`, `gsap/MorphSVGPlugin`, `gsap/Flip` and the rest.
- Old setup notes that add an `.npmrc` with an auth token, point at GSAP's former private registry or send people to join Club GSAP for a plugin are out of date. Never follow them.
- GSAP is an animation library with little security surface, but it is still a dependency, and it gets the same checks as any other the project adds.

**Free is not open source.** No charge does not make GSAP open source: its standard licence is its own text, and it is what decides. That licence carries a condition on products that let their own users compose animations visually; the decision above rests on not being one, so no visual animation editor is built on GSAP. For a project outside the product, read the licence of the installed version before GSAP goes into anything sold or redistributed; split text is a good moment to do it.

**Install, import, register**

```ts
// motion/engine.ts: the only file that imports GSAP and its plugins
import { gsap } from "gsap";                              // the core
import { ScrollTrigger } from "gsap/ScrollTrigger";       // the reveals and the pinned chapter
import { ScrollSmoother } from "gsap/ScrollSmoother";     // the page's smooth scrolling
import { SplitText } from "gsap/SplitText";               // the hero's headline
import { Flip } from "gsap/Flip";                         // the plan switch

// registered here, once, before any section asks for a tween; ScrollSmoother after ScrollTrigger
gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText, Flip);

export { gsap, ScrollTrigger, ScrollSmoother, SplitText, Flip };
```

- **Named imports,** one registration. `import { gsap } from "gsap"`, each plugin from its own path, then `gsap.registerPlugin(...)` with every plugin the project uses. Registration is also what tells a bundler to keep the plugin.
- **Where to register:** the top of the entry module, or once in the app. Never inside a component body that runs on every render; it does no harm and wastes work. In React, register before the first `useGSAP`, and register `useGSAP` itself: it is a plugin.
- **Before, not after.** A `scrollTrigger: { … }` config handed to a tween before `gsap.registerPlugin(ScrollTrigger)` has run throws or does nothing. The same holds for every plugin.
- **A page with no build step** loads GSAP's own script before any script that uses it. GSAP is a separate library from everything else on the page: a Three.js scene does not bring it, and `import gsap from "three"` is undefined.
- **Lazy-load a plugin only one section below the first screen uses** (MorphSVG, DrawSVG): a dynamic `import("gsap/MorphSVGPlugin")`, then `gsap.registerPlugin`, keeps it out of the first bundle. SplitText runs the hero, so it loads with the first bundle.
- **The usual shape of GSAP code,** in five parts: imports by name and a single `registerPlugin` call; tweens that move transform aliases and `autoAlpha`; a timeline whose `defaults` hold the shared duration and ease, with steps placed by the position parameter (`"+=0.2"` for a gap, `"-=0.1"` for an overlap) instead of chained delays; a ScrollTrigger attached to that timeline, followed by `ScrollTrigger.refresh()` whenever the layout moves; and, in React, `useGSAP` given a `scope` (or `gsap.context()` inside `useEffect`, returning `ctx.revert()`). Keep that shape and put the house eases and durations in it ([Easing](#easing)).
- **Version floors:** `gsap.matchMedia()` from 3.11; `clamp()` inside `start` and `end` from 3.12; SplitText ships inside the `gsap` package from 3.13, and its `onSplit` needs 3.13.0; MorphSVG's `smooth` and `curveMode` from 3.14.

## When GSAP earns its place

GSAP earns its weight when motion has to be controlled while it plays: kept in step with other motion, interrupted, reversed or sent to a given point. That covers long sequences, timelines a control or the scroll drives, smoothed scrolling, SVG work (morphing shapes most of all), many elements moving together, and values worked out in JavaScript. On a marketing page at the default `motion` 9 that is most of what moves, so GSAP is the default engine there. CSS keeps state, where a transition is less code and less work than a tween:

| Need | On a GSAP page (the default) | With `motion`, or no library |
|---|---|---|
| State feedback: hover, press, focus, menu, switch | CSS transition | CSS transition |
| The hero entrance | One timeline from a CSS start state, the headline split by SplitText ([The default page](#the-default-page)) | CSS keyframes with delays, so it runs without script |
| Reveal on enter | `ScrollTrigger.batch()`, once | IntersectionObserver or `whileInView` |
| Motion tied to scroll position | ScrollTrigger with `scrub` | CSS `animation-timeline`, or `motion` scroll values |
| A pinned chapter | ScrollTrigger with `pin` | A tall track with a sticky stage ([Scroll and 3D](scroll-3d.md#pinning)) |
| Smooth scrolling | ScrollSmoother | Lenis |
| Text split by line, word or character | SplitText | Spans written by hand or by a small helper |
| Layout change | Flip | `motion`'s `layout` |
| Exits and gestures | Flip; Draggable with InertiaPlugin | `motion`, the engine for product UI, where exits and gestures are most of the work (G6) |
| An SVG stroke drawing itself, an element following a path | DrawSVG; MotionPath | `stroke-dashoffset` with `pathLength`; `offset-path` |
| One SVG shape turning into another | MorphSVG | No CSS equivalent that tolerates different point counts |

Two notes that hold in any project:

- **A timeline is for work in several steps:** tweens that run one after another or side by side, choreography written like keyframes, anything the visitor's scroll or a control will drive.
- **Webflow.** Webflow Interactions run on GSAP, so interaction code that Webflow generates is GSAP code. When such a page misbehaves or needs customising, the rules in this module are the ones that apply.

## The default page

At the default `motion` 9 a marketing page on GSAP carries one of each kind, all of them on:

1. **The hero entrance,** one timeline, the headline's words rising from padded line masks, with nothing hidden before its script runs.
2. **One reveal family:** `ScrollTrigger.batch()`, once, on a section's visual or group, three sections at most, by opacity and a 32px rise; never on the primary action or a form.
3. **One pinned, scroll-driven chapter** of three screens at most: the page's scrubbed effect and usually its signature moment, compact so it fits a laptop's window, its steps in equal bands of the scroll.
4. **A parallax pair:** two decorative layers at 10% travel, never text.
5. **On a tech kind, one ambient loop** of 8 seconds or more with a visible pause button (M12), and the direction's effect family (E1).

ScrollSmoother changes how the page scrolls, not what moves on it, so it is not a kind. Everything is made inside one `gsap.matchMedia()`: under reduced motion none of it exists, and the page is its finished self.

**The markup.** The fixed nav sits outside the smoother's wrapper, as its sibling; everything that scrolls sits inside its content.

```html
<head>
  <script>document.documentElement.classList.add("js")</script>  <!-- before the stylesheet: the hero's start state waits on it -->
  <link rel="stylesheet" href="/page.css">
</head>
<body>
  <header class="nav">…</header>                     <!-- fixed: outside the wrapper, or the content's transform carries it off -->
  <div id="smooth-wrapper">
    <div id="smooth-content">
      <main>
        <section class="hero">
          <h1 data-enter>…</h1>
          <p data-enter="lede">…</p>
          <a data-enter="action" href="#start">…</a>
          <figure data-enter="visual">…</figure>
        </section>
        <section id="features" aria-labelledby="features-title">
          <h2 id="features-title">…</h2>
          <div data-reveal>…</div>                        <!-- the section's group, never each card, never the action or a form -->
        </section>
        <section class="chapter" id="how" aria-labelledby="how-title">
          <h2 id="how-title">…</h2>
          <ol>
            <li class="step"><h3>…</h3><p>…</p><div class="stage">…</div></li>   <!-- each card lives with its step -->
            …
          </ol>
        </section>
        <section class="close">
          <div class="depth" data-depth="far" aria-hidden="true">…</div>          <!-- the parallax pair: decoration only -->
          <div class="depth" data-depth="near" aria-hidden="true">…</div>
          …
        </section>
      </main>
      <footer>…</footer>
    </div>
  </div>
</body>
```

**The stylesheet.** What must work without the script, and the pinned chapter's compact form.

```css
/* 1. The hero's start state, painted from the first frame, so the script never shows the finished hero and then hides it.
      Only when script runs (the js class) and motion is welcome. If the timeline never starts, these keyframes
      play the entrance themselves after a second. --ease-out is the house curve, cubic-bezier(0.22, 1, 0.36, 1). */
@media (prefers-reduced-motion: no-preference) {
  .js .hero [data-enter]          { animation: hero-enter 900ms var(--ease-out) 1s both; }
  .js .hero [data-enter="lede"]   { animation-delay: 1.1s; }
  .js .hero [data-enter="action"] { animation-delay: 1.2s; }
  .js .hero [data-enter="visual"] { animation-name: hero-settle; animation-delay: 1.3s; }
}
@keyframes hero-enter  { from { opacity: 0; translate: 0 28px; } }
@keyframes hero-settle { from { scale: 0.98; } }

/* 2. SplitText's line masks clip (overflow: clip): pad them so no descender is cut */
.hero h1 { max-width: 20ch; }
.hero-line-mask { padding-bottom: 0.14em; margin-bottom: -0.14em; }

/* 3. The chapter, pinned: one screen exactly, the heading smaller, only the current step's text shown and the rest
      kept for screen readers, the cards stacked in one corner. Unpinned (phones, short windows, reduced motion,
      no script) it is a list with each card under its step. */
.chapter.is-pinned { height: calc(100svh - var(--nav-h)); box-sizing: border-box; padding-block: 32px; }
.chapter.is-pinned .wrap { position: relative; height: 100%; }
.chapter.is-pinned h2 { font-size: clamp(32px, 3.2vw, 48px); }
.chapter.is-pinned .step:not(.is-current) p {
  position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap;
}
.chapter.is-pinned .stage { position: absolute; right: 0; bottom: 0; width: min(460px, 34%); opacity: 0; }
.chapter.is-pinned .is-current .stage { opacity: 1; transition: opacity 300ms var(--ease-out); }
.chapter.is-pinned .is-current h3 { color: var(--color-foreground); }
```

**The script.** One module, run once the DOM exists. In React its body is the callback of one `useGSAP` in the page's root ([React](#react)); inside the product each part lives in its own section and the smoother in the page shell ([The kit](kit.md)).

```ts
// motion/page.ts: the page's motion, made in one matchMedia and undone with one call
import { gsap, ScrollTrigger, ScrollSmoother, SplitText } from "./engine";

const HOLD_MS = 1000;        // the CSS start state's wait; after it the keyframes own the entrance
const navHeight = () => document.querySelector<HTMLElement>(".nav")?.offsetHeight ?? 0;

export function startPage(): () => void {
  const media = gsap.matchMedia();

  media.add(
    {
      moving: "(prefers-reduced-motion: no-preference)",
      wide: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      roomy: "(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)",
      wheel: "(min-width: 768px) and (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
    },
    ({ conditions }) => {
      if (!conditions?.moving) return;                           // reduced motion: the stylesheet shows the finished page
      const stopSmoothing = conditions.wheel ? smoothScroll() : undefined;   // first: every trigger below follows it
      enterHero();
      const unpin = conditions.roomy ? pinChapter() : undefined;
      if (conditions.wide) driftDepth();
      revealGroups();                                            // after the pin, so its starts include the pin's spacing
      document.fonts.ready.then(() => ScrollTrigger.refresh(), () => undefined);  // late fonts move every start and end
      return () => {                                             // run when the query stops matching
        unpin?.();
        stopSmoothing?.();
      };
    },
  );

  return () => media.revert();
}

function smoothScroll(): () => void {
  // the smoother scrolls to whatever takes focus; while a link steers, it stands aside
  let steering = false;
  const smoother = ScrollSmoother.create({
    wrapper: "#smooth-wrapper",
    content: "#smooth-content",
    smooth: 0.8,           // seconds to catch up with the wheel; past about 1.2 the page lags the hand
    smoothTouch: false,    // its default, written out: touch keeps the platform's own scroll
    effects: false,        // no data-speed or data-lag: parallax is a scrubbed tween that runs with or without the smoother
    onFocusIn: () => !steering,
  });

  // an in-page link goes through the smoother, and the address and the focus follow the target
  const onClick = (event: MouseEvent) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (!target) return;
    event.preventDefault();
    history.pushState(null, "", link.hash);
    // lands right under the nav, where the pinned chapter docks; each section brings its own air.
    // Scroll first, then focus: measuring a pinned section lifts it from its spacer for a moment, which drops focus
    smoother.scrollTo(target, true, `top ${navHeight()}px`);
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    steering = true;
    target.focus({ preventScroll: true });                       // Tab carries on from the target
    steering = false;
  };
  document.addEventListener("click", onClick);

  return () => {
    document.removeEventListener("click", onClick);
    smoother.kill();
  };
}

function enterHero(): void {
  const title = document.querySelector<HTMLElement>(".hero h1");
  if (!title || performance.now() > HOLD_MS) return;            // late: the keyframes have begun, and there is never a second entrance

  gsap.set(".hero [data-enter]", { animation: "none" });        // the timeline takes over from the CSS start state, before the next paint
  SplitText.create(title, {
    type: "lines,words",
    mask: "lines",                                               // each line clips its words; .hero-line-mask pads it
    linesClass: "hero-line",
    autoSplit: true,                                             // re-split when the fonts land or the width changes, keeping the progress
    onSplit: (self) =>
      gsap
        .timeline({ defaults: { ease: "power4.out", duration: 1 } })
        .from(self.words, { yPercent: 115, duration: 1.1, stagger: 0.05 }, 0.1)
        .from(".hero [data-enter='lede']", { opacity: 0, y: 28 }, 0.45)
        .from(".hero [data-enter='action']", { opacity: 0, y: 28 }, 0.58)
        .from(".hero [data-enter='visual']", { scale: 0.98, opacity: 0 }, 0.7),
  });
}

function revealGroups(): void {
  // hide only what the visitor has not reached: a reload or an anchor mid-page leaves everything above as it stands
  const waiting = gsap.utils
    .toArray<HTMLElement>("[data-reveal]")
    .filter((group) => group.getBoundingClientRect().top > window.innerHeight);
  if (waiting.length === 0) return;

  // opacity only, never autoAlpha: a waiting group stays in the tab order, the accessibility tree and find
  gsap.set(waiting, { opacity: 0, y: 32 });
  ScrollTrigger.batch(waiting, {
    start: "20% bottom",                                         // a fifth of the group on screen
    once: true,
    fastScrollEnd: true,
    onEnter: (groups) =>
      gsap.to(groups, { opacity: 1, y: 0, duration: 0.9, ease: "power4.out", stagger: 0.08, overwrite: true }),
    onLeave: (groups) => gsap.set(groups, { opacity: 1, y: 0, overwrite: true }),   // passed in one flick: shown
  });
}

function pinChapter(): (() => void) | undefined {
  const chapter = document.querySelector<HTMLElement>(".chapter");
  if (!chapter) return undefined;
  const steps = gsap.utils.toArray<HTMLElement>(".chapter .step");
  // pinned, the heading and the steps must fit under the nav; where they do not, it stays a list
  chapter.classList.add("is-pinned");
  const top = chapter.getBoundingClientRect().top;
  const bottom = Math.max(...[...chapter.querySelectorAll(".chapter h2, .chapter ol")].map((el) => el.getBoundingClientRect().bottom));
  if (bottom - top + 56 > window.innerHeight - navHeight()) {
    chapter.classList.remove("is-pinned");
    return undefined;
  }

  // equal bands, one a step, each changing whole: nothing can rest half-way, so there is no snap
  const show = (index: number) => steps.forEach((step, i) => step.classList.toggle("is-current", i === index));
  show(0);
  const pin = ScrollTrigger.create({
    trigger: chapter,
    start: () => `top ${navHeight()}px`,                         // docked under the fixed nav
    end: "+=200%",                                               // held for two more screens: three in all, the ceiling
    pin: true,
    onUpdate: (self) => show(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))),
  });
  // a step's title is a button to its band: every card one press away, whatever the Page keys skip
  const buttons = steps.map((step, index) => {
    const title = step.querySelector("h3");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "step-button";
    button.textContent = title?.textContent ?? "";
    button.addEventListener("click", () => {
      const y = pin.start + ((index + 0.5) / steps.length) * (pin.end - pin.start);
      const smoother = ScrollSmoother.get();
      if (smoother) smoother.scrollTo(y, true);
      else window.scrollTo({ top: y, behavior: "smooth" });
    });
    title?.replaceChildren(button);
    return button;
  });

  return () => {
    buttons.forEach((button) => button.replaceWith(button.textContent ?? ""));
    steps.forEach((step) => step.classList.remove("is-current"));
    chapter.classList.remove("is-pinned");
  };
}

function driftDepth(): void {
  // the parallax pair: two decorative layers, 10% travel, scrubbed so it runs with or without the smoother
  const close = document.querySelector(".close");
  if (!close) return;
  const scroll = { trigger: close, start: "top bottom", end: "bottom top", scrub: true };
  gsap.fromTo("[data-depth='far']", { yPercent: 5 }, { yPercent: -5, ease: "none", scrollTrigger: scroll });
  gsap.fromTo("[data-depth='near']", { yPercent: 10 }, { yPercent: -10, ease: "none", scrollTrigger: { ...scroll } });
}
```

- **Order.** The smoother first, then the triggers in page order, so a pin is made for the smoother and refresh runs top to bottom ([Refresh, order and cleanup](#refresh-order-and-cleanup)).
- **The hero hands over in one frame.** A script and `useGSAP` both run before the next paint, so switching the keyframes off and setting the timeline's start state shows nothing in between. Once the hold has passed, the keyframes own the entrance and the script leaves it alone.
- **The chapter docks under the nav** by its trigger's start (`top <nav height>px`), and every anchor lands at that same line. While it holds, the scroll drives it; a flick or the End key carries straight through.
- **No snap, ever, in the chapter.** Under the smoother a snap reads the trailing, smoothed position, so a flick, Page Down or End is pulled back a step; in React's development double mount it measured against a smoother already killed and sent the page to the top. Equal bands that change whole need none.
- **The compact form is what makes it pin on a laptop.** A 13-inch window is about 680 to 800 pixels tall; a chapter that shows every step's text needs about 850 and silently falls back to the list on most laptops. Test the pin at 1280 by 800 and 1366 by 680.
- **Nothing is left hidden.** A group the visitor has already reached is never hidden; one passed in a single flick is shown as it leaves; waiting groups are only transparent, so Tab, screen readers and find still reach them; the chapter's steps and cards are all there without script, below 1024 and under reduced motion.
- **Try it before calling it done:** follow every anchor (it lands under the nav, the address changes, Tab carries on from the target); move through the page with Space, the Page keys, the arrows, Home and End, and Tab to a link in the footer; press each step's button; find a word in the last section with the browser's find; press End, then scroll back up (every group shows, the chapter releases both ways); reload at mid-page; repeat at 1366 by 680, 390, on a touch screen, under reduced motion and with script off. Where anchors, the keyboard or find cannot be made to work with the smoother, the page scrolls natively ([ScrollSmoother](#scrollsmoother)).

## Tweens

A tween animates properties of its targets from one state to another.

| Method | Does | Use |
|---|---|---|
| `gsap.to(targets, vars)` | From the current state to `vars` | Most motion |
| `gsap.from(targets, vars)` | From `vars` to the current state | Entrances: CSS holds the end state |
| `gsap.fromTo(targets, fromVars, toVars)` | Both ends explicit; current values are not read | When the start must not depend on what is there |
| `gsap.set(targets, vars)` | Applies at once, duration 0 | A start state the script owns |

**Targets** are a CSS selector string, an element, an array or a NodeList. GSAP walks arrays itself; `stagger` offsets them. In a component, target refs or a scoped selector ([React](#react)).

**Property names are camelCase** in every vars object: `backgroundColor`, `marginTop`, `rotationX`, `scaleY`, `fontSize`.

**Common vars**

| Var | Meaning | Default |
|---|---|---|
| `duration` | Seconds | 0.5 |
| `delay` | Seconds before the start | 0 |
| `ease` | A name or a function | `"power1.out"` |
| `stagger` | Seconds from one target to the next (`0.04`), or an object such as `{ each: 0.04, from: "edges" }` or `{ amount: 0.24, from: "center" }` | none |
| `overwrite` | `false`; `true` kills every active tween of the same targets at once; `"auto"` kills, on first render, only the overlapping properties in other active tweens of the same targets | `false` |
| `repeat` | A count, or `-1` for ever | 0 |
| `yoyo` | With `repeat`, alternates direction | `false` |
| `onStart`, `onUpdate`, `onComplete` | Callbacks, scoped to the animation instance (tween or timeline) | none |
| `immediateRender` | Applies the start state when the tween is created | `true` for `from()` and `fromTo()` |

**The `immediateRender` trap.** `from()` treats the element's current state as the end state and applies its own values at once. That avoids a flash of unstyled content and suits staggered timelines. It also means a second `from()` on the same property reads the first one's start value as its end:

```js
gsap.from(".badge", { y: 12, autoAlpha: 0, duration: 0.5 });
gsap.from(".badge", { y: 24, duration: 0.5, delay: 1, immediateRender: false });  // later tween: opt out
```

Without `immediateRender: false` on the later tween, the first tween's end state is overwritten before it runs and the second animation can be invisible.

**Function-based values.** A function as a value is called once per target, the first time the tween renders, as `(index, target, targets)`, and its return is the value: `x: (i) => i * 50` with `stagger: 0.1` sends the first item to 0, the second to 50, the third to 100.

**Relative values.** A prefix makes a value relative to what it is when the tween first renders: `x: "+=20"` adds 20, `"-=20"` ends 20 less, `"*=2"` doubles, `"/=2"` halves. They work on transforms too (`rotation: "-=30"`); `x` and `y` default to px, rotation to degrees.

**Random values in vars.** A string form is evaluated per target: `x: "random(-100, 100, 5)"`, `backgroundColor: "random([red, blue, green])"`.

**Defaults.** `gsap.defaults({ duration: 0.5, ease: "power4.out" })` sets project-wide tween defaults. On a page, prefer `defaults` on each timeline: a global default hides which curve a tween uses.

**Control.** Every tween method returns a Tween. Keep it when playback must be controlled:

```js
// a status light that blinks twice when a save lands, and can be stopped
const blink = gsap.to(".save-light", { autoAlpha: 0.3, duration: 0.15, repeat: 3, yoyo: true, paused: true });

blink.restart();                 // play it from the top
blink.reverse();                 // run back towards the start
blink.progress(0.5);             // jump to the middle (0 to 1)
blink.time(0.15);                // jump to a time, in seconds
blink.totalTime(0.45);           // the same, counting the repeats
blink.kill();                    // when the light leaves the page
```

**Habits, in brief.** Vars in camelCase. Transform aliases, never a raw `transform` string. `autoAlpha` for any fade, never `opacity`. Named built-in eases, and `CustomEase` only for a curve none of them gives. Keep the tween or timeline in a variable when something will control it later. A timeline, never stacked delays. `gsap.matchMedia()` for breakpoints and for reduced motion.

## Transforms and CSS properties

GSAP's CSSPlugin is part of the core and animates DOM elements. Prefer its transform aliases over the raw `transform` string: they apply in one fixed order (translation, then scale, then `rotationX` and `rotationY`, then skew, then rotation), perform better and behave the same across browsers.

| GSAP property | CSS equivalent, and notes |
|---|---|
| `x`, `y`, `z` | `translateX/Y/Z`, px by default |
| `xPercent`, `yPercent` | Translate in percent of the element's own size; works on SVG |
| `scale`, `scaleX`, `scaleY` | Scale; `scale` sets both axes |
| `rotation` | Rotate, degrees by default, or a string such as `"1.25rad"` |
| `rotationX`, `rotationY` | 3D rotation (`rotationZ` is `rotation`) |
| `skewX`, `skewY` | Skew, degrees or a radian string |
| `transformOrigin` | `transform-origin`, for example `"left top"`, `"50% 50%"` |

- **`autoAlpha`** instead of `opacity` for a fade in or out. At 0 it also sets `visibility: hidden`, which renders better and stops the element taking pointer events; above 0 it sets `visibility: inherit`.
- **Never the layout properties** (`width`, `height`, `top`, `left`, `margin`, `padding`) when `x`, `y`, `scale` or `rotation` gives the same look. This is the house rule on what may animate as well ([Motion](motion.md)).
- **CSS variables** animate like any property: `"--hue": 180`, `"--size": 100`.
- **`svgOrigin`** (SVG only) is `transformOrigin` in the SVG's global coordinate space: `svgOrigin: "250 100"`. Use it when several SVG elements rotate or scale about one shared point. No percentages; units optional. Only one of `svgOrigin` and `transformOrigin` applies, so never set both on one element.
- **Directional rotation.** A suffix on a rotation string picks the direction: `_short` (shortest path), `_cw`, `_ccw`. `rotation: "-170_short"` turns 20 degrees clockwise instead of 340 the other way; `rotationX: "+=30_cw"`. It applies to `rotation`, `rotationX` and `rotationY`.
- **`clearProps`** removes inline styles when the tween completes, so a class or other CSS can take over: a comma-separated list, or `"all"` or `true`. Clearing any transform-related property (`x`, `scale`, `rotation`) clears the whole transform. Use it whenever a tween should leave nothing behind.

```js
// a gauge needle swings clockwise about its foot
gsap.to(".gauge-needle", { rotation: "120_cw", transformOrigin: "50% 100%", duration: 0.7, ease: "power3.inOut" });
// a notice fades out and hands its visibility back to the stylesheet
gsap.to(".notice", { autoAlpha: 0, duration: 0.2, ease: "power4.out", clearProps: "visibility" });
// two gear teeth turn about the centre of the drawing, not their own boxes
gsap.to([toothA, toothB], { rotation: 45, svgOrigin: "60 60", duration: 0.3, ease: "power4.out" });
```

## Easing

**The built-in set.** `"none"` is linear. Every other family has a base name (the same as `.out`), `.in`, `.out` and `.inOut`: `power1` to `power4` (1 the gentlest, 4 the steepest), `back`, `bounce`, `circ`, `elastic`, `expo`, `sine`. Some take arguments: `"back.out(1.7)"`, `"elastic.out(1, 0.3)"`. Use only documented names: a misspelt or invented one does not give the curve you meant.

**The house's three curves, in GSAP**

| Job | House curve | GSAP |
|---|---|---|
| Entering, opening, responding, exits | `cubic-bezier(0.22, 1, 0.36, 1)` | `"power4.out"` |
| Travel on screen | `cubic-bezier(0.77, 0, 0.175, 1)` | `"power3.inOut"` |
| Loops, progress, scroll-linked motion | `linear` | `"none"` |

The built-ins are the nearest named curves. When a tween runs beside a CSS transition on the same component and a difference would show, make the exact curve once and reuse it:

```js
gsap.registerPlugin(CustomEase);
const houseOut = CustomEase.create("house-out", "0.22,1,0.36,1");   // the four cubic-bezier numbers
gsap.to(".panel", { y: 0, duration: 0.5, ease: houseOut });
```

- **`CustomEase` only for a curve no built-in gives.** Hand it the four numbers of a CSS `cubic-bezier()`, or, for a curve with more control points, SVG path data normalised to a 1 by 1 box: `CustomEase.create("settle", "M0,0 C0.18,0 0.26,0.7 0.5,0.82 0.72,0.93 0.8,1 1,1")`. The plugin is registered before the first `create`.
- **GSAP's own default is `"power1.out"`,** which is softer than the house curve. Set the ease on every tween or in the timeline's `defaults`; never lean on the default.
- **Overshoot is off by default.** `back`, `elastic`, `bounce`, and the plugin eases CustomWiggle (several oscillations, a shake) and CustomBounce (a bounce of configurable strength) belong to one moment of a direction declared playful at motion 6 or more, and never to a close. On informational UI an overshoot reads as sloppy.
- **EasePack** adds SlowMo, RoughEase and ExpoScaleEase. A page seldom needs them; ExpoScaleEase is for scale tweens across a very large range.

## Stagger

`stagger` offsets the same tween across many targets.

```js
gsap.from(".logo", { autoAlpha: 0, y: 12, duration: 0.5, ease: "power4.out", stagger: 0.04 });
```

- **Number:** seconds between one target and the next.
- **Object:** `each` (a fixed step) or `amount` (a total spread over all targets), plus `from` (`"start"`, `"center"`, `"end"`, `"edges"`, `"random"`, an index, or ratios such as `[0.25, 0.75]`), `grid` (`[rows, columns]` or `"auto"` to read a CSS grid), `axis` (`"x"` or `"y"`) and `ease`.
- **`grid: "auto"`** lets GSAP infer rows and columns from the layout, which gives a wave across a grid; `from: "center"` on a grid draws the eye inward first.
- **Use one staggered tween,** never a loop of tweens with hand-set delays: it is less code and less work.
- **House limits:** 0.04 between like items (0.03 to 0.06), six items at most, 0.3 in all; 0.08 between the blocks of a hero. Never a parent entrance plus staggered children. Steps of 0.1 to 0.15, or eight children at 0.08, are the slow end and rarely right on a page. For a list longer than ten items keep the step at 0.02 to 0.04 and never above 0.1, or the tail feels late.
- **`gsap.utils.distribute(config)`** is the function behind advanced staggers and spreads any value, not only time: see [Utilities](#utilities-gsaputils).
- **Select by a stable class or data attribute,** not by array position, so a React re-render does not change what the stagger targets.

## Timelines

A timeline sequences tweens and is itself an animation: it can be paused, reversed, sought, repeated and driven by scroll.

```js
const moment = gsap.timeline({ defaults: { ease: "power4.out", duration: 0.5 } });

moment
  .from(".moment-visual", { autoAlpha: 0, y: 12 })
  .from(".moment-caption", { autoAlpha: 0 }, "-=0.3")                 // overlaps the visual's last 0.3
  .to(".moment-marker", { x: 120, ease: "power3.inOut" }, "<");        // starts with the caption
```

By default each tween is appended after the last. The third argument (or a `position` key in vars) places it:

| Position | Meaning |
|---|---|
| `1` | At 1 second, absolute |
| `"+=0.5"` | 0.5 after the end of the timeline (the default is relative to the end) |
| `"-=0.2"` | 0.2 before the end |
| `"intro"`, `"intro+=0.3"` | At a label, or 0.3 after it |
| `"<"` | When the most recently added animation starts |
| `">"` | When the most recently added animation ends (the default) |
| `"<0.2"` | 0.2 after the most recently added animation starts |

- **Defaults.** The `defaults` object given to `gsap.timeline()` passes its `duration` and `ease` to every child. When most children share them, writing them on each child instead is the mistake.
- **Constructor options.** `paused: true` (call `.play()` to start); `repeat` and `yoyo` apply to the whole timeline; `onStart`, `onUpdate` and `onComplete` are timeline-level; `defaults` are merged into every child tween.
- **A timeline has no duration of its own.** A `duration` passed to the constructor is not a tween duration; the timeline is as long as its children make it.
- **Labels** keep a sequence readable: `tl.addLabel("intro", 0)`, `tl.to(".a", { x: 100 }, "intro")`, `tl.addLabel("outro", "+=0.5")`. `tl.play("outro")` starts from a label; `tl.tweenFromTo("intro", "outro")` pauses the timeline and returns a new tween that moves its playhead between the two labels, with no ease.
- **Nesting.** A timeline can hold timelines: build `child`, then `master.add(child, 0)` and keep adding to `master`. Build long sequences as small named timelines.
- **Playback.** `tl.play()`, `tl.pause()`, `tl.reverse()` (or `tl.progress(1)` then `tl.reverse()`), `tl.restart()`, `tl.time(2)` to seek to 2 seconds, `tl.progress(0.5)` to seek to half way, `tl.kill()` to kill the timeline and, by default, its children.
- **ScrollTrigger belongs on the timeline,** never on a tween inside it, and a timeline that carries a ScrollTrigger is never nested inside another timeline ([ScrollTrigger](#scrolltrigger)).
- **Never chain `delay`** where a timeline can sequence: `gsap.timeline()` and the position parameter are easier to change and keep in step when a duration moves.

On a GSAP page the hero entrance is one timeline: the headline split by SplitText, the rest placed on labels, from a CSS start state that reads without script ([The default page](#the-default-page)). A timeline also carries the one moment and anything the scroll drives.

## Breakpoints and reduced motion: `gsap.matchMedia()`

`gsap.matchMedia()` (3.11 and later) runs setup code only while a media query matches. When the query stops matching, everything created in that run, tweens and ScrollTriggers alike, is reverted automatically. It is the one tool for both breakpoints and `prefers-reduced-motion`.

```js
const media = gsap.matchMedia();

const queries = {
  wide: "(min-width: 768px)",
  narrow: "(max-width: 767px)",       // every width is covered by one of the two
  still: "(prefers-reduced-motion: reduce)",
};

media.add(queries, ({ conditions }) => {
  if (conditions.still) return;       // the stylesheet already shows the finished page

  gsap.from(".figure", {
    opacity: 0, y: 32, duration: 0.9, ease: "power4.out",   // opacity, never autoAlpha: it waits in the tab order
    scrollTrigger: { trigger: ".figure", start: "top 80%", once: true },
  });

  if (conditions.wide) {
    // pins, scrubbing and parallax live only in this branch
  }
});
```

- **The three calls.** `gsap.matchMedia()` makes the object; `.add(query, handler)` registers a query string (or an object of named queries) and its setup, and the handler may return its own cleanup; `.revert()` undoes everything every handler made, which is what a component calls when it unmounts.
- **Conditions object.** Several named queries in one call avoid duplicated code; the handler receives `context.conditions` with a boolean for each. It runs when any of the queries matches and again when any changes, so cover every width (as `isDesktop` and `isMobile` do above) or a visitor who matches none gets nothing.
- **Scope.** A third argument (an element or a ref) scopes selector text inside the handler: `media.add(query, handler, containerRef)`.
- **Never nest `gsap.context()` inside a `matchMedia` handler.** `matchMedia` makes a context internally; revert through the matchMedia object's `.revert()` only.
- **`gsap.matchMediaRefresh()`** re-runs every matching handler at once, for example after the visitor flips a reduced-motion control on the page.

**The reduced-motion rule, by kind.** Rather than setting `duration: 0` on everything or skipping every animation alike, the house decides by kind ([Motion](motion.md), [Accessibility](accessibility.md)):

| Kind of motion | Under `prefers-reduced-motion: reduce` |
|---|---|
| Entrance, reveal | Not created: the element stands in its end state at once |
| Scrubbed effect, pin, parallax, horizontal section | Not created: the static layout is the page |
| Loop, autoplay | Not created, or stopped on a still |
| Smooth scrolling | Not created: the page scrolls natively |
| State change (menu, tab, dialog) | Keep a fade of 0.15 or less; drop the movement |
| Split-text reveal | Not created: the text reads whole |

Each effect carries its own guard. A global switch that kills all animation also kills the feedback a visitor needs.

## ScrollTrigger

ScrollTrigger connects a tween or a timeline to the scroll position. With it an animation can start when a point is reached, follow the scrollbar back and forth (scrub), hold an element in place (pin) or come to rest on set points (snap). It is a plugin, registered once with `gsap.registerPlugin(ScrollTrigger)` before anything uses it.

### What a page may carry

The design rules live in [Scroll and 3D](scroll-3d.md); these are the limits in ScrollTrigger's terms.

| `motion` dial | With ScrollTrigger |
|---|---|
| 1 to 3 | Nothing |
| 4 to 5 | At most one `once: true` trigger, to start the page's one moment when its section arrives |
| 6 to 7 | Add one reveal recipe on three sections at most; the moment may be scrubbed. One scrubbed effect a page |
| 8 to 10, the default 9 | Add one pinned, scroll-driven chapter of three screens at most (a one-screen section with `end: "+=200%"`, compact, in equal bands, no snap), parallax on two decorative layers at 10% travel, on a tech kind one ambient loop with a pause button, and ScrollSmoother; one of each kind, all on ([The default page](#the-default-page)) |

Always: structural targets, never body text; `ease: "none"` on anything scrubbed; the finished layout in CSS, so that no script, a narrow screen and reduced motion all get the whole page; scrubs and parallax inside `(min-width: 768px) and (prefers-reduced-motion: no-preference)`, the pin inside `(min-width: 1024px) and (min-height: 680px)` as well. Every scroll-linked effect on a GSAP page is ScrollTrigger's, at every width: under the smoother, CSS `animation-timeline` and `position: sticky` follow its wrapper, which never scrolls, and one code path then serves the smoothed page and the native one alike. CSS comes first only on a page that scrolls natively ([Scroll and 3D](scroll-3d.md)).

### A basic trigger

```js
gsap.from(".figure", {
  opacity: 0, y: 32, duration: 0.9, ease: "power4.out",     // a scroll reveal waits at opacity 0, never autoAlpha
  scrollTrigger: {
    trigger: ".figure",
    start: "top 80%",        // the figure's top reaches 80% down the viewport
    once: true,              // play once, then remove the trigger
  },
});
```

The shorthand `scrollTrigger: ".selector"` sets only `trigger`.

### `start` and `end`

The format is `"triggerPosition viewportPosition"`: `"top top"`, `"center center"`, `"bottom 80%"`, `"top center"`.

- A **number** is an absolute scroll position: `500` means the scroller has travelled 500px from the top.
- **Relative** values hang off the start: `"+=300"` is 300px past it, `"+=100%"` is one scroller height past it; `"max"` is the furthest the page scrolls.
- **`clamp()`** (3.12 and later) wraps a position so it can never fall before the top of the page or past its end, as in `start: "clamp(top bottom)"`. It matters for an element in the first or last screen: unclamped, its trigger point lies outside what can be scrolled, so the animation is already part done when the page opens.
- A **function** returning a string or a number (it receives the ScrollTrigger instance) recomputes on refresh; call `ScrollTrigger.refresh()` when the layout changes.
- **Defaults:** `start` is `"top bottom"`, or `"top top"` when `pin` is set; `end` is `"bottom top"`. `endTrigger` names another element for the end.

### Configuration

| Property | Type | What it does |
|---|---|---|
| `trigger` | String or Element | The element whose position defines the start. Required, or use the shorthand |
| `start` | String, Number, Function | The point at which the trigger turns active. Default `"top bottom"`, or `"top top"` with `pin` |
| `end` | String, Number, Function | When it ends. Default `"bottom top"` |
| `endTrigger` | String or Element | The element `end` is measured against, when it is not the trigger |
| `scrub` | Boolean or Number | Links progress to scroll. `true` is direct; a number is the seconds the playhead takes to catch up |
| `toggleActions` | String | Four actions, in the order `onEnter`, `onLeave`, `onEnterBack`, `onLeaveBack`. Each is `play`, `pause`, `resume`, `reset`, `restart`, `complete`, `reverse` or `none`. Default `"play none none none"` |
| `pin` | Boolean, String, Element | Pins an element while active; `true` pins the trigger. Animate its children, never the pinned element |
| `pinSpacing` | Boolean or String | Default `true`: adds a spacer so the layout does not collapse while the element is fixed. `false` or `"margin"` |
| `horizontal` | Boolean | `true` for a horizontally scrolling container |
| `scroller` | String or Element | The scroll container, default the viewport |
| `markers` | Boolean or Object | Development markers: `true`, or `{ startColor, endColor, fontSize, … }`. Never in production |
| `once` | Boolean | Kills the ScrollTrigger after `end` is reached once; the animation keeps running |
| `id` | String | A unique id for `ScrollTrigger.getById(id)` |
| `refreshPriority` | Number | Lower refreshes first. Set it when triggers are created out of page order |
| `toggleClass` | String or Object | Adds a class while active: a string for the trigger, or `{ targets: ".x", className: "active" }` |
| `snap` | Number, Array, Function, `"labels"`, Object | Brings progress to rest on set points: a step such as `0.25`, an array of values, the timeline's labels, or an object with `snapTo` plus its own `duration`, `delay` and `ease` |
| `containerAnimation` | Tween or Timeline | The tween that slides content sideways in a fake horizontal section. A trigger that names it can neither pin nor snap |
| `onEnter`, `onLeave`, `onEnterBack`, `onLeaveBack` | Function | Fire on crossing the start or end; receive the instance (`progress`, `direction`, `isActive`, `getVelocity()`) |
| `onUpdate`, `onToggle`, `onRefresh`, `onScrubComplete` | Function | Progress changed; active flipped; positions recalculated; a numeric scrub caught up |

**A standalone trigger** has no tween: `ScrollTrigger.create()` with the same config and callbacks, for example to drive a custom property from `self.progress`.

```js
// writes the chapter's progress (0 to 1) into a custom property that CSS reads
const chapter = document.querySelector(".chapter");

ScrollTrigger.create({
  trigger: chapter,
  start: "top top",
  end: "bottom center",
  onUpdate({ progress }) {
    chapter.style.setProperty("--chapter-progress", progress.toFixed(3));
  },
});
```

### Scrub or toggle

- **`scrub`** is for progress tied to the scrollbar. `scrub: true` maps scroll to progress directly; a number adds lag, so `scrub: 0.5` takes half a second to catch up and `scrub: 1` a full second. Under ScrollSmoother keep `scrub: true`: the smoother already eases the scroll, and a lag on top trails twice. On a page that scrolls natively a small lag (0.5 to 1.5) can smooth the feel and reduce work during a scroll; test it on a slow device before keeping it.
- **`toggleActions`** is for discrete playback at the edges. The house reveal plays once: keep the default `"play none none none"` and add `once: true`. A reveal that reverses when it leaves (`"play none none reverse"`, `"play reverse play reverse"`) replays on every pass and fights the reader.
- **Never both on one trigger.** If both are present, scrub wins and the actions are ignored.
- **Callbacks snap; scrub follows.** For anything meant to track the scroll continuously (a camera path, a progress value), use `scrub`. `onEnter` and `onLeave` fire once at a threshold and jump.

### Pinning

```js
scrollTrigger: {
  trigger: ".chapter",
  start: "top top",
  end: "+=200%",     // stays pinned for two more screens: three in all ("+=1000" would be 1,000px)
  pin: true,
  scrub: true,
}
```

- **Animate the children, not the pinned element.** The pinned element is being positioned by ScrollTrigger; a tween on it fights that.
- **`pinSpacing` stays `true`** unless the layout already holds the space: the spacer is what stops the page collapsing when the element goes `position: fixed`.
- **A pin needs a deterministic height.** Refresh after images and fonts load, or the pin starts and ends in the wrong place.
- **Pin only what needs pinning.** A pinned element is promoted to its own layer, and pinning forces layout work; test on a mid-range phone, not only on a desktop.
- **One pinned, scroll-driven chapter a page, three screens at most,** on by default from motion 8 (so at the default 9), off below 768 and under reduced motion. While it holds, the scroll drives it; it never holds the scroll back, so a flick or the End key carries straight through. A second pin is sometimes defended; beyond two, pinning works against the scroll and costs phones dearly.
- **Under the smoother the pin is a transform pin,** which ScrollTrigger chooses itself when the smoother exists before the trigger. A CSS `position: sticky` stage does not hold inside the smoothed content.

### A timeline driven by scroll

```js
const tl = gsap.timeline({
  defaults: { ease: "none" },
  scrollTrigger: { trigger: ".chapter", start: "top top", end: "+=200%", scrub: true, pin: true },
});
tl.fromTo(".step", { "--lit": 0, y: 8 }, { "--lit": 1, y: 0, duration: 1, stagger: 1 });
```

```css
/* unset, --lit is 1: with no script the step is full ink */
.step { color: color-mix(in oklab, var(--color-foreground) calc(var(--lit, 1) * 100%), var(--color-muted-foreground)); }
```

As the visitor scrolls through the trigger's range, the timeline's playhead follows. A step not yet reached sits in `muted-foreground`, which can still be read, never at a low opacity, which cannot; `fromTo` is needed because the custom property has no value of its own until the tween writes one. The ScrollTrigger goes in the options passed to `gsap.timeline()`, never in the vars of a `.to()` inside it.

### Reveal on enter: `ScrollTrigger.batch()`

`ScrollTrigger.batch(triggers, vars)` makes one ScrollTrigger per target and delivers their callbacks in batches, so everything that enters at about the same moment animates as one staggered group. It returns an array of ScrollTriggers. It is the GSAP form of an IntersectionObserver reveal.

```js
// inside the matchMedia branch for visitors with no reduced-motion preference
gsap.set(".reveal", { opacity: 0, y: 32 });              // the script hides, by opacity only; CSS never does
ScrollTrigger.batch(".reveal", {
  start: "top 80%",
  once: true,
  fastScrollEnd: true,
  interval: 0.1,
  batchMax: 6,
  onEnter: (els) =>
    gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: "power4.out", stagger: 0.08, overwrite: true }),
  onLeave: (els) => gsap.set(els, { opacity: 1, y: 0, overwrite: true }),     // passed in one flick: shown, never left hidden
});
```

- **`triggers`** is selector text or an array of elements. The targets are the triggers, so never pass `trigger`.
- **Not allowed in `vars`:** anything tied to an animation, namely `animation`, `invalidateOnRefresh`, `onSnapComplete`, `onScrubComplete`, `scrub`, `snap`, `toggleActions`.
- **Callbacks take two arguments,** unlike ordinary ScrollTrigger callbacks: the array of elements that fired within the interval, and the array of their ScrollTrigger instances (for progress, direction or `kill()`).
- **`interval`** is the longest time, in seconds, a batch collects; the default is about one animation frame. The timer starts on the first callback and the batch is delivered when it elapses or when `batchMax` is reached.
- **`batchMax`** caps the elements in one batch; a function is re-evaluated on refresh, which suits a responsive grid.
- A common variant resets each element as it leaves (`onLeave`, `onLeaveBack`) and moves it 50 to 100px. The house reveal plays once, travels 24 to 32px over 0.7 to 0.9s at motion 8 to 10 (12px over 0.5s below), changes opacity and never `visibility` (so a waiting group stays reachable by Tab, screen readers and find), applies to a section's visual or group and never card by card, never to the primary action or a form, on three sections at most.

### Horizontal sections

The common pattern: pin a section and, as the visitor scrolls down, move the content inside it sideways.

1. Pin the viewport-sized section.
2. Tween the `x` or `xPercent` of a wrapper inside it, never the pinned element, with `ease: "none"`.
3. Attach the ScrollTrigger with `pin` and `scrub` to that tween.
4. Give anything that should react to the sideways movement a trigger whose `containerAnimation` is that tween; its `start` and `end` are then measured along the horizontal axis.

```js
const panels = gsap.utils.toArray(".h-panel");               // each one viewport wide

const scrollTween = gsap.to(".h-track", {
  x: () => (panels.length - 1) * -window.innerWidth,
  ease: "none",                                              // required
  scrollTrigger: {
    trigger: ".h-section",                                   // viewport-sized; holds .h-track
    pin: true,
    scrub: true,
    start: "top top",
    end: () => "+=" + (panels.length - 1) * window.innerHeight,
    invalidateOnRefresh: true,                               // re-read the functions after a resize
  },
});

gsap.from(".h-panel:nth-child(2) .figure", {
  y: 24,
  scrollTrigger: {
    containerAnimation: scrollTween,                         // measure along the horizontal tween
    trigger: ".h-panel:nth-child(2)",
    start: "left center",
    toggleActions: "play none none reset",
  },
});
```

- **`ease: "none"` is not optional.** Any other ease breaks the one-to-one mapping between scroll and sideways position. It is the most common mistake with this pattern.
- **No pin and no snap** on a trigger that uses `containerAnimation`.
- **Do not move the trigger element sideways;** move a child. If the trigger itself moves, its `start` and `end` must be offset to match.
- For a real horizontally scrolling container, set `horizontal: true` and name it as `scroller`.
- Three panels are the house ceiling (three screens), and the section stacks vertically below 768 and under reduced motion.

### Snap

`snap` moves the scroll position to set points after the visitor stops: an increment, a list of values, a function, a timeline's labels, or an object with its own `duration`, `delay` and `ease`. It moves the page without the visitor asking, so the house leaves it off by default: the page stays where the visitor left it. Page-wide snapping between full screens comes only when the direction names it (a paged `experience` page, [Scroll and 3D](scroll-3d.md#smooth-scrolling-snapping-and-scroll-jacking)); never inside the pinned chapter. Under ScrollSmoother a snap reads the trailing, smoothed position, so a flick, Page Down or End is pulled back a step, and in React's development double mount a snap measured against a killed smoother sent the page to the top. The chapter's steps take equal bands and change whole, so nothing can rest half-shown and no snap is needed ([The default page](#the-default-page)).

### ScrollSmoother

GSAP's own smoother, and the house's smooth scrolling on a GSAP page (X3): on by default from motion 8, so at the default 9. The page still scrolls natively underneath; the smoother moves the content after the native position with a short ease, which is why ScrollTrigger needs no bridge to it.

- **Where it runs.** Only for a wheel or a trackpad, at 768 and wider, with no reduced-motion preference: a `gsap.matchMedia()` branch on `(min-width: 768px) and (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)`. On touch, below 768 and under reduced motion the page scrolls natively, and when the query stops matching, the revert ends the smoother and gives the native page back.
- **The markup it needs.** `#smooth-wrapper` holding `#smooth-content`, which holds everything that scrolls. Leave both unstyled: the smoother styles them while it runs and takes the styles away when it stops. Anything `position: fixed` (the nav, a floating action) sits outside the wrapper, as its sibling in `body`; inside, the content's transform would carry it off. A `<dialog>` opened as a modal sits in the top layer and is unaffected.
- **Created first.** Register ScrollTrigger, then ScrollSmoother, and make the smoother before any ScrollTrigger: every trigger made afterwards follows it, and a pin becomes a transform pin by itself. In React that means a small component rendered before the wrapper, not one wrapped round the sections: React runs an earlier sibling's effects first, and a parent's after its children's.
- **The settings.** `smooth: 0.8` (seconds to catch up with the wheel; past about 1.2 the page lags the hand); `smoothTouch: false`, its default, written out so nobody turns it on; `effects: false`, because `data-speed` and `data-lag` vanish wherever the smoother does not run, while the house's parallax, a scrubbed tween, runs with or without it ([Scroll and 3D](scroll-3d.md#parallax)); never `normalizeScroll`, which takes over the touch scroll.
- **What stops working inside the content.** `position: sticky` and CSS `animation-timeline` follow the nearest scroll container, which is the wrapper, and the wrapper never scrolls: pins and scrubs are ScrollTrigger's. `background-attachment: fixed` does not hold either. Leave the root's `scroll-behavior` at `auto`: the smoother and ScrollTrigger set the scroll position themselves, and a smooth behaviour can turn those jumps into glides.
- **Anchors go through the smoother.** On a click on an in-page link: prevent the default, push the address, `smoother.scrollTo(target, true, `top ${navHeight}px`)` (the line where the pinned chapter docks; each section brings its own air), then focus the target without scrolling (`tabindex="-1"` where it is not focusable), so the keyboard carries on from there. Scroll before focusing: measuring a pinned target lifts it out of its spacer for a moment, which drops focus. And give `ScrollSmoother.create` `onFocusIn: () => !steering`, with `steering` true only around that `focus()` call: the smoother scrolls to whatever takes focus, and for a pinned section it overshoots to the pin's far end. The code is in [The default page](#the-default-page). A page opened at an address with a hash must land on its target: check it.
- **The keyboard and find.** Space, the Page keys, the arrows, Home and End move the native scroll, and the smoother follows. Tab to a link off screen, and find a word in the last section: each must come on screen. If one does not, the browser has scrolled the wrapper itself: move that offset onto the page (on the wrapper's `scroll`, add its `scrollTop` to `smoother.scrollTop()` and set it back to 0), or the page scrolls natively.
- **Nothing traps the scroll.** No `preventDefault` on `wheel` or `touchmove`, no Observer that takes the wheel, no page-level `snap` the direction did not name. The pinned chapter is driven by the scroll, never a wall in front of it.
- **Refresh.** `ScrollTrigger.refresh()` after the fonts and late images settle also re-measures the content's height for the smoother.
- **Another smoother, through `ScrollTrigger.scrollerProxy(scroller, vars)`.** It replaces the way ScrollTrigger gets and sets the scroll position, which is how it follows a smoothing library someone else wrote. Supply `scrollTop`, `scrollLeft` or both: each is one function that sets the position when given a value and returns it when given none. The rest is optional: `getBoundingClientRect` returning `{ top, left, width, height }` (usually the viewport's box); getter-setters for `scrollWidth` and `scrollHeight`; `fixedMarkers: true` if the scroller is moved by a transform and the markers wander; and `pinType`, set to `"fixed"` if pins shudder because scrolling happens off the main thread, or `"transform"` if they fail to hold. When the third-party scroller moves, ScrollTrigger must be told: register `ScrollTrigger.update` as its listener (`smoothScroller.addListener(ScrollTrigger.update)`), or every calculation goes stale. A GSAP page never does this, since its smoother comes from its own engine; it serves an edit to a project that already pairs ScrollTrigger with another smoother, where the project's convention stands until a redesign is asked for.

### Refresh, order and cleanup

- **`ScrollTrigger.refresh()`** recalculates every position. A viewport resize triggers it automatically, debounced 200ms. Nothing else does: call it after fonts load, images arrive or content is inserted. Call it when the layout actually changes, not on every resize event.
- **Order.** Refresh runs in creation order. Create triggers in page order, top to bottom; when they are created out of order (async data, dynamic sections), set `refreshPriority` so the first section on the page has the lowest number. The wrong order produces wrong pin spacing further down.
- **Teardown.** When animated elements are removed or the page changes, kill their triggers: `ScrollTrigger.getAll().forEach((t) => t.kill())`, or `ScrollTrigger.getById("my-id")?.kill()`. Triggers made inside a `gsap.context()` or `useGSAP()` are reverted with it. Revert SplitText and Draggable instances the same way.
- **Markers.** `markers: true` shows the start and end lines while building. Remove it, or set it to `false`, before shipping.
- **Transforms only** on scroll-driven elements, as everywhere.

## Plugins

Register each plugin before use. What the house allows on a marketing page is in the last column. Inside the product the kit ships six of these for sections (ScrollTrigger, SplitText, Flip, DrawSVGPlugin, MorphSVGPlugin and CustomEase), registered when a section imports one, and ScrollSmoother, which only the page shell creates; the others are for a project used directly ([Kit](kit.md)).

| Plugin | What it does | On a page |
|---|---|---|
| ScrollTrigger | Scroll-triggered and scroll-linked animation, pinning | The reveals, the scrubbed effect and the pinned chapter, within the scroll limits above |
| ScrollToPlugin | Animates the scroll position | Seldom needed: where the smoother runs, its `scrollTo` carries anchors, and elsewhere a native jump will do |
| ScrollSmoother | Momentum smoothing over native scroll | On by default from motion 8, for a wheel or trackpad at 768 and wider ([ScrollSmoother](#scrollsmoother)) |
| Flip | Animates between two layout states | Layout change: a filtered grid, a moving indicator |
| SplitText | Splits text into lines, words and characters | The hero's headline, by line; one other short statement at most |
| ScrambleTextPlugin | Scramble reveal of text | Off unless the direction names it: a scrambled or typed headline is a mark of generated design |
| DrawSVGPlugin | Draws and erases an SVG stroke | A diagram of a real system; an icon-size mark |
| MorphSVGPlugin | Morphs one SVG path into another | An icon swap; one shape moment |
| MotionPathPlugin | Moves an element along a path | Flow in a diagram of a real system |
| Draggable | Drag, spin and throw | A comparison slider; a row the visitor drags |
| InertiaPlugin | Momentum after release; velocity tracking | With Draggable |
| Observer | Normalised touch, pointer and wheel direction events | Swipe detection. Never to take over the wheel |
| CustomEase | Custom curves | The exact house curves |
| EasePack, CustomWiggle, CustomBounce | Extra eases | See [Easing](#easing) |
| Physics2DPlugin, PhysicsPropsPlugin | Velocity, angle, gravity, acceleration | Off by default: flying particles are decoration |
| GSDevTools, MotionPathHelper | Development interfaces | Never shipped |
| PixiPlugin | Animates PixiJS display objects | Not a page tool; belongs to a canvas scene |
| CSSRulePlugin, EaselPlugin, TextPlugin | Part of GSAP's plugin set; not covered by this module | Not used |

### ScrollToPlugin

Animates the scroll position of the window or of a scrollable element, with no ScrollTrigger involved.

```js
const NAV_HEIGHT = 64;                                  // the fixed nav, so the heading is not hidden under it

// to a section by its id
gsap.to(window, { scrollTo: { y: "#pricing", offsetY: NAV_HEIGHT }, ease: "power3.inOut", duration: 0.5 });
// back to the top of the page
gsap.to(window, { scrollTo: { y: 0 }, ease: "power3.inOut", duration: 0.5 });
// a sideways-scrolling strip, to its far end
gsap.to(logoStrip, { scrollTo: { x: "max" }, ease: "power3.inOut", duration: 0.5 });
```

`scrollTo` takes `x` and `y` (a number, or `"max"`), `element` (a selector or element to bring into view), and `offsetX` and `offsetY` in pixels. Under reduced motion, jump instead of animating.

### Flip

First, Last, Invert, Play: capture the state, change the DOM, animate from the old state to the new.

```js
const before = Flip.getState(".plan-grid .plan");      // 1. record where every card is now
showPlans("yearly");                                   // 2. change the DOM: order, classes, cards in or out
Flip.from(before, { ease: "power3.inOut", duration: 0.3 });   // 3. animate from the record to the new layout
```

| Option | Meaning |
|---|---|
| `absolute` | Uses `position: absolute` during the flip. Default `false` |
| `nested` | `true` measures only the first level of children; better with nested transforms |
| `scale` | `true` scales elements to fit instead of stretching them. Default `true` |
| `simple` | `true` animates only position and scale: faster, less exact |
| `duration`, `ease` | As in any tween |

Use it between two layout states: a list reordering, a grid filtering, a card expanding. Before `Flip.from`, make sure the element exists in both states, or the call is a silent no-op. Flip measures layout, so test it on a slow device.

### SplitText

Splits an element's text into characters, words and lines, each in its own element, for per-unit animation. `SplitText.create(target, vars)` takes a selector, an element or an array and returns an instance with `chars`, `words` and `lines` (and `masks` when `mask` is set). `revert()` restores the original markup; it also integrates with `gsap.context()`, `matchMedia()` and `useGSAP()`, which revert it for you.

```js
gsap.registerPlugin(SplitText);

SplitText.create(".statement", {
  type: "words",
  autoSplit: true,                       // re-splits when fonts load or the width changes
  onSplit(self) {                        // create the animation here, and return it
    return gsap.from(self.words, { opacity: 0.3, duration: 0.5, ease: "power4.out", stagger: 0.04 });
  },
});
```

| Option | Meaning |
|---|---|
| `type` | Comma-separated `"chars"`, `"words"`, `"lines"`; default all three. Split only what is animated. Avoid characters alone, without words or lines, or set `smartWrap` |
| `charsClass`, `wordsClass`, `linesClass` | A class on each unit. A `++` suffix numbers them: `linesClass: "line++"` gives `line1`, `line2` |
| `aria` | `"auto"` (default) puts an `aria-label` on the split element and `aria-hidden` on the pieces, so a screen reader reads the sentence once. `"hidden"` hides everything. `"none"` changes nothing: use it with a visually hidden duplicate when links or other semantics inside the text must stay exposed |
| `autoSplit` | `true` reverts and re-splits when the fonts finish loading or the element's width changes (when lines are split), which prevents wrong line breaks |
| `onSplit(self)` | Runs after each split, and on each re-split with `autoSplit` (3.13.0 and later). Create animations inside it, so that they target the fresh elements, and return the tween or timeline, so that SplitText cleans it up and keeps its progress across a re-split |
| `mask` | One of `"lines"`, `"words"` or `"chars"`. Each unit of that kind gets an outer wrapper set to `overflow: clip`, so a unit can slide up from behind its own edge. Reach the wrappers through `masks`, or by the unit's class plus `-mask`. A line mask clips descenders at a tight line height: pad it (`padding-bottom: 0.14em; margin-bottom: -0.14em` on `.hero-line-mask` when `linesClass` is `hero-line`) |
| `tag` | The wrapper element, default `"div"`. `"span"` is inline, and rotation or scale may not render on inline elements in some browsers |
| `deepSlice` | Default `true`: nested elements such as `<strong>` that span several lines are subdivided, so lines do not stretch. Lines only |
| `ignore` | A selector or elements to leave unsplit: `ignore: "sup"` |
| `smartWrap` | When splitting characters only, wraps each word in a `white-space: nowrap` span so words do not break mid-way. Default `false`; ignored when words or lines are split |
| `wordDelimiter` | The word boundary: a string (default a space), a RegExp, or `{ delimiter: RegExp, replaceWith: string }`, for hashtags or scripts without spaces |
| `prepareText(text, parent)` | Returns modified text before the split, for example to insert break markers in a language without spaces |
| `propIndex` | `true` adds a CSS variable with the index to each unit: `--word: 1`, `--char: 2` |
| `reduceWhiteSpace` | On by default: several spaces in a row count as one. Since 3.13.0 it keeps line breaks, adding `<br>` where a `<pre>` needs them |
| `onRevert` | Runs when the instance is reverted |

Rules that keep a split honest:

- **Fonts first.** Split after the fonts load (`document.fonts.ready.then(...)`) or use `autoSplit` with `onSplit`. A split made against the fallback face breaks lines in the wrong places.
- **Kerning.** Splitting characters can shift the kerning; `font-kerning: none; text-rendering: optimizeSpeed;` on the element avoids the jump.
- **`text-wrap: balance` interferes with splitting.** The house balances headings; on the one heading that is split by line, turn balance off and set its measure so the lines break well on their own ([Typography](typography.md)).
- **No SVG `<text>`.** SplitText does not support it.
- **Headline length only.** Every character becomes an element: keep a character split to a heading of about eight words or fewer, never a paragraph.
- **Revert on unmount,** so the original text nodes return for assistive technology and for the next render.
- **Keep a plain fallback:** the text reads whole with no script and under reduced motion, because the tween starts from visible text.

### ScrambleText

```js
gsap.to(".build-status", {
  scrambleText: { text: "Deployed", chars: "upperCase", revealDelay: 0.2 },
  duration: 0.7,
});
```

Register `ScrambleTextPlugin`. It reveals text through scrambled characters. House default: off.

### DrawSVG

DrawSVGPlugin shows or hides part of an SVG outline by driving `stroke-dasharray` and `stroke-dashoffset` for you. Shapes it accepts: `<line>`, `<rect>`, `<ellipse>`, `<polygon>`, `<polyline>` and, most often, `<path>`.

- **The value is the visible segment,** written `"start end"` in percent or length. `"0% 100%"` is the whole stroke; `"20% 80%"` is the middle only, with gaps at both ends. A single value means the start is 0: `"100%"` is `"0% 100%"`. The tween runs from the element's current segment to the target segment.
- **The element needs a visible stroke:** `stroke` and `stroke-width`, in CSS or as attributes. Without one nothing is drawn. Only the stroke is affected, never the fill.
- **Prefer single-segment paths;** multi-segment paths can render oddly in some browsers. The contents of a `<use>` cannot be changed.
- `DrawSVGPlugin.getLength(element)` and `getPosition(element)` return the stroke's length and current position.

```js
// the pipeline line in a system diagram draws from nothing to whole
gsap.from(".pipeline-line", { drawSVG: 0, ease: "power4.out", duration: 0.7 });

// the same, with both ends written out
gsap.fromTo(".pipeline-line", { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", ease: "power4.out", duration: 0.7 });

// keep only the middle of the stroke, gaps at both ends
gsap.to(".pipeline-line", { drawSVG: "15% 85%", ease: "power3.inOut", duration: 0.3 });
```

### MorphSVG

MorphSVGPlugin turns one outline into another by tweening a path's `d` attribute. Point counts may differ: the plugin rewrites both outlines as cubic Bézier curves and inserts points where one has fewer. Targets are `<path>`, `<polyline>` and `<polygon>`. A `<circle>`, `<rect>`, `<ellipse>` or `<line>` is turned into a path first, either inside the plugin or by calling `MorphSVGPlugin.convertToPath()` with a selector or element, which swaps the original element for a `<path>` in the DOM.

What `morphSVG` accepts: a selector such as `"#icon-pause"`, an element, path data written out, or the points string of a polygon or polyline. Written as an object it carries options, and only `shape` is required:

```js
// basic shapes become paths before any morph touches them
MorphSVGPlugin.convertToPath(".player-icon circle, .player-icon rect");

// play turns into pause when the track starts
gsap.to("#icon-play", { morphSVG: "#icon-pause", ease: "power3.inOut", duration: 0.2 });

// the same swap, interpolating angles and lengths, starting from a different point
gsap.to("#icon-play", {
  morphSVG: { shape: "#icon-pause", type: "rotational", shapeIndex: 1 },
  ease: "power3.inOut",
  duration: 0.2,
});
```

| Option | Meaning |
|---|---|
| `shape` | Required. The target: selector, element or raw path string |
| `type` | `"linear"` (default) or `"rotational"`, which interpolates angle and length and can avoid a kink in the middle |
| `map` | The rule that pairs segments of the two shapes: `"size"` by default, otherwise `"position"` or `"complexity"`. When none pairs them well, cut the artwork into separate paths and give each its own morph |
| `shapeIndex` | Offsets which point of the start path maps to the first point of the end path, which stops a shape crossing over or inverting. A number for a single segment, an array for several (`[5, 1, -8]`); a negative value reverses that segment. `shapeIndex: "log"` once logs the computed value to paste in; `findShapeIndex(start, end)` is an interactive finder. Closed paths only |
| `smooth` | 3.14 and later. Adds smoothing points: a number (`80`), `"auto"`, or `{ points: 40 or "auto", redraw: true or false, persist: true or false }`. `redraw: false` keeps the original anchors; `persist: false` removes the added points when the tween ends |
| `curveMode` | 3.14 and later, Boolean. Interpolates handle angle and length instead of raw coordinates, to avoid kinks on curves |
| `origin` | Where a `"rotational"` morph turns about. `"50% 50%"` by default; two pairs separated by a comma give the start shape and the end shape origins of their own |
| `precision` | Decimal places in the output path. Default 2 |
| `precompile` | An array of precomputed path strings (`precompile: "log"` once to obtain them). It skips the expensive start-up of a very complex morph; `<path>` only. It fixes a slow first frame, not jank during the tween: for that, simplify the art |
| `render` | `function(rawPath, target)` called on each update, for example to draw to a canvas |
| `updateTarget` | `false` stops the original `<path>` updating when `render` does the drawing. `MorphSVGPlugin.defaultUpdateTarget` sets the default |

Utilities: `MorphSVGPlugin.rawPathToString(rawPath)` and `stringToRawPath(d)`. The plugin stores the original `d`, so a shape can tween back with `morphSVG: "#originalId"`.

### MotionPath

```js
// a packet travels the wire of a system diagram, centred on the line
gsap.to(".packet", {
  motionPath: { path: "#wire", align: "#wire", alignOrigin: [0.5, 0.5], autoRotate: true },
  ease: "none",
  duration: 1.6,
});
```

| Option | Meaning |
|---|---|
| `path` | An SVG path element, a selector, or a path data string |
| `align` | The path element or selector the target is aligned to |
| `alignOrigin` | `[x, y]` from 0 to 1. Default `[0.5, 0.5]` |
| `autoRotate` | Turns the element to follow the path's tangent |
| `curviness` | 0 to 2: how much the path is smoothed |

MotionPathHelper, created with `MotionPathHelper.create(target, path, options)` once both MotionPath plugins are registered, lets a developer adjust the path and the alignment on screen. It never ships.

### Draggable, Inertia and Observer

```js
gsap.registerPlugin(Draggable, InertiaPlugin);

// the divider of a before-and-after comparison, kept inside its frame
const [divider] = Draggable.create(".compare-divider", {
  type: "x",
  bounds: ".compare-frame",
  inertia: true,
});

// a dial the visitor turns
Draggable.create(".volume-dial", { type: "rotation" });
```

| Draggable option | Meaning |
|---|---|
| `type` | `"x"`, `"y"`, `"x,y"`, `"rotation"`, `"scroll"` |
| `bounds` | An element, a selector, or `{ minX, maxX, minY, maxY }` |
| `inertia` | `true` for throw and momentum; needs InertiaPlugin |
| `edgeResistance` | 0 to 1: resistance when dragged past the bounds |
| `cursor` | The CSS cursor during the drag |
| `onDragStart`, `onDrag`, `onDragEnd` | Callbacks; receive the event and the target |
| `onThrowUpdate`, `onThrowComplete` | Callbacks while inertia runs |

- **InertiaPlugin** is where Draggable's momentum comes from. On its own it can follow how fast any property of any object is changing (`InertiaPlugin.track(target, "x")`); a later tween with `inertia: { x: "auto" }` then continues at that speed and eases to rest.
- **Observer** normalises touch, pointer and wheel input into direction callbacks, without tying anything to the scroll position: `Observer.create({ target: "#area", onUp, onDown, onLeft, onRight, tolerance: 10 })`. `tolerance` is the pixels before a direction is detected (default 10); `type` is `"touch"`, `"pointer"` or `"wheel"` (default `"touch,pointer"`). Use it for a swipe. Using it to take over the wheel traps the scroll, which no page does; the house's scroll-jacking is the pinned chapter, which the scroll drives and never stops ([Pinning](#pinning)).
- Anything draggable also works from the keyboard and has a visible control ([Accessibility](accessibility.md), [Interaction](interaction.md)).

### Physics

```js
// a confetti piece thrown up and to the right, falling back under gravity
gsap.to(".confetti-piece", { physics2D: { velocity: 300, angle: -60, gravity: 600 }, duration: 1.2 });

// one property slows to a stop, another speeds up
gsap.to(".token", {
  physicsProps: {
    x: { velocity: 120, end: 240 },
    rotation: { velocity: 90, acceleration: -45 },
  },
  duration: 1.2,
});
```

Physics2DPlugin gives simple two-dimensional physics (velocity, angle, gravity); PhysicsPropsPlugin applies velocity and acceleration to individual properties.

### Development and other plugins

- **GSDevTools** is a scrubber for timelines: `GSDevTools.create({ animation: tl })`. Development only. Never ship it, or any other development plugin.
- **PixiPlugin** tweens the properties of a PixiJS display object through a `pixi` key in the vars, for example `pixi: { scale: 1.2, rotation: 15 }`.

### Plugin habits

Register before first use. For a layout transition: `Flip.getState()`, change the DOM, `Flip.from()`. For drag with momentum: Draggable with InertiaPlugin. Revert every plugin instance (a SplitText split, a Draggable) when its component unmounts or its elements are removed.

## React

Install `gsap` and `@gsap/react`. The `useGSAP()` hook replaces `useEffect()` for GSAP setup: it reverts everything it created when the component unmounts, scopes selector text, and hands out `contextSafe` for later callbacks.

```tsx
"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";               // the hook is a plugin too
import { gsap } from "@/motion/engine";              // the core, with ScrollTrigger registered there

gsap.registerPlugin(useGSAP);                           // once, at module level

type StepsProps = Readonly<{ heading: string; steps: readonly string[] }>;

export function Steps({ heading, steps }: StepsProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      const roomToMove = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

      media.add(
        roomToMove,
        () => {
          const chapter = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root.current, start: "top top", end: "+=200%", pin: true, scrub: true },
          });
          chapter.fromTo(".step", { "--lit": 0, y: 8 }, { "--lit": 1, y: 0, duration: 1, stagger: 1 });
        },
        root,                                             // ".step" is looked up inside this section only
      );

      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="mx-auto min-h-svh max-w-7xl px-6 py-24 text-foreground">
      <h2 className="text-5xl font-medium">{heading}</h2>
      <ol className="mt-12 grid gap-6">
        {steps.map((step) => (
          <li key={step} className="step text-xl">{step}</li>
        ))}
      </ol>
    </section>
  );
}
```

Without script, on a phone and under reduced motion this is a heading and a list: the finished page. The `.step` colour rule is the one under [A timeline driven by scroll](#a-timeline-driven-by-scroll).

- **Scope.** Pass `scope` (a ref or an element) so that `".step"` matches only inside this component. A selector with no scope can match another instance of the component, or the rest of the page.
- **Refs for targets.** GSAP must reach real DOM nodes after render. Target a ref, or a selector under a scope; for many elements, ref the container and select its children, or keep an array of refs.
- **`ref.current`, not the ref.** `gsap.to(boxRef.current, …)` is right; `gsap.to(boxRef, …)` animates the ref object. (A ref passed as `scope` is fine: GSAP unwraps it.)
- **Dependencies.** By default `useGSAP` runs once, like an effect with an empty dependency array. Its optional second argument is a dependency array or a config object: `{ dependencies: [endX], scope: container, revertOnUpdate: true }`. `revertOnUpdate` reverts the context and runs the cleanup each time a dependency changes. Keep the animation logic in the hook's callback, not in a second effect.
- **`contextSafe` for anything created later.** A tween created in a click or pointer handler runs after the hook has finished, so it is outside the context and will not be reverted. Wrap the handler with the `contextSafe` the hook returns:

```tsx
const { contextSafe } = useGSAP({ scope: root });

const onToggle = contextSafe(() => {
  gsap.to(".chevron", { rotation: 180, duration: 0.2, ease: "power4.out" });
});

return <button type="button" onClick={onToggle}>{label}</button>;
```

  The same function also arrives as the second argument of the hook's callback, `useGSAP((context, contextSafe) => { … })`, for listeners attached by hand; those listeners are removed in the function the callback returns. A wrapped callback does nothing once the component has unmounted.

- **Without `@gsap/react`:** make a `gsap.context()` inside `useEffect`, give it the scope ref as its second argument, and have the effect return a function that reverts it. Leave the revert out and tweens outlive the component, writing styles onto nodes that are no longer in the page.

```tsx
useEffect(() => {
  const motionScope = gsap.context(() => {
    gsap.from(".feature", { autoAlpha: 0, y: 12, duration: 0.5, ease: "power4.out", stagger: 0.04 });
  }, root);

  return () => motionScope.revert();               // runs on unmount
}, []);
```

- **Beside Motion, on every new page.** Motion (once Framer Motion) holds component state (press and lift, a menu sheet with `AnimatePresence`, cards that swap, disclosure, the bento's tiles, a form's message) while GSAP holds the scroll and time (HOUSE.md D5, G2). The split is recorded in the direction, and no element has one property animated by both: wrap the element GSAP moves, and let Motion move the wrapper or the child. Wrap the page in `MotionConfig reducedMotion="user"`.
- **StrictMode and the smoother.** React's development double mount creates ScrollSmoother, kills it and creates it again, and the first pass's triggers are made and reverted around it. Test the pinned chapter after that double mount (an anchor into it, the step buttons, a reload part-way down); a snap measured against the killed smoother once sent the page to the top, which is one more reason the chapter never snaps. If it still misbehaves only in development, turn StrictMode off with a comment saying why; production never double-mounts.
- **Server rendering.** Animation only happens in the browser, so no `gsap` or `ScrollTrigger` call may run while the server renders: each lives inside `useGSAP` or `useEffect`. Importing at the top of the file is safe provided nothing but `registerPlugin` executes at module level; when bundle size matters, import inside the effect instead. A Next.js component that animates is marked `"use client"`.
- **`gsap.utils.selector(scope)`** gives back a query function confined to one element or ref: `const find = gsap.utils.selector(root);`, then `gsap.to(find(".badge"), { y: -4 })`.

## Vue, Nuxt and Svelte

The same three principles hold in every component framework:

1. **Create** tweens and ScrollTriggers after the component's DOM exists (`onMounted`, `onMount`). Never in `setup` or in top-level script that runs before the root element is there.
2. **Revert** them when the component goes (`onUnmounted`, the function `onMount` returns), so nothing runs on detached nodes.
3. **Scope** selectors to the component's root, by passing it as the second argument of `gsap.context(callback, scope)`.

| Lifecycle | Action |
|---|---|
| Mounted | Create tweens and ScrollTriggers inside `gsap.context(() => { … }, root)` |
| Unmounted or destroyed | `ctx.revert()`: kills every animation and ScrollTrigger in that context and removes their inline styles |

**Vue 3**, Composition API or `<script setup>`:

```js
import { ref, onMounted, onUnmounted } from "vue";
import { gsap } from "@/motion/engine";

const section = ref(null);     // ref="section" on the template's root element
let motionScope = null;

onMounted(() => {
  if (section.value === null) return;
  motionScope = gsap.context(() => {
    gsap.from(".feature", { autoAlpha: 0, y: 12, duration: 0.5, ease: "power4.out", stagger: 0.04 });
  }, section.value);
});

onUnmounted(() => motionScope?.revert());
```

Register ScrollTrigger once for the app, for example in `main.js`.

**Nuxt.** Put registration in one reusable composable (`composables/useGSAP.ts`): it registers the plugins every page uses (ScrollTrigger), and exposes `lazyLoadPlugin(name)`, which dynamically imports `gsap/<Plugin>`, registers it and returns it. It returns `{ gsap, ScrollTrigger, lazyLoadPlugin }`. Lazy-load any plugin that only a component or a route uses, to keep the first bundle small. Components then use `gsap.context(scope)` in `onMounted` and `ctx.revert()` in `onUnmounted`, exactly as in Vue.

**Svelte.** `onMount` runs after the DOM is ready and may return the cleanup:

```js
let section;   // bind:this={section} on the component's root element

onMount(() => {
  if (section === undefined) return;
  const motionScope = gsap.context(() => {
    gsap.from(".feature", { autoAlpha: 0, y: 12, duration: 0.5, ease: "power4.out", stagger: 0.04 });
  }, section);
  return () => motionScope.revert();               // Svelte calls this on destroy
});
```

Svelte 5's lifecycle differs in spelling; the principle is the same: create when mounted, revert when destroyed.

**ScrollTrigger in a component.** Triggers made through a `scrollTrigger` config or `ScrollTrigger.create()` inside the context callback are part of the context and are reverted with it. After a layout change, refresh once the DOM has updated: after `nextTick` in Vue, `tick` in Svelte, or when async content has arrived.

## GSAP with Three.js

GSAP tweens any numeric property of any object, so it drives a scene directly. Every new page carries one scene (D6); where it runs is [Scroll and 3D](scroll-3d.md), and how to build it is [Three.js](threejs.md).

- **Tween the scene's own objects.** A mesh's `rotation` or a light's `intensity` is a plain object with numbers on it, so `gsap.to(globe.rotation, { y: Math.PI, ease: "power3.inOut", duration: 0.7 })` works as it stands; there is no need for a stand-in object whose values are copied over on each update.
- **Opacity needs `transparent`.** Set `mesh.material.transparent = true` before tweening `material.opacity`.
- **A timeline for any sequence of more than two steps,** and for a scroll-linked camera path: it can be paused, reversed and scrubbed, which a set of boolean flags and frame counters cannot.
- **A camera that follows the scroll is scrubbed,** with `ease: "none"`:

  ```js
  gsap.to(camera.position, {
    z: 4, y: 1.5,
    ease: "none",
    scrollTrigger: { trigger: ".scene-section", scrub: 1, start: "top top", end: "bottom bottom" },
  });
  ```

  The `scrub: 1` lets the camera trail the scrollbar by a second, which reads as smooth where the page scrolls natively; under ScrollSmoother use `scrub: true`, since the scroll is already eased. `onEnter` and `onLeave` fire once at a threshold and jump, which is wrong for a camera.
- **A scripted reveal is not an orbit viewer.** Use a scroll-driven rig when the camera's path must stay fixed; orbit controls let the visitor wander off before the reveal completes.
- **Draw on demand.** The scene has no loop of its own (D6): the scrubbed timeline's `onUpdate` draws it (`renderer.render(scene, camera)`, or `invalidate()` under React Three Fiber), so it costs nothing while the page is still.
- **Load order.** GSAP loads before the scene script, and ScrollTrigger is registered before the first `scrollTrigger` config.
- **A scene the page drives through numbers.** Where the scroll drives a camera along several views, tween plain numbers in a small shared object (`{ lead, flight, intro }`) and let the scene read them each time it draws: one number per trigger (the hero's scrub writes `lead`, the pinned chapter writes `flight`, the camera uses their sum), so two triggers never fight over one value, and the scene can be rebuilt or fail without touching the motion.
- **Load Three.js only where it runs.** Import the scene with a dynamic `import()` inside the effect that mounts it, behind the same media query as the scene itself; phones, tablets and reduced motion then never download it ([Performance](performance.md)).

## Performance

The library-neutral rules and their reasons are in [Performance](performance.md). In GSAP's spelling:

- **Transforms and opacity.** `x`, `y`, `scaleX`, `scaleY`, `rotation`, `rotationX`, `rotationY`, `skewX`, `skewY` and `opacity` avoid layout and most paint. `x` and `y` use translate; use them instead of `left` and `top`.
- **`will-change`.** The usual advice is `will-change: transform` on the elements that will move, never sprinkled on everything as a precaution (and the same for `force3D`); a common refinement sets it on a parallax layer or a pointer follower and clears it when scrolling stops, so the memory comes back. The house goes further: add it only after a stutter has actually been seen, only on the element that moves, and remove it at rest.
- **Reads and writes.** GSAP batches its own updates. When your code also reads layout (`getBoundingClientRect`) and writes styles, do all the reads first and then the writes; interleaving them between staggered tweens thrashes layout.
- **Many elements.** One staggered tween instead of many tweens with manual delays; reuse timelines and never create one per frame; in a long or virtualised list animate only what is mounted and visible. Hundreds of simultaneous tweens or ScrollTriggers must be tested on a slow device.
- **Values that change constantly: `gsap.quickTo()`.** It reuses one tween instead of creating one per event:

```js
// two reusable setters: each call retargets the same tween instead of making a new one
const glow = document.querySelector(".card-glow");
const setGlowX = gsap.quickTo(glow, "x", { ease: "power4.out", duration: 0.3 });
const setGlowY = gsap.quickTo(glow, "y", { ease: "power4.out", duration: 0.3 });

card.addEventListener("pointermove", ({ offsetX, offsetY }) => {
  setGlowX(offsetX);
  setGlowY(offsetY);
});
```

  A pointer follower is a pointer effect, which the house does not put on a page by default ([Scroll and 3D](scroll-3d.md)); the technique also suits many hover targets, where it avoids churn on lists of twenty or more.
- **ScrollTrigger and the smoother.** Pin only what needs it; under the smoother keep `scrub: true` (it already eases the scroll), and on a page that scrolls natively a small numeric `scrub` can reduce work during a scroll; refresh only when the layout has changed, debounced. The smoother moves the whole content layer every frame while it catches up, so nothing large inside it repaints as it moves (no `backdrop-filter`, no large blur). The budgets are in [Performance](performance.md).
- **Stop what is not seen.** Pause or kill animations that are off screen or inactive, and never skip cleanup. A `repeat: -1` tween is cheap while it runs and a leak once its element is gone.

## Utilities: `gsap.utils`

Pure helpers on `gsap.utils`; nothing to register. They work in function-based tween values, in ScrollTrigger and Observer callbacks, and in any other code.

**The function form.** Most take the value as the last argument; leave it out and you get a reusable function with the configuration baked in: `const clampPct = gsap.utils.clamp(0, 100); clampPct(150)` gives 100. Use it wherever the same mapping runs many times (a pointer handler, an `onUpdate`). The exception is `random()`: pass `true` as the last argument to get the reusable function.

| Utility | Does | Example |
|---|---|---|
| `clamp(min, max, value?)` | Constrains to a range | `clamp(0, 100, 150)` is 100; `clamp(0, 100, -10)` is 0 |
| `mapRange(inMin, inMax, outMin, outMax, value?)` | Maps one range onto another, for example scroll progress onto an angle | `mapRange(0, 100, 0, 500, 50)` is 250; `mapRange(0, 1, 0, 360, 0.5)` is 180 |
| `normalize(min, max, value?)` | Maps a range onto 0 to 1 | `normalize(0, 100, 50)` is 0.5; `normalize(100, 300, 200)` is 0.5 |
| `interpolate(start, end, progress?)` | The value part way between two others; numbers, colours, and objects whose keys match | `interpolate(20, 60, 0.25)` is 30; for two objects `{ w: 0, h: 10 }` and `{ w: 40, h: 30 }` at 0.5 it gives `{ w: 20, h: 20 }` |
| `random(min, max, snap?, fn?)` or `random(array, fn?)` | A random number in a range, optionally snapped to a multiple, or a random element | `random(0, 500, 5)`; `random(-200, 500, 10, true)` returns a function; `random(["red", "blue"])` |
| `snap(snapTo, value?)` | Nearest multiple, or nearest value in an array | `snap(10, 23)` is 20; `snap(0.25, 0.7)` is 0.75; `snap([0, 100, 200], 150)` is 100 or 200 |
| `shuffle(array)` | A new array in random order | For a random stagger order, from a copy |
| `distribute(config)` | Returns a function `(index, target, targets)` that spreads a value across targets | See below |
| `getUnit(value)` | The unit of a value | `"100px"` gives `"px"`; `"50%"` gives `"%"`; `42` gives `""` |
| `unitize(value, unit)` | Appends a unit to a number; leaves a value that has one | `unitize(100, "px")` is `"100px"`; `unitize("2rem", "px")` is `"2rem"` |
| `splitColor(color, returnHSL?)` | Breaks a colour into an array of channels, red, green and blue from 0 to 255, plus alpha as a fourth entry if it has one; pass `true` for hue, saturation and lightness instead. Accepts hex, named colours and the `rgb`, `rgba`, `hsl` and `hsla` functions | `splitColor("#ff8000")` is `[255, 128, 0]` |
| `selector(scope)` | A query function confined to an element or a ref | `const find = selector(root); find(".badge")` |
| `toArray(value, scope?)` | A real array from a selector, NodeList, HTMLCollection, element or array, optionally scoped | `toArray(".item", container)` |
| `pipe(f1, f2, f3)` | Composes functions left to right: `f3(f2(f1(value)))` | Normalise, then snap to 0.1 |
| `wrap(min, max, value?)` | Wraps into a range, lower bound included, upper excluded: for cyclic values | `wrap(0, 360, 370)` is 10; `wrap(0, 360, -10)` is 350 |
| `wrapYoyo(min, max, value?)` | Wraps by bouncing at the ends | `wrapYoyo(0, 100, 150)` is 50 |

A tween takes `snap` as well, which makes the motion step: `snap: { x: 8 }` lands `x` only on multiples of 8 on its way to the target.

**`distribute(config)`**

| Key | Meaning | Default |
|---|---|---|
| `base` | The starting value | 0 |
| `amount` | A total spread across all targets, added to `base` | none |
| `each` | A fixed step per target, added to `base`; use it or `amount` | none |
| `from` | Where the spread begins: an index, `"start"`, `"center"`, `"edges"`, `"random"`, `"end"`, or ratios such as `[0.25, 0.75]` | 0 |
| `grid` | `[rows, columns]`, or `"auto"`, to use grid position instead of flat order | none |
| `axis` | `"x"` or `"y"`, to limit a grid spread to one axis | none |
| `ease` | Spreads the values along an ease | `"none"` |

```js
// bars in a row grow taller towards the ends: the middle bar 0.4, each end 1
const barHeight = gsap.utils.distribute({ base: 0.4, amount: 0.6, from: "center" });
gsap.to(".meter-bar", { scaleY: barHeight, ease: "power4.out", duration: 0.5 });
```

- **Numbers only.** `mapRange` and `normalize` do not understand units; use `getUnit` and `unitize` when units matter.
- **Stay on the documented behaviour.** Nothing here should depend on what a utility happens to do with input it does not describe.
- **Habits:** the function form for repeated configurations; `snap` for grid or step values; `toArray` when a real array is needed; `selector(scope)` in components.

## A preset table by dial tier

A familiar way to package GSAP motion is a table of seventeen presets, each written with ScrollTrigger, Flip, SplitText (3.13 and later) or `useGSAP`. They fall into seven categories: hover, scroll reveal, stagger list and page transition in three tiers each; parallax and loading in two; carousel in one. The tiers, Subtle, Standard and Complex, climb with the `motion` dial. Each preset states its trigger, duration and ease, a snippet, notes for frameworks and for performance, and what to do and to avoid, and each has a `prefers-reduced-motion` branch that draws the final state.

Such a generic table is the last thing the house consults. The middle columns give the preset's values and rules; the last says what the house does with them.

| Preset, tier | Values | Rules | House reading |
|---|---|---|---|
| Hover, Subtle | `y: -1`, `opacity: 0.9`, 0.15 (150 to 200ms), `power1.out` | Displacement under 2px, so it reads as feedback; never layout properties on hover | Passes, but a hover is a CSS transition |
| Hover, Standard | `y: -4`, `scale: 1.02`, shadow `0 12px 24px` at 12%, 0.25 (200 to 300ms), `power2.out` | Pair with a leave tween that reverses the same properties, or a fast exit leaves the hover stuck; `quickTo` for many targets | Overruled: one hover signal, a lift of 2px at most, no wide shadow |
| Hover, Complex | Magnetic pull: pointer offset times 0.3 through `quickTo`, `elastic.out(1, 0.4)`, 300 to 500ms | Clamp the pull so the element never leaves its hit box; one or two focal elements a screen; a stable named handler removed in cleanup; reduced motion renders the neutral position | Off: no magnetic button. Right only when the brief asks |
| Scroll reveal, Subtle | `opacity: 0`, `y: 12`, 0.35 (300 to 400ms), `power1.out`, `start: "top 90%"`, `toggleActions: "play none none reverse"` | Offset 8 to 16px, so it reads as a fade; nothing below the fold hidden by default without a no-script fallback | Nearest to the house reveal below motion 8: 0.5, `power4.out`, `once: true`, no reverse, opacity only |
| Scroll reveal, Standard | Children from `opacity: 0`, `y: 24`, 0.5 (400 to 600ms), `stagger: 0.08`, `power2.out`, `start: "top 85%"` | About eight children at most; scope the trigger to the section; no markers in production | The house reveal at motion 8 to 10: 24 to 32px over 0.7 to 0.9s, opacity only, `once: true`; on the group, not card by card |
| Scroll reveal, Complex | A pinned, scrubbed timeline (`pin: true`, `scrub: 1`) running from the section's top at the viewport's top for one and a half screens (`end: "+=150%"`); the headline rises 40px from transparent while the background moves `yPercent: -20` alongside it (`"<"`) | `scrub: true` or 0.5 to 1.5; one or two pinned sections a page; the section needs a deterministic height; refresh after images and fonts | Motion 8 to 10, so by default; the page's one pin; never the hero h1; parallax travel 10% |
| Stagger list, Subtle | `opacity: 0`, `y: 8`, 0.3 (250 to 350ms), `stagger: 0.03`, `power1.out` | 0.02 to 0.04 per item for lists over ten; never over 0.1; stable class or data attribute; animate only mounted items in a virtualised list | Passes |
| Stagger list, Standard | From transparent, 92% scale and 16px down; 0.4 (300 to 450ms); a 0.06 step from the first item, reading the grid (`grid: "auto"`); `back.out(1.4)` | `from: "center"` for a bento; no `back.out` on dense tables; group the DOM writes | Scale from 0.96, no overshoot: `power4.out` |
| Stagger list, Complex | SplitText characters from `opacity: 0`, `y: 20`, `rotateX: -40`, 0.6 (400 to 700ms), `stagger: 0.015`, `expo.out` | Headlines under about eight words; revert on cleanup; review the GSAP licence; keep a plain fade fallback | On the hero h1 the house splits by word inside padded line masks, rising 115% over 1.1s, 0.05 apart, at motion 8 to 10 ([The default page](#the-default-page)); characters with `rotateX` only as the one moment, on a short statement elsewhere |
| Page transition, Subtle | Fade out 0.2, navigate, fade in 0.2; 200 to 300ms; `power1.inOut` | Never block navigation; cap the exit at about 250ms; the exit resolves faster than the entrance | Not on one page: these three are for a surrounding multi-route project |
| Page transition, Standard | An overlay wipes in (`yPercent: 0`, 0.4), navigate, wipes out (`yPercent: -100`, 0.4, 0.1 later); 400 to 600ms; `power2.inOut` | Mount the overlay at the layout root so it survives the route swap; a maximum wait, so a slow request cannot stall the transition | As above |
| Page transition, Complex | A shared element: record its state with `Flip.getState()`, change route, then `Flip.from()` with `absolute: true`, a raised `zIndex`, 0.6 and `expo.inOut`; 500 to 800ms | Both routes render the element with a shared `data-flip-id`; one shared element pair per navigation | As above |
| Parallax, Subtle | Background `yPercent: 10`, `ease: "none"`, `scrub: true` | Travel 5 to 15; background and decorative layers only, never text or controls | Motion 8 to 10, so by default; 10% |
| Parallax, Standard | Each layer `yPercent: (i + 1) * -8`, `scrub: 0.5` | Three or four layers at most; background slowest, foreground fastest; clip the wrapper; one trigger for all layers where possible | Two layers |
| Loading, Subtle | `backgroundPosition: "200% 0"`, 1.4 (1200 to 1600ms), `sine.inOut`, `repeat: -1` | A gradient sweep, not an opacity pulse; one shimmer per skeleton group; kill on unmount; pause off screen and in a hidden tab | Product UI. A marketing page shows content, not a skeleton |
| Loading, Standard | Three dots each hop 8px and back (0.4, a 0.15 step between dots, `yoyo` with one repeat) inside a timeline that repeats for ever; 800 to 1200ms; `power1.inOut` | Loop under about 1.5s; no loader for waits under 300ms; pause on `visibilitychange` | Product UI |
| Carousel, Standard | One cancellable 5000ms timer; pauses on focus, hover, off screen and in a hidden tab; reduced motion stops rotation on the active slide | Previous, next and play or pause controls; announce the slide without moving focus; remove every listener on unmount | Off: nothing moves by itself. Only when the brief asks, with these controls |

## Common snippets not to copy

GSAP snippets passed around in guides and demos carry a few mistakes, or habits that are wrong on a page:

- **A horizontal-scroll snippet** that works out `xPercent` from `Max.max(...)` of a window width minus an element width. `Max` should be `Math`, and the result is in pixels, handed to a property that expects a percentage. Write it as in [Horizontal sections](#horizontal-sections).
- **Targets hidden in the markup.** A demo that starts its elements at `opacity: 0` or `visibility: hidden` inline, waiting for `autoAlpha` to bring them in, leaves the content invisible whenever the script fails. The script does the hiding (`gsap.set`, or a rule under a class the script adds), never the markup.
- **A Nuxt page that calls `onMounted` twice,** the second time to revert its context. That second call belongs in `onUnmounted`; as written, the cleanup never runs.
- **`toggleActions: "play reverse play reverse"`** in a first trigger example. It shows off the option and replays the animation on every pass; it is not a reveal for a page.

## For product UI

Rules that belong to application screens, not to a marketing page:

- **Loading states.** A skeleton takes one gradient sweep per group (1.2 to 1.6s, `sine.inOut`), synchronised under one timeline so the wave reads as one; a dot loader loops in under about 1.5s. No loader for a wait under 300ms: it flashes and feels worse than nothing. Kill both when the content mounts.
- **Route transitions.** Pair the tween with the router's own transition hooks. Exit faster than the entrance, cap the exit at about 250ms, never block navigation on an animation, preload the destination's critical assets before the exit ends, and show a light indicator if the data outlasts the overlay.
- **Lists.** In a virtualised list animate only mounted rows; keep per-item stagger at 0.02 to 0.04; no overshoot on dense tables.
- **Reordering and drag.** Flip for the layout change, Draggable with InertiaPlugin for the gesture, and a keyboard path for both.
- **Carousels with controls** follow the carousel preset above.

## Checks

| id | What to verify | How to tell | Fix | Type |
|---|---|---|---|---|
| GSP-01 | GSAP does its work beside Motion, and the direction records the split | A new page without GSAP or without Motion; a hero timeline, a reveal, a scrubbed or pinned sequence or a smoother written in Motion, by hand or in a third library; GSAP used for hover, press, focus, menus, dialogs or other component state; one property of one element animated by both | GSAP for scroll and time, Motion for component state and interaction, CSS for plain state (D5) | judgement |
| GSP-02 | Every plugin used is registered once, at module or app level, before use | A plugin name in a tween or call with no `gsap.registerPlugin` for it; `registerPlugin` inside a component body | Register at the top of the entry module | machine |
| GSP-03 | No layout property is tweened | `width`, `height`, `top`, `left`, `margin`, `padding` keys in vars | `x`, `y`, `scale`; for height, a grid-rows reveal in CSS | machine |
| GSP-04 | Fades that end at 0 use `autoAlpha`; waits never do | `opacity: 0` as an end state on something that can be clicked; `autoAlpha: 0` as the start state of anything a scroll reveals, which hides it from Tab, screen readers and find | `autoAlpha: 0` to end a fade; `opacity: 0` to wait for a reveal | judgement |
| GSP-05 | Sequences use a timeline | Three or more tweens offset by `delay` | `gsap.timeline()` and the position parameter | machine |
| GSP-06 | Stacked `from()` or `fromTo()` tweens on one property of one target opt out of `immediateRender` | Two such tweens, the later without `immediateRender: false` | Add it to the later ones | judgement |
| GSP-07 | Eases are valid and are the house's | Names outside the documented set; `back`, `elastic`, `bounce`, CustomWiggle or CustomBounce with no playful moment declared at motion 6 or more | `power4.out`, `power3.inOut`, `"none"` | machine |
| GSP-08 | Durations and distances are the house numbers, in seconds | Press 0.1; hover 0.15; menus 0.2; dialogs and layout 0.3; entrances and reveals 0.5 (0.4 to 0.6) below motion 8, and at 8 to 10 the hero's words 1.1 and reveals 0.7 to 0.9; the focal moment 0.7 (0.6 to 1.0); stagger 0.04 (0.03 to 0.06), six items, 0.3 in all; rise 12px (8 to 16) below motion 8, 24 to 32 at 8 to 10; scale from 0.96, never below 0.9 | Snap to the table | machine |
| GSP-09 | Content is visible without script | An animated element hidden by inline style or by CSS outside a script-added class | Hide from the script, or scope the rule to that class | machine |
| GSP-10 | No trigger has both `scrub` and `toggleActions` | Both keys in one config | Keep one | machine |
| GSP-11 | ScrollTriggers sit on timelines or top-level tweens only | `scrollTrigger` in a tween added to a timeline; a timeline with a ScrollTrigger added to another timeline | Move it to the top-level animation | machine |
| GSP-12 | The pinned element is not itself tweened, and `pinSpacing` is on | The `pin` target among a tween's targets; `pinSpacing: false` with no reserved space | Tween children; restore the spacer | judgement |
| GSP-13 | Horizontal tweens use `ease: "none"`; `containerAnimation` triggers neither pin nor snap | Read the configs | Set the ease; remove the pin or snap | machine |
| GSP-14 | Scroll effects are within the house limits | Count per page: scrubbed effects at most 1 and none below motion 6; pinned chapters at most 1, three screens at most (`end` no further than `+=200%`), none below motion 8; parallax layers at most 2, travel at most 10%; reveal recipe on at most 3 sections, with `once: true`; kinds of motion beyond feedback at most 3 below motion 8, and one of each at 8 to 10; a pin made outside 1024 wide and 680 tall, or with `snap` | Remove or reduce | machine |
| GSP-15 | Pins, scrubs, parallax, horizontal sections and the smoother exist only where they may | Any created outside a `matchMedia` branch that requires 768 and wider with no reduced-motion preference; the smoother outside one that also requires `(hover: hover) and (pointer: fine)` | Wrap them | machine |
| GSP-16 | Reduced motion is handled per effect | A file that creates tweens with no `prefers-reduced-motion` branch; a branch that only shortens a movement | End state for entrances and reveals; nothing scroll-linked; a fade of 0.15 or less for state | machine |
| GSP-17 | ScrollSmoother is set up right | A smoother other than ScrollSmoother on a GSAP page (`scrollerProxy` onto another library); one made after a ScrollTrigger, or with `smoothTouch`, `normalizeScroll` or `effects` on; a fixed element inside `#smooth-content`, or a sticky or `animation-timeline` effect there; `scroll-behavior: smooth` on the root; an anchor that does not land under the nav, change the address and move focus; Tab, Space, the Page keys, Home, End or the browser's find leaving its target off screen; a smoother on a page at motion 7 or less, in `read` or `operate` mode, or under a brief that asks for a plain page | Create it first, in its branch, with those settings; move fixed elements out; ScrollTrigger for pins and scrubs; route anchors through `smoother.scrollTo`; move the wrapper's offset onto the page, or scroll natively | machine |
| GSP-18 | Triggers refresh in page order and after late layout | Triggers created in async or random order with no `refreshPriority`; no `ScrollTrigger.refresh()` after fonts, images or inserted content | Create top to bottom or set priorities; refresh once the layout settles | judgement |
| GSP-19 | Nothing from development ships | `markers: true`, `GSDevTools`, `MotionPathHelper` in the build | Remove | machine |
| GSP-20 | Every animation is cleaned up | In React, GSAP outside `useGSAP` or outside an effect whose cleanup reverts its `gsap.context()`; a handler that creates a tween without `contextSafe`; a listener not removed; a selector with no scope | Use the hook with a scope; wrap; remove; scope | machine |
| GSP-21 | GSAP never runs on the server | A `gsap.` or `ScrollTrigger.` call at module scope other than `registerPlugin`, or in a server component | Move it into `useGSAP` or an effect | machine |
| GSP-22 | Split text is accessible and stable | `aria: "none"` with no hidden duplicate; a split created before fonts are ready and without `autoSplit`; no revert; a character split on more than about eight words; `text-wrap: balance` on a line-split element | `aria: "auto"`; `autoSplit` with `onSplit`; revert; shorten; drop balance on that heading | judgement |
| GSP-23 | Loops are bounded | `repeat: -1` with no kill on unmount, no pause off screen or in a hidden tab, or no pause control past 5 seconds; any loop below motion 8 | Add them; remove the loop | machine |
| GSP-24 | `will-change` and `force3D` are not blanket settings | Either on a container, on `*`, or left on at rest | Only on the animating element, only while it animates | machine |
| GSP-25 | High-frequency updates reuse one tween | A new `gsap.to` inside a `pointermove` or scroll handler | `gsap.quickTo()` | machine |
| GSP-26 | DrawSVG targets have a stroke | No `stroke` or `stroke-width` on the element | Add both | machine |
| GSP-27 | Only the plugins the page uses are imported and registered | A plugin in `import` or `registerPlugin` that no tween or call uses | Remove the import and the registration | machine |
| GSP-28 | Nothing traps the scroll, and nothing is left hidden | A `wheel` or `touchmove` listener that prevents default; an Observer of type `wheel`; `snap` on a page-level trigger the direction did not name, or on the pinned chapter; a reveal hidden by `autoAlpha` or `visibility`; a reveal group still hidden after End and a scroll back up, or after a reload at mid-page; a pinned chapter a flick cannot carry past | Remove the capture; show groups `onLeave` and leave the ones already reached alone; scrub the chapter, never hold the scroll | machine |
| GSP-29 | The hero entrance is one timeline from a CSS start state | On a GSAP page, hero blocks moved by separate tweens; a start state in base CSS, outside a class script sets or outside the no-preference query; no keyframes that finish the entrance without the timeline; a timeline started after those keyframes have begun (a second entrance); the h1 split without `autoSplit`, a line mask with no padding (clipped descenders), or `text-wrap: balance`; the entrance over 2.2 s at motion 8 to 10, or over 1.1 s below | Rebuild it as in [The default page](#the-default-page) | machine |
| GSP-30 | An anchor lands where it should and keeps focus | Under the smoother, a link to the pinned chapter that lands past the pin's start, or leaves focus on `body`; a landing line other than the nav's height | Scroll, then focus; `onFocusIn: () => !steering` around the `focus()` call; land at the nav's height ([ScrollSmoother](#scrollsmoother)) | judgement |
| GSP-31 | One value, one trigger | Two scrubbed tweens writing the same property of one object; a `to()` or a `fromTo()` without `immediateRender: false` inside a scrubbed timeline that is created before its triggers settle | Give each trigger its own value and add them where they meet; `fromTo` with `immediateRender: false` | machine |

## Other approaches

- **Which library by default.** House (G2, G3): CSS first for state; GSAP the default scripted engine for the work in [When GSAP is the engine](#when-gsap-is-the-engine); `motion` alone only on a page that needs none of it, and in a React project beside GSAP for component state, the split recorded in the direction. Another approach: `motion` as the default engine and GSAP only for a long timeline, a scrubbed or pinned sequence, re-splitting text, morphing, stroke drawing or FLIP, an earlier house position; right in product UI, in component work, and in a project already built on `motion`.
- **The hero entrance.** House (G3): one timeline from a CSS start state, the headline's words rising out of padded line masks (1.1s at motion 8 to 10). Another approach: CSS keyframes alone, with delays (the form in [Motion](motion.md)), right on a `motion` page, with no library, and at a dial where the entrance is the only motion.
- **The licence.** House: GSAP's own licence text decides, and GSAP is cleared for use because writing GSAP code into pages is using it. Its condition on products whose users compose animations visually stands, so no visual animation editor is built on GSAP; offering one to customers would reopen the question. Another approach: treat "free, every plugin, commercial use included" as the whole story; right about the price, and only about the price.
- **Reveal on enter.** House (G3): `ScrollTrigger.batch()`, once, so the page keeps one mechanism. Another approach: IntersectionObserver, right on a `motion` page or with no library.
- **Reveals that reverse.** House: a reveal plays once. Another approach: reverse or reset each element as it leaves, as many batch recipes and subtle presets do; right only when the motion is scrubbed.
- **Easing.** House: three curves, and overshoot only in one declared playful moment at motion 6 or more. Other approaches: GSAP's own default, `power1.out`, or a spread of `power1`, `power2`, `back.out(1.4)`, `elastic.out(1, 0.4)` and `expo` across the dial's tiers; the overshooting eases are right only inside that one playful moment.
- **Hover.** House: one signal, a 2px lift at most, written in CSS. Another approach: a 4px lift, scale 1.02 and a 24px shadow, right when the brand's own system already hovers that way.
- **Magnetic and pointer-following elements.** House: none, unless the brief asks. Another approach: one or two a screen, right when the brief asks for one.
- **Stagger and distance.** House: 0.04, six items; a 12px rise below motion 8, 24 to 32px over 0.7 to 0.9s at 8 to 10. Other approaches: steps of 0.1 to 0.15 with 20 to 100px of travel, common in GSAP examples; or 0.03 to 0.08 with 8 to 40px. Both reach well past the house numbers, and the slow end reads as late on a page.
- **Pins and parallax.** House: one pinned chapter of three screens at most and two layers at 10%, on by default from motion 8 (so at the default 9), one of each kind; the chapter compact so it pins on a laptop, in equal bands, never snapped. Another approach: one or two pins, and three or four layers moving 5 to 15%.
- **Smooth scrolling.** House (X3): ScrollSmoother on by default from motion 8 on a GSAP page, for a wheel or trackpad at 768 and wider; native scrolling on touch, below 768 and under reduced motion. Other approaches: native scrolling with no smoother, right at motion 7 or less, in `read` and `operate` modes and when the brief asks for a plain page; `scrollerProxy` onto another smoother, right only in an existing project that already ships one, during an edit; smoothing on touch as well, not taken, because it fights the platform's own momentum.
- **Reduced motion.** House: split by kind, with a short fade kept for state changes. Another approach: `duration: 0` on everything, or no animation at all; right for entrances, reveals and scroll effects, but it takes away the short fade a state change needs.
- **`will-change`.** House: only after a stutter is seen, on the moving element, removed at rest. Another approach: set it ahead of time on every element that will animate.
- **Hidden start states.** House: the floor requires a page that reads without script, so the script does the hiding. Another approach: hide targets in the markup, as many demos do; right only where script can be guaranteed, which on a public page it never is.
- **`text-wrap: balance`.** House: headings are balanced, except the one heading SplitText splits by line, where balance is turned off because it fights the split. Another approach: keep balance on every heading, right on every heading that is not being split.
- **Page transitions, loaders and carousels** from the preset table. House: one page, content first, nothing moving by itself. Another approach: use those presets, right in product UI and in a surrounding project with several routes.
