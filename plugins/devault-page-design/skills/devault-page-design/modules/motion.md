# Motion

> Decides whether anything on a page moves and, if so, how much, where, how fast and on which curve: the purpose test and the frequency gate, the motion budget set by the `motion` dial, the hero entrance, scroll reveals and their limits, the signature moment, choreography and stagger, easing, durations, distance, exits, springs, interruptibility, loops, reduced motion, what is safe to animate, the vocabulary, and how motion is reviewed. Read the Essentials before building any page. Read the rest for every marketing page (the default dial, 9, carries far more than state feedback), and whenever motion is being added, removed or reviewed. It leaves working code to [Motion recipes](motion-recipes.md) and, on a GSAP page, to [GSAP](motion-gsap.md), GSAP being the default scripted engine; hover, press and gestures to [Interaction](interaction.md); pinning, parallax, smooth scrolling, scrubbed film and WebGL to [Scroll and 3D](scroll-3d.md); and film to [Film](video.md). It also holds the motion scale and the rules for polishing a transition. Every value is a house number unless it is marked as another approach.

## Contents

- [Essentials](#essentials)
- [Whether to animate](#whether-to-animate)
- [The motion budget](#the-motion-budget)
- [The hero entrance](#the-hero-entrance)
- [Scroll reveals and scroll limits](#scroll-reveals-and-scroll-limits)
- [The signature moment](#the-signature-moment)
- [Choreography and stagger](#choreography-and-stagger)
- [Easing](#easing)
- [Durations](#durations)
- [Distance, scale and blur](#distance-scale-and-blur)
- [Exits](#exits)
- [Springs and overshoot](#springs-and-overshoot)
- [Interruptibility](#interruptibility)
- [Loops, ambient motion and autoplay](#loops-ambient-motion-and-autoplay)
- [Reduced motion](#reduced-motion)
- [What may animate](#what-may-animate)
- [Tools](#tools)
- [Tokens and cohesion](#tokens-and-cohesion)
- [Lessons carried over from film](#lessons-carried-over-from-film)
- [Vocabulary](#vocabulary)
- [How motion is reviewed](#how-motion-is-reviewed)
- [For product UI](#for-product-ui)
- [Checks](#checks) · [Other approaches](#other-approaches) · [Catalogues](#catalogues)

## Essentials

1. **Decide whether it moves first:** name its purpose in a word (feedback, spatial consistency, state, bridging, explanation, rare delight); no word, no animation.
2. **Frequency gate:** what repeats (nav, tabs, switches, disclosure) takes 200ms or less, unstaggered; nothing keyboard-triggered animates.
3. **Budget by the `motion` dial,** 9 by default on marketing pages. 1 to 3: feedback only. 4 to 5: add the hero entrance and a signature moment. 6 to 7: add one reveal family (three sections at most) and one scrubbed effect. 8 to 10, all on: a pinned scroll-driven chapter (the scrub, usually the moment), two parallax layers, smooth scrolling, the loop (Devault's animated gradient, D3); tech kinds add one effect family (HOUSE.md E1). One of each kind; below 8, three kinds beyond feedback at most.
4. **Whole without motion:** visible at rest with script off, under reduced motion and on a phone; a hidden start state only in a keyframe's `from`, `@starting-style` or a class the script sets.
5. **Hero entrance,** once: h1, sub-line, action, visual. At 8 to 10 the h1's words rise from padded line masks over 1.1s, the rest about 1s each, 2.2s at most; below, 500ms each, 80ms apart, 1.1s at most. GSAP with SplitText, else CSS. No loader, replay or typed headline.
6. **Scroll:** one reveal recipe, once, a fifth in view, on a group, never per card, on the action or a form: 24 to 32px over 0.7 to 0.9s at 8 to 10, else 12px over 500ms; opacity only. One `linear` scrubbed effect, never on body text. One pinned chapter, three screens at most, compact to fit 680px, equal bands, no snap. Smoothing for wheel and trackpad. Native below 768, unpinned below 1024, off under reduced motion; anchors, keys and find always work.
7. **Signature moment,** expected from 4, required from 8: the product's or brand's material itself moving, never only a fade or a card swap, in its own section, with a still for phones and reduced motion.
8. **Three curves:** `ease-out` cubic-bezier(0.22, 1, 0.36, 1) to enter, open, respond and exit; `ease-in-out` cubic-bezier(0.77, 0, 0.175, 1) for travel; `linear` for loops, progress and scroll; never the `ease`, `ease-in` or `ease-in-out` keywords.
9. **Durations by kind:** press 100ms; hover and colour 150; menu, tooltip, switch and disclosure 200; dialog, sheet and layout 300; entrance and reveal 500 (longer at 8 to 10); one focal moment 700.
10. **Exits:** 60 to 70% of the enter time, same curve, half the distance, back the way they came, never delayed; symmetric pairs keep one duration.
11. **Stagger** 40ms between like items, six at most, 300ms in all; 80ms between hero blocks. Rise 12px (reveals: item 6), scale 0.96 or more, an optional 4px blur; never `scale(0)`.
12. **No overshoot.** Timing curves; springs only for drag release and interruptible layout, bounce 0; 0.1 to 0.3 only in one moment of a declared playful direction.
13. **Stay interruptible:** transitions for state, keyframes for run-once sequences; never block input.
14. **Animate `transform` and `opacity`.** Bounded: colour, `clip-path`, a `box-shadow` step, blur of 8px or less during an entrance. Never width, height, top, left, `transition: all` or `backdrop-filter`.
15. **Hover and press:** one hover signal per element, inside `(hover: hover)`; press 0.97 in 100ms ([Interaction](interaction.md)).
16. **Loops:** one a page, 8s or longer, paused off screen, with a pause button: Devault's animated gradient (D3), else from 8 on a tech kind.
17. **Reduced motion:** state changes keep a fade of 150ms or less; entrances and reveals show their end state; movement, loops and autoplay stop on a still. Each recipe guards itself.
18. **Never motion alone:** every animated change leaves a colour, icon or label.
19. **By business kind:** `product`, `service` and `place` move by photographs and type; loops, counts and shaders are for tech kinds.
20. **Engines, both on every new page (D5):** CSS for plain state; GSAP for timelines, scroll, smoothing, split text, SVG and Flip ([GSAP](motion-gsap.md)); Motion for component state, presence and gestures. Never one property from two.
21. **Judge motion from frames,** slowed, in normal and reduced motion; say what could not be judged.

## Whether to animate

Most pages have too much motion, not too little, and the static answer is usually the right one. Decoration without a purpose is debt: it must be loaded, guarded, reviewed and sat through on every visit. So the burden of proof sits with the animation. It stays only if it passes the four questions below, and an answer of "this should not animate" is a result, not a dodge. Do not animate a static area merely because it exists.

### The four questions, in order

1. **Frequency.** How often will one visitor meet it? See the table.
2. **Purpose.** Name it in one word from the list below. If it cannot be named, do not build it. "It looks good" on something met often is a reason to stop.
3. **Speed.** It must work inside the duration for its kind ([Durations](#durations)). A moment that only works slow and showy fails.
4. **Function.** Decoration on dense, functional content hinders. Anything the visitor is reading or acting on (a price, a table, a chart, a form) does not move for style. A decorative pointer effect can live on a marketing surface; on a graph of someone's money, no animation is better.

### Frequency

| Met by one visitor | On a page | Decision |
|---|---|---|
| 100 times a day or more, or triggered from the keyboard | Keyboard shortcuts, a command palette, focus jumps, arrow-key navigation, core navigation and tab switches inside an app | No animation, ever. At that frequency any duration reads as delay, and motion makes the action feel disconnected from the key |
| Tens of times a day, or repeatedly in one visit | Hover, the nav and its menu, tabs, a billing switch, FAQ disclosure, list rows, row selection | Instant, or a transition of 150ms or less on opacity or background colour; never above 200ms; never a stagger |
| Occasionally | A dialog, a sheet, a menu opened once, a form's result | The standard durations |
| Once a visit, or the first time | The hero entrance, the signature moment, a success state, an empty state, onboarding | Where longer durations and delight are allowed |

- Keyboard-triggered is a disqualifier, not a judgement call. A launcher used hundreds of times a day with no open or close animation is the model.
- An entrance is for content the visitor asked for and is waiting on. A list that is scrolled past all day should simply be there.
- Icons: animate infrequent state swaps (play to pause, like to liked, copy to copied), toolbar icons that appear on selection, and loading and success marks. Do not animate actions revealed by a row hover, tab and navigation icon swaps, or decorative and always-visible icons.
- A number that updates often stays quiet. A count-up is for one supplied figure, once ([Count-up](#count-up)).
- A change that should read as the system's own event (a status flips, a row arrives) may switch in a single frame. A step reads as state; an eased move reads as animation.

### Purpose

| Word | The job | On a page |
|---|---|---|
| Feedback | Confirms the interface heard the visitor | A press scale, a hold-to-confirm fill, a field's focus state |
| Spatial consistency | Shows where something came from or went | A menu growing from its trigger; a sheet leaving by the edge it entered |
| State indication | Makes a change of state legible | An accordion opening, a billing switch, a label that turns to "Copied" |
| Preventing a jarring change | Bridges content that would otherwise teleport | A panel swap, an item leaving a list while its neighbours close the gap |
| Explanation | Demonstrates how something works. Marketing and onboarding only | The product stand-in doing its job |
| Delight | Allowed only at the rare, first-time tier | A success state; the signature moment |

- The same test in other words: every animation shows a cause and its effect; ask what would be lost if the change were instant, and if nothing, cut it.
- When the visitor caused it (they opened, expanded or confirmed something), motion earns its place by showing the result. When nobody caused it, it is rare and chosen, there only to pull the eye.
- Two more jobs fold into the last two rows: pointing the eye at a moment that matters, and carrying the direction's visual world.
- Explaining motion in practice: hover shifts a colour or a surface quickly; a press shrinks the element slightly; a menu fades in and lifts a few pixels from its origin; a number that changed travels to its new value.

### Two ways to fail

1. **Moving something that should have stayed still.** The more costly mistake; a gate that sometimes ends with no code written is doing its job.
2. **Moving the right thing, built wrongly:** an `ease-in` entrance, `scale(0)`, keyframes on something triggered rapidly, a duration that makes a menu feel sluggish.

Never offer motion as a menu of options. Make the call, give the reason in one line, build it. Where feel cannot be settled from code (a cross-fade, a spring's bounce, the balance of opacity and height in an entering list), say so and name the check, instead of guessing a value.

### Motion is never the only cue

Every animated change of state also leaves a static cue: a colour, an icon or a label. A visitor who looked away, uses reduced motion or reads a screenshot must still see what changed.

### Where motion is missing

The additive pass is a filter as much as a finder: expect to reject most candidates, and report four at most from an audit (five to seven for a whole product), each grounded in a seam that was seen.

| Seam | Sign | The fix |
|---|---|---|
| Feedback gap | A pressable element with no `:active` state | Press scale 0.97 in 100ms (other approaches use 0.95 to 0.98 over 160ms, or 0.97 to 0.98). A destructive action confirmed by a plain click may take hold-to-confirm: an overlay clipped with `clip-path: inset(0 100% 0 0)` that fills over 2s `linear` while held and snaps back in 200ms `ease-out` on release |
| Teleporting state | Conditional content, swapped views, sections that snap open | Fade and scale from 0.95 to 0.97 with opacity 0, `ease-out`, never `scale(0)`, `@starting-style` for entry without script. An accordion opens its height (through grid rows) with opacity. Items added to or removed from a list that is not high-frequency enter and exit by transitions, not keyframes |
| Missing spatial story | A panel, popover or menu with no visible link to its trigger | Scale in with `transform-origin` at the trigger. A centred dialog is exempt |
| Group entrance | A grid or list on an occasional view that appears in one block | A brief stagger that is not perfectly even (house 40ms; 30 to 80ms is the outer range, see [Stagger](#stagger)), with the container entering once; it is ornament, so input is never held for it |
| Gesture seam | Something draggable that snaps with no physics | A spring on release (`duration: 0.5, bounce: 0.2`), dismissal by velocity above about 0.11 pixels a millisecond instead of a distance threshold, rubber-banding at the boundary ([Interaction](interaction.md)) |
| Unspent delight | A first run, empty state, success or celebration rendered flat | The one place a longer beat or a generous stagger is welcome, and the only place for bounce, inside its budget ([Springs and overshoot](#springs-and-overshoot)) |

Prefer offsets that scale with the element over fixed pixels: a percentage translate (100% on the y axis moves it by its own height) or a `clip-path: inset()` reveal.

### Where there is too much

Put every existing animation through this gate, in order, and record which branch decided it.

1. Triggered from the keyboard: delete.
2. Met 100 times a day or more (core navigation, tab switches, list rows, route changes inside an app): delete.
3. On functional data (charts, tables, numbers, dashboards): delete, unless it shows a real change of value caused by the visitor. Re-animating on every refresh or mount is decoration.
4. No nameable purpose: keep only if it is a rare, first-time moment; otherwise delete.
5. Has a purpose but is met tens of times a day (hover, toggles, list expansion): reduce.
6. Over budget (above 300ms outside a dialog, drawer, sheet or toast; or a slide or scale where a fade carries the same meaning): reduce.
7. Otherwise keep.

Marketing pages are allowed more than product UI: a motion that explains, and one hero entrance, survive the gate. A reveal on section after section still does not, since each visit replays it section by section and a fast scroller finds content held back.

To reduce is to shrink the motion that is there, not to swap in another one:

| Current motion | Smaller form |
|---|---|
| A hover that scales, lifts or grows a shadow | Colour or opacity alone, at most 150ms, on the curve already in use |
| An entrance that slides or scales on a surface met often | A 150ms opacity change and nothing more |
| UI animation over 300ms (not a dialog, drawer, sheet or toast) | 200 to 250ms, same curve |
| Stagger over 80ms an item, or over 300ms in all | 30ms an item, or fade the group as one |
| An infinite loop on a persistent element | Run once, or keep the static end state |

If reducing leaves motion too small to carry its purpose, delete it. When deleting, remove the hidden start state with the animation (or the element stays invisible), remove code that waited for it (`animationend`, `transitionend`, timers sized to a duration), and move focus at once where it used to wait. The procedure is the `remove-motion` mode in [Modes](modes.md).

## The motion budget

### Who decides

- **The brief and the direction.** The direction sets the dial and the motion character. A page shape's reveal runs only where the direction allows one; the defaults in this module apply only where the direction is silent.
- **The visitor mode.** In `persuade` and `experience`, motion can speak for the page: one focal sequence, rehearsed, beats a reveal on every section. In `operate` and `read`, motion serves feedback, state and continuity: routine transitions stay fast, nobody waits through page-load choreography, and the page scrolls natively, with no smoother and no pinned chapter (X3).
- **The business kind,** below.

### The dial

| `motion` | Kit level | What moves |
|---|---|---|
| 1 to 3 | `none` | State feedback only: hover, press, focus, menus, disclosure, form states |
| 4 to 5 | `subtle` | Add the hero entrance, and one signature moment that runs once when in view or answers a click |
| 6 to 7 | `subtle` | Add one reveal family on three sections at most, and one scrubbed effect, structural (the moment may be it). A count-up on one supplied figure. Overshoot in one moment if the direction is declared playful |
| 8 to 10 | `expressive` | Add one pinned, scroll-driven chapter (three screens at most) with parallax on two decorative layers (10% travel), smooth scrolling on wheel and trackpad, one loop with a pause control (Devault's animated gradient, D3), and on a tech kind one effect family (E1: a 3D scene, a signature light or SVG drawing), hand-set uneven stagger, and a second moment on a page of eight sections or more. The default for every marketing page |

- **Never two of one kind:** one entrance, one moment, one reveal family, one scrubbed effect, one pinned chapter, one loop. A kind is a family a visitor would describe in one phrase. At 8 to 10 every kind may appear together, one of each; below 8, never more than three kinds beyond feedback. Smooth scrolling is how the page scrolls, not a kind. Hover, press, focus and the state changes of controls are feedback and are not counted.
- **With no instruction the dial is 9** on landing, pricing and waitlist pages. So by default a marketing page carries the hero entrance, the signature moment, one reveal family, one scrubbed effect, one pinned chapter with two-layer parallax and smooth scrolling, one of each; a tech kind adds one ambient loop and its effect family (E1). The moment may be the scrubbed effect or the pinned chapter, and then it is that one thing; at 8 to 10 it is required (M5). The default yields like any other: the brief, the direction, `read` and `operate` modes, a request for a plain page, or a business kind's own limits below. At 7 or less the page scrolls natively and nothing pins.
- Inside the product the theme carries the level and the kit's `Reveal`, `Stagger` and `CountUp` read it ([Kit](kit.md)).
- Another way to read the same 1 to 10 dial is in three tiers, each with a GSAP snippet ready: 1 to 3 subtle micro-interactions, 4 to 7 standard scroll and stagger motion, 8 to 10 complex choreography with pinning, shared-element flips and split text. The house thresholds above take the place of those tiers; on a GSAP page, the default, write such snippets as [GSAP](motion-gsap.md) teaches.

Seventeen presets by category and tier, kept as a reference. Their ease names are GSAP's; CSS takes the house curves.

| Category | Subtle | Standard | Complex | House reading |
|---|---|---|---|---|
| Hover | 150 to 200ms; y -1px, opacity 0.9, displacement under 2px | 200 to 300ms; y -4, scale 1.02, shadow 0 12px 24px at 12% | 300 to 500ms, elastic, pointer pull 0.3 | Subtle stands. Lift is 2px on an inner wrapper; elastic and magnetic are overruled ([Interaction](interaction.md)) |
| Scroll reveal | 300 to 400ms; rise 12px (8 to 16); starts when the top reaches 90% of the viewport | 400 to 600ms; rise 24px; stagger 80ms; starts at 85% | Scrubbed to scroll | 12px over 500ms at motion 6 to 7; 24 to 32px over 0.7 to 0.9s at 8 to 10 |
| List stagger | 250 to 350ms; 30ms an item | 300 to 450ms; 60ms; scale from 0.92; overshoot | 400 to 700ms; 15ms a character, headlines under about 8 words | 40ms, six items, no overshoot; per-character only as the signature moment |
| Page transition | 200 to 300ms (exit capped near 250ms) | 400 to 600ms with an overlay | 500 to 800ms shared-element | One page has no routes; product UI only |
| Parallax | Travel 5 to 15%, linear, scrubbed | | | Motion 8 to 10, so on by default: two decorative layers at 10% ([Scroll and 3D](scroll-3d.md)) |
| Skeleton, loader | Skeleton loop 1200 to 1600ms; loader 800 to 1200ms, capped near 1.5s | | | Functional loops; outside the loop budget |
| Carousel, auto-rotation | Controlled by the visitor, or stopped | | | Nothing rotates by itself |

### Three layers

The simplest statement of a page's budget: it moves in three places.

1. **The hero entrance,** once, on load.
2. **One signature moment** in a section of its own.
3. **The hover and press layer** on every link, button, linked card and linked photograph, plus the swaps a click makes (a tab on a software page, a list that changes its photograph).

At the default dial (9) the reveal family, the scrubbed effect, the pinned chapter with its parallax and the ambient loop (Devault's animated gradient, D3) join them, one of each, and the page scrolls through a smoother on wheel and trackpad. Nothing else moves.

Other counts reach the same place below motion 8: no more than three kinds of motion on a page (a reveal, a hover signal and one working loop such as a marquee or a counter already make three); one or two animated elements in any view; a single authored moment rather than effects sprinkled about or the same entrance repeated on each section; one planned load sequence, or one reveal, over many small flourishes; no second entrance on load. Give the page its motion in one planned place and let the supporting states stay quiet. No motion is worth losing semantics, accessibility, speed, responsive layout or the conventions visitors count on, and a costly effect stays inside its own region.

### Beats

At high motion on a tech kind, the page's beats are its effect, its scene and its moments, and there are no more than three. The plan names every beat with the section it lives in. Two beats never share a section or sit in adjacent ones; a quiet section separates them, and the last third of the page stays quiet until the close. Grounds drawn in CSS, card grounds, diagrams, loops inside a stand-in and hovers are not beats.

### Limits at any dial

- One or two things move by themselves on any one screen. Never two self-moving things in one 900px-tall window, and never two loops in one panel.
- A stagger is 40ms an item over six items at most. Wider outer limits, for a project that already works to them: about eight children, 20 to 40ms an item on long lists, never above 100ms.
- One pinned chapter of three screens at most; a looser budget allows one or two pinned sections a page.
- Parallax only on background or decorative layers, never body copy; two layers here, three or four at most elsewhere.
- One shared-element pair per navigation (product UI).
- No elaborate loader for a wait under 300ms: the flash reads as a glitch. One shimmer loop per skeleton group.
- No overshoot on dense data.
- An exit is faster than its entrance, and navigation never waits for an animation.
- A magnetic pull, where the brief asks for one, sits on one or two focal elements a screen; by default there is none.

### By business kind

| Kind | What moves |
|---|---|
| `software`, `gaming`, `hardware` | The three layers. At motion 8 to 10 also one loop, one count, and the one effect or scene that [Scroll and 3D](scroll-3d.md) allows |
| `product`, `service` | The three layers; the moment is carried by photographs or type (pictures swapping in place, one photograph developing, a statement lighting word by word). Never a ticker, marquee, slideshow, looping image, pulsing dot, count or shader |
| `place` | A hover layer a visitor can see: an underline draws under nav words and links, a linked photograph scales to 1.03 within its frame as its card rises 2px, buttons shift and press, arrows travel 3px. One hero entrance. When the page scrolls, only the moment's section moves, and nothing else moves unprompted. An "open now" line may fill once on load |

A product render is a still by default and live only on request: one live context at most, with its pause control, and a still on a phone and under reduced motion.

### Motion character

A direction names one motion character. One press feels stronger in a severe system than in a calm one.

| Character | Multiply durations by | Reads as |
|---|---|---|
| still | none | Print. Nothing moves beyond functional state changes; inside a typed command a caret may blink for four or five beats, then stays solid, and it never blinks alone |
| severe | 0.7 to 0.75 times | Quick and certain: elements snap to their places, and nothing springs |
| brisk | 0.85 to 0.9 times | Like an instrument panel: technical, built for use |
| calm | 1.0 to 1.3 times | Anywhere from restrained to generous, on the softest `ease-out` |

- Multiply the house durations by the scale, then keep each inside the range for its kind ([Durations](#durations)).
- A still direction that skips the entrance and the reveal is correct, not unfinished. A drafted, blueprint-like direction is the model: static, with one rule or dimension line that may draw itself once a page (`scaleX` from its left end over the long duration on `ease-out`), and hover on a linked, keylined surface darkens its ground one step.
- Match motion to personality: a playful component can be livelier (inside the overshoot budget), a professional tool crisp and fast. One lively component on a crisp page is a finding.

### The motion plan

Before building anything beyond feedback, write four lines.

- **Focal moment:** the single sequence worth designing by hand, or none. It has to grow out of this product on this page; a stock fade-and-rise, a hover lift, a parallax layer or a scroll reveal does not count as a plan.
- **Continuity:** which changes of state, layout or view must be shown happening.
- **Feedback:** which controls and results must answer the visitor.
- **Budget:** which effects cost the most, and how often each one runs.

Then one line per motion with its purpose in a few words, for example "hero entrance: what it is, before what to do about it" or "hover: each link shows it heard". A motion with no line is cut. A sequence gets a timeline before code, one row per moving element in start order: element, role, start, duration, motion, relationship. Describe motion in relationships and moments ("the accent finishes as the press lands"), not adjectives, and say so when a sequence is fine as it is or when the right choreography is none.

On a page that already exists, read its motion language, its interaction states, the devices it targets and its performance budget before adding anything, and ask only when a constraint that matters cannot be inferred.

## The hero entrance

The page's one orchestrated load. Its job is order: what the page is arrives before what to do about it.

**The house form (motion 4 and up, so on by default).**

- Once, on load. On a GSAP page, the default, it is one timeline: the h1 split into lines by SplitText, the other blocks placed on labels, every value below unchanged ([GSAP](motion-gsap.md#timelines)). Its start state is CSS: the text blocks are hidden only under a class that an inline script in the document head sets (the visual keeps only its start scale there), and the timeline brings them in with `autoAlpha`; without JavaScript that class is never set, so the hero simply stands. On a page without GSAP it is the same sequence in CSS keyframes, the form below, which runs without JavaScript and stays smooth while the page is busy loading.
- Four blocks in this order: h1, sub-line, action, visual. Each 500ms, started 80ms apart (0, 80, 160, 240ms), on `ease-out`. It is over by 740ms; 1.1s is the ceiling for any variant.
- Text blocks fade and rise 12px, with an optional 4px blur.
- Cast it ([Cast the elements](#cast-the-elements)): the h1 is the lead and travels furthest (12px); the sub-line and the action are support and may travel less (8px and 6px); a factual line above the h1 comes with the h1 and only fades; the ground does not move.
- The visual arrives as a single block. As the biggest thing on screen it is present in the first frame, never hidden and never faded up from zero; it settles by scale instead: a photograph eases from 1.05 to 1 within its frame (within the hero when it bleeds to the edges), while a window, an object or a collage starts at 0.98. A panel behind the words is there from first paint, and words on a card inside the visual do not get steps of their own.
- Nothing below the hero enters on load, and the entrance never plays again on scroll.

```css
/* Nothing is hidden in the base rules; the start state lives in the keyframes. */
@media (prefers-reduced-motion: no-preference) {
  .pg-arrive {
    animation-name: pg-arrive;
    animation-duration: 500ms;
    animation-timing-function: var(--ease-out); /* cubic-bezier(0.22, 1, 0.36, 1) */
    animation-fill-mode: both;
    animation-delay: calc(var(--step, 0) * 80ms); /* h1 0, sub-line 1, action 2 */
  }
  .pg-arrive-visual {
    animation: pg-settle 500ms var(--ease-out) 240ms both;
  }
}
@keyframes pg-arrive {
  from { translate: 0 12px; opacity: 0; }
}
@keyframes pg-settle {
  from { scale: 0.98; }
}
```

`both` holds the `from` state during the delay, so a later block does not flash its final state first. With no `to` frame the animation ends on the element's own styles. Under reduced motion nothing runs and the hero stands as written.

**Variants that fit inside the same numbers.**

| Variant | Values | When |
|---|---|---|
| Line by line from word masks | Each line of the h1 rises with its words starting fully below their masks; a line takes 700ms, lines start 80ms apart, and the first and last line start no more than 240ms apart. The rest of the column (lead, buttons, facts) fades up 12px, 520ms each and 60ms apart, beginning when the last line is halfway risen. A photograph settles across the full 1.1s, a window across 900ms; roughly 1.1s overall. An h1 with a live word or an inline picture rises as one block | A type-led hero |
| Word by word | A short display headline split into words 80ms apart; groups (title, description, actions) 100ms apart; each with opacity, 4px blur and 12px rise over 300ms | A short headline meant to be read word by word |
| One settle | 0.4 to 0.8s with the stagger counted in, starting from a default that is already visible; a fade together with an 8px rise still counts as a single motion | A calm or severe direction |
| A marketing wave | 100 to 150ms steps on entrances of 0.5 to 0.6s | The upper steps are over the house range (60 to 120ms); use only when the brief asks for a slower, statelier arrival |

**Never.**

- A loader, gate, intro or any delay before reading.
- A replay, or a second entrance. A later effect that moves the headline again is a second entrance.
- A typed headline, or a block cursor after one.
- A fade, a sweep and a scale stacked on one element; bounce; everything flying in from different directions.
- A starfield, pointer parallax or an auto-rotating carousel in the hero.
- An entrance longer than 1.1s, or one that hides text a visitor could already be reading.

**Fail-safes.**

- The base CSS shows the hero. Hide only inside the keyframe's `from`, or under a class that script itself sets.
- Where a script runs the entrance (the GSAP timeline, or a script that supplies the headline's masks), it hides the blocks only while its class is set, and the inline head script sets that class only when reduced motion is off. Without JavaScript the class is never set, so nothing is hidden before a script runs and the page reads complete (M3). The head script's own timer lifts the class at 700ms if the timeline has not begun; a timeline that starts after the class is gone does not run, so a late or failed script never keeps a hero hidden. On a CSS page a late mask script means the words simply fade up over 400ms, and the picture still settles through CSS.
- The visual is never hidden: on a GSAP page its start scale sits under the same class, and the timeline settles it.
- Without script, under reduced motion, in print and with motion switched off, the hero stands as written. A screenshot taken by a headless browser must see the hero at rest, or a reviewer will report a missing headline.
- One hero on a tech kind may carry a single load-once assembly inside its visual (600 to 1200ms, settled by 1.5s) at motion 6 and up when that assembly is the signature moment. The text still completes by 1.1s.

## Scroll reveals and scroll limits

Below motion 6 nothing happens because the page scrolled, apart from a moment that runs once when its section comes into view. At the default dial (9) the page carries all of what follows: the reveal family, one scrubbed effect, the pinned chapter with its parallax, and smooth scrolling.

**The house reveal (motion 6 and up).**

- One recipe a page: fade and 12px rise, 500ms, `ease-out`, once. It never reverses when the element leaves.
- Triggered when a fifth of the target is visible: on a GSAP page by ScrollTrigger (`start: "20% bottom"`, `once: true`, `ScrollTrigger.batch()` for a group; [GSAP](motion-gsap.md#scrolltrigger)), otherwise by IntersectionObserver (threshold 0.2). Never a scroll listener.
- A reveal passed at speed, or jumped over by an anchor, ends shown: content scrolled past is never left hidden.
- On a section's visual or one group, never card by card, row by row or tile by tile. Never the section heading on every section. Never on a card, plan, result or bento cell, a pricing table, an FAQ, a quotation or the footer.
- Three sections at most. The hero has its entrance instead.
- A group may stagger when a list appears as a list (40ms, six items, 300ms in all). Never reinterpret every scrolled section as a staggered list.
- Under reduced motion the end state shows at once.

**Content is there without script.** A reveal that sets `opacity: 0` in a base rule and waits for JavaScript ships a blank page when the script fails. The three safe shapes: hide only under a class the script adds; or run a CSS animation from the visible state; or use `@starting-style`.

```css
/* The script adds .js to <html> and .is-seen once, at threshold 0.2. Without it nothing is hidden. */
@media (prefers-reduced-motion: no-preference) {
  .js .reveal {
    opacity: 0;
    translate: 0 12px;
    transition: opacity 500ms cubic-bezier(0.22, 1, 0.36, 1), translate 500ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .js .reveal.is-seen { opacity: 1; translate: 0 0; }
}
```

In React, an `initial={{ opacity: 0 }}` on a `motion` component is rendered into the server's HTML, so the same failure applies: use the kit's `Reveal`, or apply the hidden state only after mount. On a GSAP page the same holds: the hiding rule sits under the class the script sets, and the reveal tweens away from it.

**Reveal families.** One per page; the house recipe is the first.

| Family | What it is | Condition |
|---|---|---|
| Fade-up stagger | The house recipe, once, orchestrated | Motion 6 and up |
| Horizontal sweep | Content uncovered from one side | The direction names it |
| Type-unmask | A `clip-path` opening over display text | The direction names it; never on body text |
| Image unmask | A picture uncovered from `clip-path: inset(0 0 100% 0)` to `inset(0 0 0 0)` once in view (observer with `once`, margin -100px) | Counts as the page's family |
| Number-tick | A counter | A moment, not a family: real figures only ([Count-up](#count-up)) |
| Typewriter | Characters typed | Only inside a terminal stand-in, the caret within a typed command |
| None | | A still direction; any page below motion 6 |

**Scroll-linked motion,** in one paragraph; [Scroll and 3D](scroll-3d.md) owns it. None below motion 6. From 6, so by default: one scrubbed effect a page, structural, never on body text, driven by ScrollTrigger on a GSAP page (`scrub`, `ease: "none"`), otherwise by CSS `animation-timeline` or `motion` scroll values, on `linear` (an easing curve detaches the page from the thumb), with the finished layout as the fallback. Pinning and parallax at motion 8 to 10, so also by default: one pinned, scroll-driven chapter of three screens at most, in which the scroll drives the animation while the section holds, and parallax on two decorative layers at 10% travel, both off under reduced motion and below 768px; at 768 and wider they run with touch as well as with a wheel. In a scrubbed film (only from clips the customer supplies) velocity is continuous across clip seams: each leg ends by settling into a slow steady forward drift for about its last second and the next begins by continuing that drift. The camera never reverses across a seam; inside one leg it may orbit, crane, track sideways or push in and ease back. Where such a film is generated outside the product, both clauses of that handoff go into the generation prompt word for word ([Scroll and 3D](scroll-3d.md)).

**Smooth scrolling and scroll-jacking,** in one paragraph; [Scroll and 3D](scroll-3d.md#smooth-scrolling-snapping-and-scroll-jacking) owns them (X3). At motion 8 to 10, so by default, the page scrolls through a smoother on devices with a wheel or trackpad: ScrollSmoother on a GSAP page, Lenis where the engine is `motion`, never one from a second library. On touch, below 768px and under reduced motion the smoother is not created and the page scrolls natively. Scroll-jacking in the house means the pinned chapter alone: while it holds, the scroll drives it. Anchors, the keyboard (Space, the Page keys, the arrows, Tab to a focused element) and the browser's find still move the page; nothing traps the scroll; content scrolled past quickly is never left hidden. Snapping the page from one full screen to the next only when the direction names it. Another approach, native scrolling with no library and no pinned chapter, is right at motion 7 or less, in `read` and `operate` modes, and when the brief asks for a plain page; anchors then glide with `scroll-behavior: smooth` inside the no-preference query.

**Never on scroll.**

- A card, row or tile that fades, rises, slides or staggers in; a fade-in on every section.
- Text moving at another speed than the page.
- Anything that takes the scroll from the visitor beyond the house's own: wheel capture outside the pinned chapter, a second pinned chapter, page-wide snapping the direction did not name, a smoother on touch, below 768px or under reduced motion, a smoother that stops anchors, keys or find from moving the page. The pinned chapter's stage is the one thing that holds besides the nav.
- Outside the one scrubbed effect: a scroll-tinted ground, a progress line, a scroll-spy marker, a count that starts on view, random blinking. A reading-progress line may be that one effect.
- Elements that float or drift as the page moves.
- Timed loops that start, stop or resume as they scroll into view ([Loops](#loops-ambient-motion-and-autoplay)).

## The signature moment

From motion 4 up, a page has one: a section of its own where the product or the brand's material does something a visitor will recall. Boldness is spent there and nowhere else. The moment must come from this product; when the direction calls for a particular technique, such as canvas, WebGL, view transitions or generative motion, build that technique for real and not a static imitation of it, inside the limits of the business kind.

### Count and place

- **One.** A second only at motion 8 to 10 on a page of eight sections or more, in a different section and of a different kind (one statement moment and one section moment, or one that runs once on entry beside one that follows the scroll). Never three.
- **Where:** a hero, a statement, one section, a transition between two grounds, or the close. Never in a card, plan, result or bento cell. Never in or beside a tech page's big scene, which is itself a beat.
- **In the hero:** none or one, never on a hero that already holds a big scene, and a pointer effect only at motion 8 to 10 on a tech kind, off on touch, at rest under reduced motion.
- **A fuller count for a tech page,** as another approach: as many as two section moments tied to the scroll (assembling letters, a liquid effect, a change of ground, a counter, a marquee row), each with a section to itself, plus no more than one untied moment (on load, hover or click) in the hero or its visual frame, two at most overall. Below motion 8 the house allows one.
- **Short pages** carry one moment; a `place` with under eight photographs is the typical case. If there is a photograph, the moment is that photograph developing, and it must fill at least half the container's width. If there is none, put a one-screen statement section after the hero, whose 12 to 40 words from the brief light up one by one; that makes the page four screens (3,600px at 1440).

### What the dial allows

| `motion` | The moment may |
|---|---|
| 4 to 5 | Run once when a fifth of its section is in view, or answer a click: a photograph that develops, a stand-in that assembles, a click-through tour |
| 6 to 7 | Follow the scroll as the page's one scrubbed effect: a statement that lights up word by word (another approach puts it on every landing page, starting from 25 to 35% opacity; here it is one candidate among several), a headline wipe, a count-up on a supplied figure |
| 8 to 10 | Be the pinned chapter (three screens at most), use parallax, the page's Three.js scene as the chapter's scrubbed effect (D6, E7), a pointer effect only on a tech hero's scene, a marquee of supplied words or logos with a pause control |

### The catalogue

Thirteen moments, kept as a vocabulary to choose from. Each is built from [Motion recipes](motion-recipes.md).

| Moment | What happens | Fits | Under the house | Phone and reduced motion |
|---|---|---|---|---|
| Word highlight | Word after word of a statement turns to full ink as the page scrolls | One statement | Scrubbed from motion 6; at 4 to 5 it lights once on entering view; any kind | Runs on a phone; reduced: the statement in full ink |
| Developing photograph | A large photograph with one clear subject emerges from a pale grey print, the shadows arriving before the colour, once, over 1.6 to 1.8s | One section's photograph | Motion 4 and up; `product`, `service`, `place` | Runs on a phone; reduced: the photograph as it is |
| Photo chapters | Three to five chapters under one h2 and lead, each a title, two lines and a photograph: a full-width photograph per chapter, each one uncovered upward from its bottom edge over the one before, the chapter's words on a panel in its lower-left corner; roughly two thirds of a screen of scrolling per chapter | `place`, `product`, `service` | Motion 8 to 10 (pinned): three chapters over three screens; another approach gives four or five chapters four screens | Runs on an upright phone at 600px of height or more; reduced: chapters in a row, each photograph above its words, stacked on a phone |
| Pinned chapters | Two to four steps listed next to a single frame that stays live for two screens | One feature section (how a booking or an order proceeds) | Motion 8 to 10; `product`, `service` and tech kinds | Static rows, or each step followed by its visual |
| Rolling counter | The proof figures roll up once | Figures on open ground, never inside a card | Motion 6 and up; a supplied figure; tech kinds unless the brief asks | The figures as written |
| Assembling letters | Two to five words set very large, their letters flying into place with the scroll | One statement | Motion 6 and up; tech kinds | The statement as written |
| Type pass | A mid-to-dark photograph slides behind huge letters | One statement | Motion 8 to 10; tech kinds (it is a parallax) | The photograph sits inside the letters, at a smaller size |
| Marquee row | Real words (trades, cities, formats) travel in a row that has a pause control | A section's last row | Motion 8 to 10; it is the page's loop. The house also allows eight or more supplied logos | The words wrap in a static row |
| Line carries the colour | Entering a section on a new ground: an inset panel of the previous ground is wiped away by a line rising from its bottom edge | A change of ground | Motion 6 and up; tech kinds | The section on its own ground, with no panel and no line |
| Opening iris | The same change of ground, wiped by a widening disc edged with a hairline ring | A change of ground | Motion 6 and up; tech kinds | The section on its own ground, with no panel and no ring |
| Pointer spotlight | A soft light tracks the pointer over the hero frame | A hero built on a product, a collage, a film or a centred composition | Motion 8 to 10; tech kinds | The light holds still |
| Liquid headline | A headline of no more than six words ripples like water beneath the pointer, through a single SVG filter and no WebGL | A statement hero or a statement section | Motion 8 to 10; tech kinds | The headline as written |
| Liquid photograph | One photograph with clear edges and detail ripples beneath the pointer, in one WebGL context | A split or photograph hero, or a single photograph | Motion 8 to 10; tech kinds | The photograph without a canvas |

Why the split by kind: photograph-led and type-led moments run on the customer's own pictures and words, stay inside their own section, need no WebGL and feel calm, which is right for a hotel, a law firm or a shop. Shaders, liquid and pointer effects, graphic tricks, loops and counts are for tech kinds. Photo chapters and pinned chapters never appear on the same page: the first tells a story in full-width photographs, the second steps through a process beside one frame.

Five moments were dropped from an earlier set, and each teaches something: a headline with its own arrival effect (the hero already enters, so that is a second entrance); a lift at the close (it depends on words over a gradient over a photograph); lines rising inside a section (every hero's lines already rise); a parallax on a window (a parallax on a photograph); a rotating word (a hero that wants one carries it itself). A magnetic button was dropped altogether.

### Rules for every moment

- **The still rule.** Each moment comes with a still version for phones and for reduced motion, and shows its finished state when script is missing or its code fails. A phone here is under 640px wide, or a touch screen turned sideways under 500px tall. Moments light enough for a phone run there: one picture or one paragraph at a time, by transform, clip, filter or colour. The answer is taken when the moment mounts; a pinned moment asks again on resize. Hover moments do nothing on touch.
- **Readable without it.** The HTML already holds the words where they end up, and no moment hides a headline while the page loads.
- **Real material.** A moment led by photographs uses the customer's own, taken from slots, none of them repeated elsewhere on the page, together with the page's real words. Never add a placeholder picture just so the moment has something to animate.
- **Scrubbed moments** track the scrollbar in both directions and stay inside a section of their own (one or two screens tall; three for a chapters section). Each does a single thing with a reason, and the section looks finished at its top and at its bottom: every change is complete before the section's top edge has travelled a fifth of the way down the screen. A scrubbed wipe or change uses roughly half of its chapter's slice of the scroll and holds still for the remainder.
- **Timing.** `ease-out` for a settle; 600 to 1000ms for a reveal (house 700); 1.6 to 1.8s for a photograph developing, the one exception, allowed because the picture is visible from its first frame. Nothing blinks, bounces or overshoots. A loop runs its rounds and rests, or carries a pause control.
- **The page's edges.** The words of a moment stay inside the page container. When a change of ground uses a cover, that cover is a panel inset by the same gutter on all four sides, and headings, paragraphs, buttons and pictures always appear complete, never sliced by the moving line or disc.
- **One pointer effect a page,** and one count a page.

### Count-up

- Only for a figure the brief supplies, once a page, at motion 6 and up, and by default on tech kinds; elsewhere the figure stands still unless the brief asks. It earns its place when the figure is the actual offer, when its scale is what impresses, and when something caused it.
- 700ms (600 to 1000). Other approaches: 1000ms and never past 1.2s, or 400 to 800ms.
- It sits on open ground, never inside a card, a panel or the hero's visual. Hold its width in advance and set it in tabular figures. The HTML carries the final figure, and that is what a visitor sees with reduced motion, without script and on a phone. Never count a year, a price or a phone number. A live counter only ever changes its last one to three digits.
- A tween to a round value reads as generated. Show a value a frame, let the steps shrink toward the end (to about 0.07 of their first size, as measured on film), skip values on the way, and land on the real figure, which is seldom round. A number tied to a control eases in and out with that control. Count from the previous value when the data changes, from zero on the first load.

## Choreography and stagger

When one event sets two or more things moving, what needs deciding is how they relate. The common mistake is to stack motion on motion: each child delayed by its index times 100ms, a panel that slides and only then lets its items drip in, an old view that stands aside before the new one comes, and a visitor left waiting for the show to end. Good choreography removes moving parts and runs whatever remains at the same time. Put things in order only when the order means something: the order of reading, a cause before its effect, or one object having to land before another. A good sequence reads as one gesture, a wave; a bad one reads as a queue.

### Cast the elements

Before any timing is written, list each element the event moves and assign it a role.

| Role | What it is | Treatment |
|---|---|---|
| Lead | The one thing the visitor must notice: the title, the new view, the item acted on | Moves first, travels most, stays longest |
| Support | What follows the lead: sub-line, actions, the rest of a list | Follows with shorter, smaller motion |
| Decoration | Pills, badges, accents, dividers | Fades only, or nothing |
| Static | Everything else, including a container whose content animates | Does not move |

Two elements that both want to be the lead is a hierarchy problem, and motion cannot fix it. Most groups shrink here: a side panel with eight items becomes one move, the panel slides and the items are simply there.

### Choose the relationship for each pair

1. Do both belong to the same object or the same moment? **Together:** same start, same timing family.
2. Otherwise, does the order carry meaning? If not, **together.** Order without meaning is only delay.
3. If it does, would showing both at once look broken (overlap, one passing through another, two rich views fighting)? Then **sequence:** the second starts as the first finishes, or just before.
4. Otherwise **overlap:** a stagger, the second starting while the first still moves.
5. A fifth option, **carry:** when a child's motion cannot be controlled directly (a shared-layout animation), animate the parent and let the children come along.

**Together, by default.**

- An element that leaves stops taking space at once, so its neighbours close the gap while it fades, not after. In `motion` that is `AnimatePresence mode="popLayout"`; without a library, set the leaving element to `position: absolute` at its current place before it animates out.
- Swapping two views in one container is a cross-fade: the old view leaves while the new one enters.
- Sub-animations of one component share a timing family, so it reads as one thing. A drawer that opens in 500ms and then resizes in 200ms reads as two objects. Inner motion may use a lighter curve from the same family; an `ease-in-out` body inside an `ease-out` container feels out of step. Set the family once: a timeline's `defaults` in GSAP, `MotionConfig` in `motion`, or one custom property.

### Stagger

- **The numbers:** 40ms between like items, six items at most, 300ms in all. 80ms between hero blocks. On a longer list, stagger the first five or six and let the rest arrive with the last; item 20 never waits twenty delays.
- **A container enters once.** A panel that slides in brings its contents with it, already in place. Never give the parent an entrance and then stagger its children as well, which makes the visitor sit through two.
- **Never on high-frequency or keyboard-triggered UI:** menu items, tab content, rows of a list opened many times a day appear together or without animation. A stagger looks good once and slows every use after.
- **Never fully uniform.** 40ms remains the single default gap. The fault is sameness in every respect together: give each item an equal delay, travel, duration and curve and the group ticks like a metronome, as `linear` does on a single element. So vary the treatment by role (the lead travels 12px, support 8px, decoration fades in place). Inside the 30 to 60ms range the gaps may also shrink along the group, for example 50, 40, 30ms, or follow an eased stagger; shrinking gaps read as organic, equal gaps as mechanical.
- **Order follows importance,** not DOM order. Put the title and its first paragraph in one beat when they read as one unit.
- **Direction:** reading order for content; outward from the point of interaction for things the visitor triggered.
- **Overlap the tails.** Each move lasts about twice the gap. A whole wave under about 600ms reads as one gesture; a uniform timer delay reads as a loading list.
- **It never blocks.** Everything is clickable as soon as it is visible, and a delayed item never holds back a button the visitor is reaching for.

Other stagger scales, for a project that already works to one of them:

| Approach | Gaps |
|---|---|
| Uneven, for product UI | 30 to 80ms, the whole wave under about 300ms, never even; on a marketing hero, steps of 100 to 150ms |
| By unit of meaning | 80ms from word to word, 100ms from one meaningful chunk to the next; none on routine interactions |
| Rows and blocks | Rows 30 to 50ms apart, blocks 60 to 100ms apart, 500ms overall at most, played once; a menu of eight items or fewer at 30ms |
| Short and tight | 40 to 60ms, no more than six items |
| Long lists | 30 to 50ms an item, 20 to 40ms on a long list, around eight children, never above 100ms |
| Film | 33 to 100ms, uneven, each move overlapping the next |

### Sequence: when to wait

Wait for one move to finish only where running them together would look broken.

- **Two rich states in a container whose width and height both change.** Let the old content go before the new arrives (`mode="wait"`). Keeping a cross-fade there takes the two-copy method in [Motion recipes](motion-recipes.md): one copy only enters, a second, absolutely positioned copy only leaves.
- **One element would visibly cross through another.** Reveal whatever sits in front only once the moving items are nearly in place, using a delay rather than a whole sequence.
- **A drawing with a cause and an effect.** First the box, then the tick, the tick beginning a little before the box is done; both keep their final frame (`forwards` or `both`).

Let the handover overlap a little. A second move that starts just ahead of the first one's end is what makes a queue read as a single gesture.

### Sync secondary motion to the moment that matters

- Tie every supporting motion to a point in the lead's motion (where it starts, where it lands, where it settles), never to a delay chosen because it looked close enough.
- Sync to the cause: in a hover-then-click interaction the ground pulses on the click, with the press, not on the hover.
- Land accents with the lead: lines or sparks around an icon finish as the main shape finishes, a short burst in the last fifth of the timeline (`times: [0.7, 0.9]`), the most important line first and the others about 40ms behind.
- A repeat action skips the build-up: once the hover state is in place a click plays at once, with the same proportions moved earlier.

### Adapt timing to the size of the change

- Scale a fade by the distance it covers and clamp it: `clamp(0.15s, Δheight / 500, 0.27s)`, with the height change in pixels. A big jump needs the whole fade; a tiny jump with the same fade flickers.
- Scale bounce by size: smaller elements need more of it to read as alive.
- With a small, finite number of states, set the values per transition by hand. A dozen hand-tuned transitions beat a formula nobody can fine-tune.
- Opacity and height in an entering or leaving list have no formula: adjust the pair until it feels right, and say it was tuned by eye.

### Direction and spatial logic

- **Forward and back.** Going forward pushes content left or up, so what is new comes in from the right or from below; going back pushes it right or down. Next and Back sliding in the same direction tell the visitor the opposite of what they did. When the content of neighbouring menus swaps, it comes in from the side the visitor moved from.
- **Depth.** Entering from below reads as going deeper; leaving upward reads as going back.
- **Anchored origins.** A menu, popover or tooltip grows from its trigger (`transform-origin` at the trigger), so the relationship between button and content is obvious. A centred dialog scales from its centre, because it is anchored to nothing. A sheet slides from its edge.
- **Symmetric paths.** In from the right, out to the right. In from the right and out through the bottom feels disconnected.
- **Hint the outcome.** In-between frames point at where things are going instead of interpolating blindly.
- **Exits read their state when they start.** Pass the direction to the leaving element (in `motion`, `custom` on both `AnimatePresence` and the child), or it leaves with the direction it had when it mounted.
- **Small containers.** Where the container is small or the two views look alike, swap the 110% slide for a cross-fade with an 8px shift and a touch of blur: the change still registers while the eye hardly has to travel.
- **Replacement in place** is a cross-fade. A fading element does not linger below opacity 0.2: it either fades out fully or stays visible.
- **Between screens** (product UI): keep spatial continuity with a shared element or a directional slide.

### Interrupting a sequence

- Trigger it again mid-flight: hover out half way, click Next twice fast, switch menus while the first is opening. Each run stops the animations in flight before starting new ones. Never stack them.
- An idle loop that resumes after a hover-out starts only when every reset has finished, or it fights the reset.
- Rapid view switching can leave two children mounted. Give each a stable, unique key and check.

### Reduced motion

Collapse the choreography; do not merely shorten it. Drop the delays and the movement, keep the opacity, let the group appear together. If the sequence is the explanation, jump between its frames instead of animating between them.

### The lightest tool

- CSS: give each item its own delay through a custom property (`--wait`, say), the gaps shrinking down the group, and run a keyframe that fills `both`. The right tool for an entrance that plays once on a page with no scripted engine.
- GSAP, on a GSAP page (the default): one timeline with the position parameter, or `stagger` with `each`, `from` and `ease` for non-uniform gaps ([GSAP](motion-gsap.md#stagger)). The tool for the hero's timeline and for any group whose start is tied to the scroll.
- The two `motion` forms below are for a single component or product UI that carries Motion alone; on a new page these are GSAP's ([GSAP](motion-gsap.md)).
- `motion`, declarative: variants with `delayChildren: stagger(...)` on the parent (`staggerChildren` in older versions). `stagger` takes `from` and `ease`, which give non-uniform delays for free. For groups that enter and leave with React state.
- `motion`, imperative (`useAnimate`): only when several elements coordinate across several events (hover, click, an idle timer) and completion must be awaited. It is harder to maintain and is never the tool for a simple stagger.

## Easing

| Token | Value | Jobs |
|---|---|---|
| `ease-out` | cubic-bezier(0.22, 1, 0.36, 1) | Entering, opening, responding, hover and colour changes, exits. The default |
| `ease-in-out` | cubic-bezier(0.77, 0, 0.175, 1) | Travel on screen from one place to another: a tab indicator, a switch knob, an item reordering, a morph |
| `linear` | linear | Loops, progress, spinners, marquees, anything scrubbed to scroll or held by a press |

**Decide in this order.** Entering, leaving, opening or answering the visitor: `ease-out`. Already on screen and moving or morphing: `ease-in-out`. Constant motion: `linear`. Otherwise `ease-out`.

**Why.**

- `ease-out` starts fast, so the interface answers at the instant the visitor is watching most closely. At the same 200ms it feels faster than `ease-in`.
- `ease-in` starts slow and makes an interface feel sluggish. It is not used on UI.
- Motion should feel weighted and decelerate into place.
- The browser's keywords are too weak for deliberate motion and are never shipped as they come: `ease` is cubic-bezier(0.25, 0.1, 0.25, 1), `ease-in-out` is cubic-bezier(0.42, 0, 0.58, 1), and the bare keyword `ease-out` is cubic-bezier(0, 0, 0.58, 1), not the house curve. In plain CSS write the token or the full curve. In GSAP use the eases [GSAP](motion-gsap.md#easing) maps to the tokens. In `motion` write `ease: [0.22, 1, 0.36, 1]`, not `"easeOut"`.
- `linear` is right for genuinely constant motion and wrong for a single element arriving. "Ease-in-out for everything" is as much a mistake as "ease-out for everything".
- Do not hand-roll a curve or reach for a familiar-looking one. Every curve comes from the tokens, or from the project's existing tokens when there are some.

**Other curves a project may already use, and which token replaces each.**

| Curve in use | Value | Becomes |
|---|---|---|
| The common entrance curve | cubic-bezier(0.22, 1, 0.36, 1) | `ease-out` itself |
| A near twin of it | cubic-bezier(0.23, 1, 0.32, 1) | `ease-out` (the same shape) |
| A sharper deceleration | cubic-bezier(0.16, 1, 0.3, 1) | `ease-out` |
| A softer curve used on every UI step | cubic-bezier(.2,.8,.2,1) | `ease-out` |
| A strong in-out | cubic-bezier(0.77, 0, 0.175, 1) | `ease-in-out` itself |
| A gentler in-out, used for travel only | cubic-bezier(.65,0,.35,1) | `ease-in-out` |
| A drawer curve | cubic-bezier(0.32, 0.72, 0, 1) | A sheet in product UI only; never a page token |

- No curve passes its mark: no bounce, no overshoot ([Springs and overshoot](#springs-and-overshoot)).
- Exits use `ease-out` too. An accelerating exit is right only for an element nobody triggered leaving the screen in 200ms or less.
- A Figma prototype uses Smart Animate with the same custom bezier (0.22, 1, 0.36, 1), timed at 500ms when layout changes and 300ms when only colour or opacity does, never Figma's default linear or ease presets.

Outside the product, the tokens are two theme variables, and Tailwind's own `ease-out` and `ease-in-out` utilities then carry the house curves. Inside the product the theme already holds them.

```css
@theme {
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --default-transition-timing-function: var(--ease-out);
  --default-transition-duration: 150ms;
  /* in-out moves things across the screen; out is for arriving,
     opening, answering and leaving, and for a bare `transition` */
}
```

## Durations

| Kind | Default | Range |
|---|---|---|
| Press | 100ms | 90 to 150 |
| Hover and colour | 150ms | 120 to 180 |
| Menu, tooltip, switch, disclosure | 200ms | 160 to 250 |
| Dialog, sheet, layout change | 300ms | 250 to 400 |
| Entrance and reveal | 500ms | 400 to 600 |
| One focal moment | 700ms | 600 to 1000 |

All six are steps Tailwind already ships (`duration-100`, `150`, `200`, `300`, `500`, `700`). A fuller primitive scale built on the same steps runs 75, 100, 150, 200, 300, 500, 700 and 1000ms, naming 150 fast, 200 normal and 300 slow.

- **UI animation stays under 300ms.** Dialogs, drawers, sheets and toasts are the stated exceptions (300ms here; another approach lets them run to 500ms). A 180ms menu feels more responsive than a 400ms one. On a page, the entrance, the reveal and the focal moment are the further exceptions, because they are seen once.
- **Duration expresses distance and consequence.** Long feedback feels like latency. No single range is universal: it depends on distance, complexity, platform and context, which is why the table is by kind. One duration copied onto every transition is the mistake.
- **Slow where the visitor is deciding, fast where the system responds.** A hold-to-confirm fills over 2s `linear`; its release snaps back in 200ms `ease-out`.
- **Speed changes how fast the product seems.** A faster spinner makes the same wait feel shorter; tooltips that open at once after the first one make a toolbar feel faster.
- **A delay is for one of three things:** a stagger, waiting to be sure the visitor means it, or a sequence placed on purpose. It is never filler; when motion feels late, cut its length before reaching for a delay. A panel that opens on hover may wait around 150ms to confirm intent, and a preview may wait until the pointer comes to rest, the delay applying to the opening state alone. A close or a hover-out is never delayed: dismissal happens at once.
- **Hold before what matters.** In a timed sequence, stillness makes the next arrival land, and text gets its reading time: one to three display words 0.5 to 1s, a sentence 1.5 to 2s, never a paragraph.

Other duration scales, in milliseconds, for a project that already follows one of them:

| Kind | Ranges for product UI | Ranges by meaning | Three tokens | Three bands | Exact values |
|---|---|---|---|---|---|
| Press | 100 to 160 | 100 to 150 (instant feedback) | 120 (press, tick, colour) | 120 to 180 (hover, press, toggles) | 90 |
| Hover | reduce it or remove it | 150 to 300 (a routine change) | 220 (hover, tooltip, menu) | 120 to 180 | 150 in, 120 out; a linked photograph zooms in over 600 and out over 400 |
| Tooltip, small popover | 125 to 200 | 150 to 300 | 220 | 160 to 220 | |
| Menu, select | 150 to 250 | 150 to 300 | 220 | 160 to 220 | 200 to open, 120 to close; the indicator 240 |
| Dialog, drawer | 200 to 500 | 300 to 500 (layout, overlay, view) | 420 (modal, drawer, accordion, reveal) | 300 to 500 (entrances, sheets, layout) | |
| Entrance | longer on marketing pages | 500 to 800 (a designed focal entrance) | 420; 0.4 to 0.8s including its stagger | 300 to 500 | 700 for each headline line, 520 for each block after it |
| Loops | | | | | a 3.2s cycle; a roll of 700; a count of 1000; level bars 0.6s; a bob of 3.2s |

Two more settings: a staged entrance at 300ms with its exit at 150ms; and 500ms for layout with 300ms for colour or opacity, the slow end of the house ranges.

## Distance, scale and blur

| Value | Default | Range |
|---|---|---|
| Rise on entering | 12px | 8 to 16; 24 at motion 8 to 10 |
| Scale on entering | from 0.96 | never under 0.9 |
| Blur on entering | 4px | 8 at most |
| Opacity while fading | to 0 or to 1 | never resting below 0.2 |

- **Nothing appears from nothing.** Never `scale(0)`: start from 0.9 or more with opacity 0. A barely visible starting scale still reads as an object with a shape.
- **Scale by the size of the surface.** A large surface begins further from full size (0.96 for a dialog); a small hint hardly scales at all (0.97 for a tooltip). Under about 0.9 the change reads as a zoom, which seldom suits interface chrome.
- **Travel shrinks with frequency and grows with ceremony.** A text swap shifts by a few pixels; a one-off celebration may go further. Anywhere but a full panel or drawer, travel of around 40px or more feels slow: cut it to 10 to 20px.
- **An entrance spends two channels at once:** opacity with movement, scale or blur, never opacity alone. Opacity alone is for decoration-role elements and for reduced motion.
- **Pair opacity with a small blur on a swap.** Without it a cross-fade shows two distinct objects overlapping; 2 to 4px of blur blends them into one perceived change. Use it on swaps and slides, once the easing and duration are right.
- **Blur is expensive,** above all in Safari. 8px is the page limit during an entrance; the outer limit anyone sets for an animated blur is 20px.
- **Percent translate** moves an element by its own size (`translateY(100%)`), whatever its content. Use it for sheets and toasts instead of a pixel guess.
- **Very fast travel** reads better with a slight stretch or motion blur than as a sharp streak. Smoothness is what is in the frames, not only the frame rate.

## Exits

- **Shorter.** 60 to 70% of the enter time: a 200ms menu closes in 120 to 140ms, a 300ms dialog in 180 to 210ms.
- **Quieter.** The same curve, half the distance, the blur dropped or shrunk. The entrance carries the distance; a close must not fling content across the screen. Use a small fixed offset, never the container's full height.
- **Back along the entry path.** What slid in from the right leaves to the right; what rose from the bottom leaves through the bottom. A shared axis is also what makes swipe-to-dismiss discoverable without instruction.
- **Never delayed, never staggered.** Do not reverse-stagger items on close. The visitor has decided to leave, so everything goes at once.
- **No bounce on a close.**
- **Or no exit at all.** Remove the element at once where motion adds no information. Slide fully out only where the destination carries meaning: a drawer closing, a card returning to its list.
- **Reversible pairs take one duration in both directions:** tabs, switches, disclosure, and any swap a visitor reads as a single motion that can run backwards.
- **Out of the layout at once.** A leaving element stops taking space when it starts to leave ([Choose the relationship](#choose-the-relationship-for-each-pair)).
- **Asymmetric on purpose** where the visitor decides: a deliberate press is slow, the release fast. Symmetric timing on a press-and-release or hold interaction is a finding.

## Springs and overshoot

- **Timing curves by default.** A spring is for two things: a drag release, and a layout change the visitor may interrupt. In both, bounce is 0: `{ type: "spring", duration: 0.4, bounce: 0 }` where `motion` is the engine; on a GSAP page a drag's release is InertiaPlugin's ([Interaction](interaction.md#when-gsap-is-the-pages-engine)).
- **Why a spring there.** It has no fixed duration, carries velocity through an interruption and can be redirected mid-flight; a keyframe restarts from zero. A decorative value that follows the pointer goes through a spring too, so that it has momentum instead of snapping (marketing surfaces only).
- **Bounce only after momentum.** A little bounce (0.1 to 0.3; a typical gesture spring is `duration: 0.5, bounce: 0.2`) is earned when the gesture itself carried momentum, a flick or a throw. Overshoot on something that merely faded in feels wrong. Closed by a button, bounce is 0.
- **The overshoot budget on a page:** bounce of 0.1 to 0.3 in one moment, in a direction declared playful, at motion 6 and up; on the primary action or one character moment; never on a close, never on dense data, never on simple UI state.
- **What overshoot looks like when professionals use it** (measured on film): rare (8.8% of moves), late (the peak arrives around 65 to 70% of the duration, a slow lean past the mark and not a fast spring) and small (a button to 1.055, tiles to 1.12, a badge 4%, a bullet 4.7%, a dock 6% of the frame height past its mark; a few percent to 12% on one object). One visible spring per film (4 to 6% past the mark), on a physical payoff such as something docking: snap to 0.9 of the target, then spring to 1.0 over about 170ms with a small wobble, its children following 67ms apart. A lean is a peak of 1.08 at 72% of 500ms, used on about one move in eight in a film's opening and about one in 18 later. A hard bounce (a peak of 1.48 at 62% of 733ms) is 1.5% of moves, for a drop or a scale pop in a film that otherwise only eases out. Bounce on every pop is the generated default.
- **Size matters:** a small element needs a bigger bounce before it looks alive, while a large view given that same bounce is slower to come to rest.
- **Telling by the numbers:** a cubic-bezier with y1 below 0 or y2 above 1 overshoots; a `bounce` other than 0 is a spring that does.

## Interruptibility

- **Every animation can be interrupted and redirected at any moment.** Never lock out input during a transition; a visitor's tap or gesture cancels the animation in progress at once.
- **Transitions for anything a visitor can fire twice in a second** (toggles, tabs, menus, disclosure): a transition retargets from its current value, a keyframe animation runs a fixed timeline and restarts from zero. Keyframes are for sequences that run once, such as the hero entrance. An `animation` set on `:hover`, `.open` or another toggled class should be a transition on the same properties.
- **Start from what is on screen.** On an interruption, animate from the live, presented value, never from the logical target; starting from the target makes a visible jump.
- **Cancel, then set the state.** A rapid change cancels or replaces the motion before it and sets the new final state explicitly: `previous?.cancel(); setSelected(next)`. Correctness never depends on `animationend` or `transitionend`; enabling a control only inside such a handler is the bug.
- **Gestures use springs,** because CSS transitions and keyframes cannot be grabbed and reversed mid-flight ([Interaction](interaction.md)).
- **No swap animation on the first render.** An `AnimatePresence` around a swap of states takes `initial={false}`, so the first state is simply there; leave it off where the entrance is meant to play.

## Loops, ambient motion and autoplay

**The house rule.** One loop a page, paused off screen, an ambient loop with a cycle of 8s or longer. On every new page it is Devault's animated gradient (D3), playing from motion 4 and a still poster with a play button below it ([Imagery](imagery.md#devaults-three-assets-on-every-page)). Otherwise none below motion 8, and at 8 to 10 one on a tech kind. Anything that moves for more than 5 seconds has a visible pause control. A pulse only on live data. Loaders and progress indicators are functional and outside this budget.

**What to remove on sight.** `animate-pulse`, `animate-ping` or a breathing glow on something that is not live; `animate-bounce` on icons; shimmer on headings; floating elements; a pulsing dot; a caret blinking past five beats; a marquee that will not pause on hover and focus; a custom cursor or cursor follower; a card that tilts, flips or follows the pointer; twinkling dots, glitter, flicker, hue cycling or scrambled text; `will-change` set on a whole class of elements. Every change shows a state, a step or real data.

**The house loop, and the story loop beside it.** The ambient loop is the default. A story loop may stand in as the page's one loop under the same conditions (motion 8 to 10, a tech kind, paused off screen, a pause control once it runs beyond 5 seconds). It is never an extra loop, and below motion 8 it appears only when the brief names it.

| | Ambient loop (the house default) | Story loop (the alternative) |
|---|---|---|
| What | A slow drift of light or ground the direction declares | A product stand-in showing the product doing its job |
| Cycle | 8s or longer (another approach: 4s or longer) | 2.5 to 4s (3.2s by default), then again |
| Change | A few pixels a second; 2 to 10% of pixels changing in any 0.9s; after assembling it holds, with no constant churn | One subject a cycle; one change every 1 to 2s, each change 300ms or less |
| Where | The hero or one framed visual | Inside one stand-in |

- **Start and stop.** A loop starts on load. Off screen it stops doing work, but its clock keeps running from load, so a visitor never sees it start, stop or resume as it scrolls into view; an observer may mount it lazily. A hidden tab pauses everything. Under reduced motion and without script it shows its finished frame and the pause control is hidden.
- **Ambient cost.** It reacts to time or the pointer (a scene or a moment may react to scroll); it shows a poster first and falls back to a still under reduced motion, on a phone and when WebGL fails; it never plays sound on entry; pointer play is off on touch. Detail in [Scroll and 3D](scroll-3d.md).
- **An image** stays static, or takes one slow, subtle motion that fits its subject. No parallax on it.

**Rules for a story loop,** wherever one is allowed above.

- It opens on its completed picture, never on an empty window or greyed-out words, and waits 600ms there before the first cycle starts. The final 10 to 15% of every cycle holds that completed picture; when it resets it dims and rewrites rather than going blank.
- When the pointer or keyboard focus enters its card it starts again from the beginning, except during its first 800ms. Once paused it stays paused. Neither the card, nor its panel, nor the window moves: no zoom, no tilt, no camera pan.
- Each cycle has a single subject: a pointer clicking, a status changing, a bar filling or a line being written. With more than one subject, each cycle moves on to the next. A label that changes never displays two words together.
- A rewrite changes only the final sentence of an answer, or one line of a transcript, in under 0.8s, and no word falls below 72% ink (4.5:1 on white); the finished text then holds until the cycle ends. A status line uses only words in the page's language ("Reading 2 of 5"). A tile cut off by the panel hides its name rather than showing half a word.
- In a group, only the loop whose motion makes the point plays: the rest hold their completed picture and play only while the pointer rests on their card, and a card whose visuals all hold plays its top one for as long as the pointer stays. Keyboard focus plays a held one a single time. On a phone (under 640px) all of them hold, except a voice visual, which means nothing when still. A stand-in may instead play two cycles the first time it is seen and then rest, with no control.
- Below the hero, no screen ever holds two loops: a group next to a looping one stays still.
- Kinds of story, each inside a box of fixed height: a prompt typed at 12 to 20 characters a second that then holds; an answer streaming at about one bubble a second; a notification arriving at the top while the oldest leaves through the fade; a checklist ticking roughly once a second; calendar events fading in one after another; a pointer gliding about 200px in 1s, pressing (scale 0.96 or more, with a 28px ring) and holding; a speaker or avatar at the front changing no more often than every 3s; a chart that stays still.
- Signs of life stay inside the looping visual: a spinner turning once a second (12 to 16px, ending on a tick); a live dot on a 2.4s cycle (the dot itself still, a ring growing and fading around it); a caret stepping hard every 1s inside a field; level bars on 0.6s. No typing dots, no lone pulsing dot anywhere else, no block cursor after a headline.
- The pulse in a diagram is its own loop on the same rules: laid out as a ripple, each spoke, branch or route starting 0.24 to 0.5s after the one before, the whole fitted to one cycle of 3.2s (2.5 to 4), the lines fading in the remainder. It runs only on screen; on a phone and under reduced motion it holds one still, the busiest moment. The light is a plain dot head by default; a comet with a glow only where the direction has declared that light as its signature. Only the light and whatever it touches wear the accent; every line is a hairline; the core is a tile of ink; the card stays put; scrolling starts nothing ([Diagrams and charts](diagrams-charts.md)).

**A fuller budget for a tech page,** as another approach, right only when the brief asks for a page of live product visuals: a single timed loop on the page, in the hero or its visual frame, whatever shape it takes (a story, a reel, a border lit from within, a living ground, an object turning, a marquee), its signs of life included; no more than that loop plus one effect, and no other timed loop when the hero carries a live effect; beyond those, one loop for each group of cards and one pulse for each diagram card; one count; one assembly that runs once on load in the hero visual. All the story-loop rules above then apply in full.

**Attention loops.** An idle animation that invites interaction (a hand that taps, an icon that wiggles) waits about 2.5s before its first run, repeats rarely (a gap of about 6s), stops while the visitor interacts, and resumes only after the interaction's reset has finished. It counts as the page's loop, and runs three rounds and rests unless it carries a pause control.

**Auto-rotating content.** By default nothing rotates by itself. Where a brief requires it: previous, next and play/pause controls, a stop on focus or hover, and a still under reduced motion. Never a carousel driven by a timer alone ([Accessibility](accessibility.md)).

**Loading.** Show feedback during asynchronous work, a skeleton or a spinner, never a frozen interface or a blank screen. On a marketing page that is the submitting state of a form. Skip the indicator for a wait under 300ms.

## Reduced motion

Reduced motion removes what triggers vestibular discomfort, not feedback. It means fewer and gentler animations, not none, and both halves hold, split by kind. [Accessibility](accessibility.md) has the full table and the requirement; this is the design decision.

| Kind | Under `prefers-reduced-motion: reduce` |
|---|---|
| State change: hover, press, menu, dialog, tab, disclosure | Colours still change. Movement becomes an opacity cross-fade of 150ms or less. A press shows as a deeper tone; an indicator or knob jumps to its place; a tick appears at full size; an underline appears without travelling |
| Entrance, reveal | The end state at once |
| Stagger, sequence | Collapsed: no delays, no movement |
| Parallax, pinning, scroll-linked motion, smooth scrolling, smooth anchor scrolling | Off: no smoother is created and the page scrolls natively; the finished layout; anchors jump |
| Loops, effects, moments, scenes, autoplay | The finished frame; a marquee stands as a still row; numbers show their final text; pause controls hidden |
| Loaders, progress, the focus ring | Kept |

- **Every recipe ships with its guard, and reduced motion is a state the recipe names, not a follow-up.** Missing handling is a blocking finding, not polish. What must still run under it (a loader, the 150ms fade) is marked to keep.
- **No global kill.** A blanket rule that removes every animation, or forces every duration to 0.01ms, also erases the fades that tell a visitor something happened, and does not reach motion driven by script.
- **Two ways to write the guard.** Opt in: put movement, scale and blur inside `@media (prefers-reduced-motion: no-preference)` (Tailwind's `motion-safe:`), so the static version is what a visitor gets with nothing to forget. Or replace: under `reduce`, swap the keyframes for opacity only. With GSAP, create every movement, pin, scrub and the smoother inside `gsap.matchMedia()` under `(prefers-reduced-motion: no-preference)`, so under `reduce` none of it exists and each element stands at its end state ([GSAP](motion-gsap.md#breakpoints-and-reduced-motion-gsapmatchmedia)). In `motion`, branch on `useReducedMotion()`, or set `reducedMotion="user"` on `MotionConfig` to stop transforms and keep opacity for state changes.
- **Do not remove the element instantly** where a cross-fade would keep the change legible.
- **Phones** are the second still: no hover states and no pointer simulations, heavy canvases and loops hold their finished picture, and the hero entrance and the light moments still run.

```css
/* Everyone gets the fade; only visitors who allow motion get the drop. */
.pg-popover {
  transition-property: opacity;
  transition-duration: 150ms;
  transition-timing-function: var(--ease-out);
}
.pg-popover:not([data-open]) { opacity: 0; }

@media (prefers-reduced-motion: no-preference) {
  .pg-popover {
    transition-property: opacity, translate;
    transition-duration: 200ms;
  }
  .pg-popover:not([data-open]) { translate: 0 -6px; }
}
```

## What may animate

| | Properties | Why |
|---|---|---|
| Always | `transform` (`translate`, `scale`, `rotate`), `opacity` | They change how an element looks, not where it sits in the flow, so nothing is re-measured |
| Bounded | Colour (`color`, `background-color`, `border-color`), `clip-path`, one `box-shadow` step, `filter: blur()` of 8px or less during an entrance | They repaint every frame: keep the region small and isolated, and check it stays smooth |
| Never | `width`, `height`, `top`, `left`, `margin`, `padding`; `transition: all`; `backdrop-filter` | Layout properties re-run layout every frame and move their neighbours; `all` animates whatever changes next; an animated backdrop blur stutters on weak devices |

- **Height opens through grid rows** (`grid-template-rows: 0fr` to `1fr`), never `height`.
- **Name the properties** in every transition: `transition-colors`, `transition-[transform,opacity]`. `transition-all` with `hover:scale` on cards and buttons becomes a colour or surface step on hover and a tiny scale down on press.
- **By dial:** at motion 1 to 3 keep to `transform`, `opacity` and colour; from 4 the bounded set; a wider palette (masks, filter effects, shaders) only at 8 to 10 or when the brief asks.
- **Choose the material by what the change means:**

| It communicates | Reach for |
|---|---|
| Continuity and relationship | Shared-element motion, FLIP transforms, view transitions, deliberate spatial movement |
| Focus and depth | Bounded blur, light, a shadow step |
| Reveal and composition | Masks, clip paths, cropping, controlled occlusion |
| Material and energy | Colour, gradient position, texture, distortion, shaders, when the direction and the business kind allow them |
| State and feedback | The smallest change that makes cause and result unmistakable |

  Piling one technique on another for show is a mistake. A single strong idea about material, run through the focal sequence while the supporting states stay quiet, nearly always does the job.
- **Where it runs.** CSS transitions, CSS keyframes and the Web Animations API can run off the main thread; a `requestAnimationFrame` loop cannot. "Script" and "main thread" are not synonyms: a library that hands off to the Web Animations API can be accelerated. Motion that must stay smooth while the page loads belongs in CSS where it can; a GSAP hero timeline is the exception the default takes, kept to 1.1s over a CSS start state ([The hero entrance](#the-hero-entrance)).
- **Bound the expensive things:** blur, filter, shadow, canvas and shader work stay in isolated regions, and `will-change` goes only on the element that animates, only after a stutter was seen.
- [Performance](performance.md) has the cost of each property, the traps and the diagnosis.

## Tools

CSS first, always, for plain state. Every new page carries both scripted engines, each for its own work (HOUSE.md D5, G2, B1): GSAP for everything tied to the scroll and to time, and Motion (the library once called Framer Motion: `motion/react` in React, the `motion` package's `animate`, `hover`, `press` and `inView` outside it) for component state and interaction: press and lift, a menu sheet and disclosure with their exits, tabs, items that swap, the bento's tiles, a form's message, drag. Motion alone only for a single component or product UI with none of GSAP's work. The split is chosen with the direction and recorded in it, and no property of an element is animated from two places. Walk down and stop at the first tool that fits.

| Need | Tool |
|---|---|
| Hover, press, focus, colour, a menu, a dialog, a switch, a state toggled by a class or attribute | CSS transition |
| Entry on mount with no script state | CSS `@starting-style` |
| Motion decided in advance that has to stay smooth even when the page is busy, on a page with no scripted engine | CSS animation |
| Programmatic control at CSS performance, no library | The Web Animations API (`element.animate()`) |
| The hero entrance as one timeline, the reveal family, the scrubbed effect, the pinned chapter, smooth scrolling, split text, SVG morphing and stroke drawing, a layout change across the page | GSAP, the default engine: timelines, ScrollTrigger, ScrollSmoother, SplitText, MorphSVG and DrawSVG, Flip ([GSAP](motion-gsap.md)) |
| Exits of unmounted components, layout animation, springs, gesture-driven values, scroll values, on a page that needs none of the row above; in a React project, component state beside GSAP | `motion` |
| Continuity between two states | A view transition or a shared-element technique |
| A scroll relationship that itself carries meaning, on a page with no scripted engine | Scroll-driven CSS, with a robust fallback |

- A fade never justifies a new library or import, and no effect the current stack can already produce earns a dependency. A plain HTML page takes GSAP or no library at all; `motion` belongs to React.
- In an existing project, use its motion library and its tokens; a parallel system is a defect.
- Clean up with the component: stop loops, observers, timers and ScrollTriggers when it unmounts.
- If the task needs a component (a dialog, a menu, a sheet) and not an animation, take the kit's or the project's; a hand-rolled one loses focus management ([Components](components.md)).
- The scripted form of every scroll and time technique is in [GSAP](motion-gsap.md); the Motion forms for component state, and the CSS recipes, which are the same on every page, are in [Motion recipes](motion-recipes.md).

**What GSAP does on a page by default** (G3), at the default `motion` 9:

- The hero entrance as one timeline, the headline split by SplitText, over a CSS start state ([The hero entrance](#the-hero-entrance)).
- The reveal family, the scrubbed effect and the pinned chapter by ScrollTrigger, inside the scroll limits ([Scroll reveals and scroll limits](#scroll-reveals-and-scroll-limits)).
- Smooth scrolling by ScrollSmoother, on wheel and trackpad only.
- SVG drawing or morphing where the brand's material is vector, and Flip for a layout change.

**Motion beside it.** On every new page Motion does component state and interaction beside GSAP (D5); Motion alone only for a single component or product UI with none of the work above. Another approach: no library at all, right when every motion is CSS (motion 5 or less, with the CSS entrance), for a page whose brief turns D5 off.

Never for hover, press, menus, dialogs or other component state: those are CSS's and Motion's. GSAP changes how a motion is written, never how much of it a page carries: the dial, the frequency gate, the house durations and curves (written as GSAP eases in [GSAP](motion-gsap.md)), reduced motion (through `gsap.matchMedia()`) and [What may animate](#what-may-animate) all hold, and the smoother and the pin are GSAP's under X3's guards. Load only the plugins the page uses, register them once, create every animation inside `useGSAP` or a context and revert it when the component leaves ([Performance](performance.md)). It does this work because it does it best (G6), not because it is recommended elsewhere; work outside it, such as a component's exit or a drag, is Motion's.

## Tokens and cohesion

- **One rhythm.** Curves and durations are shared tokens, so everything on the page moves alike: three curves, six durations. Five hand-typed cubic-beziers that almost match is a consolidation finding.
- **Extend, do not fork.** If the project already has an `ease-out` token or a duration scale, use it.
- **Judge a value by its kind, not by the nearest number.** A 300ms menu is slow for a menu even though 300 is a token; a value inside the range for its kind is left alone. The converse also holds: a 300ms close on a menu is wrong although 300 is a token, because a menu is a repeated trigger and takes `--dv-duration-menu` ([The motion token scale](#the-motion-token-scale)). The ranges are context, not automatic failures, and a small distance from the default is not a defect.
- **When normalising existing motion,** move generic `ease`, `ease-in` and hand-rolled curves on surface motion (open, close, slide, resize, move) to `ease-out`. Leave curves that carry their own intent: `linear` on a loop, in-out on a swap, a declared overshoot, a component library's own tuned timing (a toast that ships with 400ms `ease` is cohesive with its own design).
- **When two motions fit, take the lighter:** a fade before a slide, a menu before a dialog, a change of state before a flourish.
- **Quieter,** as a mode: travel cut to 10 to 20px from 40px, softer easing, ornamental animation taken out, dramatic effects turned into gentle feedback, a restrained ease-out (a quartic one is a common choice), no bounce or elastic ever, and anything without a clear purpose removed ([Modes](modes.md)).

### The motion token scale

Devault's tokens for motion, one per kind of motion, taken from the house numbers ([Durations](#durations), [Exits](#exits), [Choreography and stagger](#choreography-and-stagger), [Distance, scale and blur](#distance-scale-and-blur)). A project with a scale of its own keeps it; a project with none takes this one. Every recipe in [Motion recipes](motion-recipes.md) reads from it.

| Token | Value | For | Range for the kind |
|---|---|---|---|
| `--dv-duration-press` | 100ms | Press feedback on a control | 90 to 150ms |
| `--dv-duration-hover` | 150ms | Hover, colour change, a tooltip showing, a small text or icon swap | 120 to 180ms |
| `--dv-duration-menu` | 200ms | Menus, dropdowns, switches, tabs, disclosure: anything opened often | 160 to 250ms, never over 200 on a repeated trigger (M2) |
| `--dv-duration-dialog` | 300ms | Dialogs, sheets, panels, a change of layout | 250 to 400ms |
| `--dv-duration-entrance` | 500ms | An entrance or reveal seen once | 400 to 600ms |
| `--dv-duration-focal` | 700ms | The one focal moment of a page | 600 to 1000ms |
| `--dv-stagger` | 40ms | The offset between like items, six at most, 300ms in all | 30 to 60ms |
| `--dv-stagger-hero` | 80ms | The offset between the hero's blocks, 1.1s in all | 60 to 120ms |
| `--ease-out` | cubic-bezier(0.22, 1, 0.36, 1) | Entering, opening, responding, and exits | |
| `--ease-in-out` | cubic-bezier(0.77, 0, 0.175, 1) | Travel across the screen | |
| `linear` | the keyword | Loops, progress, scroll-linked motion | |
| `--dv-ease-overshoot` | cubic-bezier(0.34, 1.3, 0.64, 1) | One declared playful arrival at `motion` 6 and up (M11); never a close | overshoot 0.1 to 0.3 |
| `--dv-lift` | 2px | A hover lift on an inner wrapper | |
| `--dv-shift` | 8px | A short slide: tabs, a step between two views, a swap | 4 to 8px |
| `--dv-rise` | 12px | The rise of an entrance or reveal | 8 to 16px, 24 at `motion` 8 to 10 |
| `--dv-scale-from` | 0.96 | Where an entering surface starts its scale | 0.9 at least |
| `--dv-scale-press` | 0.97 | A pressed control | 0.96 to 0.98, 0.98 on a full-width button |
| `--dv-blur-from` | 4px | An optional blur an entrance or a swap starts from | 2 to 8px |

Distance, scale and blur tokens give the value a motion starts from, never one it rests at: translation returns to 0, scale to 1, blur to 0. An exit runs at 60 to 70% of its entrance on the same curve and travels half the distance (M8), so a menu that opens in `--dv-duration-menu` closes in about 130ms; a symmetric pair (tabs, a switch, a disclosure) keeps one duration both ways.

### Tuning against the scale

How to set or correct a value, whichever scale the project uses.

- **Match by what the motion does, never by the nearest number.** Name the motion first (a dialog closing, a menu opening, a tooltip, a reveal, a hover lift), then take the token for that kind. A 300ms close on a menu is wrong because a menu is a repeated trigger, not because 300 is far from 200.
- **The frequency gate comes first.** Anything a visitor triggers again and again in one visit (navigation, tabs, switches, disclosure) takes `--dv-duration-menu` or less with no stagger (M2). Longer durations are for things seen once.
- **Easing.** `--ease-out` is the default for surface motion (opening, closing, sliding, resizing, changing position). Move a generic `ease`, an `ease-in` or a hand-made curve to it only on such motion; `linear` on a loop and `--ease-in-out` on travel keep their own intent.
- **Opening and closing.** An opening invites and a closing steps aside: the close is quicker, on the same curve, with half the distance and no blur, and is never delayed. Overshoot belongs to arrivals only, and to one of them a page.
- **Reversible pairs** keep one duration and one curve in both directions: sliding tabs, a switch, an accordion, an icon swap. Each reads as one motion that can run backwards.
- **Distance** shrinks with frequency and grows with ceremony. Beyond about 40px on anything but a full panel or sheet, travel reads as slow: bring it toward `--dv-shift` or `--dv-rise`.
- **Scale.** A large surface starts nearer full size than a small one needs to; a start under 0.9 reads as a zoom and rarely suits interface chrome.
- **Blur** softens a swap or an entrance, never a plain fade or a change of colour or theme, and stays at 8px or less.
- **Stagger.** `--dv-stagger` between like items, `--dv-stagger-hero` between hero blocks; keep offset times count under 300ms, so on a long list stagger fewer items rather than make the last one late.
- **Delay** filters out accidental triggers or orders two things, and never pads a slow animation. A motion that feels late gets a shorter duration before it gets a delay; a close and a hover-out are never delayed.
- **Hover in, hover out.** In is quick and direct on `--ease-out`; out is not slower than in and does not bounce.

## Lessons carried over from film

About 4,288 moves were measured across professional motion-graphics clips. What they teach belongs to film ([Film](video.md)); the findings below are the ones that calibrate a page, with frames turned into milliseconds at 30 a second (one frame is 33ms). The house numbers remain the rule. Single moments from that body of film, each with its duration, easing, use and what to avoid, are in [Catalogues](#catalogues).

| Film finding | Measured | On a page |
|---|---|---|
| Landing decelerates, leaving accelerates | 58% of landings ease out; 37% of exits ease in, against 16% of landings; 23 to 29% of exits still ease out or run linear (shrinking to centre, blurring out, swept by the camera). Entries put 60 to 72% of their travel into the first 133ms, then a tail of 0.4 to 0.6s with no bounce; a landing of 333 to 400ms reads as heavy and certain. An accelerating exit ends at its peak speed (a card going from 17 to 111px a frame) | `ease-out` lands. Exits also use `ease-out`, because a triggered close must answer at once; accelerate only an untriggered element leaving in 200ms or less |
| How long moves take | Median move 333ms; translate and scale entries 400ms; opacity 200ms; blur 233ms; translate exits 433 to 467ms, scale exits 333ms; quartiles 200 and 800ms; 13% are snaps of 67 to 100ms, 12% run past 1s. By property (25th, median, 75th centile): translate 200/400/800ms, scale 167/333/733, rotation 200/367/700, opacity 133/200/400, blur 133/233/333. Median travel 61px, scale change 0.25, blur 5px | Confirms 500ms entrances and 700ms focal moments as the long end. A page where every move is a 667 to 1000ms ease-out is slower than the whole professional sample |
| Opacity is the helper | Opacity enters in 200ms and leaves in 233ms; 23% of opacity changes are near-cuts of 67 to 100ms. Entries: 71% move, 8% blur in, 12% fade only, 16% cut | Opacity resolves faster than movement; an entrance pairs a fade with travel |
| Almost nothing fades | Things arrive by moving, cutting, unmasking or focusing. A fade suits a single object, a calm brand, a dissolve that is itself the meaning (privacy shown as dissolving), or a blur that copies a real gesture with a direction (a focus pull, a scroll, a whip) | A page fades more than a film does: a replacement in place cross-fades. Still, no entrance by opacity alone |
| No cross-fade between scenes | A hard cut in mid-motion with one matched object | Film only. A page has no scenes |
| A curve per role | One ease-out on everything is the loudest generated signature. Entrances land softly, exits accelerate over 200 to 433ms, counters and typing step (a number tied to a control eases in and out with it), drift is linear | The three house curves by job, and stepped values for counters and typing |
| Uneven stagger | Sibling gaps of 33 to 100ms, uneven (for example 100, 67, 67, 67); median gap 100ms; 55% of groups uneven, 45% metronomic; median group of four; a gap about half the move's length, so tails overlap; a whole wave under about 600ms, starting from the origin of the action. Whole words run slower (67 to 167ms; 267 to 400ms when led by a voice), and a closing group slower still (267ms). A uniform 100ms stagger, or the same small slide on every text (24px, 4 to 6px of blur, 40 to 80ms apart, every line held 1.2s), reads as generated; the test is whether every entry has the same distance and equal gaps | 40ms with treatment varied by role; hand-set uneven gaps at motion 8 to 10 |
| Varied decays | Entries that share a beat each take a different offset and tail, like a fan closing | Vary travel and duration by role |
| Each object its own path | A group sliding as one block is a default; each object has its own path, rotation and settle, then holds 0.8 to 1.0s | Inside the signature moment at motion 8 to 10 only. Elsewhere a group enters as one |
| One camera | To show a product in use, move one group that holds the whole UI (card, panels, chips, video); grounds stay fixed to the screen, a cursor and anything dragged sit on a layer above and scale with it, headlines fixed to the screen stay outside it, text is never zoomed separately. One transform reads as a lens, many tweens as animation | A stand-in that zooms or pans moves one wrapper |
| Arrive from oversize, spend scale once | A logo arrives from about 3.5 times its size, a cursor from 2 to 5 times, a thesis word from 0.39 of the frame height; nothing grows from zero. One or two things are ever bigger than the frame; most type is under a quarter of its height; the ending is usually smaller than the climax | Never `scale(0)`. The hero photograph settling from 1.05 is the page's form. A true from-oversize arrival is the signature moment, once |
| Pop in, then settle | A one-frame reveal of the final form at about 90%, then a settle of 3 to 10% over 233 to 467ms, not a morph | Scale from 0.9 or more, opacity resolved fast |
| A hard step is a system event | 16% of entries and 25% of exits are hard steps | Instant state for high-frequency UI and system events |
| Words leave fast | 60% of exits move; a word leaves in 100 to 133ms or in one frame. A fade leaves a ghost the eye must wait out | Short exits; remove at once where motion adds nothing |
| Exits are new motion | Not the entrance reversed: faster, accelerating, overlapping the next entrance by about 67ms | Overlap a swap; the path still runs back the way it came |
| Focus in place | Text that must not move resolves from blur: 12px to 0 with opacity 0.1 to 1, 133ms a word, words back to back; or 8, 6, 4, 1.5, 0px with opacity 0.12, 0.3, 0.65, 0.9, 1. It reads as focus; nothing types | One status line or word inside a moment or a stand-in, in the 8px form |
| Rack focus | With a UI behind a headline, blur the UI and not the type: 0.7, 5.5, 10, 11px over about 0.7s with 0.1 of darkening; a backdrop that must stay readable holds about 4px; focus returns by animating blur 4px to 0 over about 460ms, never by opacity | Inside the moment only, by `filter` on the stand-in (never an animated `backdrop-filter`), capped at 8px |
| Anticipation | A wind-up of 100ms opposite to the travel, or a 0.1s still before a press. Only 5% of moves carry one | The key move of the moment, at most |
| Entry offsets | Words start 20 to 50px below their slot (3 to 7% of the frame height) and decay over 400 to 500ms with a tail of 0.4 to 0.6s; a hero's first word starts 10 to 24% of the height away and each next word less (24, 18, 13, 13%); cards and panels are already mid-open on the first frame, 62 to 72% in after 133ms; identity objects scale from oversize or from 0.46 to 0.75 of rest over 267ms to 1s; type clears 3 to 6px of blur, status words 8 to 12px, a hero counter 12 to 17px, a logo 18px, over 133 to 267ms; an accent tint decays to ink over 133 to 567ms; opacity runs from 0.12 to 0.3 up to 1 in 133 to 200ms | Film scales. The 12px rise stands; an accent that settles to ink on arrival carries over |
| No dead frame | Anything held over 100ms keeps something alive (a drift of 1 to 3px a frame, 1.1 to 1.5 typically; a scale creep of 0.5 to 1%; a sweep, a caret, a counter tick, light moving on the ground); a locked frame reads as a slide; a designed breath of 0.6 to 1.5s before a payoff, with a stated reason, is wanted; only the payoff may be perfectly still, for 0.5 to 1.0s (a hero figure up to 1.2s). Holding each text 1.2s or more and then swapping it, or 7s on one card, is a default. Its measure of how much a film moves puts professional work at a median of 6.8, with the middle half between 4.4 and 9.8 | Film only. A page at rest is still, and that is right. Inside a timed sequence the finished picture holds between changes and holds are sized by reading time |

## Vocabulary

The words this module uses, and the ones a visitor or a brief may use to ask for an effect.

| Group | Terms |
|---|---|
| Appearing and leaving | *Fade* (opacity); *slide in* (from off screen); *scale in* (smaller to full, usually with a fade); *pop in* (a slight overshoot); *reveal* (uncovered gradually by a clip path or mask); *enter* and *exit* (what plays when an element is added or removed) |
| Sequencing | *Keyframes* (fixed points the browser fills between); *tween* (the in-between frames); *stagger* (items one after another with a small delay); *orchestration* (several animations timed as one); *delay*; *duration*; *fill mode* (holding the first or last frame's styles); *stepped* (discrete steps, like a countdown) |
| Movement | *Translate*, *scale*, *rotate*, *skew*; *3D tilt* or *flip*; *perspective* (a lower value exaggerates depth); *transform origin* (the anchor of a scale or rotation); *origin-aware* (growing out of the trigger, not the element's own centre) |
| Between states | *Cross-fade* (one fades out as another fades in, in the same spot); *continuity transition* (the same rectangle growing or shrinking); *morph* (one shape into another); *shared-element transition* (a thumbnail expanding into a card); *layout animation* (animating to a new size or position); *accordion* or *collapse*; *direction-aware* (one way forward, the other way back) |
| Scroll | *Scroll reveal* (plays on entering view); *scroll-driven* or *scrubbed* (progress tied to scroll position); *parallax* (layers at different speeds); *pin* (held while the page scrolls); *view transition* (the browser morphing between two states) |
| Feedback | *Hover effect*; *press feedback* (a small scale down); *hold to confirm*; *drag*; *swipe to dismiss*; *rubber-banding* (resistance past a boundary); *shake*; *ripple* |
| Easing | *Ease-out* (fast then slow); *ease-in* (slow then fast); *ease-in-out*; *linear*; *cubic-bezier* (a custom curve) |
| Springs | *Spring* (physics, not a set duration); *stiffness*, *damping*, *mass*; *bounce* (overshoot and settle); *perceptual duration* (when it looks finished); *momentum* and *velocity*; *interruptible* |
| Looping | *Marquee*; *loop*; *alternate* (forward then back); *orbit*; *pulse*; *float*; *idle animation* |
| Effects | *Blur*; *clip-path*; *mask* (like a clip path, with soft edges); *line drawing*; *text morph*; *skeleton* or *shimmer*; *number ticker*; *tabular numbers*; *typewriter* |
| Principles | *Anticipation* (a wind-up); *follow-through* (settling after the main move); *squash and stretch*; *perceived performance*; *frequency of use*; *spatial consistency*; *reduced motion* |
| Review | *Lead*, *support*, *decoration*, *static* (roles); *together*, *overlap*, *sequence*, *carry* (relationships); *beat* (a memorable moment of the page); *kind* (a family of motion counted against the budget) |

## How motion is reviewed

The method belongs to [Review](review.md) and the list of checks to [Checks](checks.md); this is what a review of motion examines. Lean toward reporting: a transition that functions yet feels slow, arrives from the wrong origin, runs too often or skips frames counts as a regression.

**Evidence.**

- Judge from frames, not from code or memory, and never from a single screenshot or a single element.
- Capture the same interaction and region twice, in normal and in reduced motion: before, first animated frame, evenly spaced middle frames, last animated frame, settled. Capture an entrance and its exit separately.
- Blank, half-loaded, wrong-region, stale or missing frames call for a new capture, not a verdict. A limit of the capture is an unmeasured check, not a pass.
- Play it slowed: 2 to 5 times the duration, or 10% speed in the browser's animation inspector, then frame by frame. Look for colours that show two states overlapping, easing that starts or stops abruptly, a wrong origin, coordinated properties out of step.
- Test gestures on a real device, and look again the next day. Then imagine the fiftieth use: if you would skip it, cut it.
- Without a browser, read every state from the code with its durations and curves, and report each check that could not be run as not verified.
- Still screenshots for a design review are taken with reduced motion on, or after motion has settled, so that reveals show their end state and nothing reads as missing.

**Continuity: five failure shapes.**

| Shape | What it is |
|---|---|
| Entrance replay | A CSS entrance that runs again on content already present |
| Cross-fade dip | Old and new opacities summing below 0.95 or above 1.05 across several samples, an additive blend over an opaque isolated layer included |
| Orphan linger | Old-only or new-only content whose animation outlasts the motion around it |
| End paint swap | The top item changing when the transition layers disappear |
| Start jump, end jump | A `box-shadow` switched off at the start or on at the end |

Also check content replaced during a morph, siblings changing stacking or being occluded, clipping, a late hover or focus lift, and artefacts on interruption. Old and new must keep brightness and legibility through a fade. A smooth box trajectory alone proves nothing, and in a view transition judge the captured old and new layers, not the new DOM.

**Craft.** Duration against distance and consequence, by kind. Exits faster than entrances. Arrivals decelerating. Bounce only with a reason. One focal moment, quiet supporting motion, a bounded total stagger. Cite frames and measured times; do not invent timing the capture did not measure.

**Reduced motion.** Compare matching states. Movement must be removed or substantially reduced while state, feedback and meaning stay visible. Full-length movement is a finding even when smooth, and a shorter duration alone does not prove reduced movement: examine the distance.

**The standards, in ten lines,** each mapped to a section of this module: justified; matched to frequency; responsive easing; under 300ms for UI; correct origin and nothing from `scale(0)`; interruptible; compositor-only properties; reduced motion and hover gating; asymmetric where the visitor decides; cohesive with the product. Block on sight: `transition: all`; `scale(0)`; `ease-in` on UI; animation on a keyboard or high-frequency action; keyframes on something triggered rapidly; an animated layout property; a parent custom property driving a child's transform; missing reduced-motion handling on movement; ungated hover motion.

**Order of fixes.** Delete; reduce; fix the easing; fix the origin; make it interruptible; move it to compositor properties; make the timing asymmetric; polish (a blur to mask a cross-fade, a stagger, `@starting-style`); accessibility and cohesion.

**An audit covers eight things:** purpose and frequency; easing and duration; physicality and origin; interruptibility; performance; accessibility; cohesion and tokens; missed opportunities (four at most). Report as a table of before, after and why, one row per finding, and always list what was deliberately kept and why, which is what separates a review from deleting every transition.

**Measuring a page that exists.** Useful when matching a customer's own site ([Reading references](reference-analysis.md)) and when checking a build against its plan.

- Drive each trigger (load, a staged scroll, hover, focus, press) and read the running animations (`document.getAnimations()`): real duration, delay, easing, iteration count and animated properties. A scroll observation that moves `transform` without opacity is parallax; a fixed position or a pin is a pin; an opacity change is a reveal. For time-driven motion record the cycle, the pause, the direction and any looping media.
- Bucket durations: 80ms or less instant, to 150 extra small, to 250 small, to 400 medium, to 700 large, to 1200 extra large, beyond that too long to be UI.
- Classify a curve: any y below 0 or above 1 is a spring or overshoot; x1 under 0.2 with x2 over 0.8 is in-out; x1 and y1 both under 0.2 is ease-out; x2 and y2 both over 0.8 is ease-in. The `ease` keyword counts as in-out.
- Name the feel: springy if any spring; responsive if more than half the curves are ease-out; smooth if more than half are in-out; mechanical if more than half are linear; otherwise mixed. Name keyframes by what they do: slide (on x, on y or both), fade, reveal (opacity with transform), rotate, scale, pulse (first frame equals last), or custom. Motion is scroll-linked when an `animation-timeline`, a view timeline or a scroll timeline is present.
- Find a stagger: three or more members with the same trigger, properties, duration bucket and curve, whose delays step by a positive median with each step within the larger of 20ms and half the median (one outlier allowed). Report the step, the count, the base delay, the duration and the curve.
- Score likeness between two pages on seven weighted aspects: feel 2, durations 2, easings 2, springs 1.5, keyframe kinds 1.5, scroll-linked 1, choreography 1. Feel scores 1 when it is the same and 0.5 for a neighbour (springy with responsive, responsive with smooth, smooth with mechanical, mixed with responsive or smooth). A duration has a tolerance of the larger of 40ms and 25% and scores 1 minus the difference over four tolerances; a copy that froze the motion scores 0 for it and a copy that invented motion 0.7. Easings are compared as each family's share; keyframes as the overlap of the kinds used. Springs and scroll-linking score 1 when both pages have them, 0 when the copy lacks them and 0.6 when only the copy has them. A stagger step matches within the larger of 20ms and 40%. Match what can be measured, and never claim a match that was not.

## For product UI

App screens are `operate` surfaces, and every rule above tightens.

- **Motion conveys state and nothing else:** change, feedback, loading, reveal. Nothing is orchestrated; only the short durations are used (a scale built for product UI stops at 120ms and 220ms).
- **150 to 250ms on most transitions.** People are in flow and must not wait for choreography.
- **No orchestrated page-load sequence and no entrance on first render.** A product loads into a task.
- **The frequency gate in full.** No animation on keyboard-triggered or 100-times-a-day actions; a command palette opens at once and its rows never move while filtering. Never stagger menu rows, tab content or frequent lists.
- **Functional data does not move for style.** A chart that redraws from zero on every mount and a number that counts up on load are decoration; a value that ticks from old to new after the user's own action is state.
- **Between screens,** keep spatial continuity (a shared element or a directional slide, one shared pair per navigation), forward to the left or up and back to the right or down. A dialog or sheet that is the expansion of the element that opened it grows from that element; a plain centred dialog scales from its centre.
- **Loading:** a skeleton or a spinner for real waits, nothing for waits under 300ms.
- **Material surfaces.** On a platform whose language is translucent material, a glass surface enters by animating its blur radius and scale together, so it reads as material arriving. On a page the blur stays fixed and the layer fades and scales.
- **Native apps** ([Native](native.md)): motion stays under 300ms as on the web. Platform navigation is longer (an iOS push is 350ms): match the platform for navigation and beat it everywhere else. Press feedback 100 to 150ms; a toggle, chip or small state 150 to 200ms; a sheet, dialog or drawer on a spring of about 300ms perceived; a screen transition is the platform default, not overridden. Without a finger: entering and leaving `ease-out`, moving on screen in-out, constant motion linear; anything a finger touches uses a spring. One table gives native micro-interactions as 150 to 300ms, easing out on the way in and in on the way out. A toast keeps the 300ms cap (it is uninvited, so quicker and quieter than requested motion; a web toast library's 400ms is the known exception), leaves the way it entered, about 20% faster, respects the safe-area insets, and a stack that reflows is tuned by eye. The built-in easings of native animation libraries are as weak as the browser's.

## Checks

| Id | What to verify | How to tell | Fix | Kind |
|---|---|---|---|---|
| MOT-01 | Every animation has a named purpose | The plan has one line per motion with one of the six purpose words | Cut the motion that has none | judgement |
| MOT-02 | The page stays inside its dial | Count kinds beyond feedback: none at 1 to 3; entrance and moment at 4 to 5; reveals and the scrubbed effect from 6; the pinned chapter with its parallax, smooth scrolling and the loop from 8 (the default 9 allows them all); never two of one kind; below 8, never more than three; smooth scrolling is not a kind. Beats on a tech page: three at most, never in neighbouring sections, the back third of the page calm | Remove the kind the dial does not allow | machine |
| MOT-03 | Repeated triggers are fast and unstaggered | A transition over 200ms, or any stagger, on nav, tabs, switches, disclosure or list rows; any animation bound to a keyboard action | 150 to 200ms on opacity or colour, or none | machine |
| MOT-04 | Nothing is hidden at rest | A base rule with `opacity: 0` or `visibility: hidden` that only script or an `animation` clears; a server-rendered `initial` hidden state | Hide inside the keyframe `from` with fill `both`, under a script-set class, or with `@starting-style` | machine |
| MOT-05 | The hero entrance is within spec | Runs once; one GSAP timeline by default, its start state CSS under a class the inline head script sets and lifts at 700ms, or CSS keyframes on a page without GSAP; nothing hidden without JavaScript; blocks 500ms (400 to 600), 80ms apart (60 to 120); over by 1.1s (a tech hero's one assembly 600 to 1200ms, settled by 1.5s); the visual never hidden; no loader, replay or typed headline; nothing below the hero animates on load | Bring to the house form | machine |
| MOT-06 | Reveals are within spec | Present only at motion 6 and up; one recipe; three sections at most; rise 12px (8 to 16; 24 at motion 8 to 10); 500ms; once; triggered when a fifth is visible (observer threshold 0.2, or ScrollTrigger `start: "20% bottom"` with `once`); shown once scrolled past or jumped over by an anchor; not per card, heading or footer | Reduce to one family on section visuals | machine |
| MOT-07 | The signature moment exists and is alone | One at motion 4 and up (a second only at 8 to 10 with eight sections or more); in its own section; not in a card; a still under reduced motion and on a phone (under 640px wide) unless it is light enough to run there; text readable without it; a scrubbed moment finished before its section's top is a fifth of the screen down | Add, remove or move it | judgement |
| MOT-08 | Only the three curves | A `transition` or `animation` using `ease`, `ease-in`, `ease-in-out` or bare `ease-out`; `linear` on an entrance; a `motion` ease given as a keyword string; a hand-typed cubic-bezier outside the tokens | Use the tokens | machine |
| MOT-09 | Durations fit their kind | Press 90 to 150ms; hover and colour 120 to 180; menu, tooltip, switch, disclosure 160 to 250; dialog, sheet, layout 250 to 400; entrance and reveal 400 to 600; focal moment 600 to 1000 (a developing photograph to 1.8s) | Bring to the default for the kind | machine |
| MOT-10 | Exits are shorter and quieter | Exit time 60 to 70% of the enter time; same curve; half the distance; same path back; no delay or stagger on a close; symmetric pairs equal | Shorten, simplify, remove the delay | machine |
| MOT-11 | Stagger is within spec | 40ms between items (30 to 60), six at most, 300ms in all; hero blocks 80ms; no parent entrance with staggered children; with equal gaps, the treatment (distance or duration) differs by role | Cap it, vary by role, or fade the group as one | machine |
| MOT-12 | Entrance values | Rise 12px; travel of 40px or more outside a full panel or drawer; scale from 0.96 or more, never under 0.9, never `scale(0)`; blur 4px, 8 at most; no fade resting below opacity 0.2; no entrance by opacity alone outside reduced motion and decoration | Use the house values | machine |
| MOT-13 | No overshoot outside its budget | A cubic-bezier with y below 0 or above 1; a `bounce` other than 0; elastic or back easing. Allowed: 0.1 to 0.3 in one moment of a playful direction at motion 6 and up, never on a close | `ease-out`, or bounce 0 | machine |
| MOT-14 | State changes are interruptible | An `animation` set on `:hover` or a toggled class; state set inside `animationend` or `transitionend`; input disabled during a transition | A transition; set state directly | machine |
| MOT-15 | Only safe properties move | `transition: all` or `transition-all`; `width`, `height`, `top`, `left`, `margin` or `padding` in a transition or keyframe; an animated `backdrop-filter`; animated blur over 8px | `transform` and `opacity`; grid rows for height; name the properties | machine |
| MOT-16 | Loops are within budget | Any infinite animation below motion 8 (a story loop included, unless the brief names it); more than one; on a non-tech kind; an ambient cycle under 8s, or one changing more than 10% of its pixels in 0.9s; two self-moving things in one 900px-tall window; no pause control on motion lasting over 5s; a pulse on something not live; a loop that runs off screen; a loader shown for a wait under 300ms | Remove, slow, pause or add the control | machine |
| MOT-17 | A story loop, where one is allowed in place of the ambient loop, keeps the story-loop rules | Cycle 2.5 to 4s; 600ms on the finished picture before the first cycle; one change every 1 to 2s, each 300ms or less; last 10 to 15% holds the finished picture; no restart in the first 800ms; a rewrite under 0.8s and never below 72% ink; two loops on one screen below the hero; life signs outside a looping visual (spinner 1s, live dot 2.4s, caret 1s, level bars 0.6s); a diagram pulse off its one cycle of 2.5 to 4s; an attention loop that starts before about 2.5s, repeats more often than about every 6s or runs past three rounds with no pause control | Hold the others; fix the cycle | judgement |
| MOT-18 | Reduced motion is handled per recipe | Movement, scale or blur with no `prefers-reduced-motion` guard; a state fade over 150ms under `reduce`; an entrance that still animates under `reduce`; a global rule removing all animation or forcing 0.01ms | Add the guard to the recipe; remove the global rule | machine |
| MOT-19 | Hover and press | Hover motion outside `(hover: hover)`; more than one hover signal on an element; a press scale under 0.95, or a press slower than 150ms; a lift on the element itself | See [Interaction](interaction.md) | machine |
| MOT-20 | Scroll-linked motion and smooth scrolling are within budget and done right | Any below motion 6; more than one scrubbed effect; an easing other than `linear` (`ease: "none"`) on it; body text as the target; no finished-state fallback; pinning, parallax or a smoother below motion 8; more than one pinned chapter, or one over three screens; a smoother, pin or parallax still running under reduced motion or below 768px; a smoother on touch; anchors, Space, the Page keys, the arrows, Tab or find that no longer move the page; wheel capture outside the pinned chapter; content left hidden after a fast scroll or an anchor jump; a smoother or pin from a library other than the page's engine; page-wide snapping the direction did not name | Reduce to the one effect and one chapter; guard with `gsap.matchMedia()`; route anchors and keys through the smoother; take both from the page's engine | machine |
| MOT-21 | Two engines, each with its job | A new page without both `gsap` and Motion; one property of one element animated from two places (CSS included); Motion doing GSAP's work (a timeline, ScrollTrigger, the smoother, SplitText, SVG morphing or drawing, Flip); GSAP used for hover, press, a menu, a dialog or other component state; a library imported for a fade | CSS for plain state; GSAP for scroll and time; Motion for component state and interaction (D5) | machine |
| MOT-22 | Motion is not the only cue | Remove the animation in thought: is the change of state still visible as colour, icon or label? | Add the static cue | judgement |
| MOT-23 | Spatial logic holds | An anchored surface with `transform-origin: center`; an exit on a different path from its entry; Next and Back sliding the same way | Origin at the trigger; same path; opposite directions | judgement |
| MOT-24 | Tokens, not near-duplicates | Several cubic-beziers or durations that almost match; one component livelier than the rest | Consolidate into the tokens | machine |
| MOT-25 | The business kind is respected | A loop, ticker, marquee, slideshow, count or shader on `product`, `service` or `place`; no visible hover layer on a `place` | Remove; restore the hover layer | judgement |
| MOT-26 | Count-up | More than one; a figure not in the brief; below motion 6; longer than 1000ms or shorter than 600ms; in a card; the final value missing from the HTML; a year, price or telephone number | Remove, or bring to the rule | machine |
| MOT-27 | Nothing blocks | A control unusable until an entrance or stagger ends; navigation waiting on an animation | Make it usable at once | judgement |
| MOT-28 | The motion was looked at | Frames exist for normal and reduced motion (before, first, middle, last, settled); cross-fade opacities sum to between 0.95 and 1.05; anything not captured is reported as not verified | Capture again, or report it | judgement |
| MOT-29 | Product UI stays quick | A transition outside 150 to 250ms on routine state; an orchestrated load or an entrance on first render; native motion over 300ms outside platform navigation | Shorten or remove | machine |

## Other approaches

- **The default dial.** House: `motion` 9 on every marketing page, with GSAP, smooth scrolling and a pinned chapter. Another approach: landing 4, pricing 2, waitlist 4 with native scrolling, the house until that day; right when the brief asks for a quieter or plain page, and the reading in `read` and `operate` modes.
- **How much moves.** House: by the dial, never two of one kind, and below motion 8 three kinds beyond feedback at most. Other approaches: a reveal on every section (right only when the brief asks for it); the entrance, one or two moments and the hover layer on every page whatever the dial (which is the house at motion 4 to 5); three primitives with one reveal; no per-section fade-ups at all; tiers at 1 to 3, 4 to 7 and 8 to 10.
- **Do state changes animate at all?** House: the frequency gate. Another approach: every state change (hover, active, expanded, modal) animates smoothly and never snaps, right for occasional changes (a dialog, an expansion) and wrong for repeated ones, which are instant or 150ms.
- **Hero entrance.** House: at motion 8 to 10 the h1's words from padded line masks over 1.1s and the rest about 1s each, 2.2s at most; at 7 or less four blocks, 500ms, 80ms apart, 1.1s at most; none in product UI. Other approaches: 700ms lines from word masks with a picture settling over 1.1s (kept as a variant, and its picture rule adopted: never hidden, settles by scale); 0.4 to 0.8s from a visible default; a single fade and rise of 6 to 12px; 300ms groups 100ms apart; 100 to 150ms steps.
- **A tech hero that assembles.** House: 1.1s. Another approach: one load-once assembly in the hero visual that settles by 1.5s, right at motion 6 and up on a tech kind when it is the signature moment.
- **Scroll reveals.** House: none below motion 6, then one family on three sections, 12px over 500ms, and 24 to 32px over 0.7 to 0.9s at 8 to 10; opacity only. Other approaches: every section rising 32px over 600 to 800ms; a subtle preset that reverses when the element leaves; none at all, which is the house below motion 6.
- **How many moments.** House: one, and a second only at motion 8 to 10. Another approach: two on every page of eight sections or more.
- **A photograph that develops.** House: 1.6 to 1.8s, kept as the one exception to a focal moment's 600 to 1000ms, because the picture is visible from its first frame and the moment runs once.
- **Easing.** House: three curves by job; the browser keywords give way to the tokens, except inside a third-party component's own tuned motion. Other approaches: one curve for everything; a curve per role, since one ease-out on everything is the loudest generated signature (the house agrees); `ease` for hover and colour, with a toast library's 400ms `ease` left as shipped; the bare `ease-out` keyword.
- **Accelerating exits.** House: `ease-out` on exits, and never `ease-in` on UI. Another approach: an ease-in, accelerating curve on every exit, right only for an element nobody triggered, leaving the screen in 200ms or less.
- **`linear`.** House: legitimate for constant motion. Other approaches: banned as a browser default; kept for spinners and marquees. Once it is confined to constant motion these agree.
- **Durations.** House: six values by kind. Other approaches: everything under 300ms except dialogs, drawers and toasts; no universal range at all; 300ms for colour and 500ms for layout, the slow end; three tokens of 120, 220 and 420ms; a click swap of 400 to 600ms in a hero visual, right for a swap the visitor triggers once and giving way to 200ms for tabs.
- **Exits.** House: 60 to 70%, half the distance, back along the entry path. Other approaches: 60 to 75%; a fixed 150ms with 4px of blur and 12px onward in the direction of travel, right for content replaced in place by the next item; about 20% faster on the same path; an exit as new motion rather than the entrance reversed.
- **Stagger.** House: 40ms, six items; an equal delay is acceptable only with the treatment varied by role; gaps that shrink inside 30 to 60ms at any dial; hand-set uneven gaps at motion 8 to 10. Other approaches: never a uniform stagger; always uneven gaps; 100ms between chunks (the hero's 80ms here); 500ms in all and eight children, which give way to 300ms and six.
- **Travel.** House: 12px. Other approaches: 32px; 24px, right at motion 8 to 10; 6 to 12px.
- **Springs.** House: bounce 0, with one declared exception. Other approaches: springs everywhere, right on native; bounce 0 by default with 0.1 to 0.3 after a drag; no overshoot ever, which is the house at motion 1 to 5; overshoot only under a declared spring posture.
- **Loops.** House: one loop a page, an ambient loop of 8s or longer, paused off screen, with a pause control past 5 seconds: on every new page Devault's animated gradient (D3, from motion 4); otherwise none below motion 8 and one on a tech kind at 8 to 10. Other approaches: story loops of 2.5 to 4s inside a card's visual, or one small loop of 4s or less, right as that one loop in place of the ambient one, inside a product stand-in at motion 8 to 10 on a tech kind, and below motion 8 only when the brief names it; no loops at all, which is the house below motion 8; an auto-scrolling marquee treated as a generated pattern, which holds below motion 8.
- **A loop off screen.** House: it stops doing work but keeps its clock, so it never visibly starts, stops or resumes on scroll. Other approaches: it simply stops; it never visibly starts or stops. The house does both.
- **A marquee.** House: eight or more supplied logos, or words, with a pause control, at motion 8 to 10. Another approach: real words only, never logos.
- **Parallax and pinning.** House: at motion 8 to 10, so on by default: one pinned, scroll-driven chapter of three screens at most, two decorative layers at 10%. Other approaches: no parallax at all, which is the house below motion 8; one or two pins and 5 to 15% travel on three or four layers; a chapters moment holding four screens, where the house stops at three.
- **Smooth scrolling and scroll-jacking.** House (X3): on by default, ScrollSmoother (GSAP holds the scroll, D5) on devices with a wheel or trackpad, native scrolling on touch, below 768px and under reduced motion; the pinned chapter is the house's scroll-jacking; anchors, the keyboard and find always move the page. Other approaches: native scrolling with no smooth-scroll library and no scroll-jacking, right at motion 7 or less, in `read` and `operate` modes, and when the brief asks for a plain page; page-wide snapping between full screens, right only when the direction names it. Detail in [Scroll and 3D](scroll-3d.md).
- **Reduced motion.** House: split by kind, gentler for state changes and the end state at once for entrances and reveals. Other approaches: gentler but never none; the end state at once for everything; an exported motion file that forces every duration to 0.01ms under `reduce`, overruled by "no global kill" and kept only as a property of a token file extracted from someone's site.
- **What may animate.** House: the bounded set. Other approaches: `transform` and `opacity` only, which is the house at motion 1 to 3; blur, `backdrop-filter`, `clip-path`, mask and shadow as fair game when smooth (the house takes all but an animated `backdrop-filter`); animated blur up to 20px (8px here); height tolerated for an accordion (grid rows here).
- **A glass surface arriving.** House: never an animated `backdrop-filter` on a page. Another approach: animate the blur radius together with scale, right on platforms whose language is material.
- **Fades.** House: a replacement in place cross-fades, with a small blur; no entrance by opacity alone. Other approaches: almost nothing fades, and never between scenes (right for film); a cross-fade for replacement in one container.
- **Where a dialog comes from.** House: anchored surfaces from the trigger, a centred dialog from its centre, a dialog that is the expansion of its trigger from that element (product UI). Other approaches: every dialog from its trigger; dialogs exempt and always centred.
- **Animated height.** House: six FAQ items or fewer stay open; more use native `details`, opening through grid rows. Another approach: nothing ever animates height, and every FAQ stays open.
- **Count-up.** House: one supplied figure at motion 6 and up; on `product`, `service` and `place` the figure stands still unless the brief asks. Other approaches: tech kinds only, in the hero or as its own moment, over 1000ms; real figures over 400 to 800ms; counting up freely; stepped values with shrinking jumps rather than a tween to a round value (adopted).
- **Pointer effects.** House: none by default; one at motion 8 to 10 on a tech kind. Other approaches: one as a moment; a magnetic pull on one or two elements.
- **Stillness.** House: on a page, stillness is the resting state. Another approach: no dead frame ever, right only inside a timed sequence.
- **Library.** House (B1, D5, G2, G3): CSS first for plain state; for scripted motion both engines on every new page, GSAP for timelines, scroll-scrubbed and pinned sequences, smooth scrolling, split text, SVG morphing and drawing and layout transitions, and Motion for component state, presence, gestures and springs. Other approaches: one engine a page, GSAP by default and `motion` where none of its work is needed, an earlier house default; `motion` as the default engine with GSAP chosen case by case, an earlier house default, right in product UI and component work; no library at all, right wherever CSS suffices.
- **Every state change animates.** House: the frequency gate. Another approach: a preset in which every state change animates, right for occasional changes only.

## Catalogues

| File | What it holds |
|---|---|
| [film-moments.jsonl](../data/catalogues/film-moments.jsonl) | 716 single moments of motion-graphics film, each with what happens, its duration, its easing, where it is used and what to avoid. The measured findings in [Lessons carried over from film](#lessons-carried-over-from-film) summarise them; reach for single moments when shaping a signature moment, a stand-in's story or a timed sequence |
