# The kit

> Read this when the page is being written inside the product, against the pinned kit `kit-1`. It maps the stack-neutral rules of every other module onto the kit's fixed surface and says what the kit switches off. In any other project read [Web stack](stack-web.md) instead. The kit's surface is provisional until the kit is built.

## Essentials

- **One section, one component.** A page is an ordered list of sections. Each is one default-exported React component in TSX that receives `content` and `slots`. You never choose a file path; the orchestrator derives it.
- **The kit's imports, nothing else:** `react`, `@kit/ui/*`, `@kit/icons`, `@kit/media`, `@kit/utils`, and one motion engine, `@kit/gsap` (the default) or `@kit/motion`. No other package, no relative import, no URL, no network call, no script tag. An import outside the list fails the build.
- **Words live in content.** Every string a visitor reads, every link and every list is a field of that section's content and is rendered from it, so the user can edit it without touching code. No copy literals in JSX.
- **Images live in slots.** An image is placed by handing `slots.<name>` to a kit media component. No image address appears in source or content.
- **Colour is a token.** Use the fourteen semantic tokens through their utilities (`bg-background`, `text-muted-foreground`, `border-border`, `ring-ring`). No hex, no arbitrary colour value, no Tailwind palette colour such as `bg-blue-500`.
- **The theme is not yours to write.** Tokens, fonts, radius, density and motion level come from the chosen direction. Ask for a change with a `pg-tokens` block; it applies only if it passes the contrast check.
- **Both motion engines, each with its work (HOUSE.md D5).** CSS first, for plain state. `@kit/gsap` for the hero timeline, scroll reveals, the scrubbed effect, the pinned chapter, split text, morphing and Flip; `@kit/motion` for component state and interaction (press and lift, sheets and disclosure with their exits, tabs, swaps, the bento's tiles, drag). The direction records the split; no element is moved by both. GSAP runs inside `useGSAP` with a scope, or in a handler wrapped in its `contextSafe`; the page sits inside `MotionConfig reducedMotion="user"`.
- **Smooth scrolling is the page shell's.** On a `@kit/gsap` page at motion 8 or more the shell wraps the sections in ScrollSmoother's wrapper, keeps the `nav` section outside it, and creates the smoother before any section's ScrollTrigger, for a wheel or trackpad at 768 and wider with no reduced-motion preference. A section never creates one; on such a page no section relies on `position: fixed` or `position: sticky`, and pins are ScrollTrigger's.
- **Icons by name** from `@kit/icons`, one weight. A name that does not exist is an error.

## The section contract

```tsx
import { useRef } from "react";
import { Button } from "@kit/ui/button";
import { Image } from "@kit/media";
import { gsap, useGSAP, SplitText } from "@kit/gsap";

const HOLD_MS = 1000; // the start state's wait in this section's pg-css block; after it the keyframes own the entrance

export default function Hero({ content, slots }: SectionProps) {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          if (!title.current || performance.now() > HOLD_MS) return; // late: the keyframes have it, and never a second entrance
          gsap.set("[data-enter]", { animation: "none" });           // the timeline takes over from the CSS start state
          SplitText.create(title.current, {
            type: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap
                .timeline({ defaults: { ease: "power4.out", duration: 0.5 } })
                .addLabel("lede", 0.08)
                .addLabel("action", 0.16)
                .addLabel("visual", 0.24)
                .from(self.lines, { autoAlpha: 0, y: 12, stagger: 0.04 }, 0)
                .from("[data-enter='lede']", { autoAlpha: 0, y: 8 }, "lede")
                .from("[data-enter='action']", { autoAlpha: 0, y: 6 }, "action")
                .from("[data-enter='visual']", { scale: 0.98 }, "visual"),
          });
        },
        root, // selectors resolve inside this section only
      );
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="pg-hero bg-background text-foreground">
      <div className="mx-auto grid min-h-svh max-w-360 items-center gap-6 px-6 py-16 sm:px-8 lg:grid-cols-12 xl:px-20">
        <div className="lg:col-span-5">
          <h1 ref={title} data-enter="title" className="text-4xl font-medium tracking-tight lg:text-7xl">{content.headline}</h1>
          <p data-enter="lede" className="mt-4 max-w-xl text-lg text-muted-foreground lg:text-xl">{content.lede}</p>
          <div data-enter="action" className="mt-8">
            <Button asChild>
              <a href={content.primary.href}>{content.primary.label}</a>
            </Button>
          </div>
        </div>
        <div data-enter="visual" className="lg:col-span-7">
          <Image slot={slots.product} />
        </div>
      </div>
    </section>
  );
}
```

```css
/* pg-css: the hero's start state. .js is set by the page shell before first paint; with no script nothing here applies */
@media (prefers-reduced-motion: no-preference) {
  .js .pg-hero [data-enter]          { animation: pg-hero-enter 500ms cubic-bezier(0.22, 1, 0.36, 1) 1s both; }
  .js .pg-hero [data-enter="lede"]   { animation-delay: 1.08s; }
  .js .pg-hero [data-enter="action"] { animation-delay: 1.16s; }
  .js .pg-hero [data-enter="visual"] { animation-name: pg-hero-settle; animation-delay: 1.24s; }
}
@keyframes pg-hero-enter  { from { opacity: 0; translate: 0 12px; } }
@keyframes pg-hero-settle { from { scale: 0.98; } }
```

- The component is pure: no data fetching, no timers that outlive it, no global listeners left attached.
- The hero entrance is one timeline from a CSS start state, as here: if the timeline never starts, the keyframes play the entrance themselves a second late, and under reduced motion nothing moves. The split headline is not balanced, since balance fights a split by line ([The default page](motion-gsap.md#the-default-page)).
- A list in the design is an array in content, mapped in JSX. A section that needs six cards has six entries, never six copies of markup.
- Anything decorative that is not content (a rule, a drawn shape) is drawn in code and hidden from assistive technology.

## The kit's surface

| Import | Provides |
|---|---|
| `@kit/ui/*` | `Button`, `Badge`, `Card`, `Accordion`, `Tabs`, `Sheet`, `Switch`, `Input`, `Avatar`, `Separator` |
| `@kit/media` | `Image` (a slot), `BrowserFrame`, `PhoneFrame` |
| `@kit/gsap` | The default engine. `gsap`, `useGSAP`, and six plugins a section may import: `ScrollTrigger`, `SplitText`, `Flip`, `DrawSVGPlugin`, `MorphSVGPlugin`, `CustomEase`. The kit loads and registers a plugin when a section imports it, so a page carries only the ones it uses. `ScrollSmoother` is in the kit too, created by the page shell and never by a section. No other GSAP plugin is in `kit-1` (Draggable, InertiaPlugin, Observer, MotionPathPlugin, ScrambleTextPlugin and ScrollToPlugin are for a project used directly). Also `Reveal`, `Stagger` and `CountUp` with the same props as in `@kit/motion`, `Reveal` built on `ScrollTrigger.batch()`, so a page on this engine needs nothing from the other |
| `@kit/motion` | `Reveal`, `Stagger`, `CountUp`, and the `motion` component for anything they do not cover. For a page that needs none of GSAP's work |
| `@kit/icons` | `Icon`, by name |
| `@kit/utils` | `cn` |

Build what the kit lacks from plain elements and Tailwind utilities. Do not imitate a missing component by importing it from elsewhere.

## What other modules say, in kit terms

| Other modules say | In the kit |
|---|---|
| Tailwind v4 theme variables | Already generated into `theme.css`. Use the utilities; never write `@theme` yourself |
| `import { motion } from "motion/react"` | `import { motion } from "@kit/motion"` |
| `import gsap from "gsap"`, `import { useGSAP } from "@gsap/react"`, a plugin import | `import { gsap, useGSAP, ScrollTrigger } from "@kit/gsap"` |
| `gsap.registerPlugin(...)` | Nothing: the kit registers a plugin when it is imported. Never register one in a section |
| The `motion` dial | The theme's motion level: `none` (dial 1 to 3: state feedback only), `subtle` (4 to 7), `expressive` (8 to 10, so the default 9). `Reveal` and `Stagger` read it, and they honour reduced motion |
| ScrollSmoother, `#smooth-wrapper` and `#smooth-content` | The page shell's: on a `@kit/gsap` page at motion 8 or more it wraps the sections, keeps the `nav` section outside the wrapper, creates the smoother before any section runs and routes in-page anchors through it ([ScrollSmoother](motion-gsap.md#scrollsmoother)). A section never imports it |
| The `js` class a CSS start state waits on | Set by the page shell before first paint. A section never adds a script |
| Lenis | Not in `kit-1`: a page on `@kit/motion` scrolls natively |
| Keyframes or an effect utilities cannot express | A `pg-css` block, which replaces `custom.css` and is linted. Keep it to keyframes and effects |
| The fixed icon set | `@kit/icons` |
| A named image slot | A slot of kind `gradient`, `hero_background` or `icon` can be filled from Devault's library; any slot can take an upload. A `concept_screen` is a stand-in shown in the Studio only |
| A device or browser frame around a product image | `BrowserFrame` or `PhoneFrame` around an `Image` slot. Never a drawn fake interface presented as the product |
| Font families | Chosen in the direction from the kit's open-licensed catalogue. A section uses `font-sans`, `font-display` or `font-mono` and never names a family |

## Switched off in the kit

| Subject | Why | Where it lives |
|---|---|---|
| A smoother made by a section; Lenis, Locomotive or `scrollerProxy` | Smooth scrolling is the shell's ScrollSmoother on a `@kit/gsap` page, and a `@kit/motion` page scrolls natively | [Scroll and 3D](scroll-3d.md#smooth-scrolling-snapping-and-scroll-jacking) |
| Capturing the wheel or the touch (a `preventDefault` on `wheel` or `touchmove`, an Observer of type `wheel`); page-wide snapping the direction did not name | Nothing may trap scrolling; the pinned chapter is driven by the scroll and never holds it back | [Scroll and 3D](scroll-3d.md#smooth-scrolling-snapping-and-scroll-jacking) |
| WebGL, shaders, Three.js, scroll-scrubbed video | No such dependency in the kit, so D6's scene does not apply inside the product until the kit has Three.js; a scrubbed film needs supplied video | [Scroll and 3D](scroll-3d.md), [Three.js](threejs.md) |
| Fetching photographs, icons or fonts from the network | Images come from slots, fonts from the catalogue | [Imagery](imagery.md) |
| Reconstructing an existing page | Only for a site the customer owns, and not offered in the product yet | [Reading references](reference-analysis.md) |
| Outside scripts, gates run by script, hooks and installers | The product runs its own validators and review loop | [Checks](checks.md) |

## Writing to the product

Inside a run the answer is a series of tagged blocks, defined by the system prompt and not repeated here: `pg-section`, `pg-content`, `pg-content-patch`, `pg-edit`, `pg-remove`, `pg-order`, `pg-tokens`, `pg-css`, `pg-placeholders`, `pg-findings`, `pg-summary`. Text outside a block is ignored. Everything invented is declared in `pg-placeholders`.

## Checks

| Id | What to verify | How to tell | Fix | Kind |
|---|---|---|---|---|
| KIT-01 | Only the kit's imports | Any specifier in an `import` other than `react`, `@kit/ui/*`, `@kit/motion`, `@kit/gsap`, `@kit/icons`, `@kit/media`, `@kit/utils` | Rebuild with kit parts or plain elements | machine |
| KIT-02 | No copy in JSX | A string literal a visitor would read | Move it to content | machine |
| KIT-03 | No image address | `src=`, `url(` or an address in content | Use a slot | machine |
| KIT-04 | Colour only by token | A hex value, `rgb(`, `oklch(`, an arbitrary colour class or a palette class in a section | Use the semantic utility | machine |
| KIT-05 | Icons exist | A name `@kit/icons` does not have | Nearest valid name | machine |
| KIT-06 | One motion engine | An animation import other than `@kit/gsap` or `@kit/motion`; both in one page; an engine other than the one the direction records (`@kit/gsap` unless it records the other) | Rewrite on the page's engine, or in CSS | machine |
| KIT-07 | Lists come from content | Repeated markup with differing literals | Map an array | judgement |
| KIT-08 | GSAP is scoped and cleaned up | A `gsap.` or `ScrollTrigger.` call that is neither inside `useGSAP` nor inside a handler wrapped in its `contextSafe`; a `useGSAP` with no scope; a plugin registered in a section; a plugin the kit does not ship; `ScrollSmoother` imported or created in a section; `position: fixed` or `position: sticky` in a section of a smoothed page | Move it inside `useGSAP` with a scope ref, or wrap the handler; drop the registration; leave the smoother to the shell; pin with ScrollTrigger | machine |
