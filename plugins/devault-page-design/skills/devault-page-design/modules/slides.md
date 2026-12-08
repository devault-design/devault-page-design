# Slides

> Decks as single HTML files: the fixed stage and how content is made to fit it, slide types and density, the twelve safe presets and the 34-template catalogue (how to choose and how to hold a template), choosing a style by showing previews, animation, speaker flow, export, and the strategy, layout and copy-formula tables for persuasive decks. Out of the product's scope (the product makes one responsive page); this is a reference for the skill used directly. A slide is a fixed composition, a page is a reflowing document: never carry deck layouts onto a page, and read [Layout](layout.md) and [Responsive](responsive.md) for pages. Charts as a subject belong to [Diagrams and charts](diagrams-charts.md); type, colour and motion principles to [Typography](typography.md), [Color](color.md) and [Motion](motion.md); copy craft to [Copy](copy.md).

## Contents

1. Essentials
2. Workflow
3. The stage
4. Density and fit
5. Structure: strategies, layouts, goal to layout
6. Copy formulas
7. Choosing a style: presets, mood, previews
8. The template catalogue
9. Worked recipes
10. Colour and emotion
11. Charts and data
12. Images and visuals
13. Motion
14. Controls, editing, print, export, share
15. Changing an existing deck
16. Checks
17. Other approaches
18. Catalogues

## Essentials

1. **Author every slide on a fixed 1920 by 1080 stage and scale the whole stage.** `scale = min(innerWidth/1920, innerHeight/1080)`, centred, letterboxed; no breakpoints, no reflow, not even on phones. Slides are compositions; reflow breaks them.
2. **Switch slides with `visibility`, `opacity` and `pointer-events` on `.active` / `.visible`, never `display`.** A later `.slide-content { display: flex }` overrides `display: none` and shows every slide at once.
3. **Ask reading deck or speaking deck, then hold the limits.** Speaker-led: one idea per slide, 1 to 3 bullets, big type. Reading-first: self-contained slides, 4 to 8 bullets or 4 to 6 cards. Mixed needs take the closer mode (live persuasion low, async circulation high).
4. **Overflow is solved by splitting, never by shrinking.** No scroll, no overflow, no overlapping panels, no type below reading size (body 28px default on the stage; see Density).
5. **Show three real previews before building.** One safe preset, at least one catalogue template, one wildcard; each a real first slide of this deck with no process words on it. Never ask "do you want options".
6. **A chosen template is a recipe, not content.** Read only the chosen entry of the [template catalogue](#the-template-catalogue) in full; keep its faces, palette, decorative vocabulary, spacing rhythm and component grammar; never reuse its sample content; never borrow from a second template.
7. **Each template is a closed system.** One accent or a fixed palette, locked font roles, one depth vocabulary (hard offsets, hairlines, bevels or atmosphere), a stated density. Blur in a shadow is out unless the entry names it. A third typeface or a second accent breaks it.
8. **Match content volume to the template's density.** A packed grid or desktop-window system looks broken with one headline on it; a sparse essay or catalogue system looks broken when full.
9. **Verify in rendered screenshots, at 1280 by 720 and one phone viewport.** `scrollHeight` passes while a grid panel visually covers another; look at pixels.
10. **Include navigation and reduced motion.** Arrow keys, Space, Page Up/Down, Home/End, swipe or tap zones, a counter outside the stage; `prefers-reduced-motion` honoured; controls outside the stage, hidden in print.
11. **No generic look.** No purple gradient on white, no cookie-cutter cards, no unexamined default face (a very common one needs a reason from the brief); make a visual thesis (type, committed palette, layout system, one atmospheric device). The brief and brand kit outrank every default here.
12. **Persuasion decks follow an emotional arc.** Alternate "what is" and "what could be"; force a pattern break (full-bleed statement, quote, big number) at about 1/3 and 2/3 of the deck; one formula per slide type (PAS problem, FAB features, AIDA close).
13. **Charts carry real data in the template's own vocabulary.** Invented numbers are placeholders, declared and listed; no invented traction, awards or statistics.
14. **Images fit inside the stage and are never repeated** (except a logo on title and closing). If a slide is full, the image gets its own slide. Images come only from the customer or Devault-made assets; with none, CSS shapes, gradients and patterns are a first-class path.
15. **Contrast is still 4.5:1 (3:1 large).** Muted text made by opacity must be checked; a 32%-opacity tertiary tone is decoration, never reading text.
16. **One self-contained HTML file** (CSS, JS and self-hosted fonts inline; images by relative path), commented by section, with no external dependency. The one exception: a pinned charting library, only when the project already uses one or the user asks. Sharing is offered, never done unasked.

## Workflow

A deck is made in phases. The order matters because choices made late are expensive in a fixed-stage composition.

**Phase 0, mode.**
- **A, new deck**: go through the phases below.
- **B, PowerPoint conversion**: extract the text, the images and the speaker notes from the file; show the user the slide titles, content summaries and image counts and confirm; choose a style (Phase 2); rebuild in the chosen style keeping every word, image, the order and the notes (notes become HTML comments).
- **C, enhance an existing HTML deck**: read it first, then follow [Changing an existing deck](#changing-an-existing-deck).

**Phase 1, content discovery (new deck).** Ask everything in one message (a single structured-question form, or one numbered list), so the user answers once:
1. Purpose: pitch deck, teaching or tutorial, conference talk, internal presentation.
2. Length: short 5 to 10, medium 10 to 20, long 20 or more.
3. Content readiness: all ready, rough notes, topic only. If they have content, ask them to share it.
4. Density: low (speaker-led: big ideas, fewer words, breathing room) or high (reading-first: self-contained detail for async reading). The answer drives slide count, type scale, text per slide, layout density, and cinematic versus self-contained slides.

Do not ask about inline editing: it is a post-draft affordance, on by default unless the user asks for a locked or export-only file.

**Step 1.2, images (if the user supplied some).** Scan every file, look at each, and judge it USABLE or NOT USABLE with a reason, the concept it carries and its dominant colours. Design the outline around text and images together (three screenshots become three feature slides; one logo becomes title and closing), then confirm: looks good, adjust images, or adjust outline. If the user chose "no images", skip.

**Phase 2, style discovery.** Show, do not tell: most people cannot name a taste but can react to three real slides. See [Choosing a style](#choosing-a-style-presets-mood-previews). Then ask which they prefer (A, B, C by name, or mix elements; for a mix, ask what to take from each).

**Phase 3, generate.** Start the file from [The stage](#the-stage): the base CSS whole, the scaler and the controller. Take the entrances for the chosen feeling from [Motion](#motion) and the [feeling table](#feeling-to-motion-and-cues). Hold the density answer on every slide. The result is one file, and every part of it starts with a banner comment such as `/* === CONTROLS === */`.

**Phase 4, deliver.** Remove the preview files; open the deck; tell the user the file location, the style name, the slide count, the navigation (arrows, Space, swipe or tap), how to customise (`:root` variables for colour, the font link for type, the `.reveal` class for animation) and that inline editing exists (hover the top-left corner or press E, click text to edit, Ctrl+S saves). Offer revisions, editing text in the browser, or export and share.

**Phase 5, share (only after asking).** Offer: put it on a URL, export a PDF, both, or neither. Stop if declined. See [Controls, editing, print, export, share](#controls-editing-print-export-share).

## The stage

A deck is two boxes: an outer wrapper the size of the window, and inside it a stage of 1920 by 1080 CSS pixels that never changes size. Everything on a slide is measured in fixed pixels at that size. Viewport units and `clamp()` are for what lives outside the stage (controls, overlays), or for a small stand-in preview when a whole stage would be overkill. A minus sign in front of a CSS function (`-clamp()`, `-min()`, `-max()`) is dropped without warning; multiply instead, as in `calc(-1 * clamp(...))`.

### The mandatory base CSS

```css
/* viewport lock: no page scroll */
html, body { width: 100%; height: 100%; margin: 0; overflow: hidden; background: var(--stage-bg, #000); }

/* full-window wrapper */
.deck-viewport { position: fixed; inset: 0; overflow: hidden; background: var(--stage-bg, #000); }

/* the design canvas; JS sets transform: translate(x, y) scale(f) */
.deck-stage { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px;
  overflow: hidden; transform-origin: 0 0; background: var(--slide-bg, #fff); }

/* slides stack in the stage; hidden by default */
.slide { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: hidden;
  display: block; visibility: hidden; opacity: 0; pointer-events: none;
  background: var(--slide-bg, #fff); }
.slide.active, .slide.visible { visibility: visible; opacity: 1; pointer-events: auto; z-index: 1; }

/* media never escapes its slide */
img, video, canvas, svg { max-width: 100%; max-height: 100%; }

/* controls sit outside the slide design system */
.deck-controls { position: fixed; left: 50%; bottom: 22px; transform: translateX(-50%); z-index: 1000; }

@media print {
  html, body { width: 1920px; height: auto; overflow: visible; background: #fff; }
  .deck-viewport { position: static; overflow: visible; }
  .deck-stage { position: static; width: auto; height: auto; transform: none !important; background: none; }
  .slide { position: relative; display: block !important; visibility: visible !important;
    opacity: 1 !important; pointer-events: auto !important; width: 1920px; height: 1080px;
    break-after: page; page-break-after: always; }
  .slide:last-child { break-after: auto; page-break-after: auto; }
  .deck-controls { display: none !important; }
}
@media (prefers-reduced-motion: reduce) {
  /* entrances and reveals show their end state at once; state changes keep a fade of 150ms or less */
  .reveal { opacity: 1; transform: none; filter: none; transition: opacity 150ms linear; }
  .slide { transition: opacity 150ms linear; }
}
```

Reduced motion (house rule): entrances and reveals show their end state at once; state changes keep a fade of 150ms or less; movement, parallax, loops, particles and autoplay stop on a still. Each effect carries its own guard; there is no global kill switch.

### The scaler

```js
const deckStage = document.querySelector(".deck-stage");
function fitStage() {
  const k = Math.min(innerWidth / 1920, innerHeight / 1080);
  const left = (innerWidth - 1920 * k) / 2;
  const top = (innerHeight - 1080 * k) / 2;
  deckStage.style.transform = `translate(${left}px, ${top}px) scale(${k})`;
}
fitStage();
window.addEventListener("resize", fitStage);
```

- One transform, letterbox or pillarbox the rest. A web-component stage does the same with `scale = Math.min(innerWidth / designWidth, innerHeight / designHeight)` on a flex-centred fixed host with `will-change: transform` (design size read from attributes, defaulting to 1920 and 1080).
- The wrapper class on slide content is `.slide-content`; because it is a flex container in authored CSS, this is exactly why slides are switched with visibility and not display.
- When a template or reference states sizes in `vw`, `vh` or `clamp()`, read them as proportions of the design and convert them to 1920 by 1080 coordinates; they never become live reflow rules. This fixed-stage rule outranks any responsive note in a template entry.

### Default stage type scale and spacing

Title 112px, subtitle 34px, body 28px; slide padding 72px; content gap 32px. A per-content-type scale is in [Density and fit](#density-and-fit).

### Slide controller (required)

A deck controller (here `DeckController`) that: collects the `.slide` nodes; tracks `currentSlide`; runs the stage scaler; handles keyboard, touch or swipe, mouse wheel (lock wheel navigation for about 700ms so one flick is one slide); and `showSlide(index)`, which clamps the index and puts both `.active` and `.visible` on the current slide only. An optional progress indicator or page count lives outside the stage.

- **Keys**: ArrowRight, PageDown, Space next; ArrowLeft, PageUp previous; Home first; End last; R back to slide 1; digits 1 to 9 jump to that slide (0 to the tenth). Ignore keys while typing in an input or `contenteditable`, or with Meta, Ctrl or Alt held.
- **Touch**: on a coarse pointer, the left third goes back and the right third goes forward; swipe works too.
- **Overlay**: a bottom-centre pill (bottom 22px, black, radius 999px, 12px type, tabular numerals "n / total", previous and next buttons, a Reset with an R key hint). It fades in on navigation or mouse move over 260ms with `cubic-bezier(.2,.8,.2,1)` and hides after 1800ms idle. Mouse movement keeps it visible. Hidden in print.
- **Accessibility of the overlay**: `role="toolbar"` with `aria-label="Deck controls"`; the count is `aria-live="polite"`; each button has an `aria-label` and a `title` with its key; the tap zones are `aria-hidden`.
- **Print inside a shadow DOM**: `@page` is a no-op there, so inject `@page { size: 1920px 1080px; margin: 0 }` and `print-color-adjust: exact` into the document head.
- **Alternative frame for a reflow-light deck** (a lighter, older pattern): `.slide-deck` at 100vw by 100vh, and from 769px up lock to 16:9 with `max-width: calc(100vh * 16 / 9)` and `max-height: calc(100vw * 9 / 16)`, centred; slides absolute, flex column, padding 60px, opacity fade 0.4s; `.slide-content` always wraps content in the safe area with a gap of 16px. Its fonts are Space Grotesk (heading) and Inter (body), the title is gradient text (`background-clip: text`) at `clamp(32px, 6vw, 80px)` and line-height 1.1 (tablet at 768px: padding `32px 24px`, title `clamp(28px, 5vw, 48px)`, h2 `clamp(20px, 4vw, 32px)`, body `clamp(14px, 2.5vw, 18px)`; phone at 480px: padding `24px 16px`, title `clamp(22px, 6vw, 36px)`, h2 `clamp(18px, 4.5vw, 28px)`, body `clamp(12px, 3vw, 16px)`), and its chrome is a 3px progress bar fixed at the top in the primary colour (width transition 0.3s) plus controls fixed 30px from the bottom (16px on a phone): 40px circular buttons (32px on a phone) in `rgba(255,255,255,0.1)`, a 14px counter in `rgba(255,255,255,0.6)`, a click anywhere outside the controls advancing. Use it only for a small throwaway deck; the fixed stage is the default.

### Semantics

Use `section`, `nav` and `main`, keyboard navigation for everything, ARIA labels where a control has no text, and `prefers-reduced-motion`. Comment every section with what it does and how to change it.

## Density and fit

| Mode | For | Slide behaviour |
|---|---|---|
| Low, speaker-led | public talks, keynotes, live persuasion | one idea per slide; large type; strong hierarchy; generous negative space; 1 to 3 bullets; more slides rather than more words; visual metaphors, section beats, statement and quote slides |
| High, reading-first | reports, handouts, async review, detailed internal decks | self-contained slides; structured grids, tables, annotated diagrams, captions, concise copy; 4 to 8 bullets or 4 to 6 cards when readable; tighter but intentional spacing; strong hierarchy so it reads as designed, not as a pasted document |

- Baseline limits hold in both modes: no scrolling, no overflow, no overlap, no type below a comfortable size. Over the limit, split into more slides; do not shrink until cramped, and never let high density become clutter.
- Reading size on the stage (this module's judgement, scaled to a 1280 by 720 window at 0.667): body 28px by default and not under 24px for a speaking deck, labels and captions not under 18px; a reading deck viewed on a laptop may go to body 22px and labels 16px. Template recipes that specify smaller chrome (11 to 14px mono labels) hold only for chrome, never for body.
- When an element is added to an existing slide, count what is there first.
- Presenter pacing: a speaking deck wants more slides with fewer ideas, section beats between topics, and statement or quote slides where the speaker should talk.

### Type scale by content type (design px at 1920 by 1080)

| Content type | Primary | Secondary | Accent | Weight contrast | Tracking | Line height |
|---|---|---|---|---|---|---|
| hero statement | 120 | 32 | 14 | 700 / 400 | tight | 1.0 |
| metric callout | 96 | 18 | 12 | 700 / 500 | normal | 1.1 |
| feature grid | 28 | 16 | 12 | 600 / 400 | normal | 1.4 |
| quote block | 36 | 18 | 14 | 400 / italic | loose | 1.5 |
| data insight | 48 | 20 | 14 | 700 / 400 | normal | 1.2 |
| CTA action | 64 | 24 | 16 | 700 / 500 | tight | 1.1 |
| title only | 80 | 24 | 14 | 700 / 400 | tight | 1.0 |
| subtitle heavy | 56 | 28 | 16 | 600 / 400 | normal | 1.2 |
| body focus | 24 | 18 | 14 | 500 / 400 | normal | 1.6 |
| comparison | 32 | 16 | 12 | 600 / 400 | normal | 1.3 |
| timeline | 28 | 16 | 12 | 500 / 400 | normal | 1.4 |
| pricing | 48 | 20 | 14 | 700 / 500 | normal | 1.2 |
| team | 24 | 16 | 14 | 600 / 400 | normal | 1.4 |
| testimonial | 32 | 20 | 14 | 400 / italic | loose | 1.5 |

The secondary and accent columns sit under the reading sizes above. They suit a reading deck as they are; on a speaking deck lift them to the floor (secondary 24, accent 18) and keep the ratios between columns.

## Structure: strategies, layouts, goal to layout

### Deck strategies (choose by what the deck must do)

| Strategy | Slides | Structure | Arc |
|---|---|---|---|
| YC seed deck | 10 to 12 | Title, Problem, Solution, Traction, Market, Product, Business model, Team, Financials, Ask | curiosity, frustration, hope, confidence, trust, urgency |
| Guy Kawasaki 10/20/30 | 10 | Title, Problem or opportunity, Value proposition, Underlying magic, Business model, Go to market, Competition, Team, Projections, Status and ask | hook, magic, proof, ask |
| Series A | 12 to 15 | Title, Mission, Problem, Solution, Traction, Demo, Market size, Business model, Competition, Team, Go to market, Financials, Use of funds, Ask | traction, scale, vision |
| Product demo | 5 to 8 | Hook or problem, Solution overview, Live demo or screenshots, Key features, Benefits and pricing, CTA | curiosity, frustration, hope, confidence, urgency |
| Sales pitch | 7 to 10 | Personalised hook, Their problem, Cost of inaction, Your solution, Proof and case studies, Differentiators, Pricing or ROI, Objection handling, CTA and next steps | connection, frustration, fear, hope, trust, confidence, urgency |
| Sparkline (Nancy Duarte's shape) | varies | alternate the present and the possible ("what is", then "what could be") two or more times, then end on the new state | tension, release, resolution |
| Problem, solution, benefit | 3 to 5 | Problem, Solution, Key benefits, Proof, CTA | frustration, hope, confidence, urgency |
| Quarterly business review | 10 to 15 | Executive summary, Goals vs results, Key metrics, Wins, Challenges, Learnings, Customer insights, Competitive update, Next quarter goals, Resource needs | clarity, trust, confidence, evaluation, hope |
| Team all-hands | 8 to 12 | Opening, Wins, Metrics dashboard, Team spotlights, Product updates, Customer stories, Challenges, Roadmap preview, Q and A, Closing | warmth, confidence, trust, hope |
| Conference talk | 15 to 25 | Hook or story, Credibility, Big idea, three points each with evidence, Synthesis, Call to action, Q and A prep | story, teach, inspire |
| Workshop training | 20 to 40 | Welcome and objectives, Agenda, then Concept and Exercise pairs three times, Synthesis, Resources, Q and A | warmth, clarity, confidence, hope |
| Case study | 8 to 12 | Customer introduction, Their challenge, Why they chose us, Implementation, Solution details, Results and metrics, Customer quote, Lessons learned, Applicability, CTA | connection, frustration, trust, hope, confidence, celebration, urgency |
| Competitive analysis | 6 to 10 | Market landscape, Competitor overview, Feature comparison matrix, Pricing comparison, Strengths and weaknesses, Our differentiation, Market positioning, Strategic recommendations | clarity, evaluation, hope, confidence, urgency |
| Board meeting | 15 to 20 | Agenda, Executive summary, Financial overview, Key metrics, Product update, Sales and marketing, Operations, Team and hiring, Risks and challenges, Strategic initiatives, Upcoming milestones, Ask and discussion | clarity, confidence, trust, evaluation, hope, urgency |
| Webinar | 20 to 30 | Welcome and housekeeping, Presenter intro, Agenda, Hook or problem, Teaching content, Case study, Product introduction, Demo, Offer and CTA, Q and A, Resources | warmth, trust, curiosity, confidence, hope, urgency |

Pick by the job. Fundraising: YC seed, Series A or 10/20/30. Selling: the sales pitch or the product demo. Inside the company: the business review, the all-hands or the board meeting. On a stage: the conference talk or the workshop. Showing results: the case study or the competitive analysis. Generating leads: the webinar. Each strategy also implies the numbers it must show (traction and ask for fundraising, goals against results for a review) and a beat per slide: tag each slide with the emotion from its row's arc before choosing its layout.

### The sparkline and the pattern break

- Alternate "what is" (pain, frustration) with "what could be" (hope), ending in a new bliss. The system computes **pattern breaks at 1/3 and 2/3 of the deck**: a full-bleed statement, big number, quote or image that resets attention. In a 12-slide deck that is slides 4 and 8.
- Per slide decide: the goal sets the layout; the emotion sets the colour treatment; the content type sets the type scale; at the break positions use a full-bleed layout.

### Slide layouts (25) and the layout to animation habit

Openers and dividers: title, agenda, section divider, full-bleed image, big number. Argument: problem, solution, before and after, two-column split, comparison table, funnel. Evidence: metrics (three or four KPIs), chart focus, icon stats, quote with stats, testimonial quote, logo wall, product screenshot, video. Detail: feature grid (three to six cards), timeline, team, pricing cards. Close: CTA, questions. That is the working set of 25. For each one used, settle before building: its content zones, which side carries the visual weight, where any call to action sits, what it suits and what it does not, its grid columns, its card variant, metric style and quote style, its visual treatment and its entrance.

Habitual entrances: title, comparison, quote, two-column: fade up; problem, feature grid, timeline, team, pricing: stagger; solution, product screenshot: scale in; metrics: staggered scale; big number: count up; CTA closing: a gentle pulse.

Fixed grids on the stage, in design pixels: the title slide is a centred flex column; the two-column split is two equal fractions with a 48px gap, items centred on the cross axis; the feature grid is three columns at 24px; metrics are four columns at 16px. A web version of these would collapse at 768px and 480px; on the fixed stage they never collapse. Card variants: icon-left (features with icons), accent-bar (highlighted features), metric (numbers), avatar (team), pricing (tiers). Metric styles: gradient number, oversized (120px or more), inline sparkline, funnel numbers. Visual treatments: gradient-glow (titles, CTAs), subtle-border (problem), icon-top (feature grids), screenshot-shadow (product shots), popular-highlight (pricing, scale 1.05), bg-overlay (background images), contrast-pair (before and after), logo-grayscale (client logos).

### Goal and emotion to layout

| Slide goal / emotion | Layout | Direction and weight | Break? |
|---|---|---|---|
| hook / curiosity | split hero | visual right, 70 visual | |
| problem / frustration | card grid | | |
| agitation / fear | full-bleed stat | 100 text | break |
| solution / relief | split feature | visual left, 50 / 50 | |
| proof / trust | metric grid | numbers dominant | |
| social / connection | quote hero | 80 text | break |
| comparison / evaluation | split compare | | |
| traction / confidence | chart insight | chart left, 60 chart | |
| CTA / urgency | gradient CTA | 100 text | break |
| team / warmth | team grid | | |
| pricing / evaluation | pricing cards | | |
| demo / interest | split demo | visual left, 60 visual | |
| vision / hope | full-bleed hero | 100 visual | break |
| timeline / narrative | timeline flow | horizontal | |
| features / clarity | feature grid | | |

A background image, always behind an overlay (see [Images and visuals](#images-and-visuals)), suits six rows: hook, solution, social, CTA, team and vision. The other nine stay on a plain or tinted ground.

## Copy formulas

| Slide | Formula | Emotion | Shape of the line |
|---|---|---|---|
| Title or hook | AIDA opening, or a question | curiosity | a claim, the gain behind it, who already has it, then the ask |
| Problem | PAS | frustration | name the pain as a question, say how often it bites and what it costs, then name the fix |
| Cost or risk | cost of inaction | fear, urgency | what is lost per week or month while nothing changes, in the brief's own figure |
| Solution | before, after, bridge; or FAB | hope | the pain today, the state wanted, the product as the way across |
| Features | FAB | confidence | the feature, what it lets you do, what that gets you |
| Traction | a stack of proof | trust | numbers, then names, then a quote, strongest first |
| Social proof | a customer's words | trust | one quote with its name and role |
| Pricing | the value stack | confidence | what is included and what each part is worth, then the price |
| CTA | AIDA close, with urgency only if real | urgency | one action and the reason to take it now |

The working set of 25 formulas, with the slide each serves:

| Formula | Parts | Slide |
|---|---|---|
| AIDA | attention, interest, desire, action | opener or close |
| PAS | problem, agitation, solution | problem |
| 4Ps | promise, picture, proof, push | solution |
| Before, after, bridge | the pain now, the state after, the product between | before and after |
| QUEST | qualify, understand, educate, stimulate, transition | teaching |
| Star, story, solution | a person, their struggle, the resolution | case study |
| FAB | feature, advantage, benefit | features |
| What if | open on a possibility the audience has not pictured | title or problem |
| How to | promise a method and deliver its steps | teaching |
| Number list | a counted set of reasons, ways or tips | feature summary |
| Question hook | the question the audience is already asking | opener |
| Proof stack | metrics, logos and quotes piled by strength | traction |
| Future pacing | the audience's day after the change, in the present tense | solution or close |
| Social proof | people like the audience already did it | testimonial |
| Scarcity and urgency | a real limit or deadline | close |
| Cost of inaction | what the status quo costs over time | problem, agitation |
| Simple benefit | one outcome in plain words | any |
| Objection first | raise the doubt and answer it before anyone asks | objections |
| Comparison frame | set against the named alternative | comparison |
| Pain, claim, gain | the pain, the claim that answers it, the gain | problem and solution |
| One thing | the single idea to remember | key message |
| Riddle | open on a puzzle the talk resolves | opener |
| Hero's journey | the audience as hero, the product as guide, the change as the arc | whole deck |
| Value stack | the bundle and what each part is worth | pricing |
| Power statement | one short declaration | key message |

Honest-content floor: scarcity and urgency formulas need a real deadline or limit stated in the brief; the proof, number and testimonial slots stay placeholders until the customer supplies facts. See [Copy](copy.md).

## Choosing a style: presets, mood, previews

### The three previews (default, always)

Build three title slides, each its own small HTML file, that differ in type, colour, motion and overall look. Do not ask whether the user wants options or a picker: putting three real slides side by side is the default.

- **Mix**: one safe preset from the twelve below, at least one template from the [catalogue](#the-template-catalogue), and one wildcard. The wildcard is a second catalogue template or a look designed for this deck, whichever stands furthest from the other two for this occasion, audience, mood and content.
- Use the vibe the user gave; with none, read the mood from the occasion, the audience, the content and what is at stake, and keep the three far apart. A preset or template the user names becomes one of the three, and the other two are chosen around it.
- **Formal or high-stakes** (board, legal, regulatory, healthcare, investor update): a very quiet safe preset, a calm template of high formality, and a wildcard that is authoritative and specific to the brief (another restrained template, or a custom look that carries authority rather than ornament).
- **Expressive** decks: the safe preset stays as the legible fallback beside one strong template and a daring wildcard made for this context, unlike either.
- When no template fits well, the wildcard is custom or a second safe preset; never force a weak match. A sharp brief beats any catalogue entry.
- A usable supplied logo goes into all three (base64) so the user sees their own mark in three styles.
- The three files go to a scratch folder, each compact and self-contained with one animated title slide; open them for the user and delete them when the deck is delivered.

### Preview authenticity (non-negotiable)

A preview is the actual opening slide of this deck, never a test card.
- No process words on the slide: not "preview", "generated from", "template", "preset", "style option", "Option A", "B" or "C", no file name, path or label of where a look came from.
- No template or slug name and no requirement note ("sharp and provocative", "safe option", "audience: ...") on the slide; names go in the message to the user.
- The only chrome allowed is what a real deck carries: its title, a section title, the date, the author, the company, a page number, or a phrase taken from the user's material. Use the user's own title and subtitle.
- Read every visible string before opening the files and fix anything internal. A custom wildcard never says "custom", "wildcard" or "AI-generated".

### Mood to preset

| Mood | Presets |
|---|---|
| impressed, confident | Charcoal signal, Blue panel, Dark warm serif |
| excited, energised | Voltage split, Neon grid, Peach and lavender |
| calm, focused | Notebook, Literary, Swiss grid |
| inspired, moved | Dark warm serif, Cream editorial, Pastel pills |

### The twelve safe presets

Devault's safe presets are built from CSS shapes alone, never illustration, so each can carry a whole deck. Each row below is the full recipe.

| Preset (scheme) | Feel | Type (display / body) | Palette | Signature |
|---|---|---|---|---|
| Charcoal signal (dark) | confident, high-impact | Archivo Black 900 / Space Grotesk 400, 500 | `#1a1a1a`, gradient 135deg `#1a1a1a` to `#2d2d2d` to `#1a1a1a`, card `#FF5722`, text `#ffffff` | a coloured card on a dark gradient: number top left, navigation top right, title bottom left; large section numerals (01, 02); breadcrumb navigation with the current item at full opacity and the rest dimmed |
| Blue panel (dark) | bold, clean, professional | Manrope 800 / Manrope 400, 500 | `#0a0a0a`, `#ffffff`, blue `#4361ee` | a white upper panel over a blue lower panel, brand marks in the corners; an accent bar on the panel edge; a quote can be the hero |
| Voltage split (dark) | energetic, retro-modern | Syne 700, 800 / Space Mono 400, 700 | blue `#0066ff`, dark `#1a1a2e`, neon `#d4ff00` | electric blue on the left, dark on the right; halftone texture, neon badges, script accents |
| Dark warm serif (dark) | elegant, premium | Cormorant 400, 600 / IBM Plex Sans 300, 400 | `#0f0f0f`, text `#e8e4df` and `#9a9590`, warm `#d4a574`, pink `#e8b4b8`, gold `#c9b896` | content centred on dark; soft blurred circles overlapping in one corner; thin vertical accent lines; italic display type as the signature |
| Notebook (light) | editorial, tactile | Bodoni Moda 400, 700 / DM Sans 400, 500 | outer `#2d2d2d`, page `#f8f6f1`, tabs mint `#98d4bb`, lavender `#c7b8ea`, pink `#f4b8c5`, sky `#a8d8ea`, cream `#ffe6a7` | a cream paper sheet on a dark ground, tabs with vertical labels down the right edge, binder holes down the left |
| Pastel pills (light) | friendly, approachable | Plus Jakarta Sans 700, 800 / 400, 500 | `#c8d9e6`, card `#faf9f7`, pills pink `#f0b4d4`, mint `#a8d4c4`, sage `#5a7c6a`, lavender `#9b8dc4`, violet `#7c6aad` | a white rounded card with a soft shadow on the pastel ground, an action icon in one corner, and a column of equal-width pills on the right edge whose heights run short, medium, tall, medium, short |
| Peach and lavender (light) | playful, modern | Outfit 700, 800 / 400, 500 | peach `#f5e6dc`, lavender `#e4dff0`, badges mint `#c8f0d8`, yellow `#f0f0c8`, pink `#f0d4e0` | peach on the left, lavender on the right with a faint grid over it; badge pills with icons; rounded buttons |
| Cream editorial (light) | witty, personality-led | Fraunces 700, 900 / Work Sans 400, 500 | cream `#f5f3ee`, text `#1a1a1a` and `#555`, warm `#e8d4c0` | content centred on cream; small geometric marks (an outlined circle, a line, a dot); heavy bordered boxes for calls to action; a conversational voice |
| Neon grid (specialty) | futuristic, techy | a wide geometric display face with a clean grotesque, both open-licensed | navy `#0a0f1c`, cyan `#00ffcc`, magenta `#ff00aa` | particle backgrounds, neon glow, grid patterns |
| Command line (specialty) | developer, hacker | JetBrains Mono only | `#0d1117`, green `#39d353` | scan lines, a blinking cursor, code-style colouring |
| Swiss grid (specialty) | clean, precise, Bauhaus | Archivo 800 / Nunito 400 | white, black, red `#ff3300` | a visible grid, asymmetric layouts, geometric shapes |
| Literary (specialty) | editorial, literary | Cormorant Garamond / Source Serif 4 | cream `#faf9f7`, charcoal `#1a1a1a`, crimson `#c41e3a` | drop caps, pull quotes, fine rules |

- Notebook's tab labels are the only preset text tied to the window size (`clamp(0.5rem, 1vh, 0.7rem)`); on the fixed stage give them a fixed size at the design scale.
- Neon grid asks for a trait, not a family: take a wide geometric display face and a clean humanist grotesque from [Typography](typography.md), open-licensed only (house T3). Every face named in the table is open-licensed.
- Fonts (house T1 to T3): no face is banned or defaulted; a very common one (Inter, Roboto, Poppins, Montserrat, Space Grotesk, Playfair, Fraunces) needs a reason from the brief, the brand kit or the chosen recipe. Faces come from the kit's open-licensed catalogue, self-hosted (for a single-file deck, embedded as base64 woff2), four files at most, only the weights used, `font-display: swap`, a metric-matched fallback; ask for a trait, not a name. A family named in a preset or template is that recipe's request; where the catalogue lacks it, take the nearest by trait. A recipe built on the system stack by identity (the bordered grid and the desktop-window recipe in [Worked recipes](#worked-recipes)) names Segoe UI, Tahoma and the like, which resolve to whatever the viewer's machine has and are never embedded. Mono as a label voice is a recipe choice (the brief or chosen template wins); outside a recipe, code and figures use the system `ui-monospace` stack.

### Feeling to motion and cues

| Feeling | Animations | Visual cues |
|---|---|---|
| dramatic, cinematic | slow fade-ins 1 to 1.5s, large scale transitions 0.9 to 1, parallax | dark backgrounds, spotlight, full-bleed images |
| techy, futuristic | neon glow (`box-shadow`), glitch or scramble text, grid reveals | canvas particles, grid patterns, monospace accents, cyan, magenta, electric blue |
| playful, friendly | bouncy spring easing, floating or bobbing | rounded corners, pastel or bright colours, hand-drawn marks |
| professional, corporate | subtle and fast, 200 to 300ms, clean slides | navy, slate, charcoal; precise spacing; data visualisation |
| calm, minimal | very slow, gentle fades | whitespace, muted palette, serif type, generous padding |
| editorial, magazine | staggered text reveals, image and text interplay | strong hierarchy, pull quotes, grid-breaking layouts, serif headlines with sans body |

### The custom wildcard

- The no-generic rules hold: nothing chosen because it is the default (face, colour or layout), no purple on white, no interchangeable cards; it fits the occasion, audience, mood and density.
- It states one visual idea on purpose: type with character, a palette it commits to, a layout system you could recognise again, and a single strong device for atmosphere or graphics.
- It must stretch to a whole deck: from the title slide you can already picture its section, content, quote, comparison and closing slides.
- Chosen, its preview's CSS and layout become the recipe. Faces, palette, decorative vocabulary, spacing rhythm, grid logic and component grammar carry to every slide; missing layouts are designed inside the same system, never borrowed from another; the deck stays on the fixed stage, in one file, and checked by eye.

## The template catalogue

Devault's 34 deck templates live in [slide-templates.json](../data/catalogues/slide-templates.json). Each entry is a complete closed system: its look, the stage it assumes, its type, its palette, its layouts and its motion. Treat the file as a menu read in two passes, so that only one full entry ever shapes the deck.

### Read order

1. Scan every entry's look and stated fit against the user's purpose and mood. A stated fit is a hint, never an industry filter: a template made for galleries may suit a research readout.
2. Shortlist two or three and use only their look, type and palette to build title-slide previews. Keep the previews far apart.
3. Once the user chooses, read that one entry in full and work from it alone. Never hold several entries open while building.
4. Place each candidate on three axes before shortlisting: formality (low, medium-low, medium, medium-high, high), density (the same five steps) and scheme (light, dark or mixed). A board deck wants the top of the formality scale; a brainstorm the bottom; a reading deck tolerates the dense end, a keynote the sparse end.

### Holding a template

- An entry is a style recipe, never content. Keep its faces, palette, decorative vocabulary, spacing rhythm and component grammar; do not reuse its sample slides or imitate it so literally that the user's material comes second.
- A complete recipe states: its tokens (colours; each type role's family, size, weight, line height, tracking and case; spacing; the canvas; components), the fixed-stage policy, its key traits and density, colour use, type, layout, depth, shapes and surface treatment, what it forbids, how it handles CJK text, how to extend it, and its known gaps. Where an entry is silent on one of these, decide it once, write the decision as a comment in the deck, and keep it on every slide.
- **Extending a template** (five to ten rules per recipe, the same in spirit everywhere): chrome stays where the recipe puts it; two or three accents a slide at most; new lists use the recipe's own bullet glyph; no new faces. **Gaps to close every time**: fonts that come from a web font service are self-hosted instead (house T3); placeholder charts get the real data or are declared; motion the recipe leaves undefined comes from [Motion](#motion).
- **Density is part of the recipe**, and content must meet it:
  - **Sparse**: one hero moment a slide, an essay or catalogue page, generous margins. Crowd it and it reads as a mistake.
  - **Full but not crowded**: every region committed, still spacious.
  - **Dense**: a grid filled edge to edge, packed application chrome, one element per bordered region, or three to six cards a slide. Leave it half-empty and it reads as broken.
- **Closed systems.** A recipe locks one accent or a small fixed palette (maximal systems close their set at four to nine colours; everything else forbids a second accent), locks each face to its roles, uses one depth vocabulary and states its density. Radius signals the style: most recipes use none; some are built on full pills (999px) for chrome or chips; soft systems use 20 to 36px cards. Never mix radii in one system. Where a recipe calls for grain or a paper texture (typically 4 to 16% opacity), keep it: without it the surface goes flat.
- **Case and emphasis are per recipe.** Some set every display line in capitals; others never do. Emphasis may be upright bold colour inside italic, an italic or coloured `<em>`, `<em>` as an upright colour change, or no italic and no underline at all. Use exactly what the chosen entry defines.
- **Charts** are drawn by hand in SVG or CSS in the recipe's vocabulary (series in its accents, a sticky-note system in note colours). A library is the exception in [Charts and data](#charts-and-data).
- **Motion**: most recipes are still or nearly so; a few move (a slow 0.9s pan on `cubic-bezier(0.77, 0, 0.175, 1)`, a marquee, a starfield). A recipe that is deliberately still stays still.
- **CJK text**: tracking 0; looser leading (body about 1.55 to 1.85, display about 1.0 to 1.25); no capitals forced on Hanzi; full-width punctuation; a space between Hanzi and Latin letters or digits. Two ways to set it: *swap*, where any element containing Chinese takes a CJK face in place of the Latin one; or *stack*, where the CJK face follows the Latin face in the family list so each script finds its own. Open families that serve: Noto Serif SC (700, 900), Noto Sans SC, LXGW WenKai TC, ZCOOL KuaiLe, ZCOOL XiaoWei, Yozai, Long Cang.

## Worked recipes

Full specifications of distinctive closed systems, kept as models. They show how completely a depth vocabulary has to be pinned down before a deck can hold it, and any one of them can seed a custom wildcard. They are not catalogue entries: once a catalogue template is chosen, its own entry rules.

### Pixel arcade

- Palette: a near-black ground, void `#0A0E27`; navy `#0F1B3D`; three neons, cyan `#5EDCF4`, pink `#F0A6CA` and yellow `#F4D03F`; lavender `#E2D5F2`; white. Tektur display, Chakra Petch body, Space Mono for labels and chart values.
- A 4px pixel unit for every offset, border and bracket; hard stacked shadows; scanlines, grain and a CRT vignette on every slide; starfields and pixel particles on dark hero and CTA slides; L-shaped corner brackets on cards; navy slides alternating with coloured grid slides (pink, cyan, lavender); content max-width 1200px.
- Depth is zero-blur shadows snapped to 4px: buttons carry a six-piece shadow (three navy offsets stepping 4px down-right, then three coloured halo offsets stepping 8px), hero text a two-layer text shadow (yellow +4/+4, navy +8/+8), cards a 6px navy shadow or an 8px yellow shadow on the featured tier.
- Charts run cyan, then pink, then yellow, with Space Mono labels. Eyebrows are label pills (navy background, yellow Space Mono, 0.2em tracking, uppercase). Pair navy with at least one neon glow per region.
- Never round a corner (radius only on SVG donuts), blur a shadow, swap the three faces for Inter, Roboto or Space Grotesk, put neon text on a neon surface (deep navy on pink, cyan or lavender grids), or add a fourth neon.

### Biennale poster

- Paper `#E9E5DB`, paper-deep `#DCD6C4`, sun `#F1EE2E`, sun-soft `#F8F39B`, haze `#F0DA7C`, indigo ink `#1B2566`, ember `#E26B4A` only as a 15 to 22% corner bloom. Instrument Serif (display, numerals, quotes; 400, line-height 0.84 to 1.06, tracking -0.018 to -0.04em), Archivo (body; 600 uppercase labels at 0.16 to 0.32em), JetBrains Mono (numbers; page number at 75% opacity bottom right).
- A radial sun bloom on every surface, a yellow full-bleed panel or column, 1px ink hairlines; no cards, shadows or radius. Never a drop shadow, rounded corner, border over 1px, bold Instrument Serif, a second text colour (all text full-opacity ink) or an inverted ink panel (ink ground only for chart bars and rules); never Inter, Helvetica, system-ui or Times.

### Pastel neobrutalism

- Black `#000`, white, offwhite `#FFFDF5`, pink `#FE90E8`, blue `#C0F7FE`, green `#99E885`, yellow `#F7CB46`, cream `#FFDC8B`; Inter 800 to 900 uppercase (tracking -0.01 to -0.03em) and Space Grotesk 400 to 700 for labels.
- A 4px border always carries an 8px offset shadow; a 3px border a 4px shadow; shadows are solid black, zero blur, bottom right. Only the close frame uses a coloured (yellow 12px) or white (6px on black) shadow. Palette locked at five pastels; no sixth pastel, no coloured borders. Slide backgrounds cycle pastel per slide (offwhite cover, blue intro, green chart, pink quote, yellow split, black close); tilted stars, rectangles and badges at plus or minus 2 to 12 degrees; a label-pill eyebrow on every region; slide padding 60px.

### Cream and blue consulting

- Cream `#fdfae7`, cobalt `#1e2bfa` (the only accent), text `#111111`, muted `#6b6b6b`, light `#9a9a9a`, card `rgba(30,43,250,0.04)`, border `rgba(30,43,250,0.2)` at 1.5px, positive `#059669` and negative `#dc2626` (inline text only). Space Grotesk 300 to 700 (headings, numerals, uppercase eyebrows at 0.08em) and Inter 300 to 600 for body.
- The cobalt accent carries every emphasis (eyebrows, metrics, CTAs, chart fills, step circles); headlines stay near-black `#111` at -0.02em. Tinted cards at 10 to 14px radius, 100px pill chrome, every header a cobalt eyebrow left plus a tag pill right, a 60 by 4px accent line; the only shadow is the CTA hover, `0 8px 24px rgba(30,43,250,0.25)`. No second accent, no solid cobalt borders, no square corners, no card shadows.

### Tilted script poster

- White, dark `#1C1410`, red `#D8000F` (the only accent), light `#F5F2EF`. Shrikhand display 200 to 320px (tilted), Libre Baskerville body (line-height 1.5 to 1.75), Space Grotesk 600 uppercase 2 to 3px tracked red labels.
- A multi-line Shrikhand title stack with at least one line rotated -5 to -6 degrees and one red; red numerals; double-border tables (3px outer, 1.5px inner); 4px red left-bar cards; a three-step decreasing-opacity stacked text shadow (2/2, 4/4, 6/6) on red display text over red panels. Never a second accent, rounded corner (except a 4px hint pill), blurred shadow, default disc bullet, Shrikhand for body or Baskerville for labels.

### Protest broadsheet

- Ink black `#111111`, ink-alt `#1A1A18`, fire orange `#E85D26`, cream `#F0ECE5`, muted `#888880`, hint `#505048`, border `#282826`. Barlow in every text role (400 to 900; lowercase display about 187px at tracking -0.04em, h2 -0.02em), IBM Plex Mono uppercase 0.1em for all chrome.
- Two registers only: dark for documentation, orange for declaration. Hairlines 1px are the only chrome; one display moment per slide; bullet lists capped at 3 with orange "/" markers; chrome suppressed on cover, chapter, statement, quote and end slides. Display is sentence or lowercase at weight 900 (uppercase only for the mono chrome); no italic, no underline, no serif companion, no cream text on orange.

### Ink-border studio

- Cream `#EFE9D9`, ink `#0F0F0F`, green `#1F8A4C`, pink `#F06CA8`, orange `#E85A1F`, yellow `#F5C518`. Archivo Black uppercase (jumbo 220, hero 160, xl 140, lg 100, md 96, sm 84, xs 72px; line-height 0.92; tracking -0.01em), Space Grotesk body (28px, 1.4), JetBrains Mono 24px labels (0.06 to 0.14em). Three families only; never centre body text.
- 4px ink borders on every structure (3px internal, 2px top-bar pill, a 3px dashed rule on the process slide). Hard shadows in exactly two sizes: `24px 24px 0 colour` plus `24px 24px 0 4px ink` for featured blocks, and `18px 18px 0 ink` for stacked blocks. No blur, gradient, glow, rounded cards or pure white.
- Tokens: slide gutter 96px, chrome gutter 64px, grid gap 28px, cell padding 32px, step padding 28px, top-bar top 48px, meta bottom 40px, table cell padding `18px 26px`. Components: stat cell (4px border, padding `28px 32px`), step card (4px border, padding 28px, height 420px, a CSS triangle arrow 18/18/24px), table (4px border on cream-2, 3px lines, ink header in cream Archivo Black 28px), marker block, stamp (340 by 340 pink, rotate -6deg, 4px cream border), kicker block (ink background, cream mono 24px at 0.14em, padding `8px 16px`). Stat-cell fills: green (cream text), pink, cream, orange (cream text). Table columns carry pink, green and orange fills. The marker block is a 46px pink label with `24px 24px 0 orange` and `24px 24px 0 4px ink` shadows; bar-chart bars take 3px ink borders; the decorative circle is yellow with a 4px ink border; the stamp's inner circle is 50%.
- New slides keep the chrome frame, content starts 96px from each side, pair a display headline with mono labels in data sections, put hard shadows only on a single featured element (not grid cells), alternate cream cards with accents and end on green, rotate only by -4 or -6 degrees, use CSS-only geometric icons. A headline beside a right-hand diagram may be held to a width of 1000px or 900px.

### Desktop windows

- Grey `#c0c0c0`, light `#d4d0c8`, dark `#808080`, navy `#000080`, bright `#0000a0`, light blue `#1084d0`, green `#008000`, red `#800000`, yellow `#808000`, cyan `#008080`. MS Sans Serif stack (Segoe UI, Tahoma, Geneva, Verdana) at integer px (12, 13, 14, 16, 18, 22, 30, 32), Press Start 2P 20 to 24px once or twice, VT323 22px (16px nav hint).
- Window anatomy: title bar (padding `4px 8px`, 14px bold white, navy gradient; inactive `#808080` to `#a0a0a0`), body (padding `20px 24px 24px 24px`), an optional status strip; slide padding `24px 32px 44px 32px`; window max-width 1200px; group box padding `20px 18px 16px 18px` with its title at top -10px, left 12px painted in the parent background; a KPI tile is a group box with a 30px navy metric, a green delta and 12px grey context.
- Bevel: raised is 2px white top and left, 2px black right and bottom, plus `inset 1px 1px 0 white` and `inset -1px -1px 0 #404040`; sunken is 2px `#404040` top and left, 2px white right and bottom; pressed buttons invert. No blurred shadows, coloured borders, rounded corners or hover states.
- Parts: window button 20 by 18px; button padding `6px 24px 14px`; nav dot 12px beveled (active navy with a 4px white centre); progress bar 24px tall (16px in cards), a sunken white well with 2px padding and a solid navy fill; table 14px, header `#c0c0c0`, cell border `1px #c0c0c0`, zebra `#f0f0f0`, padding `6px 10px`; tree rows 14px with a 24px indent; scrollbar 16px; window icon 18px square, white with a 1px black border and an 11px bold navy letter; tree rows carry a +/- expand marker and a folder or file glyph; rule 1px `#404040` over 1px white, margin `14px 0`; vertical separator 2px `#404040` plus 1px white, margin `0 12px`. Persistent chrome: nav dots bottom centre, a 12px counter bottom right, a VT323 hint bottom left.
- Never leave a window without its three-button cluster, use title-case window names, use `rem`, `em` or `clamp()` for body type, use Press Start 2P or VT323 for body, add modern saturated brand colours, or build a sparse one-headline slide: the system reads as broken when it is not dense application UI.

### Sticky-note board

- Sticky colours yellow `#ffe066` / `#ffd43b`, blue `#a5d8ff` / `#74c0fc`, pink `#ffc9c9` / `#ff9f9f`, green `#b2f2bb` / `#8ce99a` (135deg gradients), orange `#ffcc80`, purple `#d0bfff`, white note with a 2px ink border, ink `#2d2a26`. Shrikhand display, Zilla Slab body (300 to 700), Caveat for notes.
- Depth is a soft shadow, the one place a worked recipe allows blur: `box-shadow: 2px 3px 15px rgba(45,42,38,0.15), 0 1px 3px rgba(45,42,38,0.25)`. Hero and statement notes rotate plus or minus 1 to 3 degrees, accents plus or minus 5 to 15 (never beyond 15), alternating direction; every headline note carries a pin, hero notes a pin and tape.
- Parts: pin 16px (`radial-gradient(circle at 30% 30%, #ff6b6b, #c92a2a)`, shadow `0 2px 4px rgba(45,42,38,0.25)` plus `inset -2px -2px 4px rgba(0,0,0,0.2)`) at top -12px; variants blue (`#4dabf7` to `#1864ab`), green (`#69db7c` to `#2f9e44`), gold (`#ffd43b` to `#f59f00`); tape 80 by 25px `rgba(255,255,255,0.4)` at top -15px rotated -2deg; feature icon 60px with a 3px ink border; photo frame white with 1rem padding; chart canvas white with 2.5rem padding rotated about 1deg; stat row 1px dashed `rgba(45,42,38,0.2)`, padding `1rem 0`; timeline connector a 60px quadratic curve at 0.3 opacity, dash `8 4`, rows alternating with `flex-direction: row-reverse`. Backgrounds: cork (radial ellipse plus warm browns plus an SVG plus-sign pattern at 15%), paper (cream gradient plus a 40px grid at 8%), warm (radial glows in yellow, blue and pink over cream); a grain overlay tile (fractal noise, 256 by 256, 0.04) at z-index 9999; a custom 24 by 24 SVG thumbtack cursor with a 12 by 12 hotspot (a flourish for a pointer-driven deck; omit it where the cursor must stay the system's).
- Never a plain white note without the 2px border, semantic meaning in note colours, Shrikhand for body or Zilla for headlines, a pinless headline note, more than 1 to 4 main notes plus 1 to 2 floating accents, or a floating note without a background.

### Type as mass

- Near-black `#1C1C1C` (alt `#242422`), acid yellow `#F5D200` (alt `#F0CC00`); text on dark at 0.58 and 0.32 yellow, on light at 0.62 and 0.35 near-black; borders `#2E2E2C` or `rgba(28,28,28,0.18)`. No grey and no third colour: muting is by opacity only. Barlow 900 uppercase (display about 230px, line-height 0.9, -0.02em; h1 -0.02em; h2 -0.01em; stat -0.03em) and IBM Plex Mono 500 at 0.06em for metadata only.
- Every headline needs all three: weight 900, uppercase, negative tracking; always the surface accent colour (yellow on dark, near-black on yellow); emphasis only by weight contrast 900 against 400; no italic or underline; headlines fill at most about 60% of a slide. Chart default bars are muted, the highlighted bar the full accent.
- Motion is sharper than the navy briefing's (0.65s entrances, 0.85s slide transition): 0.5s entrances and a 0.75s slide transition, keyframes fade-up, fade-in, reveal-right, reveal-left, scale-in with delays 0 to 6 ("agency urgency, not editorial grace"). Components (its `vh` and `vw` gaps translate to design proportions on the stage; `gap-sm` 1vh is about 11px, `gap-md` 2vh about 22px): bar borders 1px, stat card 2px top rule, compare divider 2px on the left panel only, chart baseline 2px, image placeholder in an alt tone with a centred mono label. Set wholly in Chinese, it swaps Barlow for Noto Serif SC 700 (CJK first), body line-height 1.75 to 1.85, display 1.15 to 1.25, letter-spacing 0, no uppercase, no full stop on headlines.

### Pinned essay

- A single navy field `#2A3870` (alt `#343F80`, deep `#1F2858`, mid `#34407A` for compare panels), type yellow `#E8D85C` at 100, 62 and 32%, emphasis `#F5E168`, dusty teal `#3A7878` only for the pin note, kickers, the 28 by 1px rule, list counters and the large quote mark. Cormorant Garamond italic 400 for every headline, DM Sans body, Courier Prime mono.
- Deliberately still: animation and slide durations are 0 (instant cuts), no shadows, radius or gradients, one surface with no light variant or inversion. Components: pin annotation bottom-left (bottom about 0.9 of the vertical padding, left at the horizontal padding, max-width about 22vw, 1.15vw Courier Prime 500 in teal, 0.3vh line gap), kicker 0.72vw Courier in teal at 0.1em, numbered list by CSS counter in teal mono (2em column, 0.5em gap), centred pin stat with 1px 20%-yellow dividers (the last drops its border), bars 32% yellow by default and full yellow for the accent, image placeholder with a 1px dashed border, `rgba(42,56,112,0.12)` fill and min-height about 28vh. In Chinese (the quote mark becomes 「 in teal at 7vw, about 134px on the stage; CJK baseline `vertical-align: -0.05em` with `font-feature-settings: "palt"`) keeps Latin in Cormorant italic and falls CJK to LXGW WenKai TC, body in Noto Serif SC; emphasis becomes Noto Serif SC 700; display line-height 1.15 to 1.25.

### More in brief

- **Solid colour regions**: coral `#E85D5D`, cream `#F5F0E8`, black `#1A1A1A`; Bebas Neue (tracking 2px, 4px hero, 12px jumbo) and Inter; hard-edged solid colour regions, a 45deg diagonal hatch at 6% over coral regions.
- **Navy briefing**: navy `#1C2644`, cream `#F0ECE3`, text warm `#E2DCD0` (never `#FFF`), one antique gold `#C8A870` for rules, italic emphasis and numerals only; Source Serif 4, DM Sans, IBM Plex Mono; navy and cream surfaces alternate freely.
- **Bordered system grid**: a native system stack with no web fonts (display 900 uppercase, body 500), 3px black borders meeting with no gaps, hard black shadows 6px or 4px only, arrow-prefixed CTAs ("→ ").
- **Blue graph paper**: paper `#F0EBDE`, ink cobalt `#1F2BE0`; Newsreader 400 only; a permanent graph-paper grid, 1.5px hairline frame top and bottom, pixel-stack bar charts.
- **Twelve by eight grid**: every slide a 12-column by 8-row grid inset 40px with 12 or 18px gaps, 4 to 8 panels placed by span; lemon `#E6FF3D` is fill only, never text.
- **Emerald cover**: emerald `#3CD896`, navy `#0F1A5C`, oat `#F1E9D6`; Bodoni Moda 900 and Manrope; a double-rule ornament (two 4px rules, 3px apart).
- **Forest monograph**: forest `#192b1b`, cream `#e8e4d6`, terracotta `#c8524a` (never a fill); Playfair Display 400 only (never bold), Jost 300, JetBrains Mono 300; a 6% watermark numeral on chapter slides.
- **Pink after dark**: ink `#060507`, pink `#ED3D8C`, blush `#F5EDF1`; DM Serif Display up to 600px (add `padding-bottom: .1em`); an off-centre radial surface, 8% film grain and a 1px interior frame inset 36px are all mandatory; pink halo text shadow is its one glow.
- **Clay sketchbook**: peach clay `#F0C8A0`, charcoal the only colour; Syne and Space Grotesk; double-stroke offset borders, blob radii, rotations of plus or minus 0.5 to 3 degrees; never medium radii.
- **Mid-century green**: dark green `#232E26`, cream `#EDE6D0`, orange `#C07030` inline only; Bricolage Grotesque 700 and 800 in mixed case (never uppercase); a low wood-brown glow bottom right on every dark slide; no cards.
- **Soft spread**: paper `#F2EEDF`, ink `#2A241B`, pastels as card fills only; Cormorant Garamond 500 (italic drops to 400) and Work Sans; translucent white cards at 24 to 36px radius (minimum 14px).
- **Single-ink riso**: paper `#FAF1E2`, one rust ink `#B53D2A` used at 100, 78, 50, 32 and 10% opacity only; outlined (never filled) cards at 1.5px; 4px radial-dot paper texture at 10%.
- **Pill wallpaper**: every text container a 9999px pill (large panels 2rem radius) with a 2px outline, hard offset shadows 4, 6, 8 and 12px in low-opacity ink, 5 to 8 floating tilted pills as wallpaper.
- **Campaign poster**: blue `#2C2CDC`, orange `#F2A03A`, red `#E83A2A` (shadow only), cream `#F4E9D6`; Alfa Slab One, Caveat Brush (never body), DM Mono exactly 24px; stacked double text shadow scaling with font size; 6px ink borders.
- **Museum catalogue**: bg `#EDE8E0`, taupe `#8A8178`; Playfair Display 400 only (never bold), Inter; single 1px taupe lines, at most two thin rings per slide at 20 to 50% opacity, crossed-diagonal image placeholders.
- **Ink on ivory**: cream `#FAFADF`, ink `#1A1A16`; Jost 200 display and 300 body, Lora italic only for pull quotes; 1px black rules as the only divider; content in the middle 60 to 70%.
- **Fashion tri-tone**: three hex values and no others: blush `#F2B6C6`, butter `#F2D86A`, burgundy `#7A1F35`; faces and an overlay vocabulary locked the same way.

## Colour and emotion

Use tokens: every colour is a CSS variable (`var(--color-primary)`, `var(--slide-bg)`); never a raw hex inside a component or slide. (This module's recipes quote hex values because the recipe is the token's definition.) On a page, colour tokens are the house names in [Color](color.md); on a deck, name roles the template defines.

| Emotion | Background | Text | Accent / device | Card |
|---|---|---|---|---|
| frustration | dark surface | minimal | | subtle border |
| hope | accent bleed | dark text | full-bleed | |
| fear | dark background | primary text, stats only | glow primary | glow |
| relief | surface | icons | accent bar | |
| trust | elevated surface | metrics | | subtle border |
| urgency | primary gradient | white text | CTA button, full-bleed | |
| curiosity | dark with glow | gradient text | badge, glow | |
| confidence | surface | | chart accent | |
| warmth | dark surface | | avatar ring | |
| evaluation | elevated surface | | highlight | comparison cards |
| narrative | dark background | | timeline dots | |
| clarity | surface | icons | | feature card |
| interest | dark with glow | | demo highlight | glow |

Stay clear of the stock looks: a purple gradient on white, the default indigo `#6366f1`, a timid palette spread evenly across five colours. One dominant colour with a sharp accent reads as chosen. A drop shadow with no job is a tell; hard offsets, hairlines or atmosphere read as made on purpose.

## Charts and data

- Charts are for real data. A placeholder series is declared and listed; never an invented traction, ARR or growth figure presented as fact.
- **Default**: draw charts as inline SVG or CSS in the template's own vocabulary (most templates do; bars are hard-coded placeholders in demos). **A charting library** (house B3: none on a page; a simple chart is inline SVG) is for a deck used directly in a project that already has one, or when the user asks: pin an exact version (for Chart.js, a 4.4 release such as 4.4.7) and name it as the deck's one external dependency. Bar, line, pie, doughnut and radar are the usual types.
- A library chart container is `width: min(80%, 600px)`, height `clamp(200px, 40vh, 350px)` for a small web deck; on the fixed stage give it fixed design pixels. Config: `responsive: true`, `maintainAspectRatio: false`, legend hidden when a title says what it is, grid colour `rgba(255,255,255,0.05)` on dark, ticks `#B8B8D0` on dark; a line series `borderWidth: 3`, `tension: 0.4`, `fill: true` with the deck's primary colour at 10% alpha underneath.
- Series colours follow the template's accents (the pixel arcade runs cyan, then pink, then yellow). When a persuasion slide exists to make a point with numbers, draw a real chart, not a CSS ornament that only looks like one.
- Chart types that earn a slide: vertical bars (3 to 12 categories, axes labelled), horizontal bars, line (time series, with point markers so a screen reader has values), area, pie, donut, stacked, grouped and 100% stacked bars, funnel, gauge, sparkline, scatter, bubble, heatmap, waterfall, treemap, radar, bullet, timeline, Sankey, KPI card, progress bar, comparison table, icon array. Each type's use, misuse, density limit and pitfalls are in [diagram-types.json](../data/catalogues/diagram-types.json); [Diagrams and charts](diagrams-charts.md) covers choosing and encoding. On a slide also settle where the chart sits in the layout, how it is drawn in CSS or SVG, and its text alternative.
- On a stage with a diagram: if a 16 by 9 layout will not fit, drop the level of detail (fewer nodes) rather than shrinking type below the reading floor.

## Images and visuals

- **CSS visuals are first class**: with no images supplied, gradients, shapes and patterns carry interest. Presets use abstract shapes only, no illustrations.
- **Rights and honesty**: every image is the customer's own or a Devault-made asset. Never a stock URL, never a fetch from someone else's server. When a slide sits on a picture, its overlay and text position follow the slide's job: hero, a dark gradient with the words centred; vision, a brand-colour gradient, words left; team, a dark gradient, words at the bottom; testimonial, a dark blur; CTA, a brand-colour gradient; problem, the picture desaturated and darkened; solution, an accent gradient, words right; demo, a dark gradient, words left. A dark overlay can be a 135deg gradient from 90% to 70% of near-black (`rgba(13,13,13,…)`), with the slide's content lifted above it (`z-index: 1`).
- **Placement**: use relative file paths, because a deck is viewed locally and base64 bloats the file (base64 only for a logo inside a preview, or a small logo where a single-file deck must travel alone). Put the logo centred on the title slide, screenshots in two-column layouts with text, full-bleed images behind text sparingly. Never repeat an image across slides except a logo on title and closing.
- **Image preparation** (what to do, not which tool): a square logo on a rounded aesthetic gets a centred square crop with an elliptical alpha mask saved as PNG; an image over 1MB is downscaled to a longest side of 1200px at quality 85 with a high-quality resample; a wrong aspect ratio is cropped by hand. Save processed files with a `_processed` suffix and never overwrite originals.
- **Image sizes on a slide** (fixed design pixels, not viewport units): a picture never wider than its column and no taller than about 400px, scaled to fit whole (`object-fit: contain`), corners 8px. A screenshot also gets a hairline of white at 10% opacity, 12px corners and a deep soft shadow (8px down, 32px blur, black at 30%). A logo stays under about 200px tall. Tint the hairline and shadow to the style's accent, and leave the shadow off wherever the template forbids one.
- Optional flourishes, only where the style invites them: a cursor with a trail, a particle canvas, parallax, a 3D tilt on hover, buttons that pull toward the pointer, numbers that count up. They suit a deck like the Neon grid preset or the pixel arcade, and never a restrained or formal one.

## Motion

- **One orchestrated staggered load beats scattered micro-interactions.** CSS only is the default; use a motion library only when the deck is React. Match speed to the feeling (see the table in [Choosing a style](#feeling-to-motion-and-cues)): corporate 200 to 300ms, cinematic 1 to 1.5s.
- **Reveal default**: `.reveal` starts `opacity: 0; transform: translateY(30px)` with `transition: opacity 0.6s var(--ease-out), transform 0.6s var(--ease-out)`; `.slide.visible .reveal` resolves to `opacity: 1; transform: translateY(0)`; stagger children by transition delay 0.1s, 0.2s, 0.3s, 0.4s. House easing: `--ease-out` is `cubic-bezier(0.22, 1, 0.36, 1)` for entering and responding, `cubic-bezier(0.77, 0, 0.175, 1)` for travel across the screen, `linear` for loops and progress; the keywords `ease`, `ease-in` and `ease-in-out` are not used. For a dramatic deck, the sharper expo curve `cubic-bezier(0.16, 1, 0.3, 1)` may replace the entering curve.
- Other entrances: scale in (`scale(0.9)` to 1, 0.6s, the default), slide from left (`translateX(-50px)`), blur in (`filter: blur(10px)` to 0 over 0.8s). A strategy deck may use slightly shorter timings (keep the 0.6s defaults unless matching one): a 30px fade-up at 0.6s; a scale from 0.9 at 0.5s; children staggered at 0.5s each with delays from 0.1 to 0.4s; a 1s count-up; all on the house ease-out.
- Slide-to-slide: an opacity fade of 0.4s is the plain default; the type-as-mass recipe uses 0.75s, the pinned essay 0 (instant).
- Backgrounds that move nothing but still add depth: two or three radial gradients layered over the base colour as a mesh; grain from an inline SVG noise filter; a faint structural grid of 1px lines in white at 3% every 50px. A 3D tilt on hover sets `perspective(1000px)`, turns the card up to 10 degrees toward the pointer, and returns it flat when the pointer leaves.
- Regular timing reads as automation: where it matters, make delays uneven and give the key word a longer gap (see [Motion](motion.md)).
- **Troubleshooting**: fonts not loading, check the font URL and the family name; animations not firing, check the observer runs and `.visible` is added; scroll snap not working, `scroll-snap-type: y mandatory` on `html` and `scroll-snap-align: start` on each slide (only for a scroll deck); mobile trouble on a scroll deck, drop heavy effects below 768px and reduce particles; performance, `will-change` sparingly, animate `transform` and `opacity`, throttle scroll handlers.
- Honour `prefers-reduced-motion`.

## Controls, editing, print, export, share

**Inline editing** is included by default after the first draft. The edit toggle is hidden and revealed by a hover hot zone or the E key; edits autosave to local storage (wrap storage access in try and catch) and the file can be saved.
- The corner zone (`.edit-corner`) is a fixed 80 by 80px square at the top left, stacked at z-index 10000 with a pointer cursor. The button (`.edit-button`) sits one layer above it, resting at opacity 0 with pointer events off, and fades in over 300ms on the house ease-out when it carries `.is-shown` or `.is-editing` (opacity 1, pointer events on).
- Show the button from JavaScript, never with a CSS sibling rule: while the button ignores the pointer, moving from the corner toward it ends the hover, and the button disappears before it can be clicked. Entering the corner cancels any pending hide and adds `.is-shown`; leaving it starts a 400ms timer that removes `.is-shown` unless editing is on; the button follows the same two rules; a click on either switches editing. E switches it too unless focus is already inside a `contenteditable`; the button's tooltip says "Edit mode (E)".

**Print and PDF**: the print CSS above lays each slide on its own page at design size. A PDF is a static snapshot: animation is replaced by its final state; say so. A reliable route is a headless browser that opens the deck at 1920 by 1080, captures each `.slide` and merges the pages (about 20MB for 18 full-resolution slides; offer a 1280 by 720 render when the file passes 10MB, which cuts size by 50 to 70%); the print stylesheet gives smaller vector PDFs. Slides must use the `.slide` class for either route, and image paths must be relative.

**URL sharing**: ask first, never publish unasked. A deck that goes on a URL must travel with every referenced image: files named in `src` are found, files named in CSS `background-image` or odd paths may be missed, so deploy the folder with the HTML and check the live page for broken images; prefer hyphens to spaces in file names; redeploying overwrites the same URL. Anything that publishes follows the owner's approval rules, not this module's convenience.

## Changing an existing deck

Fit is the biggest risk when enhancing a deck.
1. Count the existing elements on the slide and check them against the density limits before adding anything.
2. Images go inside the 1920 by 1080 canvas; if the slide is already at maximum content, the image goes on a new slide or other content is reduced first. Never add an image without checking the stage is not already full.
3. New text: 4 to 6 bullets at most; over that, split into continuation slides.
4. After every change, confirm four things: the stage still holds 16:9, every text fits inside its card, no two panels overlap, and screenshots at 1280 by 720 and at one phone size look right.
5. If a change will cause overflow, split content automatically and tell the user; do not wait to be asked.

## Checks

| ID | What to verify | How to tell | Fix | Type |
|---|---|---|---|---|
| SLD-01 | The stage is 1920 by 1080 and scaled as a whole | `.deck-stage` computed width 1920 and height 1080; `transform` has one `scale()` | add the stage and scaler; remove content breakpoints | machine |
| SLD-02 | Slide switching uses `visibility`, `opacity`, `pointer-events` | no `display: none` toggling on `.slide`; only the active slide is visible in a screenshot | use `.active` and `.visible` | machine |
| SLD-03 | No slide scrolls or overflows | for each `.slide`, `scrollHeight <= 1080` and `scrollWidth <= 1920` | split the slide | machine |
| SLD-04 | No panel covers another | rendered screenshot at 1280 by 720: every card's text fully visible; bounding boxes of sibling panels do not intersect | rework the grid or split; `scrollHeight` alone is not a pass | judgement |
| SLD-05 | Bullet count within the density mode | speaker-led 1 to 3; reading 4 to 8 (cards 4 to 6); added text at most 4 to 6 | split into continuation slides | machine |
| SLD-06 | Reading size | at 1920 design size, body at least 24px (28px default) and captions at least 18px on a speaking deck; reading deck body at least 22px and labels at least 16px | raise type or cut words; do not shrink | machine |
| SLD-07 | Text contrast | 4.5:1 (3:1 large); text made by opacity measured on its actual background | choose a stronger tint; opacity-only muting under 4.5:1 is decoration only | machine |
| SLD-08 | Keyboard, touch and controls | arrows, Space, Page Up and Down, Home, End work; left third back and right third forward on a coarse pointer; controls outside the stage; toolbar labelled | add the controller and overlay | machine |
| SLD-09 | Reduced motion honoured | with `prefers-reduced-motion: reduce`, durations near zero and no auto-moving effects | add the media query | machine |
| SLD-10 | Preview authenticity | visible text of each preview contains no template name, option label, file path or requirement note | rewrite the chrome with real deck content | judgement |
| SLD-11 | Preview mix | three previews: one preset, at least one catalogue template, one wildcard; they differ clearly | replace the closest pair | judgement |
| SLD-12 | One recipe, not a blend | fonts, palette and decorative vocabulary all come from the one chosen template or custom design; no third typeface or second accent | remove the stray element | judgement |
| SLD-13 | Density matches the template | a sparse-philosophy template is not crowded; a dense one is not a single headline | adjust content volume or change template | judgement |
| SLD-14 | No repeated image | the same image file appears on at most one slide (logo excepted on title and closing) | replace or remove | machine |
| SLD-15 | Pattern breaks in a persuasion deck | slides at about 1/3 and 2/3 are full-bleed statements, quotes or big numbers | convert those slides | judgement |
| SLD-16 | One self-contained file | CSS, JS and fonts inline; section comment blocks present; relative image paths resolve; the only external request, if any, is the pinned charting library the project or user asked for | inline, self-host or fix paths | machine |
| SLD-17 | Invented content is declared | every figure, logo, testimonial not from the brief is marked placeholder and listed | mark or remove | judgement |
| SLD-18 | Print CSS gives one slide per page | print preview shows 1920 by 1080 pages, no controls | add the print block | machine |
| SLD-19 | Blurred shadows absent where the template bans them | computed `box-shadow` has zero blur in any template whose recipe forbids blur | use hard offsets or hairlines | machine |

## Other approaches

- **Fixed stage or fluid slides.** House: a fixed 1920 by 1080 stage scaled whole, with no breakpoints; template sizes given in viewport units become design proportions. Another approach: a fluid deck that sizes with `clamp()` and `vw`, locks to 16:9 only from 769px and collapses its grids at 768px and 480px, right only for a throwaway deck that must reflow on a phone. If the audience will read on phones, build a page instead ([Page-other](page-other.md), [Responsive](responsive.md)).
- **Charting library (house B1, B3).** House: inline SVG or CSS charts in the template's vocabulary; a library only in a deck made inside a project that already has one, or when the user asks, pinned and named. Another approach: a library for every chart, loaded from a CDN, right when the deck is data-heavy (a long time series, many categories, live data). The real-data rule holds either way.
- **Picture backgrounds.** House: the customer's images, Devault-made assets or CSS visuals; never a stock URL or a fetch from another server. Another approach: a stock-photo category per slide type; it is never right (a floor rule), and only its overlay and text-placement logic is kept, in [Images and visuals](#images-and-visuals).
- **Fonts (house T3).** House: the kit's open-licensed families, self-hosted (embedded for a single-file deck), asked for by trait. Other approaches: faces from a non-open foundry, or links to a web font service; neither is right (floor). System stacks stay only where a recipe is built on one (the bordered system grid, the desktop windows).
- **Banned faces (house T1, T2).** House: no face is banned; a very common one needs a reason. Another approach: an absolute ban on Inter, Roboto, Arial and system fonts and a warning against Space Grotesk, right only as a prompt to look for that reason. The brand kit or a chosen recipe is a reason (Inter as display in the pastel neobrutalism; Space Grotesk in the cream and blue consulting and ink-border studio recipes; the system stack in the bordered grid); a custom wildcard needs its own. Mono labels belong inside a recipe or where the direction asks for them (T2).
- **Image placement.** House: relative file paths, with base64 only for a logo in a preview or a small logo in a single-file deck. Another approach: base64 for every image so the deck is one file, right when it must be emailed as one file and the images are small; larger ones stay relative and the deck travels as a folder.
- **Centred layouts.** House: centring is a legitimate template choice (the pinned essay centres everything; title slides centre). Another approach: "avoid centring everything", right for a custom wildcard. The left headline beside media is a slide pattern only; on a web page hero it is banned (see [Page-landing](page-landing.md)).
- **Blurred shadows.** House: the template's own depth vocabulary, which nearly always means no blur. Exceptions that stand, because the recipe is built on them: the sticky-note board's soft note shadow, the cream and blue consulting recipe's single shadow on the CTA hover, the pink after dark text glow, and the desktop windows' bevels.
- **Muted text by opacity against the contrast floor.** House: 4.5:1 holds for anything read. Another approach: reading text at 58 to 62% or even 32% opacity, as the type-as-mass and pinned essay recipes and the protest broadsheet's hint tone allow, right only for decoration (rules, page numbers); body and captions take the 58 to 62% tone or stronger and are measured.
- **Reading size.** House: body 28px on the stage, never under 24px on a speaking deck or 22px on a reading deck. Another approach: chrome of 11 to 14px and a body near 13.6px set in viewport units, right for chrome only, or on a reading deck viewed on a laptop.
- **Always three previews.** House: three, one safe, one template, one wildcard, matching the product's three-directions rule. Another approach: a single build, right when the user names an exact template and asks for no options.
- **Easing and reduced motion (house M6, M13).** House: `cubic-bezier(0.22, 1, 0.36, 1)` to enter or respond, `cubic-bezier(0.77, 0, 0.175, 1)` for travel, `linear` for loops; under reduced motion, entrances show their end state at once and state changes keep a fade of 150ms or less. Other approaches: `cubic-bezier(0.16, 1, 0.3, 1)` as the default, bare `ease-out`, or one global rule that drops every duration to near zero. The expo curve is right for a dramatic deck; instant cuts (the pinned essay) and 0.5s and 0.75s timings (type as mass) are recipe choices.

## Catalogues

| File | What it holds |
|---|---|
| [slide-templates.json](../data/catalogues/slide-templates.json) | Devault's 34 deck templates, each a closed system: look, stage, type, palette, layouts and motion. Read as in [The template catalogue](#the-template-catalogue): scan all, shortlist two or three, then work from one entry |
| [diagram-types.json](../data/catalogues/diagram-types.json) | 50 diagram and chart types with use, structure, encoding, density limits and pitfalls; use it to choose a chart for a data slide |
