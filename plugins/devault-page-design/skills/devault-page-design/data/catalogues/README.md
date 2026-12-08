# Catalogues

Devault's own data for the page-design method: complete themes, visual styles, business profiles, font pairings, slide templates, diagram types and film moments. Every entry was written for Devault and follows the rules in [HOUSE.md](../../HOUSE.md): colours in OKLCH under the fourteen token names, text pairs at 4.5:1 or better, open-licensed typefaces only, effects only where E1 allows them.

They are generic material, so they rank last ([HOUSE.md](../../HOUSE.md) section 2): the brief, the brand kit and the evidence decide first, and a catalogue fills only what they leave open. When an entry is used, the direction says so and names it as a default.

| File | Entries | What each holds | Used by |
|---|---:|---|---|
| [themes.json](themes.json) | 50 | A complete page theme: fit, dial ranges, colour strategy, the fourteen-token palette, type, radius, surfaces, imagery, motion, signature move, what to avoid | [Direction](../../modules/direction.md), [Colour](../../modules/color.md), [Typography](../../modules/typography.md) |
| [styles.json](styles.json) | 79 | A visual style: what defines it, where it fits, dial ranges, colour, type, surfaces, motion, the effects it relies on and the house's limit on them | [Direction](../../modules/direction.md), [Tells](../../modules/tells.md), [Imagery](../../modules/imagery.md) |
| [business-profiles.json](business-profiles.json) | 192 | A kind of product, service or place: the visitor's job, audience, palette, type traits, imagery, effects, section order, proof, cautions | [Direction](../../modules/direction.md), [Colour](../../modules/color.md), [Landing pages](../../modules/page-landing.md), [Sections](../../modules/sections.md) |
| [font-pairings.json](font-pairings.json) | 74 | Two open-licensed families (or one) with classification, licence, weights, mood, fit and a note on scale | [Typography](../../modules/typography.md), [Direction](../../modules/direction.md) |
| [slide-templates.json](slide-templates.json) | 34 | An HTML deck template: stage, palette, type sizes, the layouts it provides, motion, occasions | [Slides](../../modules/slides.md) |
| [diagram-types.json](diagram-types.json) | 50 | A diagram or chart type: the question it answers, structure, encoding, density limit, labels, pitfalls, accessibility | [Diagrams and charts](../../modules/diagrams-charts.md) |
| [film-moments.jsonl](film-moments.jsonl) | 716 | A motion-graphics film moment, one per line: what happens, duration, easing, when to use it, what to avoid | [Film](../../modules/video.md), [Motion](../../modules/motion.md) |

`node scripts/check.mjs check`, run from the repository root, parses every file, holds it to the count in [manifest.json](../../manifest.json) and fails on a missing or repeated id.
