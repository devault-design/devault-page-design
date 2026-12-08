# Performance

> What this module decides: how much a page may weigh, how its images, fonts, styles and scripts load, what an animation may cost per frame, how layout is kept from shifting, what third-party code is allowed, how speed is measured and reported, and what the document head and the page's surroundings must carry (title, description, share image, icons, theme colour, canonical address, indexing, structured data, the 404 page, legal links). Read the Essentials while building and the whole module at review, or whenever a page is slow, janky or about to ship. It is a diagnostic module: it asks whether the page arrives quickly and whether each frame finishes in time, never whether motion should exist or how it should feel. Purpose, easing and duration are [Motion](motion.md); working code is [Motion recipes](motion-recipes.md); WebGL and scroll storytelling as techniques are [Scroll and 3D](scroll-3d.md); what an image shows is [Imagery](imagery.md); choosing faces is [Typography](typography.md); framework spelling is [Web stack](stack-web.md) and, inside the product, [The kit](kit.md).

## Contents

- [Essentials](#essentials)
- [Working order](#working-order)
- [The loading budget](#the-loading-budget)
- [The first screen](#the-first-screen)
- [Images](#images)
- [Fonts](#fonts)
- [CSS weight](#css-weight)
- [JavaScript weight](#javascript-weight)
- [Layout stability](#layout-stability)
- [Main-thread responsiveness](#main-thread-responsiveness)
- [Animation performance](#animation-performance)
- [Canvas, WebGL and shader cost](#canvas-webgl-and-shader-cost)
- [Video](#video)
- [Third-party code](#third-party-code)
- [Network, caching and slow connections](#network-caching-and-slow-connections)
- [What a style costs](#what-a-style-costs)
- [Measuring and reporting](#measuring-and-reporting)
- [Page metadata](#page-metadata)
- [For product UI](#for-product-ui)
- [Checks](#checks)
- [Other approaches](#other-approaches)

## Essentials

1. **Measure, fix the largest cost, measure again.** Do not tune what is not slow, and never judge from a fast laptop: the bar is a mid-range phone.
2. **Content is the default state.** No loader, entry gate or intro, and nothing hidden until a script reveals it. A failed script must not blank the page.
3. **Weight budget, in KiB of 1,024 bytes (warn / fail):** transfer 1,500 / 3,000; images at 1440 wide 1,200 / 2,400; JavaScript parsed 450 / 900; CSS 120 / 250; requests 60 / 110.
4. **Field targets: LCP under 2.5 s, INP under 200 ms, CLS under 0.1.** Arrival, response and stability are what a visitor feels.
5. **The hero image is the LCP element:** eager, `fetchpriority="high"`, never lazy, under 400 KiB, AVIF or WebP through `srcset` at no more than twice the shown width.
6. **Every other image:** `loading="lazy"`, `decoding="async"`, under 250 KiB, and an `<img>`, because a CSS background cannot be lazy.
7. **Reserve space for whatever arrives late:** `width` and `height` or an `aspect-ratio` on every image, video and embed; fixed room for the nav, counters and async content; nothing inserted above content already shown.
8. **Fonts:** at most 2 families, 4 files and 160 KiB; self-hosted; only the weights used, a variable file where the family has one; `font-display: swap` with a metric-matched fallback; preload at most the body regular and the display weight; `font-synthesis: none`.
9. **Animate `transform` and `opacity`.** Beyond them only colour, `clip-path`, one `box-shadow` step and a blur of 8px or less during an entrance. Never `width`, `height`, `top`, `left`, `margin`, `padding` or `backdrop-filter`; height opens through grid rows.
10. **Never `transition: all`.** Name the properties, as in `transition-[scale,opacity]`, so an unrelated change cannot ride along.
11. **Blur is the costly one, worst in Safari:** 8px or less and only in an entrance (4px by default), 2 to 5px to soften a crossfade, and never an animated blur of 20px or more.
12. **`will-change` comes last:** only after a first-frame stutter or a 1px shift is seen, on the animating element, naming the property, removed at rest.
13. **CSS for plain state; GSAP for the hero timeline, reveals, scrubs, the pin and the smoother; Motion for component state; both on every new page and nothing else (D5).** Under GSAP, only the plugins used, registered once, reverted on unmount. Never set React state every frame or drive a per-frame value through an inherited custom property.
14. **No scroll listener for reveals or scrubs:** ScrollTrigger on a GSAP page; `IntersectionObserver`, CSS `animation-timeline` or `motion` scroll values elsewhere (scroll-linked only from `motion` 6). A hand-written listener is the last resort, passive, one write a frame.
15. **A smoother, a pin and a scrub hold the budgets:** the smoother only on a wheel or trackpad at 768 and wider, `scrub: true` under it, one pin, no layout read or written while scrolling; INP under 200 ms and CLS under 0.1 with all three running.
16. **Stop what is not seen:** loops, canvases and video pause off screen and in a hidden tab.
17. **Canvas and WebGL: the page's one scene (D6) and its shader (D8), never in the kit,** and loaded only where it runs (a dynamic import). Then: one canvas, pixel ratio 2 at most, 1.5 megapixels, paused off screen, a poster first and a still for phones, reduced motion and failure. Four live contexts is the ceiling no brief exceeds.
18. **Third-party code:** none inside the product. Elsewhere `async` or `defer`, after first paint, each script justified or removed.
19. **The head** (manifest fields in the product, markup elsewhere): `lang`; one `<title>`, "Name: what it is, for whom or where"; a one-sentence description in other words; Open Graph tags with a 1200 by 630 image and `twitter:card` `summary_large_image`; icons from the supplied logo; `theme-color` equal to the page's top; `canonical` only with the real domain.
20. **Around the page:** privacy and terms links in the footer, a 404 in the page's voice that links home, structured data only for facts the page shows.
21. **Report what was measured and what was only read from code.** An unrun check is "not verified".

## Working order

- **Find the bottleneck for this page, fix it, then measure.** Performance is a feature, but optimising what is not slow spends effort where nobody will feel it. Measure before and after every change that claims to help.
- **Four questions before touching code.** What is slow (first load, an interaction, an animation)? What causes it (large images, heavy script, layout thrashing)? How bad is it (noticeable, annoying, blocking)? Who is affected (everyone, phones only, slow connections)?
- **What to measure.** Core Web Vitals (LCP, INP, CLS); load (first contentful paint, time to interactive, total blocking time); weight (script, styles, images, fonts); runtime (frame rate, memory, CPU); network (request count, payload sizes, the waterfall).
- **The usual order of cost on a marketing page:** the hero image, the other images, fonts, script and third parties, animation, CSS. Work in that order unless the measurement says otherwise. The three must-haves that outrank the rest are modern image formats, lazy loading and reserved space; the two patterns to hunt first are layout thrashing and layout shift. Among all quality concerns speed ranks third, after accessibility and touch.
- **Two ways to fool yourself.** "It is smooth on my machine": a fast laptop hides nearly every problem here, a mid-range phone is the bar, and a 120 Hz screen halves the frame budget. And sprinkling `will-change` and calling it fixed: jank usually comes from animating the wrong property or from a main thread with too much to do, and `will-change` fixes neither.
- **Never, in the name of speed:** give up accessibility, break a function, lazy-load the first screen, polish small costs while a large one stands, or forget phones (slower devices, slower connections).
- **Correctness beats a best-effort optimisation.** Which properties you animate is yours to control; whether the browser accelerates them is not.
- **Why it matters for design.** Run the best-tuned toast at 30 fps with the same easing and durations and nobody would have admired it. Speed is not a polish pass after the motion is good; it is what lets good motion register at all.

## The loading budget

Sizes are KiB (1,024 bytes); text is counted gzipped. Counts and bytes are exact and do not depend on the machine that measures them. A warn is a finding to explain in the report; a fail is fixed before the page is called finished. In review words ([Review](review.md)) a fail is a `fix` and a warn is `polish`; sideways overflow and a first screen that needs script are `blocking`, because they break the floor.

| Measure | Warn | Fail |
|---|---|---|
| Total transfer | above 1,500 KiB | above 3,000 KiB |
| Images, whole page at 1440 wide | above 1,200 KiB | above 2,400 KiB |
| Any one image against its limit | no warn line | the hero above 400 KiB; any other image above 250 KiB |
| Largest single image, as a page-level backstop | above 350 KiB | above 700 KiB |
| JavaScript, parsed | above 450 KiB | above 900 KiB |
| Request count | above 60 | above 110 |
| Stylesheets | above 120 KiB | above 250 KiB |
| Fonts: families, files, bytes | above 2, 4, 160 KiB | above 3, 6, 320 KiB |
| Images below the first screen loaded eagerly | 1 to 3 | 4 or more |
| Images with neither `width` and `height` nor a CSS `aspect-ratio` | 1 to 3 | 4 or more |
| Oversized images: natural width over 2.2 times the shown width (`<img>`, CSS background, SVG) | 1 to 3 | 4 or more |
| Photographs as a CSS or SVG background below the first screen | 1 to 3 | 4 or more |
| Live WebGL contexts (at load, at the bottom, at the peak) | no warn line | above 4 |
| WebGL contexts created over one whole scroll | above 12 | above 24 |
| A module for an effect, object or component that is loaded and never mounted | 1 or 2 | 3 or more |
| Broken request; sideways overflow | no warn line | any |

- The 2.2 times rule already allows for a 2x screen. A photograph that is upscaled (natural width under 0.75 times the shown width) warns as well.
- "Never mounted" counts entry modules only, never shared helpers. Canvas objects are not tagged, so they are judged by number: a page that loads more object modules than it draws canvases or fallback hosts has unmounted ones.
- The per-image limits are the hero at 400 KiB and every other image at 250 KiB. The largest-single-image row is a backstop for a measuring run that cannot tell the hero from the rest; a hero between 350 and 400 KiB trips its warning, which is accepted and said in the report.

Timing has two readings. The field reading is what real visitors, or a real mid-range phone on a real network, experience. The lab reading comes from a headless browser that renders on the CPU; it is a way to compare pages with each other and never a prediction of field numbers.

| Metric | Field target | Lab warn | Lab fail |
|---|---|---|---|
| Largest Contentful Paint (LCP) | under 2.5 s | above 4.5 s | above 8 s |
| First Contentful Paint (FCP) | none set | above 2.5 s | above 4.5 s |
| Interaction to Next Paint (INP) | under 200 ms | not measured | not measured |
| Cumulative Layout Shift (CLS) | under 0.1 | above 0.1 | above 0.25 |
| Long tasks, count | none set | above 8 | above 20 |
| Blocking time | none set | above 1.5 s | above 4 s |

The product's own baseline sits on top of these: a page's static export scores 90 or more for performance on a mid-range phone profile.

## The first screen

- **Content is the default state.** The first screen reads with scripts failed or still loading. Nothing starts at `opacity: 0`, off canvas or unmounted waiting for JavaScript to reveal it; an entrance animates from CSS that ends in the finished state.
- **No loader, entry gate or intro.** A marketing page shows its content at once. A preloader adds its own duration to every visit.
- **The HTML carries the content.** Pre-render or server-render the page so the LCP element is in the first response. Where the stack offers it, a static shell with dynamic holes (Next.js Partial Prerendering: a static header, dynamic content behind `Suspense`) lets the fixed parts arrive at once instead of making the whole route dynamic. Spelling is in [Web stack](stack-web.md).
- **LCP under 2.5 s comes from five things:** a hero image that is small and prioritised, critical CSS that arrives with the HTML, preloaded key resources, a CDN, pre-rendered HTML.
- **Critical resources first.** One small stylesheet early; scripts as deferred modules (`defer`, `async` or `type="module"`); nothing synchronous in the head. CSS and script can both block first paint: a large blocking stylesheet is as bad as a blocking script.
- **Critical CSS.** Put the first screen's CSS first: either inline it and load the rest asynchronously, or ship one early stylesheet. Under the 120 KiB line one early stylesheet is enough; inlining earns its complexity only when the stylesheet is large.
- **Preload sparingly.** The LCP image when the browser cannot find it in the HTML, and at most two font files. Preloading every variant makes them compete with each other.
- **Hidden is not free.** Content under `display: none` is still downloaded and parsed, so do not ship a desktop block and a phone block and hide one. Build core content first and add enhancements for larger screens; lazy-load what is off screen; give each breakpoint its image through `srcset` and `<picture>` rather than two images.

## Images

Inside the product an image is placed by handing a slot to the kit's media component ([The kit](kit.md)); the rules below are what the rendered `<img>` must end up carrying, so verify them in the rendered page. Anywhere else, write them. Image sources are slots, uploads or files in the project, never a stock address or a hotlink.

- **Format.** AVIF or WebP for photographs and renders, exported at twice the display size and no more. Compress at 80 to 85% quality; the loss is usually imperceptible. Serve from a CDN where the project has one.
- **Size to the slot.** Never a 3,000 or 4,000px file in a 300 or 400px slot. Offer candidates through `srcset` with width descriptors up to twice the shown width: a full-bleed hero is 2880w at 1440 and 780w at 390. The browser picks from `srcset` using the viewport width and the pixel ratio, so `sizes` must say how wide the image is drawn (`100vw` full-bleed, `50vw` for a half).
- **File resolution.** Give a hero or full-bleed frame a file at least 2,400px on its long side; anything smaller looks soft on a 1920 screen.
- **A different crop is a different image.** Use `<picture>` with `media` sources when a breakpoint needs another composition; `srcset` is for the same picture at other resolutions. Let the frame do the cropping: set `aspect-ratio` on the slot, then `object-fit: cover` with an `object-position` that keeps the subject visible.
- **Dimensions on every image.** `width` and `height` attributes, or a CSS `aspect-ratio`, so the layout does not jump when the file lands. Show a `muted` fill behind the image while it loads.
- **The hero is the LCP.** Eager, `fetchpriority="high"`, fixed dimensions, never `loading="lazy"`. Exactly one image on the page carries the high priority.
- **Everything else is lazy.** `loading="lazy"` and `decoding="async"` on every image and heavy media element below the first screen; never lazy inside it.
- **A photograph below the first screen is an `<img>`, not a CSS or SVG background.** A background cannot be lazy, and it carries no dimensions or alternative text.
- **Weight.** The hero under 400 KiB; every other photograph under 250 KiB; the page's images under 1,200 KiB at 1440 (2,400 is the fail line). A `place` page with 8 to 20 photographs stays fast inside these numbers.
- **Alternative text** says what is shown; wording is [Imagery](imagery.md) and [Accessibility](accessibility.md).

```tsx
{/* First screen: eager, high priority, sized. Exactly one of these. */}
<img
  src="/images/hero-1440.avif"
  srcSet="/images/hero-780.avif 780w, /images/hero-1440.avif 1440w, /images/hero-2880.avif 2880w"
  sizes="100vw"
  width={2880}
  height={1620}
  alt={content.hero.alt}
  fetchPriority="high"
  className="aspect-video w-full bg-muted object-cover"
/>

{/* Below the first screen: lazy, async decode, sized. */}
<img
  src="/images/studio-800.avif"
  srcSet="/images/studio-400.avif 400w, /images/studio-800.avif 800w, /images/studio-1200.avif 1200w"
  sizes="(min-width: 768px) 50vw, 100vw"
  width={1200}
  height={900}
  alt={content.studio.alt}
  loading="lazy"
  decoding="async"
  className="aspect-4/3 w-full bg-muted object-cover"
/>
```

## Fonts

Which faces, how many weights and why are [Typography](typography.md). This is how they load.

- **Count.** At most 2 families, 4 files and 160 KiB (warn above; fail above 3 families, 6 files or 320 KiB). Load only the weights and styles the page uses.
- **Self-hosted.** One `@font-face` per file from the page's own origin. A font host sees every visitor's address and adds a connection; the floor rules it out for the product.
- **Variable where the family ships one.** One file gives every weight. It still counts against the byte budget.
- **`font-display: swap`** so text is never invisible while a font loads. `optional` is allowed where a late swap would be worse than the fallback (see the disagreement table).
- **A metric-matched fallback** so the swap does not reflow the first screen: a second `@font-face` over a local face with `size-adjust`, `ascent-override`, `descent-override` and `line-gap-override` computed from the two faces. This is the font half of reserving space.
- **Preload only the critical files:** the body regular and the display weight used in the first screen, two at most. A font preload needs `crossorigin` even on the same origin.
- **Never let the browser fake bold or italic:** set `font-synthesis: none`, and when a heading is set in italic, load the italic file. A faked weight is a visible flaw and hides a missing file.
- **Subset to the characters the copy uses.** `unicode-range: U+0020-007F` covers Basic Latin only, which drops curly quotes, en and em dashes, the pound and euro signs and every accented letter; widen the range to the page's language before shipping it.
- **System faces cost nothing.** A system stack has no bytes and no swap; use it when the direction is neutral or the brief puts speed above character. A monospace role always uses the system `ui-monospace` stack and loads nothing.
- **A font host in an existing project.** If the project already loads from one and the brief does not ask to change it: one `<link>` per source, `display=swap` in the address, and a `<link rel="preconnect">` to the host before it. Say in the report that self-hosting is faster and more private.

```css
@font-face {
  font-family: "Body";
  src: url("/fonts/body-variable.woff2") format("woff2");
  font-weight: 400 700;
  font-display: swap;
}
@font-face {                      /* fallback shaped like the web font */
  font-family: "Body Fallback";
  src: local("Arial");
  size-adjust: 102%;              /* computed from both faces, never guessed */
  ascent-override: 93%;
  descent-override: 24%;
  line-gap-override: 0%;
}
:root { font-synthesis: none; }
```

```html
<link rel="preload" href="/fonts/body-variable.woff2" as="font" type="font/woff2" crossorigin>
```

## CSS weight

- **One stylesheet, under 120 KiB** (fail above 250). Remove unused CSS and keep the number of files small.
- **Tailwind generates only what it can see.** Class names must be complete strings in source: map a variant to a whole token (`colorMap[color]` giving `bg-red-500`), never build one by interpolation (`` `bg-${color}-500` ``), or the class is never generated. Tailwind v4 finds source files by itself; add `@source "../node_modules/@acme/ui"` only for a path it ignores, and do not keep a legacy `content` array or a `mode: 'jit'` setting from v3. Write utilities in the markup and use `@apply` sparingly, since heavy `@apply` duplicates declarations. Details are in [Web stack](stack-web.md).
- **Contain independent regions.** CSS `contain` on a self-contained block tells the browser its layout and paint cannot affect the rest of the page.
- **A flatter, smaller DOM is faster.** Fewer elements and less nesting cut style, layout and paint time alike.
- **`content-visibility: auto` for long runs of repeated content,** with a size hint so the scrollbar does not jump: `.item { content-visibility: auto; contain-intrinsic-size: 0 80px; }`. Very long lists are virtualised instead (see [For product UI](#for-product-ui)).
- **Read the stylesheet's health** when a page inherits CSS: the share that is unused, the number of `!important` declarations, duplicate `property: value` declarations (each repeat beyond the first), vendor prefixes (`-webkit-`, `-moz-`, `-ms-`, `-o-`), the number of `@keyframes`, and selector specificity (highest and average). None has a pass line; each rising number is a place to simplify.

## JavaScript weight

A marketing page's sections are markup. Script is for what behaves: a menu, an accordion, a form, the motion that CSS cannot express.

- **Budget.** 450 KiB parsed warns, 900 fails. Watch the size as the page grows; a bundle that is never measured only gets larger. In a project with a bundler, run its analyser in development before shipping.
- **Deferred modules.** Load script after the content: `defer`, `async` or modules. No entry gate, no loader, no layout reads in move handlers, no scroll listeners where an observer will do.
- **Import only what the page mounts.** A module for an effect, object or component that is loaded and never mounted is dead weight: 1 or 2 warn, 3 or more fail.
- **Import one component at a time** from its own file (`import { Button } from "@/components/ui/button"`), not everything from an index.
- **Split by route and by feature.** Tree-shake, remove unused dependencies, and load non-critical code lazily. Use a dynamic import for a large component that the first screen does not need: `const PricingMap = lazy(() => import("./sections/PricingMap"))` in React, `next/dynamic` in Next.js. Heavy dialog content loads when the dialog opens.
- **Do not split what is static.** Sections of a single page are server-rendered markup; lazy-loading each one adds requests and shifts. Split the things that carry a dependency: a chart, a video player, a 3D scene, a map.
- **No dependency for what the stack already does.** A fade, a slide and a hover are CSS. The two engines ship only for the work they do: GSAP and the plugins its sections use (at the default `motion` 9, ScrollTrigger, ScrollSmoother and SplitText, with Flip, DrawSVG or MorphSVG only where a section uses one), and Motion's smallest entry for what it does (`motion/react`'s `m` with `LazyMotion` and `domAnimation` in React; the `motion` package's named functions outside it). Read them in the bundle against the parsed-script line, and never ship a third animation library.
- **Profile before optimising render work.** Guessing at a bottleneck is the slow way; a profiler names it. React specifics are in [For product UI](#for-product-ui) and [Web stack](stack-web.md).

## Layout stability

CLS stays under 0.1 (the lab check warns above 0.1 and fails above 0.25). Every rule here is one idea: reserve the space before the content arrives.

- **Media.** Dimensions or an `aspect-ratio` (for example `16 / 9`) on images, video and embeds.
- **Chrome.** The nav has its final height from the first paint; a counter reserves the width of its final number.
- **Async content.** A skeleton of the final size stands in until the content lands (`<Skeleton className="h-48" />` for a 12rem block); content never pops in. For an operation over 1 s show a skeleton or shimmer rather than a long blocking spinner.
- **Late arrivals.** Reserve room for ads, embeds, widgets and anything else a third party draws. Never insert content above content already on screen.
- **Fonts.** A metric-matched fallback (see [Fonts](#fonts)).
- **Animation.** Motion must not cause reflow: move with `transform`, fade with `opacity`, colours may change too; `background-position` moves only on a small text span inside one declared moment; never animate height, padding or anything else that drives layout.
- **Imports.** Load only modules the page mounts; a late-mounting module is a late-arriving block.
- **Scroll machinery.** The smoother's wrapper and a pin's spacer arrive when the script runs, after first paint: neither may move anything already on screen ([A smoother, a pin and a scrub](#a-smoother-a-pin-and-a-scrub)).

## Main-thread responsiveness

INP stays under 200 ms. (INP replaced First Input Delay as the responsiveness vital in March 2024.) In the lab, long tasks warn above 8 and fail above 20, and blocking time warns above 1.5 s and fails above 4 s.

- **Keep each frame's work under about 16 ms.** Break up long tasks, defer non-critical script, and cut script execution time.
- **Move heavy computation off the main thread.** Web Workers for data processing, image manipulation and search indexing; `OffscreenCanvas` to render in a worker; WASM for near-native work such as image processing, physics and codecs. On a marketing page, question the feature before reaching for a worker.
- **Debounce and throttle high-frequency events** (scroll, resize, input). Debounce a search input at 300 ms. Throttle a scroll or resize handler that does non-visual work at 100 ms. A handler that paints is not throttled by time, because 100 ms is ten frames a second: it is coalesced to one update per frame (see [Scroll-linked work](#scroll-linked-work)).
- **Batch reads, then writes.** Reading layout (`offsetHeight`, `getBoundingClientRect`) straight after writing a style forces the browser to recalculate at once; in a loop that is layout thrashing. Do every read first and every write after. Change several styles at once by toggling a class (or one `cssText` write), not by setting properties one at a time.
- **No layout reads in pointer or scroll move handlers.** Read once at the start of a gesture and reuse the numbers.
- **Listeners stay passive.** Never stop overscroll or pull-to-refresh with a `touchmove` listener that calls `preventDefault()`: it blocks scrolling outright and makes the listener non-passive, which costs frames. Use `overscroll-behavior`.
- **Clean up.** On unmount remove event listeners, cancel subscriptions, clear timers and intervals, abort pending requests, and stop the animations and observers the component started. Strays keep running and cost frames and correctness.

```js
// Thrashes: each pass reads layout straight after the previous write
for (const card of cards) card.style.height = `${card.offsetHeight * 2}px`;

// One layout: measure everything first, then write everything
const measured = cards.map((card) => card.offsetHeight);
measured.forEach((h, i) => { cards[i].style.height = `${h * 2}px`; });
```

## Animation performance

Five rules stand over this section.

1. `transform` and `opacity` by default. Anything else needs a reason, and if a cheaper property draws the same picture, prefer it, even when the costly one "seems fine".
2. Before touching code, name the cause. "Added `will-change`, seems smoother" is not a diagnosis.
3. A fast machine proves nothing, so never conclude "it is fine" from one. State which findings the code settles and which still need a recording on a real device.
4. Never `transition: all`.
5. Do not trade correctness for a best-effort optimisation.

Words used below: *frame rate* (frames drawn per second: 60 is the baseline, 120 on newer displays); *dropped frame* (one the browser missed its deadline to draw); *jank* (the visible stutter of dropped frames); *compositing* (the GPU moving or fading a layer without layout or paint); *`will-change`* (a hint to promote a layer ahead of time); *layout thrashing* (reading layout right after writing styles, repeatedly, forcing synchronous recalculation).

### The frame budget

- 60 fps gives the browser 16.7 ms (1000 / 60) per frame; a 120 Hz screen, now most phones and many laptops, gives 8 ms. Design against the smaller number.
- A layout recalculation on a complex page can take over 100 ms. That is not one missed frame; it is a dozen.
- Target 60 fps. Below 50, simplify the effect rather than tune it.
- `requestAnimationFrame` is the display-synced clock for any animation driven from script. Prefer CSS animation where the motion is known in advance, and keep long-running script out of the time an animation plays.
- Two things decide whether a frame fits: what you animate (how much work a frame costs) and where it runs (whether other work on the page can hold it up).

### What a property costs

To show a change the browser runs up to three steps: layout (the size and position of every element), paint (drawing into layers), composite (putting the layers on screen). A property joins that pipeline at one of the three steps, and the cost of each entry point is roughly ten times the one after it.

| Tier | Properties | Cost |
|---|---|---|
| Composite only | `transform` (and `translate`, `scale`, `rotate`), `opacity` | Cheapest. They change how an element looks, not where it sits in the flow, so nothing is re-measured; they skip layout and most paint and run on the GPU |
| Paint, then composite | `box-shadow`, `border-radius`, `color` | Nothing is re-measured, yet every frame is repainted |
| Layout, paint, composite | `top`, `left`, `margin`, `padding`, `border-width`, `width`, `height` | The dearest: one element that grows can push everything near it |

Swap down a tier whenever the picture allows it:

| Instead of | Animate |
|---|---|
| `width`, `height` or `padding` to grow or shrink | `scale()`. It scales the children too and keeps the layout space |
| `top`, `left` or `margin` to move | `translate()`. Percentages are relative to the element's own size |
| Switching `display` or `visibility` | Fade `opacity`, and set `visibility: hidden` when the fade finishes so the element stops receiving clicks |
| `box-shadow` | `filter: drop-shadow()`. Chrome composites `filter`, but other engines may repaint it, so measure |
| An `<svg>` element animated directly | A wrapper animated around it: `<div class="animate-spin"><svg>…</svg></div>` |
| A header's `height` collapsing on scroll | A fixed-height container with `overflow: hidden` and its contents translated inside |

- An animated shadow looks harmless and repaints the element every frame. It is the one people miss.
- Layout properties also move the wrong things. Animating a sidebar's `margin-left` re-lays-out the content beside it on every frame; `translateX` does not.
- Animating layout does not always cost frames: an absolutely positioned element, or one with little inside it, can animate `padding` with no visible harm. Still, where `scale()` produces the same picture, it is the one choice that cannot get worse on a slower device.
- For a real size change use FLIP, a transform or a grid technique instead of animating the property. Height opens through grid rows (`grid-template-rows` from `0fr` to `1fr`), never through an animated `height`, and a `clip-path` reveal uncovers content without moving anything. Opening grid rows still lays out the opening region each frame, so keep that region small. Recipes are in [Motion recipes](motion-recipes.md).
- In React Native the same list, with `flex` and `gap`, re-runs layout for the node and its siblings every frame, and `transform` and `opacity` are free ([Native](native.md)).

What else may move. `transform` and `opacity` always. Beyond them the house allows four things, each bounded: colour (text, background, border), `clip-path`, one `box-shadow` step, and a blur of 8px or less during an entrance. `backdrop-filter` is never animated, and a static backdrop blur stays on one small floating layer (tech kinds only: [Imagery](imagery.md)), because everything that scrolls beneath it is blurred again. The wider set (other filters, masks, larger shadows) is fair only when the brief asks for expressive motion or `motion` is 8 to 10, and then on three conditions: the painted area is small and isolated (a smaller region is cheaper); the layers are a fixed size (`transform`, `opacity` and `clip-path` on fixed-size layers; never an SVG clip repainted every frame); and the result is measured on the target widths and devices instead of assuming that a transform means fast. Bound canvas and shader work to isolated regions in the same way. At `motion` 3 or below only state feedback moves at all, so in practice `transform`, `opacity` and colour.

### Where an animation runs

Script always runs on the main thread, so an animation driven by `requestAnimationFrame` competes with everything else the page is doing. When the main thread is busy its code cannot run and the frame is late.

| Driver | Thread |
|---|---|
| CSS transitions and keyframes | May run off the main thread |
| The Web Animations API: `element.animate()`, and Motion's `animate()` and `motion/react` components | May run off the main thread |
| A `requestAnimationFrame` loop in script: GSAP, Motion's layout animations | Always the main thread |

- Hardware accelerated means off the main thread: the animation stays smooth whatever script is doing. "Script" and "main thread" are not synonyms; a library that hands off to the Web Animations API can be accelerated, a frame loop cannot.
- Reliably accelerated: `transform`, `opacity`. Gaining support: `filter`, `clip-path`, `background-color`.
- Motion passes `opacity`, `transform`, `clip-path` and `filter` to the Web Animations API. Since `motion` 14.2 its `x`, `y`, `scale` and `rotate` shorthands on an HTML element merge into a single accelerated `transform`; in older versions they run on the main thread, so write the whole transform (`animate={{ transform: "translateY(40px)" }}`) when the animation has to hold up on a busy page. Whatever the version, the main thread keeps `layout` and `layoutId` animations, `onUpdate`, `transformTemplate`, inertia, and every value a motion value updates each frame (dragging, `useTransform`).
- **Watch for motion that plays while the page is busy:** a hero entrance during hydration, a page transition, a tab indicator during navigation, anything beside data fetching. Vercel's dashboard animated its active tab with a shared layout animation at the moment the next page was loading, and dropped frames; moving it to a CSS animation on `transform` and `opacity` fixed it.
- **The working split.** CSS transitions for state, and keyframes for anything that must play while the page is busy or without script, which is why the hero's start state and its fallback are CSS. GSAP, the default engine, for the hero timeline once its script runs, the reveals, the scrubbed and pinned sequences and the smoother; `motion` for what CSS cannot do on a page that needs none of GSAP's work: exits of unmounted components, layout change, gestures with momentum, real springs, scroll values. There is no need to shun script animation: it suffers only when the page is busy at the same moment, which seldom happens and is now easy to spot. One animation library a page.
- **Acceleration is progressive enhancement.** Browsers decline it silently under conditions that change between versions (Chrome historically did not accelerate percentage transforms). That is no reason to drop `translateY(100%)`: percentages are right for an element of unknown size, which is how toasts and drawers are positioned.
- GSAP drives its tweens from a `requestAnimationFrame` ticker, so all of it is main-thread work. On a GSAP page the hero timeline starts only once the script has run, after the busiest part of loading, moves only `transform` and `opacity` for 1.1 s at most, and hands back to CSS keyframes, which can run off the main thread, when the script is late. Its costs are in [When GSAP is the engine](#when-gsap-is-the-engine).

### Traps that look correct

**`transition: all`.** It animates whatever changes next, including properties nobody meant: every colour on a theme flip, and layout properties such as `width` and `padding`, which then re-run layout each frame. List the exact properties.

```css
.pg-cta {
  --pg-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  transition: scale 150ms var(--pg-ease-out), background-color 150ms var(--pg-ease-out);
}
```

```tsx
<button className="transition-[scale,background-color] duration-150 ease-out">
```

Tailwind's bare `transition` is a curated list and not `all`, but still covers more than most elements change. `transition-transform` covers `transform`, `translate`, `scale` and `rotate` in Tailwind 4 (only `transform` in Tailwind 3); mixing a transform with other properties takes the bracket form, as in `transition-[scale,opacity,filter]`. In the Tailwind line `ease-out` is the theme's curve, `cubic-bezier(0.22, 1, 0.36, 1)`, not the browser keyword ([Motion](motion.md)).

**React state per frame.** Animation libraries animate outside React's render cycle and are fine. The trap is a hand-rolled animation that calls `setState` in `requestAnimationFrame`, `pointermove`, `scroll` or a drag handler: the component re-renders every 16.7 ms and the render alone blows the budget.

```tsx
setOffset(dragY);                                                 // re-renders on every frame
panel.current.style.transform = `translate3d(0, ${dragY}px, 0)`;  // writes the style, no render
offset.set(dragY);                                                // a motion value, also no render
```

**An inherited custom property.** Custom properties inherit, so changing one on a parent recalculates the style of every descendant. A drawer whose drag distance was written to a variable read by `translateY()` grew laggy past about 20 items, with no re-renders involved. Set `transform` on the element itself, and suspect this whenever a transform animation degrades as content grows. A parent variable is fine for a one-shot entrance stagger; it is never the channel for a per-frame value on a large tree.

```js
drawer.style.setProperty("--swipe-amount", `${distance}px`);   // restyles every child, every frame
drawer.style.transform = `translateY(${distance}px)`;          // touches this element only
```

**Blur.** A `blur()` filter grows costly quickly, and Safari suffers most. The house allows it only in an entrance, at 8px or less (4px by default); 2 to 5px is enough to soften a crossfade. At 20px an animated blur visibly lags, so nothing animates one that large.

### will-change

- **What it does.** It asks the browser to give an element its own compositing layer before anything moves. Left to itself, the browser creates the layer as the animation begins, and that switch can cost the first frame or nudge the element by a pixel as motion starts or stops.
- **When.** Only once the stutter or the shift has been seen, or dropped frames measured. Elements animating `transform` or `opacity` get a layer anyway, so in the usual case the hint adds nothing, while every extra layer takes GPU memory. Never add it in advance, never on every element "just in case"; the same goes for forcing layers by other means.
- **Where.** On the element that animates. Never on `*` or a large container: a small layer is cheaper to composite than a full-screen one.
- **What.** Name the property that animates: `will-change: scale, opacity` for a scale and a fade, `transform` for a transform. Never `all`.
- **For how long.** During the animation it serves. Left on at rest it is a finding at review.
- **Where it earns its place.** An expensive paint, such as a large blurred or filtered element: promote it and keep the layer small.

| Property | Worth `will-change` |
|---|---|
| `opacity`; `transform` and its `translate`, `scale` and `rotate` | Yes |
| `filter` | Yes |
| `clip-path` | Seldom: browsers do not composite it consistently |
| `width`, `height`, `top`, `left` | No |
| `color`, `background`, `border`, `padding` | No: they are never composited |

Two side effects. Set for a transform property or for `filter`, `will-change` turns the element into the containing block of any `position: fixed` child, so a fixed dialog or tooltip inside it no longer follows the viewport. Each of those values also starts a new stacking context, which can change how `z-index` orders the element against its siblings.

```css
.sheet[data-dragging] { will-change: transform; }   /* this element, this property, only while it moves */
```

### Scroll-linked work

- **Reveals are triggered once, never listened for.** `ScrollTrigger.batch()` on a GSAP page; `IntersectionObserver` or `motion`'s `whileInView` elsewhere. Never attach work to an unthrottled `window` scroll listener: it runs on every frame and drags phones down. Whether a section reveals at all is [Motion](motion.md).
- **A word-by-word reveal** uses one observer per word, or a single scroll listener coalesced through `requestAnimationFrame`.
- **When scroll position itself is the input** (one scrubbed effect a page, only at `motion` 6 or more: [Motion](motion.md)), use ScrollTrigger with `scrub` on a GSAP page; elsewhere CSS `animation-timeline`, which needs no script, or `motion`'s scroll values, linear, with the finished state as the fallback. A hand-written listener is the last resort: one, passive, writing once per frame, on the element that reads the value and not on a container.
- **Observers mount and pause; they do not restart.** Use one to create a heavy thing as its section nears the screen and to stop drawing when it leaves, but keep the clock running from load, so a loop is mid-cycle when it returns and never visibly starts.
- **A pinned element is promoted to its own layer.** Pin only what needs pinning: one chapter, on by default from `motion` 8 ([Scroll and 3D](scroll-3d.md)).
- **Measure scroll positions when layout changes, not on every resize event:** after content, fonts or images load, and on a debounced resize.
- **Scrubbed motion follows the scrollbar linearly.** Where ScrollSmoother runs, the smoothing is the smoother's and the scrub is `true`. On a page that scrolls natively a value that trails the scrollbar slightly can reduce the work done during a scroll; test it on a low-end device before keeping it.
- On a page whose engine is GSAP, scrubbing, pinning and smoothing are ScrollTrigger's and ScrollSmoother's, and so are their costs ([When GSAP is the engine](#when-gsap-is-the-engine), [A smoother, a pin and a scrub](#a-smoother-a-pin-and-a-scrub)).

```ts
let queued = false;
addEventListener("scroll", () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    figure.style.setProperty("--progress", String(scrollY / range));
    queued = false;
  });
}, { passive: true });
```

### Many elements at once

- **Stagger one group** instead of starting many separate animations with hand-set delays: a CSS delay from an index variable, or `motion`'s `stagger`. Reuse animation objects, and never create one per frame.
- **A pointer follower reuses one animation.** Update the target of a single spring or motion value on each event; do not start a new animation per event.
- **Animate what is visible.** In a long list animate only the items on screen, or virtualise the list; hundreds of simultaneous animations or scroll triggers must be tested on a low-end device, then simplified or sequenced.
- **Pause or stop what is off screen or inactive,** and clean up on unmount. Do not animate many properties on many elements at once.
- **A decorative particle layer has a hard count.** The house draws no particles, orbs or sparkles by default. Where a scrubbed film at `motion` 8 to 10 carries an atmosphere layer, one scroll engine's is the ceiling: 20 drifting elements (two dots to each ring) at fixed seeded positions, scale 0.5 to 1.6, a 14 to 35 s CSS drift with negative delays, opacity 0 to 0.5 at 12%, 0.45 at 88% and back to 0, travelling from 12vh down to 22vh up and 4vw across with a 210deg turn. It is not created under reduced motion or on a coarse pointer, and CSS hides it under reduced motion as well.

### When GSAP is the engine

GSAP is the default engine ([Motion with GSAP](motion-gsap.md#when-gsap-is-the-engine) says when it is not; [GSAP](motion-gsap.md) teaches the API), so these hold on most pages.

- **Load only the plugins the page uses.** Each plugin is its own module (`gsap/ScrollTrigger`, `gsap/SplitText`, `gsap/Flip`); import those the page's sections use and nothing else. A plugin imported and never used is weight with no frame to show for it (PRF-32). At the default `motion` 9 that is the core, ScrollTrigger, ScrollSmoother and SplitText; SplitText runs the hero and loads with the first bundle, and a plugin that only one section below the first screen uses (MorphSVG, DrawSVG) may be loaded with that section.
- **Register once.** `gsap.registerPlugin(...)` once, at the top of the module or the app, before any use; in React, `useGSAP` is registered the same way. Registering inside a component body repeats it on every render.
- **Create inside a context; revert when the component leaves.** In React every tween, timeline and ScrollTrigger is made inside `useGSAP()` (or `gsap.context()` with `ctx.revert()` returned from the effect), which on unmount kills them and removes the inline styles they wrote. Anything created later, in an event handler, is wrapped in `contextSafe` and its listener removed in the cleanup; otherwise it outlives the component, keeps running on detached nodes and leaks. Nothing GSAP runs during server rendering.
- **Nothing hidden at rest.** A start state set by a `from` tween or `gsap.set` exists only once the script has run; the base CSS shows the content, so a failed or late script leaves the page readable (PRF-01). The hero's CSS start state is the one exception, and it ends on its own: it applies only once script is known to run, and its keyframes finish the entrance within about a second if the timeline never starts ([The default page](motion-gsap.md#the-default-page)).
- **What ScrollTrigger costs.** `pin: true` promotes the pinned element to its own layer and adds a spacer: pin only what must be pinned (one chapter, on by default from `motion` 8), and animate its children, never the pinned element itself. Put the ScrollTrigger on a timeline or a top-level tween, never on a child tween inside a timeline. Use `scrub` for progress tied to scroll or `toggleActions` for play and reverse, never both on one trigger. `ScrollTrigger.refresh()` re-measures every trigger: ScrollTrigger already does it on resize (debounced 200ms), so call it only after layout really changes (content, images or fonts arriving), never on every resize. Create triggers in page order, top to bottom, or give each a `refreshPriority` in that order. `markers` are for development and never ship. Reveals are one `ScrollTrigger.batch()`, never a trigger and a tween per card.
- **Many elements.** One tween with `stagger` instead of many tweens with hand-set delays; reuse timelines and never build one a frame; a value updated on every pointer event goes through `gsap.quickTo()`, which reuses one tween. Hundreds of simultaneous tweens or ScrollTriggers are tested on a low-end device first, then simplified or sequenced.
- **Reads, then writes.** Do every layout read first and every write after, or let GSAP do the writes in one batch.
- **The house rules still hold.** Its `x`, `y`, `scale`, `rotation` and `opacity` are transforms and opacity; `width`, `height`, `top` and `left` are not animated for movement. `will-change` and `force3D` follow [will-change](#will-change), never set on every element in advance. Off screen and in a hidden tab, drawing stops (PRF-27).

### A smoother, a pin and a scrub

What the default page's scroll machinery may cost. When each runs is [Scroll and 3D](scroll-3d.md); how each is built is [The default page](motion-gsap.md#the-default-page).

- **Weight: only what is used.** The core, ScrollTrigger, ScrollSmoother and SplitText are the default page's GSAP; any further plugin comes in only with the section that uses it, and one imported and never used fails PRF-32. Read them in the bundle analyser against the 450 KiB parsed line, beside everything else the page ships.
- **The smoother moves one large layer.** While it catches up, ScrollSmoother writes one transform on the whole content every frame, so the page is one composited layer in motion. That is why it runs only on a wheel or trackpad at 768 and wider, never on touch, and why nothing inside the content may repaint as it moves: no `backdrop-filter`, no `background-attachment: fixed`, no blur over a large area, no animated shadow on a big card. Keep `smooth` near 0.8, and leave `data-speed` and `data-lag` off.
- **One pin, transforms inside it.** A pinned section is held by a transform under the smoother (by `position: fixed` without one) and given a spacer: pin one section, never a container that holds the nav or the whole page, and move only `transform`, `opacity`, colour and `clip-path` inside it. A scrubbed custom property such as `--lit` is written on the element that reads it, never on a parent of many ([Traps that look correct](#traps-that-look-correct)).
- **No layout thrash in scroll callbacks.** ScrollTrigger measures on refresh, not every frame: read positions in `onRefresh`, or once before the scrub starts, and reuse them. An `onUpdate` that calls `getBoundingClientRect` or writes a layout property re-runs layout on every frame of scrolling. Refresh after fonts and late images, never on every resize event.
- **`scrub: true` under the smoother.** It already eases the scroll; a numeric scrub on top trails twice and keeps the frame loop busy for longer.
- **INP holds while scrolling.** The smoother and every scrub run on the main thread, so a click or a key press made mid-scroll waits for that frame's work. Keep the chapter's per-frame work to a few transforms, and measure INP with a click made while scrolling through it: under 200 ms.
- **CLS holds when they arrive.** The smoother and the pin are made when the script runs, after first paint, and nothing on screen may move as they arrive: the wrapper stays unstyled until the smoother styles it, the pin's spacer goes in below the first screen, and a reload at mid-page, where the chapter may be on screen as it is made, still measures under 0.1. The hero's start state is CSS, so it is in place from first paint and shifts nothing.
- **The hero's start state and LCP.** The hero's visual is never hidden (it only settles in scale), so on a picture-led hero the LCP element paints at once. On a type-led hero the h1 is the LCP element and waits for the timeline, or at most for the one-second hold: LCP stays under 2.5 s on a mid-range phone, and where it does not, the hold comes down.
- **Pause what is off screen.** A scrub costs nothing while the page is still; a loop, a canvas or a video in or beside the chapter stops when it leaves the screen and in a hidden tab (PRF-27).

### Diagnosing jank

Match the symptom first.

| Symptom | Fix |
|---|---|
| The animation stutters | Animate `transform` and `opacity`, not `width`, `height`, `top` or `margin` |
| A shadow animation is choppy | `filter: drop-shadow()` |
| Stutter only while a route changes or data loads | Run the animation in CSS or through the Web Animations API |
| Motion's `x` or `y` drops frames | `motion` 14.2 or newer, or the full `transform` string |
| Frames drop from an animation written by hand in React | Set `ref.current.style` directly instead of going through state |
| A drag gets laggier as the list grows | Set `transform` directly; stop animating an inherited variable |
| A blur transition lags, especially in Safari | Cut the animated `blur()` to 8px or less; at 20px it always lags |
| Unexpected properties animate | Replace `transition: all` with an explicit list |
| An element jumps by 1px when motion begins or ends | `will-change: transform`, added only after the jump is seen |
| A long list scrolls slowly | Virtualise: render only what is visible |

Then work in three phases.

1. **Find what animates.** List every animation in scope with its element, driver, properties and when it plays (route change, drag, hover). Expand `transition: all` and Motion's shorthands into what they really animate.
2. **Diagnose, in order of how often each is the cause.** Which properties animate (layout properties first, then `box-shadow` and `border-radius`, which do not look like layout)? Does the jank coincide with a busy page (navigation, fetching, hydration, a long task)? Is React re-rendering per frame? Does it get worse as content grows (an inherited variable, too many nodes)? Is a custom property animated at all, or a Motion shorthand on a version before 14.2? Any animated blur above 8px, and above 20px first? Only then, still shifting or stuttering: `will-change` on the animating element.
3. **Report and stop.** One entry per finding, ordered by cost (layout before paint, busy main thread before idle). Apply fixes when asked.

Hunt list for a search: `transition: all`; animated layout properties; Motion shorthands and layout animations on busy pages; `setProperty("--x", …)` driving a child's transform; frame loops doing what CSS could; an animated blur over 8px, starting with any of 20px or more.

Confirm with a recording, not by feel: a performance trace for dropped frames and long tasks, slow-motion playback of the animation, and remote debugging on an actual mid-range phone. Throttling the CPU on a desktop imitates a slow processor, not a weak graphics chip or tight memory.

```
Finding: the pricing card, src/Pricing.tsx:58
Why it drops frames: one cause from the list above
Now: transition: all 200ms (padding animates, so layout runs every frame)
Change to: transition: scale 200ms, scaling to 0.97
Checked: in the code / still needs a recording on a device
```

## Canvas, WebGL and shader cost

Whether a page may carry a canvas effect at all is decided elsewhere: [Imagery](imagery.md) ties effects to the business kind and [Scroll and 3D](scroll-3d.md) owns the techniques. The house position (E7): every new page carries one canvas, its Three.js scene (D6) drawn with a shader of its own (D8), at a pixel ratio of 2 at most, drawn only when something changes, paused off screen, with a still for phones and reduced motion; the shader's own budget is in [Shaders](shaders.md#cost-and-performance). On `product`, `service` and `place` it is the quiet scene, and the product's kit has none. This section is the price list for that one canvas and the outer limits for a brief that asks for more. The reason behind every number: a laptop's integrated graphics chip shares about 2 GB with everything else, and too many live canvases crash it.

**Contexts**

- One canvas is the budget. When the brief asks for more (baked grounds, an effect and a moment's own canvas), the ceiling is 4 live WebGL contexts on a page at once, counted at load, at the bottom and at the peak of a scroll. Everything live counts: the page's one effect, a scene, a moment's own canvas. Above 4 fails whatever the brief says: it is a hardware limit, not a preference.
- Contexts created over one whole scroll warn above 12 and fail above 24: churn means canvases are being remade as they pass.
- Budget at plan time. Add up what the page already spends, counting each planned effect as one (the worst case), before adding a canvas; never add one that takes the total past 4.
- Inside the 4, each family of effect keeps its own cap. Raymarched objects cost most per frame, only while one moves near the screen, and share 2 contexts, so a page with baked grounds and one other effect stays within 3. Photo treatments are cheap and still at rest: 1 context each, at most 3 holding one while a fourth waits as its still, and a page of them keeps to 3 live contexts in all. Scenes are cheap and draw only while moved or stepping: at most 2, given up off screen first, then idle, then still, each keeping its last frame as a picture. A product render costs nothing as stills (plain `<img>` files), one render then freed in still mode, and 1 context live. A pack of ready-made shader effects is capped at 3. One raymarched object per card group, and never two objects and a moving ground in one view.
- A page has one live effect: the moving hero ground, or one of a ground driven by a control, a voice orb (dark surfaces only; plain CSS on light), a hover light, or an object. Never two.
- Only something that moves holds a context, and only while its trigger holds: near the screen for an ambient object, globe, avatar, prompt glow or progress effect; while pointed at for a button fill (freed 4 s later); while focused for a search glow. An SVG map and a photograph hold none. A page carries one such effect; every other part is a still.
- As a safety net, an effects runtime may also free idle off-screen contexts first once more than 14 are live. That is not a budget.

**Stills**

- A ground that does not move is drawn for one frame as it nears the screen, copied into a plain picture, and its context released. Stills are drawn one after another, the panel on screen first, so baking never holds more than one context and a scroll past a group never makes the one in view wait.
- A still may be drawn at up to 2 device pixels, which is sharp on a 1.25x to 2x laptop. A ground redrawn only when a control changes it is live near the screen only, at 1 device pixel, draws only on change, and is baked like the rest under reduced motion.
- Never leave a still mounted with its frame loop running, and never give a still a pause button: Play would start its loop.
- A still object keeps its frame as a picture and takes a context back only when the pointer enters its card. A render at rest is redrawn once at up to one texel per canvas pixel (about 1.2 megatexels) so it is sharp.

**Resolution and rate**

| What | Limit |
|---|---|
| Samples | 1 per CSS pixel at most; 0.75 when the canvas is large (raymarching: 0.75 by 0.75 once a frame passes about 0.48 megapixels; layered scenes: 0.75 in a frame over 1 megapixel) |
| Canvas size | About 1.5 megapixels at most, whatever the screen's pixel ratio |
| Pixel ratio | 2 at most. Step a large animating shader down to 1.5 (a runtime may allow up to 1.75 where an effect needs crisp pixels) and a ground redrawn on input to 1. Stills and 2D glyph or dither canvases may use the full 2; halftone and engraving photo treatments render up to 2 canvas pixels per CSS pixel |
| Dithered output | One canvas pixel per dither cell (about a ninth of the CSS pixels), scaled up crisp; a dithered object runs at 20 fps |
| Ambient noise, particles, ray marching | Half resolution and 30 fps or less; a painterly landscape shader at 0.6 |
| Cell effects on a 2D canvas (glyphs, halftone, dither) | 8 to 12 steps a second, not 60, changing only a small share of cells per step |
| Bleed | Render the effect 20 to 25px past its box on every side, then clip to the box |
| Geometry | No MSAA; dots and layers from static buffers; nothing per frame on the CPU |
| A noise ground | A single pre-rendered texture that drifts over time; for a caustic net, draw only the flat net on the floor |

- An effect that responds to the pointer targets the display rate, like interface motion; only ambient, self-running work is stepped down as above.
- Adapt when frames run long: drop the pixel ratio when a frame takes over 21 to 24 ms; then lower texels, then march steps, then stop the motion.
- A raymarched product render evaluates every part at every ray step (a part is skipped when its bounding sphere lies beyond the nearest hit). About 20 parts costs like one raymarched object; 60 to 70 is fine on a laptop GPU and slow on a CPU; keep under 90. Stills by default, live only when asked, at most one live context.
- Each pixel of a photo treatment reads the photograph 2 to 5 times from mipmaps; keep it under 1.5 megapixels like everything else.

**Lifecycle**

- Lazy-initialise. Create a WebGL context or a WASM module only as its section nears the screen, with a poster shown first.
- Everything pauses off screen and in a hidden tab. Free a context 1.5 s after its canvas leaves the screen and remake it before it returns; a raymarched object frees its context once it is more than 40% of a screen away.
- A loop that runs by itself for more than about 5 s has a pause control, and a turning product has one in the bottom-right corner of its frame ([Accessibility](accessibility.md)).

**Fallbacks**

- A poster first, and a still when reduced motion is on, on a phone (for a product render: a width of 700px or less, or a coarse pointer), when WebGL is missing, when the shader fails to compile or link, or when the image host sends no CORS headers. The fallback is the photograph itself, greyed into the palette, or a CSS picture in the same colours. Never an empty frame, including before the first frame and while a canvas is released off screen.
- Under reduced motion: one still kept as a picture, the context freed, no hover response, no pause button; a stepped object shows its step at once on click.
- Among the signature moments only one needs WebGL: a liquid hover on a single photograph (one context, tech kinds only, only near the screen, the plain photograph when WebGL is missing or the shader fails). A rippling headline is a single SVG filter on one headline, active only while a ripple runs. All the other moments cost no more than CSS variables, a transform or a clip, and one passive listener.
- A visual that shows nothing but its background (an empty canvas, a photograph that never arrived, a reveal that never triggered, a picture stuck half drawn) is a fault at any width.
- Shader source never uses a GLSL ES reserved word as a name (`flat`, `smooth`, `sample`, `filter`, `input`, `output`): it compiles on one driver and fails on the next. Check after every shader change.

**Image treatments on a 2D canvas** (glyphs, halftone, dithering, duotone)

- Sample the image's pixels a single time, on load. `getImageData` inside the frame loop stalls the GPU and sends the frame rate into single figures.
- Build the glyph atlas and the tinted cells in advance and paint them with `drawImage`. For a big canvas, render every cell's tinted glyph once into an offscreen canvas, then repaint only the cells that change on each step.
- Step 8 to 12 times a second, pause when the canvas is off screen, and size the canvas for the device pixel ratio capped at 2. These effects have broken weak laptops before.

**3D assets**

- A real-time 3D model stays near 2 MB compressed, with a poster. Compress the geometry (mesh compression such as Draco) and lazy-load it; never raw `.obj` files or 50 MB textures. Heavy assets cost visitors data and energy as well as time.
- Test on real mid-range devices, not the development machine. Work that would block the main thread goes to a worker ([Main-thread responsiveness](#main-thread-responsiveness)).

## Video

The kit's media surface has no video component ([The kit](kit.md)); these rules apply outside the product. A scrubbed film is built only from clips the customer supplies, at `motion` 8 to 10, with stills for phones, reduced motion and no script; its method is in [Scroll and 3D](scroll-3d.md).

- **Content video is click to play:** `controls`, `preload="none"`, captions, a poster and reserved space. `<video preload="none" controls poster="…"><track kind="captions" src="…" srclang="en"></video>`.
- **A decorative loop** is the page's one ambient loop: Devault's animated gradient on every new page (D3; its 1280 by 720 file, loaded only near the screen, `preload="none"`), otherwise only at `motion` 8 to 10 on a tech kind, or when the brief asks. It is muted, plays inline, has no audio track in the file, shows a poster, stops off screen, honours reduced motion (the poster stands in) and has a pause control. Never an autoplaying high-resolution loop without pause or captions: autoplay spends the visitor's data and is a motion barrier.
- **No audio, twice.** Strip the audio track when encoding and keep `muted` and `playsinline` on the element, including when the markup is ported to another stack.
- **Phones get a still by default.** When the brief asks for film on phones, ship separate phone and desktop files: the phone gets the lighter one, and the desktop file is the fallback when it is absent.

Scroll-scrubbed film sets `video.currentTime` from scroll, and its numbers are specific.

| Subject | Rule |
|---|---|
| Seekability | Scrub smoothness depends on seekability, not keyframe density. Many static hosts (and simple local servers) do not serve byte ranges; then `video.seekable` stays at `[0,0]`, every seek is clamped to frame 0 and the film looks frozen. Download each clip whole as a `Blob` and point the video at an object URL in memory, which is seekable from end to end. All-intra video is then unnecessary |
| Desktop encode | Native resolution (1080p; never upscale a 720p master), H.264, slow preset, CRF about 20, `yuv420p`, a GOP of 8, fast start, no audio, a light unsharp. Every clip with the same settings (2N − 1 clips for N sections: the dives and the connectors between them) |
| Why GOP 8 | All-intra bloats an 8 s clip to about 25 MB; GOP 8 is about 8 MB and scrubs well from a blob |
| Phone encode | Only when the brief asks for the film on phones; otherwise the still. 720 wide, GOP 4, CRF 23, no audio, fast start, and the first frame extracted as a poster. More keyframes mean cheaper seeks |
| Why a phone file | A phone decoder's seek cost grows with the frames it must decode from the nearest keyframe, so a 1080p GOP 8 master that scrubs well on a laptop stutters on a fast flick. A smaller frame and a tighter GOP fix it and halve the cellular bytes |
| Still stuttering | Tighten further: GOP 2, or GOP 1 (all-intra: instant seeks, larger files). For cellular weight raise CRF to 24 to 26 or scale to 600 high. A master that is already 720p still gains from the tighter GOP |
| Soft picture | It was downscaled or over-compressed: native 1080p, CRF 20 or lower, add the unsharp. Video is softer than stills, so keep the stills as the light fallback |
| Huge files | All-intra was used: GOP 8 and blob loading instead |
| A cropped phone film | A 16:9 clip centre-cropped for a tall phone shows only about the centre 26% of the film. It is a fallback to avoid; a native portrait render is the phone version, and shipping the crop is said to the user |
| Loading | A blob load downloads the whole clip before it can scrub (no range requests) and holds it in memory as an object URL, so fetch a clip only when the scroll is within 1.6 viewport heights before its start or after its end, on an element that is `muted`, `playsInline` and `preload="auto"`; let a failed fetch retry; never load clips under reduced motion |
| The settings in ffmpeg notation | Desktop: `-c:v libx264 -preset slow -crf 20 -g 8 -keyint_min 8 -sc_threshold 0 -pix_fmt yuv420p -vf "unsharp=lx=5:ly=5:la=0.8:cx=5:cy=5:ca=0" -movflags +faststart -an`. Phone: as the desktop clip with `-crf 23 -g 4 -keyint_min 4 -vf "scale=720:-2,unsharp=lx=5:ly=5:la=0.6:cx=5:cy=5:ca=0"`. Crop fallback: as the phone clip with `scale=-2:720` in place of `scale=720:-2` |

## Third-party code

- **Inside the product: none.** The kit allows no script tag, no network call and no import outside its own six ([The kit](kit.md)); fonts and images are self-hosted by the floor.
- **Elsewhere, each third-party script is a decision.** It adds requests, bytes and main-thread time, and it sees every visitor. Audit them and remove what nothing uses.
- **Load them `async` or `defer`;** never a synchronous `<script src>` in the head, which blocks rendering.
- **Analytics and logging load after hydration,** since they do not block interaction: in Next.js a dynamic import with `ssr: false` inside a client component (`const Analytics = dynamic(() => import("./analytics"), { ssr: false })`) rather than a static import in the main bundle.
- **Reserve space** for anything a third party draws, so it cannot shift the page.
- **Know who the page talks to.** A measurement lists the third-party hosts contacted (analytics, error tracking, payments, bot checks, experiments); on a finished page every line of that list has an owner and a reason.

## Network, caching and slow connections

- **Fewer requests.** 60 warn, 110 fail; a broken request always fails. Combine small files, inline small critical assets, and remove unused third-party scripts. Icons come from the fixed set as inline SVG or one sprite, not one request each.
- **Cache.** Set cache headers so a repeat visit does not hit the server for everything.
- **Compress and deliver.** gzip or Brotli for text; a CDN for static assets; HTTP/2 or HTTP/3 for multiplexing.
- **Prioritise.** Critical resources first, the rest `async` or deferred; prefetch a likely next page when the page belongs to a site.
- **Slow connections get a lighter page, not a broken one.** Lower-resolution images and fewer animations as a degraded mode; progressive image loading; adaptive loading from `navigator.connection` where it exists, as an enhancement and never a requirement. The first render never depends on any of it.
- **A service worker** for caching and offline use belongs to product UI and installable apps; a single marketing page does not need one.

## What a style costs

A style's weight shows in two fields of its entry in [styles.json](../data/catalogues/styles.json): `effects` and `motion`. Read them when choosing a direction ([Direction](direction.md)): a style that leans on animation, blur or large imagery spends the budget above before a line is written, so pair it with the hardware it needs or tone it down.

| Cost | What drives it | Typical styles |
|---|---|---|
| Low | Nothing beyond type, colour, still pictures and short feedback motion | Most of the catalogue, for example `print-editorial`, `swiss-grid`, `raw-brutalist`, `warm-craft`, `corporate-trust` |
| Moderate | Animation, or animation with blur | `glass-layer`, `kinetic-type`, `scroll-story`, `game-hud`, `neon-night`, `synthwave` |
| High | Animation with large images or real-time rendering | `rendered-3d`, `product-stage` with a live 3D canvas, `clay-3d`, `cinematic-dark` with footage |

## Measuring and reporting

**A lab run.** Load the page in a headless browser with a fresh profile at 1440 and at 390 wide (and 768 when layout is in question), wait until the effects near the viewport are mounted, scroll to the bottom, and read the table in [The loading budget](#the-loading-budget). Record every response by type (script, style, font, image, document) and bytes, and read LCP, CLS and INP from the browser's own performance observers; no audit suite is required. Fix every fail; a finished page has no failing row for image weight, contexts or layout shift.

**Reading the numbers.**

- Timing is the median of 3 loads, with the spread shown. One load is noise, and a wide spread means the machine was busy.
- Sample the machine's load before and after. Above 50% a timing result can only warn: rerun on an idle machine before believing a timing fail.
- FCP and LCP from a CPU-rendered browser compare pages with each other, never with field data.
- Timing with WebGL off is a proxy, not a verdict. Rendering WebGL in software would flood the main thread, so long tasks and blocking time are read from loads in which every WebGL part shows its still image instead. Shader compile and link on a real GPU is not measured.
- Counts and bytes are exact.

**A field check.** Real devices and real network conditions: a low-end Android phone and not only a flagship, a throttled 3G connection, and field data where the site has it. Desktop Chrome on a fast connection is not representative. Compare before and after, confirm nothing regressed, and ask whether it feels faster.

**Tools by kind,** none of them the point: a performance trace and an audit in the browser's developer tools, a waterfall test, field data, a bundle analyser, a component profiler (React's, for wasted renders), real-user monitoring.

**A performance audit score,** when a review asks for one, runs 0 to 4: 0 severe (layout thrash, nothing optimised), 1 major problems (no lazy loading, expensive animations), 2 partial (some optimisation, gaps remain), 3 good (mostly optimised, minor improvements possible), 4 excellent (fast, lean, well optimised). It looks at six things: layout thrashing, expensive animation (casual layout-property animation, unbounded blur, filter or shadow, visibly dropped frames), missing optimisation (images without lazy loading), `will-change` overuse (broad, or left on at rest), bundle size (unnecessary imports, unused dependencies) and render performance (unnecessary re-renders).

**The report** says, for each claim, whether it was measured or read from code, on what device and width, and what was not run. Format and severity words are [Review](review.md); the cross-cutting catalogue of checks is [Checks](checks.md).

## Page metadata

A page is not finished when its sections are. These are the parts people forget, and a page without them reads as unfinished the first time it is shared or bookmarked.

Who writes them depends on where the skill runs. Inside the product a section never touches the head (a section is a component with a fixed set of imports: [The kit](kit.md)). The page's metadata (title, description, language, share image, favicon) is held in the page manifest and written into the document by the product. There the rules below say what those fields must contain and what a review checks; they are not markup to write. Used directly in a project, the skill writes the head itself, through the framework's own metadata mechanism where there is one, and the block below is the plain HTML form.

```html
<html lang="{language of the brief}">
<head>
  <meta charset="utf-8">
  <title>{Name}: {what it is, for whom or where}</title>
  <meta name="viewport" content="width=device-width, viewport-fit=cover, initial-scale=1">
  <meta name="description" content="{one sentence, not the title's words}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{description}">
  <meta property="og:image" content="{absolute address of a 1200 by 630 still of the hero}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <meta name="theme-color" content="{the page's background colour}">
  <meta name="color-scheme" content="{light or dark: the page's one theme}">
  <link rel="canonical" href="{the page's address on the customer's own domain}">
</head>
```

A page that was asked to ship both themes replaces those two lines with a pair and a joint scheme. No other page does.

```html
<meta name="theme-color" content="{background, light}" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="{background, dark}" media="(prefers-color-scheme: dark)">
<meta name="color-scheme" content="light dark">
```

### Document basics

- `lang` on `<html>`, taken from the brief's language; a character set; the viewport line above. Never `user-scalable=no` or `maximum-scale=1` ([Responsive](responsive.md), [Accessibility](accessibility.md)).
- Exactly one `<title>` and one meta description. A document without `lang`, a title or a description fails the finish.

### Title and description

- **Title.** For a one-page site: "Name: what it is, for whom or where", in the page's own words. For a page inside a larger site or an app screen, most specific first: the view, then the section, then the site's name, with the separator the site already uses and never a middle dot.
- **Description.** One sentence, never in the title's words.
- Both state only what the fact sheet supports: no superlative, award or figure the brief does not give ([Copy](copy.md)).

### Social sharing

- The four Open Graph tags (`og:type`, `og:title`, `og:description`, `og:image`), plus `twitter:card` set to `summary_large_image`. A `twitter:card` tag alone does not count as a share image, and neither does a comment.
- **The image** is 1200 by 630 and is a still of the page's own hero, so the preview matches what the link opens. It comes from a slot or a render of the page; never a stock picture, never another company's mark. Give its address in full.
- In a framework, use its metadata mechanism rather than hand-written tags (in Next.js, the `metadata` export with `openGraph.images`, or an `opengraph-image` file): [Web stack](stack-web.md).

### Icons and theme colour

- **A favicon and a large app icon,** as image files linked with `rel="icon"`, `rel="apple-touch-icon"` or a web manifest: 32 by 32 for the favicon (or one SVG), 180 by 180 for the touch icon. A component in source does not count.
- **They come from the supplied logo.** With none, ask for it. Until it arrives use a neutral monogram: the name's initial on a rounded square in the page's `foreground`, declared as a placeholder and listed for the user. Never draw a symbol that poses as the brand's mark.
- **A mark must survive 16 by 16:** recognisable, in one colour, with no detail that disappears.
- **`theme-color` is the colour at the very top of the page:** the header's background, which is normally the `background` token, not the brand colour. A page has one theme by default, so it carries one `theme-color` and a `color-scheme` that names that theme. Only a page asked to ship both themes gives one `theme-color` per scheme and `color-scheme: light dark`; there a single value is wrong for one of them, and a theme switched by a class updates the tag from script.

### Canonical address and indexing

- **`canonical` only with the customer's real domain.** Until it is known, leave the tag out and list it in the report as still to come. Never invent a domain.
- **Index** evergreen pages whose promise matches what people search for: a clear title and description, links to the page from the site's home and feature pages, and the FAQ written as plain questions and answers so that answer engines can quote it.
- **Do not index** ad-only campaign pages, time-bound offers or drafts: `noindex`, or a path that is not indexed.

### Structured data

- Add it only where it mirrors the page: FAQ markup for a visible FAQ with the same questions and answers; organisation, product or place markup only from facts in the brief.
- It is content under the honest-content floor. No rating, review count, price, address or opening hours that the page does not show and the brief does not give; a placeholder testimonial never becomes markup.
- Nothing internal ships in metadata or markup: no design notes, direction text or prompts in comments, attributes, JSON-LD or hidden elements.

### The 404 page

- One page still needs a way back. Wherever the page is hosted as a site, a not-found page exists in the framework's own place: a static site has a `404.html`; a client-routed app a catch-all `path="*"` route; Astro or Gatsby `src/pages/404`; Nuxt `error.vue`; SvelteKit `src/routes/+error.svelte`; Next.js `app/not-found.tsx` (or `pages/404`); Remix or React Router an `ErrorBoundary` in the root, or a `$.tsx` splat route.
- It says what happened and links home, in the page's own voice and tokens: one plain line on where the page went and one link back. A default error screen under a carefully tuned page shows where the care stopped. Its design as a page is [Other pages](page-other.md).

### Legal links and consent

- **Privacy and terms links in the footer,** as a quiet legal row with the brand and the year. An imprint link only when the brief supplies company details.
- The links point to pages the customer already has. With none, they are declared placeholders. Write legal text only on request, label it a draft that needs review, and never offer generated wording as legal advice.
- **Cookie consent where the jurisdiction requires it.** A page with no third-party code and no non-essential cookies has nothing to ask about; adding analytics adds the duty. Tell the user rather than deciding the wording.

## For product UI

Rules for application screens (the `operate` visitor mode) and for the framework around them. They do not apply to a single marketing page.

**Loading and feedback**

- Skeleton screens that match the final size for content that loads; optimistic updates for writes; progressive image loading; offline support through a service worker where the product is used on poor connections.
- Never load a whole dataset: paginate or use virtual scrolling, with search and filter, rather than 10,000 items at once. Request only the fields a view needs (a field list, or GraphQL).
- **Lists.** `content-visibility: auto` from about 50 repeated rows; virtualise (render only the rows in view, with a windowing library the project already has) or paginate from 100 rows; a list of 1,000 rendered rows stutters on scroll, so always say which of the two you chose. Tens of thousands of rows need virtual scrolling, which simple cases can do without a library.
- **Data that moves.** Canvas or WebGL charts for datasets too large for SVG or the DOM; chart states that morph rather than being replaced, with a transition between them (View Transitions for DOM charts) ([Diagrams and charts](diagrams-charts.md)).

**React and Next.js, by severity**

| Group | Rule | Example |
|---|---|---|
| Waterfalls, Critical | Move `await` into the branch that needs it | `if (!showStats) return null; const stats = await getStats()` |
| Waterfalls, Critical | Run independent work together | `const [plan, invoices] = await Promise.all([getPlan(id), getInvoices(id)])` |
| Waterfalls, Critical | With partial dependencies, start each task at the earliest possible moment | The profile fetch starts as soon as the user resolves, while the config is still loading, not after `Promise.all([user, config])` |
| Waterfalls, Critical | In an API route, start promises early and await late | `const accountP = getAccount(req); const pricesP = getPrices(); const account = await accountP` |
| Waterfalls, High | Wrap async components in `Suspense` so the shell shows first | `<Suspense fallback={<PlansSkeleton />}><PlanTable /></Suspense>` |
| Bundle, Critical | Import from the module's own file, not a barrel | `import formatPrice from "@/lib/format/price"`, not `import { formatPrice } from "@/lib"` |
| Bundle, Critical | Load heavy components dynamically | `const Editor = dynamic(() => import('./editor'), { ssr: false })` |
| Bundle, High | Load a large module only when its feature is switched on | `useEffect(() => { if (showMap) void import("./map-view"); }, [showMap])` |
| Bundle, Medium | Preload a heavy bundle on intent, not on click | `onPointerEnter={() => void import("./map-view")}` |
| Server, Critical | Compose components so each fetches for itself, in parallel | `<Header /><Sidebar />` rather than awaiting the header in the parent |
| Server, High | Cache data shared across requests | An LRU cache in the server module, for example 1,000 entries with a 5 minute lifetime (`max: 1000, ttl: 5*60*1000`) |
| Server, High | Pass only the fields a client component uses | `<Profile name={user.name} />`, not `<Profile user={user} />` with 50 fields serialised |
| Server, Medium | Deduplicate fetches within one request | `export const getAccount = cache(async (id) => db.account.findUnique({ where: { id } }))` |
| Server, Medium | Do non-critical work after the response | `after(() => recordView(slug)); return Response.json(page)` |
| Rendering, Medium | Keep state and DOM of a toggled, expensive component | `<Activity mode={drawerOpen ? "visible" : "hidden"}><FilterDrawer /></Activity>` |
| Rendering, Medium | Set client-only values before hydration to avoid a flash | An inline script that sets the theme class, not `useEffect(() => setTheme(localStorage.theme), [])` |
| Rendering, Low | Hoist static JSX out of the component | `const skeleton = <div class='animate-pulse' />` at module scope |
| Rendering, Low | A ternary, not `&&`, when the condition can be 0 or NaN | `{unread > 0 ? <Dot count={unread} /> : null}` (`unread && …` renders `0`) |
| Script, Medium-High | Compare lengths before an expensive comparison | `if (a.length !== b.length) return true` |
| Script, Medium-High | Sort without mutating | `plans.toSorted((x, y) => x.price - y.price)` |
| Script, Medium | Cache repeated function results in a module-level `Map` | `if (memo.has(input)) return memo.get(input)` |
| Script, Low-Medium | Build a `Map` for repeated lookups | `const planById = new Map(plans.map((p) => [p.id, p]))`, not `.find()` in a loop |
| Script, Low-Medium | A `Set` for membership checks | `allowed.has(id)`, not `allowed.includes(id)` |
| Script, Low-Medium | Cache property access in a hot loop | `const val = obj.config.settings.value` before the loop |
| Script, Low-Medium | Cache storage reads in memory | `if (!stored.has(name)) stored.set(name, localStorage.getItem(name))` |
| Script, Low-Medium | One loop for several categorisations | One `for` instead of three chained `filter()` calls |
| Script, Low-Medium | Return as soon as the result is known | Return on the first missing email rather than flagging and checking afterwards |
| Script, Low-Medium | Hoist a `RegExp` out of render | `const EMAIL_RE = /^[^@]+@[^@]+$/` at module scope |
| Script, Low | A single pass for min or max | A loop, not `arr.sort((a, b) => b - a)[0]` |

- **Memoisation.** With the React Compiler, manual `useMemo`, `useCallback` and `React.memo` are for measured hotspots and unsupported cases only, never the default first answer.
- **Batching.** Let React batch related state updates (`setA(1); setB(2)`); `flushSync` is a rare escape hatch for synchronous DOM reads and writes, never a batching tool.
- **Profile first** with React's profiler in the browser's developer tools; split routes and heavy components with `React.lazy`.

## Checks

| Id | What to verify | How to tell | Fix | Kind |
|---|---|---|---|---|
| PRF-01 | Content shows without script | With JavaScript off the first screen reads; no element waits at `opacity: 0` or unmounted for a script, except the hero's CSS start state, which applies only when script runs and whose keyframes finish the entrance within about a second; no loader or gate | Make the visible state the default; animate from CSS | machine |
| PRF-02 | Total transfer | Text gzipped: warn above 1,500 KiB, fail above 3,000 KiB | Images first, then script | machine |
| PRF-03 | Image weight | Per image: the hero above 400 KiB, or any other image above 250 KiB, fails. Page total at 1440: warn above 1,200 KiB, fail above 2,400. Backstop on the largest single image: warn above 350, fail above 700 | Re-encode as AVIF or WebP at 80 to 85%; resize to twice the shown width | machine |
| PRF-04 | Script and style weight | JavaScript parsed: warn above 450 KiB, fail above 900. CSS: warn above 120, fail above 250 | Remove dependencies, split, drop unused CSS | machine |
| PRF-05 | Requests | Warn above 60, fail above 110; any broken request fails | Combine, inline, remove | machine |
| PRF-06 | Font count and weight | Families / files / bytes: warn above 2 / 4 / 160 KiB, fail above 3 / 6 / 320 KiB | Drop weights; use a variable file; subset | machine |
| PRF-07 | Font loading | Every `@font-face` has `font-display: swap` (or `optional`) and a metric-matched fallback; `font-synthesis: none`; at most 2 font preloads, each with `crossorigin`; no font host inside the product | Add the descriptors; self-host | machine |
| PRF-08 | Image dimensions | `<img>` without `width` and `height` or a CSS `aspect-ratio`: 1 to 3 warn, 4 or more fail | Add them | machine |
| PRF-09 | Lazy loading | `<img>` below the first screen not lazy: 1 to 3 warn, 4 or more fail. Any lazy image in the first screen fails | `loading="lazy"` and `decoding="async"` below; eager above | machine |
| PRF-10 | LCP priority | Exactly one image, the first screen's, is eager with `fetchpriority="high"` | Set it; remove extras | machine |
| PRF-11 | Image sizing | Natural width over 2.2 times shown: 1 to 3 warn, 4 or more fail. Natural under 0.75 times shown warns. A hero file under 2,400px on its long side looks soft | Add `srcset` candidates; replace the file | machine |
| PRF-12 | Background photographs | A photograph as a CSS or SVG background below the first screen: 1 to 3 warn, 4 or more fail | Make it an `<img>` | machine |
| PRF-13 | Field vitals | LCP under 2.5 s, INP under 200 ms, CLS under 0.1 on a mid-range phone | Hero image, script, reserved space, in that order | machine |
| PRF-14 | Lab timing | Median of 3 loads, machine load 50% or less: FCP / LCP warn above 2.5 / 4.5 s, fail above 4.5 / 8 s; long tasks / blocking time warn above 8 / 1.5 s, fail above 20 / 4 s; layout shift warn above 0.1, fail above 0.25 | As PRF-13; rerun idle before believing a timing fail | machine |
| PRF-15 | Product baseline | The static export scores 90 or more for performance on a mid-range phone profile | The largest failing row above | machine |
| PRF-16 | Sideways overflow | Any at 390, 768 or 1440 fails (320 and 1920 are checked too) | [Responsive](responsive.md) | machine |
| PRF-17 | Animated properties | A transition or keyframe on `width`, `height`, `top`, `left`, `margin`, `padding` or `backdrop-filter`; a height that does not open through grid rows; a filter other than an entrance blur, a mask or a large shadow animated without a brief that asks or `motion` 8 to 10 | The swap table; grid rows; shrink and isolate the painted region | machine |
| PRF-18 | No `transition: all` | Search for `transition: all`, `transition-all` and a `transition` shorthand with no property | Name the properties | machine |
| PRF-19 | Animated blur | An animated `filter: blur()` over 8px, or any outside an entrance or a crossfade; 20px or more always fails | 4px in an entrance, 2 to 5px for a crossfade; shrink the blurred area | machine |
| PRF-20 | `will-change` discipline | Present with no observed stutter; on `*` or a large container; set to `all` or to a property that never composites; left on at rest | Remove it, or scope it to the element and the animation | judgement |
| PRF-21 | No state per frame | `setState` inside `requestAnimationFrame`, `pointermove`, `scroll` or a drag handler | Write to `ref.current.style` or a motion value | machine |
| PRF-22 | No inherited variable per frame | `style.setProperty("--…")` in a per-frame handler on an element with descendants | Set `transform` on the element | machine |
| PRF-23 | Scroll listeners | A `scroll` listener used for a reveal; one that is not passive or not coalesced through `requestAnimationFrame`; scroll-linked motion below `motion` 6 | ScrollTrigger on a GSAP page; otherwise an observer or `whileInView` for reveals and `animation-timeline` or `motion` scroll values for scrubbed motion | machine |
| PRF-24 | Read and write batching | A layout read after a style write inside a loop or a move handler | Reads first, then writes | judgement |
| PRF-25 | Frame rate | A recording on a mid-range phone holds 60 fps (16.7 ms a frame, 8 ms at 120 Hz); below 50 fails | Simplify the effect | machine |
| PRF-26 | Motion on a busy page | An entrance, tab indicator or page transition driven by a frame loop or a layout animation while the page loads, with no CSS start state to fall back on (the GSAP hero timeline starts only once its script runs, from a CSS start state whose keyframes finish the entrance when it is late); Motion's `x` / `y` shorthands on a version before 14.2 | CSS or the Web Animations API; the full `transform` string; a CSS start state under the timeline | judgement |
| PRF-27 | Nothing runs unseen | Loops, canvases and video keep running off screen or in a hidden tab; a WebGL context still held more than 1.5 s after its canvas left the screen; a loop running over 5 s with no pause control; listeners, timers and observers that survive unmount | Pause; free the context; add the control; clean up | machine |
| PRF-28 | WebGL contexts | Any context the direction did not pick, below `motion` 8, on a `product`, `service` or `place` page, or more than one canvas, without a brief that asks; any in the kit; live above 4 fails; created over one scroll warn above 12, fail above 24 | Remove the effect; bake stills; free contexts | machine |
| PRF-29 | Canvas resolution | More than 1 sample per CSS pixel; no step down to 0.75 once a raymarched frame passes about 0.48 megapixels or a layered scene 1 megapixel; a canvas over 1.5 megapixels; pixel ratio over 2, or over 1.5 on a large animating shader; an effect not drawn 20 to 25px beyond its box and clipped | Cap the ratio; lower the sample density to 0.75 | machine |
| PRF-30 | Canvas rate | Ambient noise, particles or ray marching above 30 fps or at full resolution; a dithered object above 20 fps; a cell effect above 12 steps a second; `getImageData` in a loop; a frame over 21 to 24 ms with no step down | Halve resolution, step the clock, precompute | machine |
| PRF-31 | Every visual renders | With WebGL off, with reduced motion and before the first frame, every canvas shows a poster or still; a product render shows its still at 700px wide or less and on a coarse pointer; no blank frame at any width | Add the fallback | machine |
| PRF-32 | Modules mounted | A loaded effect, object or component module that never mounts: 1 or 2 warn, 3 or more fail | Import only what the page mounts | machine |
| PRF-33 | Handler rates | Search input debounced at 300 ms; non-visual scroll and resize handlers throttled at 100 ms; no `touchmove` with `preventDefault()` | Add the debounce or throttle; `overscroll-behavior` | judgement |
| PRF-34 | Third-party code | Any third-party script in the product; elsewhere a synchronous script in the head, or a host nobody can explain | Remove, or `async` / `defer` after first paint | machine |
| PRF-35 | Video | A decorative loop below `motion` 8 or off a tech kind without a brief that asks; autoplay without `muted`, `playsinline` and a poster; an audio track in a decorative loop; no pause control; content video without `controls`, captions or `preload="none"` | Remove the loop or add what is missing | machine |
| PRF-36 | Scrub encodes | A scrubbed film below `motion` 8 or from clips the customer did not supply; no still for phones, reduced motion and no script; desktop not at CRF about 20 and GOP 8 at native resolution; a phone film (only when asked) not 720 wide, GOP 4, CRF 23 in its own file; clips not seekable (blob); a clip fetched outside 1.6 viewport heights | Add the stills; re-encode; load as blobs; if a phone still stutters, GOP 2 or 1, and CRF 24 to 26 or 600 high for cellular weight | machine |
| PRF-37 | 3D asset weight | A real-time model near 2 MB compressed with a poster; under 90 parts for a raymarched render | Compress; simplify | machine |
| PRF-38 | Long lists and waits (product UI) | `content-visibility` from about 50 rows; virtualised or paginated from 100; never 1,000 rendered rows; an operation over 1 s shows a skeleton of the final size, not a blocking spinner | Virtualise or paginate, and say which; add the skeleton | machine |
| PRF-39 | Document basics | `lang`, a character set, the viewport line, exactly one `<title>`, one meta description | Add them | machine |
| PRF-40 | Title and description | The title follows "Name: what it is, for whom or where"; the description is one sentence in different words; both hold only brief facts | Rewrite | judgement |
| PRF-41 | Share tags | `og:title`, `og:description`, `og:type`, `og:image` at 1200 by 630 and `twitter:card` `summary_large_image`; `twitter:card` alone fails | Add them; make the image from the hero | machine |
| PRF-42 | Icons | A favicon (32 by 32 or SVG) and a 180 by 180 touch icon as image files; made from the supplied logo or a declared monogram; legible at 16 by 16 | Ask for the logo; add the files | judgement |
| PRF-43 | Theme colour | `theme-color` equals the colour at the top of the page; one value and a `color-scheme` naming the one theme; a pair per scheme and `light dark` only on a page asked to ship both themes | Set it from the `background` token; remove the unused pair | machine |
| PRF-44 | Canonical and indexing | `canonical` present only with the real domain; `noindex` on campaign, time-bound and draft pages | Remove the invented address; set the directive | judgement |
| PRF-45 | Structured data | Every value appears on the page and in the brief; no rating, review, price or address invented; nothing internal in markup or comments | Delete what the page does not show | judgement |
| PRF-46 | The 404 | A not-found page exists in the framework's place, says what happened, links home, in the page's tokens and voice | Add it | judgement |
| PRF-47 | Legal links | Privacy and terms links in the footer, to real pages or declared placeholders; no generated legal text presented as final | Add the row; declare placeholders | machine |
| PRF-48 | Decorative particles | Any particle layer without a scrubbed film at `motion` 8 to 10 behind it; more than 20 drifting elements; a layer created under reduced motion or on a coarse pointer | Remove it; cut the count; gate the layer | machine |
| PRF-49 | Honest verification | The report says, per claim, measured or read from code, on what device, and what was not run | Rewrite the report | judgement |
| PRF-50 | GSAP is loaded with care | An animation library beside GSAP and Motion; a GSAP plugin imported and never used; `gsap.registerPlugin` inside a component body; a tween, timeline or ScrollTrigger created outside `useGSAP` or a context, or not reverted on unmount; a handler-created tween not wrapped in `contextSafe`; `gsap` or `ScrollTrigger` called during server rendering | GSAP and Motion only; import only what is used; register once; create inside `useGSAP`; revert in cleanup | machine |
| PRF-51 | ScrollTrigger is used within its costs | `markers` in the shipped page; a ScrollTrigger on a child tween inside a timeline; `scrub` and `toggleActions` on one trigger; the pinned element itself animated; more than one pinned chapter, or any below `motion` 8; `ScrollTrigger.refresh()` in a resize handler; triggers created out of page order with no `refreshPriority`; a trigger and a tween per card for reveals | Remove markers; move the trigger to the timeline; one mode; animate children; refresh after layout changes only; one `ScrollTrigger.batch()` for reveals | machine |
| PRF-52 | The smoother, the pin and the scrub hold the budgets | Recorded on a mid-range laptop and with a 4x CPU slowdown while scrolling through the chapter: frames over 16.7 ms; INP over 200 ms for a click made mid-scroll; CLS over 0.1, a reload at mid-page included; on a type-led hero, LCP over 2.5 s; the smoother running on touch or below 768; a `backdrop-filter`, `background-attachment: fixed` or large blur inside the smoothed content; layout read or written in an `onUpdate`; a numeric `scrub` under the smoother | Cut the per-frame work to transforms; move the effect out of the content; gate the smoother; read layout on refresh; `scrub: true`; shorten the hold | machine |

## Other approaches

Where a line follows a row of the house register, the row is named in brackets. The lines without one were settled in this module.

- **What may be animated.** House (M14): always `transform` and `opacity`; bounded: colour, `clip-path`, a `box-shadow` step, a blur of 8px or less during an entrance; never width, height, top, left, `transition: all` or `backdrop-filter`; height opens through grid rows. Other approaches: transform and opacity only, right at `motion` 1 to 3; a wider set (filters, masks, shadows), fair when the brief asks or at `motion` 8 to 10, small and measured; any blur under 20px, though 20px is where blur fails and not an allowance; an accordion that animates a measured height, which stands only where a project's own component already does so.
- **`will-change` timing.** House: after a stutter or shift is observed, scoped, named, removed at rest. Another approach: set `will-change: transform` on every element that will animate, right only for a known expensive paint (a large blurred element) measured on the target device.
- **`font-display`.** House (T3): `swap` with a metric-matched fallback. Another approach: `optional`, right for a decorative face, or where no fallback can be matched and a late swap would shift the first screen.
- **Where fonts come from.** House (T3): self-hosted, by the floor. Another approach: a `<link>` to a font host with `preconnect`, right only in an existing project that already loads fonts that way and has not asked to change.
- **How many canvases, at what pixel ratio.** House (D6, E7, E1): one canvas, the Three.js scene every new page carries, at a pixel ratio of 2 at most, drawn only when something changes, and loaded after the first paint, near the screen and only where it runs ([Three.js](threejs.md#performance)). Another approach: up to four live contexts, which is the ceiling for a brief that asks for several, never a default. A ratio of 1.5 (1.75 at most in a runtime) is the step-down for a large animating shader, and 1 for a ground redrawn on input.
- **Web-vitals thresholds.** House (house numbers, page weight): LCP 2.5 s, INP 200 ms, CLS 0.1 are field targets. Another approach: looser LCP lines (4.5 s warn, 8 s fail), right only for a CPU-rendered lab run. Never quote the lab lines as field performance.
- **Scroll handlers.** House (M4, X1, G3): on a GSAP page, reveals and scroll-linked motion by ScrollTrigger; elsewhere reveals by `IntersectionObserver` and scroll-linked motion by CSS `animation-timeline` or `motion` scroll values, from `motion` 6; a hand-written listener, passive and coalesced through `requestAnimationFrame`, only where none of them is available. Other approaches: no scroll listeners at all; or every scroll handler throttled at 100 ms, which is right for non-visual work only.
- **Scrub smoothing.** House (X1, X3, M6): scrubbed motion maps scroll to progress linearly; where ScrollSmoother runs, the smoothing is the smoother's and the scrub is `true`. Another approach: a numeric scrub that trails the scrollbar to reduce work during a scroll, right on a page that scrolls natively, and tested on a low-end device.
- **Smooth scrolling and its cost.** House (X3): ScrollSmoother on a wheel or trackpad at 768 and wider, native scrolling on touch, below 768 and under reduced motion, within the budgets above. Another approach: native scrolling everywhere, right at `motion` 7 or less, in `read` and `operate` modes, on a plain page, and wherever a measured page cannot hold its frame rate or its INP with the smoother running.
- **Loaders and skeletons.** House (M3): a marketing page has no loader, gate or intro; skeletons are for async content inside product UI and for a pending form. Another approach: a first-screen skeleton, right only when the brief makes the page a live data view.
- **An animation library on a quiet page.** House (B1, D5): CSS for plain state, then GSAP and Motion on every new page, each for its work. Another approach: no animation library at all, right at `motion` 3 or less or wherever every transition is CSS.
- **Which engine.** House (B1, D5, G2, G3): GSAP for the hero timeline, reveals, scrubbed and pinned sequences, smooth scrolling, split text, morphing, stroke drawing and FLIP, and Motion for component state, both on every new page. Its cost rules (plugins, registration, cleanup, ScrollTrigger, the smoother) apply in full, beside the house's. Other approaches: one engine a page, GSAP by default, an earlier house default; `motion` by default and GSAP only where the direction needs one of those, an earlier house position; right in product UI, in component work and in a project already built on `motion`.
- **Reveals on a GSAP page.** House (M4, G3): one `ScrollTrigger.batch()`, once, so the page keeps one mechanism. Another approach: `IntersectionObserver` whatever the engine, since a trigger is re-measured on every refresh and a one-time observer is not; right on a `motion` page or with no library.
- **Lazy-loading components.** House: split what carries a heavy dependency; leave static sections alone. Another approach: lazy-load every component outside the hero by dynamic import, right in an application with routes.
- **Critical CSS.** House: one early stylesheet under 120 KiB. Another approach: inline the critical CSS and load the rest asynchronously, right when the stylesheet is over the line and cannot be cut.
- **When to virtualise.** House: `content-visibility` from about 50, virtualise or paginate from 100, never 1,000 rendered rows. Other approaches: virtualise from 50 items, from 100, from 1,000 (where scrolling is known to stutter) or only from 10,000.
- **Barrel imports.** House: follow the project's bundler; import from a deep path only where a measured bundle shows the barrel is not tree-shaken. In the kit, icons come by name from the kit's own module. Another approach: never import from a barrel, as a blanket rule.
- **Memoisation.** House: compiler first, manual memoisation for measured hotspots (settled in [Web stack](stack-web.md)). Another approach: `memo`, `useMemo` and `useCallback` for any expensive work as the first answer.
- **Image weight.** House (house numbers, page weight): 400 KiB for the hero and 250 for every other image are the per-image limits. Another approach: warn at 350 KiB and fail at 700 for the largest single image. Here those lines are the backstop of a measuring run that cannot tell the hero from the rest, so a hero between 350 and 400 trips the warning and is accepted.
- **Pausing off screen.** House (M12): stop drawing off screen and in a hidden tab, keep the clock, never visibly restart. Another approach: read "pause off-screen rendering" as pausing the timeline too; here it means the drawing only.
- **A favicon with no logo.** House (I2, and the rights floor): ask; meanwhile a declared monogram of the initial, never a drawn symbol. Another approach: draw a mark or an initial without asking.
- **Theme colour.** House (C7, C8): one theme a page, so one `theme-color`, the colour at the top of the page, and a `color-scheme` naming that theme. Another approach: a pair, one per scheme, with `color-scheme: light dark`, right only for a page asked to ship both themes. A brand-coloured browser bar is right only when the header itself is that colour.
- **Legal pages.** House: links in the footer to the customer's pages, or declared placeholders. Another approach: privacy and terms pages built as routes, which a single page does not have.
- **A pending canonical.** House (N5): leave the tag out and list it in the report, so nothing internal ships in the markup. Another approach: keep the tag as a comment until the domain is known.
- **Service workers.** House: product UI and installable apps only. Another approach: a service worker for caching and offline use on any page.
