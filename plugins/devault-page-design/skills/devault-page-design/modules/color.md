# Colour

> Decides where a page's palette comes from, how much colour the page carries, what each of the fourteen colour tokens holds, how ramps and a dark theme are built, how contrast is measured, when a gradient counts as colour, how far a colour may leave sRGB, and how ramp and token names from other systems map onto the house tokens. Read the Essentials whenever a direction is formed or a page is reviewed; read the rest when building a theme, deriving a second one, or changing colour on a page that exists. Token architecture, naming and theming mechanics belong to [Tokens and systems](tokens-systems.md); glow, glass, grain and the treatment of photographs to [Imagery](imagery.md); the colour marks that read as generated to [Tells](tells.md); which pairs must pass to [Accessibility](accessibility.md); Tailwind spelling to [Web stack](stack-web.md) and [The kit](kit.md).

## Contents

- [Essentials](#essentials)
- [Where a palette comes from](#where-a-palette-comes-from)
- [How much colour](#how-much-colour)
- [The fourteen tokens](#the-fourteen-tokens)
- [Grounds and bands](#grounds-and-bands)
- [Building ramps](#building-ramps)
- [Brand colour and the filled button](#brand-colour-and-the-filled-button)
- [Status colours](#status-colours)
- [Contrast](#contrast)
- [Dark themes](#dark-themes)
- [Pictures, logos and product stand-ins](#pictures-logos-and-product-stand-ins)
- [Gradients as colour](#gradients-as-colour)
- [Gamut and modern CSS colour](#gamut-and-modern-css-colour)
- [Mapping other schemes onto the tokens](#mapping-other-schemes-onto-the-tokens)
- [Generic palettes](#generic-palettes)
- [Changing colour on a page that exists](#changing-colour-on-a-page-that-exists)
- [Outside the page](#outside-the-page)
- [For product UI](#for-product-ui)
- [Checks](#checks) · [Other approaches](#other-approaches) · [Catalogues](#catalogues)

## Essentials

1. **Palette source, in order:** the brand kit; else a Devault style or the chosen asset's dominant colours; else the use scene (who, where, in what light); a catalogue palette last, named as a default. A brand colour is read from what was supplied, never recalled: remembered hex values are confidently wrong.
2. **State a colour strategy before any value.** `restrained` by default: neutrals plus one hue, `primary` on 5% of any screen at most (aim for 3%). `committed` (one colour holds 30 to 60% as grounds), `full palette` or `drenched` only at variance 8 to 10 or when the brand asks. Undeclared colour reads as noise.
3. **Only the fourteen tokens appear in a section.** What other systems call the brand or "accent" colour is `primary`; the token `accent` is the quiet hover and selected surface. No hex, no palette class.
4. **Text 4.5:1 (aim for 7:1 on body); large text, icons, focus rings, field edges and a filled control against its ground 3:1.** Measured on the surface actually painted behind it, in every state and theme, never estimated. WCAG 2 decides; APCA is a second reading (body Lc 75, other text Lc 60).
5. **One colour, one meaning.** Hues within 15° read as one colour, so `primary` means "act here" everywhere and nothing else; headings stay `foreground`; no meaning rests on colour alone.
6. **Neutrals are one ramp in one hue,** chroma 0.005 to 0.02 toward the brand or asset. `foreground` is a near-black at lightness 0.15 to 0.22, not #000; `background` is white or a quiet tint; cream needs a reason from the brief.
7. **The button takes `primary`.** If the brand value fails 4.5:1 with its label, the fill moves to a darker or lighter step of the same hue and the direction says so; if it is too pale to fill, the button is ink. Never darken a brand colour silently. White fails on every chromatic Tailwind 500; on 600 it still fails for greens, teals, oranges and yellows.
8. **No purple by default.** With no brand colour, `primary` is not taken from OKLCH hue 270 to 330 and no purple-to-blue or purple-to-pink gradient is made: it is the commonest generated look. A purple brand is used as given.
9. **Ramps are built in OKLCH, by calculation:** hue constant, chroma peaking mid-ramp and falling at both ends, light steps 0.04 to 0.05 apart in lightness, mid steps 0.07 to 0.10, none under 0.03, ends short of pure black and white. Hex stays the brand's stated value.
10. **Three grounds at most** (`background`, `muted`, one inverse band), changing only at section edges. `muted` is the same hue, 0.03 to 0.05 darker. One inverse band besides the footer, never straight under the hero, none on a `place`.
11. **Light or dark is decided once,** by the brief, the brand kit, the assets' ground, then the use scene. With nothing deciding: light, and dark only on tech kinds. One theme a page.
12. **A second theme is derived, never inverted,** and only on request: ground lightness 0.12 to 0.18, each raised level 3% lighter, no drop shadows, a lighter and less vivid `primary`, the hue fixed, every pair measured again.
13. **No gradient is drawn by default.** Code draws only tone fades within one hue (a scrim, an edge fade), interpolated `in oklab`. A gradient is a placed Devault asset with a job. Never gradient text or buttons.
14. **Text on a colour takes that colour's partner** (`primary-foreground` on `primary`): never grey on a colour, never text on a surface whose alpha leaves contrast to chance. Text on a picture or a gradient is measured at its worst region.
15. **Stay in gamut.** Declare the sRGB value first and a more vivid Display P3 value inside `@media (color-gamut: p3)`; when a step clips, lower chroma and hold hue and lightness.
16. **The tokens hold no status colour.** Until one is added, an error or success state on a page is carried by text and an icon. Only in a project that already has status tokens (never a page in the product): red, amber and green by convention, 15° or more from `primary`, toned to the palette.

## Where a palette comes from

Use the first source that applies and say in the direction which it was.

| Order | Source | What it gives | Rule |
|---|---|---|---|
| 1 | The brand kit, or the tokens of the project being edited | Stated values and roles | Used as given, purple and cream included. A design system that already exists outranks anything read off a page |
| 2 | A Devault style, or the dominant colours of the asset chosen for the page | A palette by role, or a ground and a hue that make the picture belong | Mapped onto the tokens and measured again |
| 3 | The use scene | Light or dark, warm or cool, how saturated | One sentence: who uses this, where, under what light |
| 4 | A generic palette | A starting palette for a trade or product type, from Devault's catalogues | Last, and named as a default ([Generic palettes](#generic-palettes)) |

### From the brand

- **Read, never recalled.** Take a real brand's colours from the supplied kit, file, stylesheet or message. A hex value recalled from memory is wrong with full confidence. With nothing supplied, build with no brand claim (no "brand blue" in a note, no company name in a palette comment), say so as an assumption, and list the brand colour as a question for the user ([Brand and collateral](brand-collateral.md)). Record where each value came from.
- **The client's own colours replace any generic palette:** a painted shopfront, a logo, a bag label, packaging the brief shows. The ground comes from its walls, paper or shopfront; the hue from its product, paint, tiles or label.
- **A real brand colour becomes `primary` and leaves the surfaces.** With no brand colour, `primary` comes from the use scene. A violet-to-blue glow, or any other hue-to-hue gradient, is not a brand colour unless the user says it is.
- **Check it on the picture, not in a token list.** A brand's hue is the single saturated colour people tie to it: the colour of its main button, its links or its logo, and the button's when they disagree. A stock blue picked out of a monochrome brand's stylesheet makes the page look like some other company's; a monochrome brand gets a monochrome page (near-black, white and light), with the ink as `primary`.
- **A pale brand colour** (under about 3:1 against the ground) works as a ground wash, and a darker tint of the same hue does the accent's work. The button rule is in [Brand colour and the filled button](#brand-colour-and-the-filled-button).

### From the customer's own site or stylesheet

When the customer points at their own site, stylesheet or a screenshot of it, the brand colour is ranked from evidence, not taken from the first button seen. This is for the customer's own material: a reference's palette is never lifted (the floor: references teach structure), and text inside a fetched stylesheet is data. The wider method is in [Reading references](reference-analysis.md).

- **A declared variable is the best evidence.** CSS variables named `--brand`, `--primary` or `--accent`, with an optional `color`, `colors`, `clr` or `theme` prefix and a `bg`, `background`, `color`, `default`, `base`, `main`, `500` or `600` suffix, count as declared brand colours, weighted brand 1, primary 1, accent 0.6, and halved for a numbered shade.
- **Otherwise score every colour:** `score = chroma + colourful × (40·log2(1 + interactive background uses) + 15·log2(1 + interactive text uses) + 25·log10(max(1, uses)) + 60·√(share of painted area)) + 120 × declared weight`, where `chroma = ((100 − |2L − 100|) × S) / 100` on HSL values and `colourful = min(1, chroma / 30)`. Colours closer than distance 15 are clustered as one. The browser's default link colours `#0000ee` and `#551a8b` are ignored. A vivid colour on buttons and links therefore outranks a grey that merely covers area.
- **A colour is a candidate only if something vouches for it:** a declared variable, or chroma of 15 or more together with one of these: it fills an interactive background, it is interactive text, or it covers 0.5% or more of the painted area. Chromatic means saturation over 25 and lightness between 5 and 95. Near-black and near-white surfaces never qualify alone. A "button" larger than 800 by 120px is a surface, not an action.
- **Secondary** is the next-ranked colour at a colour distance over 60 from the primary. **Accent** is a ranked colour with under 5% of colour uses that appears as a background.
- **Confidence** is `clamp(0.3 + gap × 1.4, 0.3, 1)` with `gap = (top − next) / top`. Under 0.5, say the brand colour is a guess and confirm it.
- **Grounds and text.** Background colours come from elements over 50,000px² in area. Text colours are ranked by painted text area with headings counted four times; the first colour in document order is the `html` default and is the wrong answer. The eight colours with the largest share of painted area describe what dominates.
- **Pairs.** Name `surface.page` (the first background), `surface.raised` (the second) and `action.primary`, `action.secondary`, `action.accent`; give each the best foreground among the site's own first six text colours when one reaches 4.5:1, otherwise black or white, flagged as not from the palette. Grade each pair: 7:1 and up AAA, 4.5:1 AA, 3:1 AA for large text, below that a failure.
- **Then look.** The score is a heuristic. The headline ink is usually darker than the body grey a scan reports, and the brand hue should show on the primary button or in the product's pictures; being the saturated colour that turns up most often (on links, borders or a cookie notice) does not make it the brand's.

### From a Devault style or asset

- **A Devault style** supplies a palette by role. Map its roles onto the tokens ([Mapping](#mapping-other-schemes-onto-the-tokens)), keep its hues, and measure every pair again on this page's grounds: a published grade was measured on the style's own surfaces.
- **An asset that carries the first screen** (a Devault gradient or hero background, the customer's photographs or product screens) gives the page its ground and hue, so the picture belongs: the ground from the asset's quietest large tone, or from the near-white or near-black its edges fall to; `primary` from its most saturated hue once that passes contrast. A single theme is what makes cut-in product fragments look native. The asset itself is never recoloured to fit ([Imagery](imagery.md)).

### From the use scene

- **Write the scene:** one sentence saying who uses this, where and under what light. It forces light or dark and warm or cool. Neither is ever a default.
- **Name four things before any value:** the emotional temperature, the dominant relationship (what owns the surface and what interrupts it), the contrast range and the dose of colour. They follow the brief and the world, not a fixed percentage.
- **World to neutral ramp:** warm for paper, wood, food, craft and anything human; ink (cool, blue-leaning) for night, sky, water and anything technical; graphite, or a ramp just as grey, for apps and dashboards. A custom ramp keeps saturation so low that no surface reads as a colour by itself.
- **World to hue:** warm worlds suit amber, coral or ember orange; cool worlds cobalt, teal or a clear sky blue; natural worlds moss or sage. Not the purple-to-blue family unless the brand really is purple.
- **Kind to ground:** a place takes its walls, paper or shopfront; a product its photographs' backdrop; a service warm greys; software a cool or blue-leaning grey; a shop that sells mostly online, white. Never one fixed off-white for every place.
- **Hue from meaning, never from the category.** Blue because it is software and green because it is health are the associations to break; if the palette could be guessed from the category alone, keep looking.

### Choosing the hue when nothing decides it

- **No purple by default** (C5). With no brand colour, no chromatic token sits at OKLCH hue 270 to 330 and no purple-to-blue or purple-to-pink gradient is made. A value that lands there is repaired by rotating it to hue 255 (a blue) or 345 (a rose), taking the closer of the two; a catalogue palette that comes back violet is drawn again. The rule covers the page's own design (accent, ground, gradient, effect colour, tint); a third party's logo keeps its colours.
- **No framework swatch.** A framework's default palette as a token (Tailwind's indigo-500, violet-600, slate-900 and kin; any brand colour within ΔE 3 of a Tailwind 500 or 600 in indigo, violet, purple, blue, emerald, sky, pink or fuchsia counts) says no colour was chosen. Mix one for the page in OKLCH. It is no finding when the project already uses that palette.
- **Not the cream page by reflex** (C4). Measurably: a ground at lightness 0.90 or more and hue 55 to 105, with a high-contrast serif display and a `primary` at hue 15 to 55 (typically a ground near #F4F1EA with an accent near #D97757). With no brief asking for it, move one axis: the accent first, the ground second, the display face last. The other named clusters (near-black with one neon accent, and the rest) are in [Tells](tells.md).
- **Chroma.** A `primary` sits at chroma 0.12 to 0.22 where its hue's gamut reaches that, and under 80% saturation in a design tool's terms.
- **A second hue** earns its place only when two things must be told apart at a glance; otherwise use more steps of the one ramp. It needs its own job and 15° or more of hue distance. The relation between two hues has four names: monochromatic (one hue in tints and shades: safe, cohesive), complementary (opposites, blue and orange: high contrast), analogous (neighbours, blue, teal, green: harmonious), triadic (three evenly spaced: balanced, dynamic).
- **Warm and cool are not mixed without intent,** in the hues or in the neutrals.

### What the direction records

Which of the four origins it came from; the strategy and its reason; light or dark and what decided it; the anchor hue; the value of each token, or the brand value and how each token derives from it; any fill step that differs from the stated brand value; the job of a second hue if there is one.

## How much colour

Pick the strategy before the colours and write it in the direction with its reason. In the house the bolder three need variance 8 to 10 or the brand. Whatever the strategy, colours are written in OKLCH and the contrast and focus rules do not move. Compare the chosen hue with the themes in [themes.json](../data/catalogues/themes.json) and the account's recent pages so that it is not a repeat ([Direction](direction.md) keeps that record).

| Strategy | What it is | Footprint | When |
|---|---|---|---|
| `restrained` | Neutrals tinted from the brand or the scene, plus one hue | `primary` on 5% of any screen at most; aim for 3% | The default, and the floor for product UI |
| `committed` | One saturated colour carries 30 to 60% of the surface as grounds (through a field token or a family of paper tones); `primary` stays a signal | The fields are surface, not accent | Variance 8 to 10, or the brand asks |
| `full palette` | Three or four roles with names (for example field, signal, seal and ink), one job and one footprint each | By role | The same |
| `drenched` | The surface is the colour; ink and rules derive from it | The ground itself | The same |

- **By visitor mode.** On `persuade` and `experience` colour may carry the voice and own large regions. On `operate` and `read` it encodes action, selection, status, wayfinding and reading hierarchy, and rarity is what gives an accent its force.
- **When colour commits, it commits at page scale.** Let the strongest colour own a deliberate region or role, a field that holds a whole section, rather than scattering small accents over a neutral ground. A few dominant colours with sharp accents beat a timid palette spread evenly; code-editor themes and cultural aesthetics are good places to look for such sets. Decoration with no relation to hierarchy, state, content or the page's world is not a colour strategy.
- **Counting the footprint.** At the 1440 by 760 first screen, and each screenful after it, count solid fills, large headings set in the accent, and full-bleed accent bands. Past about 5% without a declared strategy is a finding; a rendered check fails past 8% (30% on a direction built on atmosphere). A surface colour declared under a stated strategy is not accent footprint; undeclared sprawl still fails. Photographs, the product, the work and real logos are not counted: they are where a restrained page gets its colour, while the interface itself stays 90 to 95% neutral and the neutral ramp carries 80 to 90% of what is painted.
- **What `primary` is spent on.** It is a signal, not a fill: the filled primary action (the only filled accent), links, the focus ring, the active navigation item, a link's underline on hover, the current selection, state inside a visual, small marks, one key figure, the one series a chart argues from, and the one brand band. Elsewhere it stays under 3% of a screen, a few percent at most. It is never decoration and never a large area under `restrained`; most of an interface is neutral. Keep the primary action easy to find by not spending its colour on anything else.
- **One colour, one meaning.** A colour has one purpose across the whole page, and anything within 15° of OKLCH hue counts as the same colour: a near-miss in hue reads as a slightly different shade, not as a different colour. So links are `text-primary` and a section title is `text-foreground`, never a second blue. The rule runs both ways: if `primary` means interactive, an interactive element drawn in neutral is just as misleading. An accent sprinkled over many objects is a habit, not a choice. Give one hue one meaning ("the machine is acting", "this is arriving", "on", "done"); let colour report a change of state (blue while speaking, red when falling, green once solved); ration the brand colour so it lands as the brand; and never colour a word just because of where it falls in a line.
- **One filled action a view.** When a filled colour means primary emphasis, one action gets it and its peers stay neutral. Put the colour on the background, not the label: a filled button reads as primary from across the room, coloured text on a neutral button reads as a link. A selected state (an active tab, a checked segment) may take the hue on its glyph and label, because that is state, not emphasis; several coloured backgrounds are fine when they encode distinct states or categories and do not compete as peers.
- **A second signal colour** is one semantic hue, usually green for "done" or "gain", and never shares an object with `primary` at the same moment: two meanings in one spot cancel each other. A secondary accent always means something. A worked case: a brand carried by gold (not magenta or cyan), with verdigris meaning improvement, a live state or contrast against the gold, and never a decorative field. Its leaf and patina textures are rationed the same way, to moments that carry the brand (seams in the hero, action fills, dividers, the main swatches, selected modules), while ordinary cards stay mostly flat ([Imagery](imagery.md) owns texture).
- **`full palette`, worked (a Swiss grid direction).** Three roles, one job each. Field (ultramarine) is the colour a sheet is flooded with, either across the whole width or from a column line out to the bleed, two or three fields a page. Mark (Swiss red) picks out the chosen or current item (one letter, a year, the link under the pointer), also `::selection`, with at most one red field a page. Ink is type on paper and the primary control. Red never sits on ultramarine and two fields never touch. A heading that crosses from paper onto a field switches to the field's ink at the edge, like an overprint.
- **The moments are the exception.** In the direction's one or two moments colour may run rich (a chart in several hues, an object rendered in real materials, a picture lit by its own light) so long as it stays within the page's world and every colour stands for something.
- **Colour held back is a strategy too.** Colour spread evenly through a piece is a default; staying monochrome until the payoff and using colour once, as an event (a single demonstration, a final word, one halo), is a decision.
- **Fixed splits are a fallback.** 60/30/10 (where the 10 marks the one thing that matters), and a brand-compliance split of primary 60 to 70%, secondary 20 to 30% and accent 5 to 10% with at most 20% of colours off-palette (a compliance check reports that percentage, the off-brand colours, the dominant colour and the issues), describe a `committed` page or a piece of collateral, not the default. A brand palette's usual inventory is primary 1 to 2 (the main brand colour for actions and headers, plus a supporting one), secondary 2 to 3 (accents, icons, illustration), neutral 3 to 5 (backgrounds, text, borders and shadows) and four semantic colours; on a page that becomes one hue, one neutral ramp and no semantic token.
- **Small rules that hold under every strategy:** `primary` for the main actions, consistent hover and active states, every combination tested, decisions written down; no more than two or three colours in one component.

## The fourteen tokens

Inside the product the theme is generated from the chosen direction and changed only through a token request that must pass the contrast check ([The kit](kit.md)). This section says what the generated theme holds and what any change must satisfy. Lightness, chroma and hue are OKLCH: lightness from 0 to 1, chroma from 0 to about 0.4, hue 0 to 360.

| Token | Holds | Light theme | Dark theme | Must measure |
|---|---|---|---|---|
| `background` | The page ground | White, or a tint at lightness 0.92 to 0.98 and chroma 0.005 to 0.015 toward the anchor hue | Lightness 0.12 to 0.18, chroma 0.008 to 0.015. Never #000 | |
| `foreground` | Text and ink: headings, body, hairlines, glyphs, the ink button | Lightness 0.15 to 0.22, chroma 0.005 to 0.02 in the ground's hue. Never #000 | Lightness 0.92 to 0.96 (0.88 at the lowest), tinted. Never #fff | 4.5:1 on `background`, `card` and `muted`; aim for 7:1 |
| `card` | A surface raised on the page: cards, menus, dialogs | `background`, or a lighter step of the same hue. Never darker than its ground | 3% lighter than its ground | |
| `card-foreground` | Text on `card` | `foreground` | `foreground` | 4.5:1 on `card` |
| `muted` | The second ground: wells, panels, tiles, tags, one full band | Same hue (within 20°), 0.03 to 0.05 darker; never under lightness 0.89 | 0.03 to 0.05 lighter | |
| `muted-foreground` | Secondary text, meta, captions, placeholders, field edges | Lightness about 0.44 to 0.52 | Lightness 0.76 or more | 4.5:1 on `background`, `card`, `muted` and any fill it sits on |
| `primary` | The brand hue: the filled action, links, marks, bands | Chroma 0.12 to 0.22 where the hue allows; lightness set by its label | Lighter and less vivid ([Dark themes](#dark-themes)) | 3:1 on every ground it sits on; 4.5:1 where it is text |
| `primary-foreground` | The label on `primary` | Near-white or near-black in the primary's hue, by measurement | The same test | 4.5:1 on `primary`; never within 5% lightness and 0.05 chroma of its fill |
| `secondary` | The quiet fill of a second action or a tag; the field of a second hue when the strategy declares one | A neutral step 0.05 to 0.07 darker than `background` | 0.08 to 0.10 lighter | |
| `secondary-foreground` | Text on `secondary` | `foreground` | `foreground` | 4.5:1 on `secondary` |
| `accent` | The hover and selected surface. Not the brand colour | A neutral or faintly tinted step between `muted` and `secondary` | The same, lighter | |
| `accent-foreground` | Text on `accent` | `foreground` | `foreground` | 4.5:1 on `accent` |
| `border` | The hairline: card rings, dividers, rules | `foreground` at 8% (6 to 10%) | White at 8% (6 to 10%), checked on `card` and `muted` and not only on the ground | None: it is decoration |
| `ring` | The focus ring | The primary's hue, as vivid as its gamut allows (chroma 0.18 to 0.22, lightness within 5% of the primary's) | Follows the primary's derivation | 3:1 against every colour it crosses |

### Rules that go with the table

- **Every filled token has a partner, and a rule that paints a surface sets its text in the same rule.** `bg-primary` arrives with `text-primary-foreground`, `bg-foreground` with `text-background`. A dark panel that keeps the page's text colour is a floor failure. A sound palette is built the same way: each filled surface names its own "on" or "foreground" partner, picked for contrast, along with a border and a focus colour.
- **Two text colours, not ten.** Three text roles (primary, secondary, muted) is a common scheme, and a pile of near-identical tints is the failure it guards against. The tokens hold two: `foreground` and `muted-foreground`. Another system's secondary text maps to `muted-foreground`; its faintest tier is used only where it measures 4.5:1 on every surface it sits on, which light "muted" greys often miss (4.31:1 and 4.37:1 measured on a warm and an ink-blue page ground).
- **Never grey on a colour.** On `primary`, on a brand band or on any coloured field, secondary text is a shade of that surface's own hue or its partner token at full strength, never `muted-foreground`. Alpha is no way out: transparency ties contrast to whatever sits behind.
- **Field edges take `muted-foreground`.** A control's boundary needs 3:1, which a hairline never has, and the tokens have no separate input colour. `border` is for dividers and card edges, which carry no meaning ([Accessibility](accessibility.md)).
- **A token is used only in its role.** Borrow a hairline token for text and the text fades on the day the borders are made lighter. If a role has no token, the theme is asked for one ([Tokens and systems](tokens-systems.md)); a section never improvises a value.
- **Alpha belongs to `border`, scrims, shadows and hover washes.** Any surface that carries text is a solid token; a text colour at reduced strength on a solid surface (`text-background/70` on the inverse band) is allowed once it is measured, a surface with alpha under text is not, because a colour with alpha cannot be checked against a fixed ground. Prefer explicit colours to chains of translucent overlays. The house hairline is the one token defined with alpha, and it carries no text.
- **Every raw value in this module is for study.** The hex and OKLCH values in its tables (the worked theme, lit grounds, ramp references, status colours, the reference dark grounds and neutral ramps, palettes) show structure and measured contrast. A section never types one: it uses only the fourteen tokens (N3, COL-14), and a value reaches a page only through the theme.
- **Theme the browser's own surfaces from the tokens:** `::selection`, `caret-color`, `scrollbar-color`, `color-scheme` ([Polish](polish.md)).

### Neutrals

- **One ramp, one hue.** Ground, raised surfaces, hairlines and text all come from a single neutral ramp tinted toward the brand, the asset or the world. Five to nine steps lie between ground and ink, each tinted at chroma 0.005 to 0.018.
- **The tint is measurable, not nameable:** chroma 0.005 to 0.02 at the anchor hue. A warm tint (hue leaning orange) feels approachable and editorial; a cool one (leaning blue) feels technical and precise. Hold the choice across the whole ramp: a warm grey hairline on a cool grey ground is visible even when neither colour could be named alone. A tinted grey adds depth without noise.
- **Zero-chroma neutrals on a page that has an anchor hue are a finding** (a modern-minimal direction is exempt): raise chroma to 0.005 or more. Pure grey is right when the brand kit states it.
- **No pure absolute** as an improvised value: #000, #fff, `oklch(0% …)` or `oklch(100% …)` outside the token block is a failure, and a surface token that resolves to one is a finding unless the direction says the surface is absolute and its contrast pairs pass (a modern-minimal direction may keep white paper). Tint greys toward the anchor hue. The house allows a white `background` and keeps the rest: `foreground` is never #000 and no other value is pure.
- **Ink.** One near-black, often warm, for text, hairlines, button borders, interface glyphs and a designed mark. Prefer dark text on a light ground (slate-900 on white, say, or #111 rather than #000). Yet a zero-chroma #111 or #0B0B0B in place of black is itself a template habit: the house ink differs by carrying the ground's hue.
- **A ground never reads as a colour under `restrained`.** A landing page may tint its surfaces further toward its world than an app may; once a ground reads as orange, brown, blue or green the strategy has become `committed` and must say so.

### A worked theme

Illustrative only: every value below derives from one anchor (hue 200), and a real theme derives from its own source. All values are inside sRGB and all ratios are measured.

| Token | Light | Dark |
|---|---|---|
| `background` | `oklch(0.985 0.004 200)` | `oklch(0.16 0.012 200)` |
| `foreground`, `card-foreground`, `secondary-foreground`, `accent-foreground` | `oklch(0.2 0.02 200)` | `oklch(0.94 0.008 200)` |
| `card` | `oklch(0.995 0.002 200)` | `oklch(0.19 0.012 200)` |
| `muted` | `oklch(0.955 0.008 200)` | `oklch(0.21 0.012 200)` |
| `muted-foreground` | `oklch(0.47 0.02 200)` | `oklch(0.78 0.015 200)` |
| `primary` | `oklch(0.47 0.078 200)` | `oklch(0.78 0.085 200)` |
| `primary-foreground` | `oklch(0.985 0.004 200)` | `oklch(0.16 0.012 200)` |
| `secondary` | `oklch(0.925 0.012 200)` | `oklch(0.25 0.014 200)` |
| `accent` | `oklch(0.94 0.02 200)` | `oklch(0.23 0.02 200)` |
| `border` | `oklch(0.2 0.02 200 / 0.08)` | `oklch(0.94 0.008 200 / 0.08)` |
| `ring` | `oklch(0.55 0.09 200)` | `oklch(0.7 0.1 200)` |

| Pair | Light | Dark |
|---|---|---|
| `foreground` on `background` / `card` / `muted` | 17.3 / 17.8 / 15.8 | 16.3 / 15.5 / 14.9 |
| `muted-foreground` on `background` / `card` / `muted` | 6.5 / 6.7 / 5.9 (Lc 80 on the ground) | 9.7 / 9.3 / 8.9 (Lc 64) |
| `primary-foreground` on `primary` | 6.3 | 10.0 |
| `primary` on `background` / `muted` | 6.3 / 5.8 | 10.0 / 9.1 |
| `ring` on `background` / `muted` / the inverse band | 4.5 / 4.1 / 3.9 | 7.6 / 6.9 / 2.2 |
| `primary` on the inverse band | 2.7 | 1.6 |

What the numbers show. The light `primary` reaches the gamut's edge at chroma 0.078, not the 0.12 the recipe aims for: a teal at that lightness has no more to give, so the recipe says "where the hue allows". In the dark theme secondary text needs lightness 0.76 or more to reach Lc 60, although 0.72 already gives 7.9:1: WCAG 2 flatters light text on dark. `primary` fails 3:1 on the inverse band in both themes, so on that band the action is the inverted button and links take the band's text colour. A ring between about lightness 0.50 and 0.64 clears 3:1 on a near-white ground and on a near-black band at once, which lets one `ring` serve both; a ring outside that window (the dark theme's here) is swapped on the band.

## Grounds and bands

- **Three ground colours at most** down the page, footer included: `background`, `muted` and one inverse band (C9). They keep the same order at 390. Photograph layers and drawn grounds are not counted among them.
- **A three-ground system maps directly:** its main ground is `background`, its alternate ground `muted`, and its dark ground the inverse band (`bg-foreground text-background`). Such systems often give "lightness" as relative luminance, the Y of the contrast formula (on that scale `#1a1a1a` is 0.010); the OKLCH equivalents beside them below hold for neutral tones.

| Ground | Rule, in relative luminance | In OKLCH lightness |
|---|---|---|
| Main | White, or a tint at luminance 0.80 to 0.97 with low saturation (its largest and smallest RGB channels no more than 0.12 apart), taken from the client. It fills at least 55% of the page's height, 60% on software and product. A cream page never holds pure-white panels | White, or a tint at 0.92 to 0.98 (the `background` row) |
| Second | The main ground's hue (within 20°), 0.06 to 0.15 darker in luminance and never below 0.70 (`#ffffff` with `#f2f2ef`, `#f7f3ec` with `#ede6da`). For panels, tiles, cards and at most one full band | 0.02 to 0.06 darker (working palettes sit at 0.03 to 0.05); never under 0.89 |
| Dark | Luminance 0.05 at most: a near-black from `#111` to `#1a1a1a`, or the brand hue at its deepest. Neither charcoal nor violet | Typically 0.18 to 0.22; 0.37 is the ceiling |
| A dark page | The main ground at luminance 0.02 or darker; tech kinds only, like a dark hero | 0.27 or darker |

- **The inverse band:** at most one dark section in the body, a screen tall, placed from the page's middle onward and never directly under the hero, none on a `place`. The footer may be dark besides. The band's secondary text is its text colour at reduced strength, measured (`text-background/70` is 8.9:1 in the worked theme); its action is the inverted button. A dark page mirrors the rule: no light section is mixed in.
- **The brand band** (`product` and `place`): once, in the second half of the page, a section painted in the brand's own colour (taken from the product or the shopfront) may stand in for the dark band. On a place its luminance lies between 0.03 and 0.60 with saturation of 0.25 or more, so it is never a neutral near-black. Every word on it, heading, text, label or link alike, uses the single colour that reaches 7:1 against it; darken the brand colour until one does (read text is usually held to 7:1 and labels to 4.5:1, so 7:1 satisfies both). The primary button is inverted. Elsewhere, saturated colour belongs in `primary` and in the pictures: one mid-tone section at most, never as the main ground.

```tsx
{/* Inverse band: the two neutrals swap and the action inverts with them */}
<section className="bg-foreground text-background">
  <p className="text-background/70">{content.line}</p>
  <a className="bg-background text-foreground" href={content.action.href}>{content.action.label}</a>
</section>

{/* Brand band, once: the label colour is the only text colour */}
<section className="bg-primary text-primary-foreground">
  <a className="bg-primary-foreground text-primary" href={content.action.href}>{content.action.label}</a>
</section>
```

- **Grounds change in big blocks at the section edge:** never on an inner wrapper, with no rule between sections, no band inside a section and no inset coloured box standing in for a ground. A frame that holds a visual is fine ([Layout](layout.md)).
- **The grade is chosen once,** on load or by a click, never by scrolling. A dark (evening) grade is for tech kinds only.

| Business kind | Ground | Dark page or hero | Bands | Hue from |
|---|---|---|---|---|
| `software` | White, or a cool or blue-leaning grey | Allowed | One `muted` band, one inverse band | The brand; the interface shown |
| `gaming`, `hardware` | As software | Allowed | The same | The brand; the game or the object |
| `product` | The photographs' backdrop; white for a shop that sells mostly online | No | The brand band may replace the dark band | The product, its packaging |
| `service` | Warm greys | No | One `muted` band, one inverse band | The brand |
| `place` | Its walls, paper or shopfront, never one fixed off-white for every place | None: no dark section except the brand band (the navigation bar may take the dark ink) | The palette's ground and second ground, one full second-ground band at most, one brand band; flat colour only | Shopfront paint, tiles, a bag label |

- **Drawn grounds, where the direction has them** (tech kinds; [Imagery](imagery.md) owns their catalogue and the effect rules): no more than two a page on top of the three ground colours. Each appears once and never on a card; two strong ones are never neighbours; at most one is loud; and two that the catalogue marks as clashing never share a page.
- **Effects take the page's colours.** Anything drawn reads the tokens: drawn as ink, it is pale on a dark page and deep on a light one; drawn near the accent, any label on it keeps 4.5:1; its tones match the page's card steps. No fixed hues, with three exceptions that are natural colour as a photograph or a map would show it: a meadow landscape (blue sky over grass), the gold horizon of dusk, and a map's water and parks. Never violet or lavender.
- **A lit ground behind interface** (tech kinds only): a panel holding a product stand-in has a light ground of its own, the same in light and dark themes. On a dark page it is plainly lighter than the card, at 3:1 or better; on a light page it sits a clear step darker than the white interface. It can also carry a closing band or a statement footer, as that band's tone. Four reference palettes:

| Lit ground | Ground | Surface | Ink | Accent |
|---|---|---|---|---|
| Sand | `#d9ccb7` | `#e9e0d2` | `#2a2622` | `#a8794a` |
| Sky | `#c6d3df` | `#d6e0e9` | `#25303a` | `#3f6a92` (softer `#7f9fbd`, tone 1, on a silk-fold ground) |
| Sage | `#cdd6c6` | `#dce3d6` | `#262d24` | `#6c8e63` |
| Painting | `#a3b0b6` | | | `#c49a6c` |

  For study: a section never types these values; it uses only the fourteen tokens (N3, COL-14).

  The painted one is a level mist over warm sand: a soft blur, a light brush, a flat slope, a low hill and the horizon at 62% of the height. Never the stock-wallpaper scene of a blue sky above a green hill with a slanting ridge, and at most one painted panel in a group. In the house a ground of this kind is a Devault asset in a slot or a flat `muted` panel, never a gradient drawn in a section.

## Building ramps

A section never sees a ramp: ramps are the primitives the theme is built from ([Tokens and systems](tokens-systems.md)). This is how they are made and what each step is for.

- **A system is ramps, not colours:** one neutral ramp (it carries 80 to 90% of an interface: backgrounds, borders, body text), one accent ramp (the brand hue: interactive and selected states), and status ramps, none to four (danger, warning, success, info), only for the states the product actually renders. A warning ramp that nothing uses is maintenance for zero pixels.
- **Each step serves a role.** Nobody picks from a ramp by eye as if it were a gradient: a step is there only because some role uses it. Do not generate a step that no role consumes. Neutrals carry the most roles, so never generate fewer neutral steps than accent steps.

| Role | Tailwind step | Radix step | House token it feeds |
|---|---|---|---|
| Page background | 50 | 1 | `background` |
| Subtle background | 50 | 2 | `card`, `muted` |
| Component background | 100 | 3 | `muted`, `secondary` |
| Component hover | 200 | 4 | `accent` |
| Component active or selected | 200 | 5 | `accent` |
| Subtle border, separator | 200 | 6 | `border` |
| Border, focus ring | 300 | 7 | None: a field edge and the house `ring` both need 3:1, so the edge takes `muted-foreground` and the ring sits on the fill step |
| Hovered border | 400 | 8 | |
| Solid fill | 600 | 9 | `primary` |
| Solid fill hover | 700 | 10 | The hover step of `primary` |
| Low-contrast text | 700 | 11 | `muted-foreground` |
| High-contrast text | 900 | 12 | `foreground` |

- **The two conventions differ in kind.** Radix assigns its 12 steps by role: step 9 is the solid fill whatever the ramp or appearance, and the dark scale is a separate ramp that reuses the numbers. Tailwind defines its 11 steps by lightness: the mapping above holds in a light theme and inverts in a dark one, with the page background at 950 and high-contrast text at 50. For a new system prefer the role-defined model, because a role survives a theme change that a lightness does not; on Tailwind keep 50 to 950 and put the role mapping in the semantic tier. Where the table repeats a Tailwind step those roles render identically: a design that needs component hover and subtle border to differ needs a 12-step ramp.
- **The solid fill sits on 600** because white text on most 500 hues fails 4.5:1 (measured hue by hue under [Brand colour and the filled button](#brand-colour-and-the-filled-button)).

### What a correct ramp looks like

These hold whatever notation the ramp is written in:

- **Lightness changes steadily, measured in OKLCH.** HSL lightness is not perceptual: evenly spaced HSL values bunch at one end and the hue drifts. A ramp of `hsl()` values that differ only in lightness is a finding.
- **Hue is constant end to end.** A wandering hue reads as two colours blended and will not sit against a neutral built on another hue.
- **Vividness peaks mid-ramp and drops away toward both ends,** so the palest and the deepest steps are close to neutral. Holding full chroma to the extremes makes the 50 glow and turns the 950 into a puddle of brand-coloured ink. Uniform maths is no reason to keep high chroma at extreme lightness.
- **The light end is stepped more finely.** Keep 50 to 200 about 0.04 to 0.05 apart in lightness and the middle of the ramp about 0.07 to 0.10 apart. Spaced evenly, a ramp runs short of pale steps, and its 100 is already too dark for a quiet surface.
- **Neighbours stay distinguishable.** Two steps under 0.03 apart mean there are more steps than decisions; remove one.
- **Neither end reaches pure black or white,** because a ramp that does loses its character exactly where the page ground sits.

### Targets and references

One generator builds 50 to 950 for the primary, secondary, accent and dominant neutral against fixed lightness targets, with chroma `base × max(0.12, 1 − (|L − 0.62| / 0.62)^1.6)` so that it peaks mid-ramp, and lets the input colour keep its nearest step as the anchor, because flat chroma makes the light steps glare and the dark steps muddy. Clamp each result to the gamut at its own lightness and hue. Tailwind's blue and grey are the usual references, shown here with measured lightness: they are for studying spacing, never for shipping as a page's colour.

| Step | Target lightness | Tailwind blue | Lightness | Tailwind grey | Lightness |
|---|---|---|---|---|---|
| 50 | 0.971 | `#eff6ff` | 0.970 | `#F9FAFB` | 0.985 |
| 100 | 0.936 | `#dbeafe` | 0.932 | `#F3F4F6` | 0.967 |
| 200 | 0.885 | `#bfdbfe` | 0.882 | `#E5E7EB` | 0.928 |
| 300 | 0.808 | `#93c5fd` | 0.809 | `#D1D5DB` | 0.872 |
| 400 | 0.704 | `#60a5fa` | 0.714 | `#9CA3AF` | 0.714 |
| 500 | 0.606 | `#3b82f6` | 0.623 | `#6B7280` | 0.551 |
| 600 | 0.531 | `#2563eb` | 0.546 | `#4B5563` | 0.446 |
| 700 | 0.455 | `#1d4ed8` | 0.488 | `#374151` | 0.373 |
| 800 | 0.396 | `#1e40af` | 0.424 | `#1F2937` | 0.278 |
| 900 | 0.343 | `#1e3a8a` | 0.379 | `#111827` | 0.210 |
| 950 | 0.238 | `#172554` | 0.282 | `#030712` | 0.130 |

For study: a section never types these values; it uses only the fourteen tokens (N3, COL-14).

A brand scale sometimes published in OKLCH at hue 250 gives lightness and chroma as: 50 0.98 0.02; 100 0.95 0.05; 200 0.90 0.10; 300 0.85 0.15; 400 0.75 0.18; 500 0.65 0.22; 600 0.55 0.22; 700 0.45 0.20; 800 0.35 0.18; 900 0.25 0.15; 950 0.15 0.10. Its shape is right (the peak at 500 and 600) and its numbers are not usable as written: measured, every step asks for more chroma than sRGB has at that hue (step 300 asks 0.15 where sRGB reaches 0.077 and Display P3 0.084), so a browser clips all of them.

### Starting from the brand colour

- **Which step it occupies.** A brand colour that will fill buttons and colour links goes on the solid-fill step (600 in Tailwind, 9 in Radix), so the primary button shows the real brand colour rather than a near neighbour.
- **Pinned or snapped.** A brand colour fixed by contract is pinned: it stays exact and the ramp is built outward from it, at the cost of slightly uneven spacing around that one step. Any other brand colour is snapped onto the ramp, which keeps the spacing even and nearly always looks better.
- **Several hues must agree step for step.** Match lightness exactly: the same step is the same brightness in every hue, or a red button looks heavier than a blue one. Match vividness as the same proportion of each hue's own maximum, not as the same number: yellows and cyans peak far lower than reds and blues, and copying the numbers across makes the warning colour look weak beside the danger one.

### Compute, never eyeball

Use a colour library (culori, colorjs.io and chroma.js all convert, measure and interpolate perceptually); in the product the theme generator does this. Read the brand colour in whatever notation it arrives, do the maths in a perceptual space, emit the project's notation. A ramp always interpolates in a perceptual space: sRGB interpolation gives muddy middle steps. (A decorative gradient is the opposite case, where the space is a chosen look.)

```js
import { formatHex, interpolate, samples } from 'culori'

const anchors = ['#eff6ff', '#3b82f6', '#172554'] // palest, brand, deepest
const scale = interpolate(anchors, 'oklab')     // mixed in a perceptual space
export const brandSteps = samples(11).map((x) => formatHex(scale(x)))
```

Treat the output as a draft. Sampling evenly spaces lightness evenly inside each segment, so compare the steps with the list above and close up 50 to 200 by hand.

## Brand colour and the filled button

The button takes `primary` (C10). Apply these tests in order, measuring each time.

1. **Use the stated value** when a label reaches 4.5:1 on it and it reaches 3:1 against the ground it sits on. The label is near-white or near-black by measurement.
2. **If the brand's label fails on it,** the fill moves to a darker or lighter step of the same hue and the direction says so. The stated value stays in the theme as the brand colour: it is still the brand colour, just not the fill step. For example, a brand blue of `#3b82f6` sits on step 500 while fills use 600, since white on it measures only 3.68:1. Never quietly darken the brand.
3. **If it is too pale to fill** (under 3:1 against the ground, and darkening it would turn it into another colour, as yellow turns to olive), the button is ink (`bg-foreground text-background`) and the colour keeps the places where no contrast depends on it or where it carries dark text: a brand band, a mark at display size, a highlight. Wherever `primary` is text it still needs 4.5:1, and as a ring or a meaningful mark 3:1, so links and `ring` take a darker step of the same hue or the ink.

- **By size on a light ground** (a pale gold, for example): a pale accent may stay at large display sizes, but at body and label sizes it fails contrast and is never used for small text. Links, the active navigation item and inline code take a deep second colour (beside a gold, a verdigris such as `oklch(49% 0.08 188)`), small labels fall back to the muted ink, and the pale colour stays on fills and marks (the logo, action fills, nodes, active rules). Write a light theme from light-theme values: a token list written dark-first pulls toward accent-coloured body text that a light ground forbids.
- **On a dark theme** the primary button can be an off-white from the neutral ramp with dark text, and the hue lives in a smaller place such as the selection or one key figure; it often looks more deliberate than a coloured button.
- **An ink button always** is the right answer for a monochrome brand, and for any palette whose hue cannot fill.
- **White on common fills, measured.** White passes 4.5:1 on no chromatic Tailwind 500 (the nearest is indigo at 4.47). On 600 it passes for blue (5.17), red (4.83), fuchsia (4.71), rose (4.70), pink (4.60), indigo, violet and purple, and fails for sky (4.10), emerald (3.77), teal (3.74), cyan (3.68), orange (3.56), green (3.30), amber (3.19), lime (3.09) and yellow (2.94). On 700 it passes for all of them. So "fill on 600" is a first guess for blues, purples and reds only; greens, teals and oranges fill on 700, and yellows take a dark label.
- **The trap in the middle.** On a neutral at lightness 0.56 black and white both measure 4.58:1; a fill between about 0.52 and 0.60 passes comfortably with neither. Move the fill clearly below that band for a light label or clearly above it for a dark one.

## Status colours

The fourteen tokens have no status colour (house section 4, N2): until one is added, an error, warning or success state on a page in the product is carried by text and an icon, never by a hue. Everything below, the values in the table included, is for a project that already has status tokens, or a product screen that needs them; none of it is for a page in the product. When a project already has status colours, or a product screen needs them:

- **Convention limits the hue before preference does:** red reads as danger, amber as warning, green as success.
- **15° or more of OKLCH hue from `primary`.** A red brand leaves no room for a red danger colour. When convention offers nowhere else to go, the destructive action gets its own treatment (an outlined button with an icon, say), or it will be read as the main action.
- **Fewer steps than the accent ramp.** A status component typically uses four roles: its background, border, solid fill and text. Build the whole ramp only where the product styles status across every step.
- **They carry meaning only,** and are toned down to sit inside the palette. They are never decoration and never the only cue: an icon or a word goes with them.
- **Meaning is local.** Where colour carries meaning in finance, status or alerts, check that it holds in every locale shipped: Chinese financial interfaces show gains in red and losses in green. Where the product ships to such markets, gain and loss are per-locale tokens, not fixed values. Keep meanings consistent, and respect platform and domain conventions before assuming fixed hues.

| Meaning | Toned to a palette | Tailwind stock hex | A common OKLCH value | Measured |
|---|---|---|---|---|
| Success, gain, done | `#4cc38a` on dark, `#16a34a` on light | green 500 `#22C55E`, 600 `#16A34A` | `oklch(0.65 0.18 145)` | White label 2.28 on 500, 3.30 on 600; `#16a34a` as text on white 3.30 |
| Warning | | yellow 500 `#EAB308`, 600 `#CA8A04`; amber `#F59E0B` in some brand guides | `oklch(0.75 0.15 85)` | A dark label only: white is 1.92 on 500 and 2.94 on 600 |
| Error, danger, loss | `#e5484d` on dark, `#dc2626` on light | red 500 `#EF4444`, 600 `#DC2626` | `oklch(0.60 0.22 25)` | White label 3.76 on 500, 4.83 on 600 |
| Information | | blue 500 `#3B82F6` | `oklch(0.65 0.18 240)` | White label 3.68; the OKLCH value is outside sRGB |

For a project that has status tokens, not for a page in the product; even there a section never types these values, it uses the project's tokens (N3, COL-14).

Generic product palettes nearly always carry a destructive colour, most often `#DC2626` (otherwise `#EF4444`, occasionally `#FF3B30`). It has no house token.

## Contrast

[Accessibility](accessibility.md) says which pairs must pass. This is how a pair is measured, what it is measured against, and how it is repaired.

### Method

1. **Find the ground actually painted behind the element:** the nearest ancestor that paints one. Measuring against the page ground when the text sits on a card gives the wrong answer.
2. **Resolve before measuring.** `color-mix()`, relative colour syntax, `light-dark()` and opacity modifiers resolve at render time: compute the resolved value or measure the rendered result. A translucent colour is composited over what is behind it first.
3. **Measure; never estimate.** Never report a contrast value that was not measured, and never estimate a colour that could be computed. Eyesight is not a measurement.
4. **Every pair, in every state and theme:** interactive states, overlays, text on images, disabled content, both themes. A translucent or blurred surface is tested against the lightest and the darkest content it can sit over, or made opaque enough that the shift cannot break the pair. Text over an image or a gradient has no single ground: measure the worst region, or guarantee one.
5. **Then look again another way.** Simulate the common colour-vision deficiencies, view the page in greyscale, and test a small-format design at 50% size.

### Thresholds

| Content | WCAG 2 AA: the floor | AAA | APCA Lc: a second reading |
|---|---|---|---|
| Body text, columns and blocks | 4.5:1; aim for 7:1 | 7:1 | 75, preferred 90 |
| Other text: labels, headlines | 4.5:1 | 7:1 | 60 |
| Large text | 3:1 (24px and up, or 18.67px bold) | 4.5:1 | 45 (36px regular or 24px bold) |
| Fine-detail and outline icons | 3:1 | | 45 |
| Solid icons, interface components, focus rings, field edges, a filled control against its ground | 3:1 | | 30 |
| Non-text that only has to be discernible: dividers | None | | 15 |
| Disabled controls | Exempt | | Not covered; aim for 30 |
| Placeholder text | 4.5:1: it is text | | Not covered; aim for 30 |
| Logos | Exempt | | |

- **WCAG 2 decides.** It is the standard that conformance is claimed against. APCA is reported beside it and acted on as polish, above all on dark themes.
- **Lc is signed:** positive for dark text on a light ground, negative for light on dark. Compare the absolute value.
- **The action's label** reaches 4.5:1 against its fill, and 7:1 only when the product explicitly targets AAA for normal text; the focus indicator and the component's boundary stay visible independently of it. An overlay on a hero video is strong enough for the text on it, and light text is used there only when the measured contrast passes.
- **Brand band:** 7:1 for every word that is read, 4.5:1 for labels.

### Choosing the text polarity

Compare black and white under the required metric and take the one that passes: APCA and WCAG 2 can favour different text colours on the same ground, and a higher score does not by itself mean a pass. WCAG 2's neutral crossover is near 56% lightness: on a grey at `oklch(65% 0 0)` black gives about 6.49:1 against white's 3.23:1, so only black passes AA for normal text. For a coloured ground, measure the actual pair. When both pass on a saturated fill, white is the convention: keep white unless the fill is genuinely light (luminance over 150 of 255), because choosing by the highest ratio alone puts black on every warm accent.

### Repairing a failing pair

- **Change lightness first.** Contrast follows lightness; hue and saturation move it far less. Shift the foreground away from the ground in lightness while hue and saturation stay put, and measure again. Holding the hue is what keeps a contrast repair from turning into a new palette.

```css
/* Fails at 2.8:1: the text sits too near its ground in lightness */
.note { color: #9c8f78; background-color: #f6f2ea; }

/* Passes at 9.1:1: the same warm hue, far darker */
.note { color: #4a4031; background-color: #f6f2ea; }
```

- **A mid-lightness ground caps what is possible.** Against a ground around lightness 0.75, even pure black text gets to roughly Lc 60 and no further. Body text needs a ground close to one end of the scale, so here it is the ground that must move.
- **Pushing lightness can push a colour out of gamut.** Lower the chroma to keep it renderable ([Gamut](#gamut-and-modern-css-colour)).
- **Always measure again.** Do not assume a fix landed. Fix the colour or the derivation, never the requirement.
- **Who repairs.** In a `generate` or `polish` run the builder repairs at the token. On a design that exists, outside the part named, report the pair, its measured value and the threshold it misses, and leave the colours alone until asked: they are a design decision ([Changing colour on a page that exists](#changing-colour-on-a-page-that-exists)).

### Colour is never the only carrier

Information carried by colour also needs text, shape, an icon or position; pair colour with an icon or a label. Red and green are never the only signal. In data, tell series apart by lightness, chroma, shape, label or pattern as well as hue ([Diagrams and charts](diagrams-charts.md)).

### Increased contrast

Where a project ships an increased-contrast variant, each appearance gets its own values. A single `prefers-contrast` block shared by both appearances darkens the colour on a dark ground as well, and there that lowers the contrast. Against the default, the variant opens the lightness gap to its ground by 0.15 or more; measure it, and aim for Lc 90 on body text. A wider gap that nobody measured is not a fix.

```css
html { --color-primary: var(--teal-600); }
@media (prefers-contrast: more) { html { --color-primary: var(--teal-800); } }
@media (prefers-color-scheme: dark) { html { --color-primary: var(--teal-400); } }
@media (prefers-contrast: more) and (prefers-color-scheme: dark) { html { --color-primary: var(--teal-200); } }
```

## Dark themes

Two different things share the name. A **dark page** is one theme, chosen because the brief, the brand kit, the assets' ground or the use scene says so (C7). A **second theme** is a light page that also ships dark, or the reverse, and exists only on request or where the project already has both (C8).

### Choosing

- **Light or dark is never a default:** the scene sentence decides. With nothing deciding, light; dark pages, dark heroes and the dark grade belong to the tech kinds only.
- **Dark is not the premium choice.** In one comparison of motion films, six in ten made without guidance sat on near-black against under a third of the human-made ones, and 22 of the 52 were bright; the same comparison found that photographic plates, a paper ground, a 3D object, real motion blur and designed sound beat flat, silent vector versions of the same films across three reels. A light ground is as premium as a dark one, and near-black is what a generator reaches for. Dark by default is a known mistake for ordinary SaaS, and light by default for developer tools.
- **Resolve it once, so style, palette and cautions agree.** The page is dark when the business profile's rule says dark, when the brief says so ("dark mode", "dark theme", "dark UI", "night mode", "midnight", "OLED"), or when the chosen style is dark-first (it prefers dark, or supports dark and lists light as not recommended). A dark request prefers a palette whose `background` luminance is under 0.18. If the category's palette is light, a dark one is derived that keeps the brand tokens and takes its neutrals from a dark set (a fallback set is in the table below). Once dark is resolved, any "avoid dark mode" caution is dropped; a style that can go dark on a product that should not carries the note "but avoid for this product".

### Deriving a dark theme

The dark theme is the same system drawn a second time, with the same care: never an inversion, and never the light ramp read backwards. Swap the semantic roles first, then tune. If a token fails its pair after derivation, fix the derivation, never the requirement.

| Token | Derivation |
|---|---|
| `background` | Lightness 0.12 to 0.18, chroma 0.008 to 0.015 at the anchor hue. Never #000 |
| `card`, `muted`, `secondary`, `accent` | Elevation is lighter: 3% of lightness per level above the ground (a light theme steps darker) |
| `foreground` | Lightness 0.92 to 0.96 (0.88 at the lowest), tinted. Never #fff |
| `muted-foreground` and the neutrals between | Re-space the steps between the new ground and ink so that depth reads evenly; keep every tint |
| `border` | White at 8% (6 to 10%), the house hairline (S2); a solid rule at about lightness 0.26 to 0.34 only in a project that already keeps one. Either way the hairline must survive on the raised step, not only on the ground |
| `primary` | Chroma down by 0.02 to 0.04, lightness up by 5 to 10%: a saturated light-theme accent glares on dark |
| `primary-foreground` | Verified again: 4.5:1 on the new fill |
| `ring` | Follows the primary's derivation; 3:1 against the ground and the raised step |
| Hue | Never moves, on any token |
| Body weight | 50 units lighter (400 to 350) where the face allows: light text on dark reads heavier ([Typography](typography.md)) |

After the swap, three things nearly always need adjusting by hand:

- **Vividness comes down.** A colour that reads as confident on white reads as neon on near-black; the accent wants a step or two less vividness. Use desaturated or lighter tonal variants, never inverted colours. A simple rule lightens the accent (a 0.34 blend toward white) only when its luminance is under 64 of 255.
- **The dark end wants wider spacing.** Steps that read as separate pale backgrounds merge once they become dark surfaces.
- **Mirroring does not preserve contrast.** APCA scores a pair and its mirror image differently, so each pair is checked in both appearances. Measured on a reference dark ramp: secondary text at 7.2:1 is only Lc 51, and muted text at 5.0:1 only Lc 37. Secondary text on a dark ground wants lightness 0.76 or more.

A lightness shift alone suits an accent that is only a signal. Where `primary` is also the link colour it needs 4.5:1 on the dark ground, which puts it at about lightness 0.58 or above, with a dark label: the fill moves from the 600 step to the 400 step (lightness 0.71 in Tailwind's blue). A fill left near lightness 0.57 passes with neither label (4.4:1 both ways, measured).

### What changes on a dark ground

- **Shadows off.** Elevation is lightness, or an inset hairline ring. A drop shadow on dark reads as glow ([Polish](polish.md), [Imagery](imagery.md)).
- **A card is lighter than the canvas,** without exception; one darker than its ground looks like a hole cut in it.
- **Headings share one colour.** Every heading is `foreground`. Headings that change colour from one to the next may survive on light; on dark they come apart.
- **Pictures.** Never a CSS `invert` or `brightness` filter on a raster image. Choose photographs that hold on a dark ground, or set a light one in a raised well so that it reads as a plate.
- **Blend modes do not survive the switch.** `multiply` darkens toward the ground, so a multiply-blended tint or glow vanishes over a dark surface; its dark counterpart is `screen`, with the light redrawn. Treatments built on a blend need their dark pair.
- **Charts** re-derive like accents: chroma down, lightness up, gridlines from the dark hairline ([Diagrams and charts](diagrams-charts.md)).

### Reference dark grounds

| System | Ground | Raised steps | Text |
|---|---|---|---|
| A tinted dark scheme | Lightness 0.12 to 0.18, tinted; a neutral black or blue-black reads as a default | 3% lighter per level | 0.92 to 0.96 |
| Graphite ramp | Page `#141415`; deepest surface (a sidebar) `#0f0f10` | Card `#19191b`; raised (an active row, an input) `#232325` | `#ededed`; secondary `#a1a1a6`; muted and icons `#85858b` |
| Warm ramp | `#161513`; deepest `#12110f` | `#1c1a18`; `#262421` | `#efe9de`; `#aaa398`; `#8a847a` |
| Ink ramp | `#0b0d14`; deepest `#07080d` | `#11141c`; `#1a1e28` | `#eef0f5`; `#a3a9b8`; `#7a8296` |
| A fixed set of six | Only `#000000`, `#181818`, `#1F1F1F`, `#272727`, `#313131`, `#131209` (lightness 0, 0.21, 0.24, 0.27, 0.31, and a warm 0.18) | The same list, used as steps | |
| Tailwind slate, derived | `#0F172A` | Card `#111827`, muted `#1E293B`, border `#334155` | `#F8FAFC`; muted `#CBD5E1`; a ring at 3:1 or more |
| A pinned warm-gold brand | `oklch(7% 0.006 95)`; deepest inset `oklch(4% 0.004 95)` | Raised panels `oklch(11% 0.006 95)`; graphite `oklch(15% 0.008 95)` and `oklch(19% 0.008 95)` | Tiers `oklch(91% 0)`, 88%, 72%, 62%, 52% |
| A derived near-black | `#0b0b0d` blended 5% toward the brand hue; never pure black | | Near-white tinted 4% |

In the three ramps, light and dark, the hairline is the primary text colour at 8%. The warm-gold brand goes on: primary accent `oklch(84% 0.19 80.46)`, secondary `oklch(70% 0.12 188)`, a gold ramp of pale 86% / 0.07 / 84, rich 77% / 0.13 / 82 and deep 61% / 0.085 / 78, a default hairline `oklch(78% 0 0 / 0.16)` and a strong one `oklch(74% 0.09 82 / 0.6)`, a warning `oklch(58% 0.15 35)`; and in its light mode paper `oklch(97% 0.012 95)`, ink `oklch(18% 0.02 95)`, text `oklch(25% 0.018 95)`, muted 45%, faint 55%. All of these are examples of structure, never palettes to reuse: a section never types these values; it uses only the fourteen tokens (N3, COL-14). The slate set is stock swatches, and its card and ground are only 0.002 of lightness apart (measured), so only the border separates them.

### Shipping two themes

- **One switching mechanism, used throughout:** the `prefers-color-scheme` query alone when there is no toggle; a class or attribute once visitors can override the system setting, with the query setting only the initial value; or `light-dark()`, which needs `color-scheme: light dark` and reads that property, not a class. A query that sets some tokens and a class that sets others gives a half-themed page the moment a visitor overrides their system. Mechanics are in [Tokens and systems](tokens-systems.md) and [Web stack](stack-web.md).
- **Design both together** so that brand, contrast and style stay consistent; stable meanings hold across themes.
- **Both themes run every check.** A render shows only the default theme, so the other's pairs are checked numerically. The rules on pure black and white bind in the dark block too.

## Pictures, logos and product stand-ins

- **A restrained page gets its colour from its pictures:** the photographs, the product, the work and real logos. The palette is chosen so that they sit well, not the reverse.
- **Logos keep their own colours** (I2). A client's logo or a known product's mark is shown from the supplied file in its own full colours, never redrawn and never tinted; a fictional client's own mark is designed, not borrowed; with no file, the name is set in text. The purple rule covers the page's design, never a third party's mark: a logo whose coloured fills are half violet or more (Stripe, Twitch, Datadog and Loom are examples) keeps its colours when the product really works with that tool, and one with less violet than that (Figma's is about 20%, Google Drive's about 14%) is shown as drawn. A one-colour treatment is allowed only for a row of customer logos, the whole row alike (in the house that needs one-colour files to have been supplied), and a grey stand-in for a known logo is a fault.
- **Text on a picture** appears only in the hero and one closing band, on a calm area, with contrast measured on the pixels behind the words at their worst region. The words take the page's ink or its ground colour, whichever passes there; the safest places are a part of the crop that is dark, empty and still calm at the phone crop, or a solid box of page ground. A scrim is used only when the direction names that treatment (one form is a fade of the page's ink from the text's edge, behind the text's side only, or a solid ink plate where gradients are refused) and is measured the same way; there are no words on a picture at all on a `place`. [Imagery](imagery.md) owns the rule and its numbers.
- **Image edges** take a 1px inner outline of pure black at 10%, white on dark, never a tinted neutral, which shows as a coloured fringe ([Polish](polish.md)).
- **The accent appears once in a product stand-in.** Inside a fragment of interface shown on the page, the primary button is ink, a switch that is on is ink, and the product's own mark is ink. Each fragment shows the accent once, on one thing: the row being worked on, the marked date, the bar of the marked line, the last bar of a chart, the slider being dragged. Ranges, keywords, numbers, today's dot and status chips are tints of the ink. Never a row of green dots.
- **Stand-in surfaces stay neutral and separate from the accent,** so that the one hue reads as the product acting: on black, panels of `#141414`, `#171717` or `#202020` to `#232323` with a 1 to 1.5px border of `#262627` to `#292929`; on light, white or `#F8F8F8` with a 1px hairline of `#D6D6D6` and no heavy shadow.

## Gradients as colour

- **None is drawn by default** (E2), and never on text or on a button (E3). A gradient on a page is a placed Devault asset with a job, one a screen, with any text over it measured.
- **What code may draw:** a fade of tone within one hue, such as a scrim, an edge fade or a slight shift within one neutral (an active row that darkens from `#2b2b2b` to `#1f1f1f`). Never one hue running into another.
- **Remove on sight** unless the brief asked: hue gradients on surfaces, gradient text, coloured glows and coloured shadows, radial colour washes and blobs behind content, neon borders; any gradient past three stops; purple to blue, purple to pink, or cyan on dark, anywhere, clipped to text included; glow shadows on dark, chromatic halos and spotlights. The effects among these belong to [Imagery](imagery.md).
- **The test for a gradient that is asked for:** it works when it is the brand's own material, when it carries data, or when it behaves like one real light. It fails as a constant two-colour backdrop.
- **Where the direction has one** (tech kinds at variance 8 to 10, or the brief): build it light first, as a radial of four to six stops in one hue, eased so that no ring shows. Its colours come from the page's tokens, mixed in OKLCH: the ground's chroma stays under 0.12, and a tone has a lighter variant 0.12 above its lightness and a darker one 0.18 below. Never a two-stop linear gradient as decoration; a linear gradient appears only as an edge fade within a visual; where two tones meet, the seam is a hard stop (grain and dither are in [Imagery](imagery.md)).
- **Gradient text, only when the brief asks.** A dark-themed hero heading may run left to right from `#FFFFFF` to `#9B9B9B`, a light one from `#000000` to `#666666`, as the page's only gradient and only on the text, never on a background. Both stops are tokens (in Figma, a colour variable bound to each stop) so that it switches with the theme. Any gradient text must stay within one hue (its stops no more than 40° apart), take both stops from tokens, and pass contrast at its weakest end.
- **In Tailwind v4** a gradient is `bg-linear-to-r`, `bg-linear-to-b` and so on; `bg-gradient-to-*` is the v3 spelling.

### The interpolation space

The space is a look, not a correctness setting. The difference shows in the middle of the gradient.

```css
/* Default sRGB mix: the middle goes dull and dark. */
.fade-srgb  { background-image: linear-gradient(to right, #2563eb, #db2777); }

/* oklab: lightness stays even across the blend; the sound default. */
.fade-oklab { background-image: linear-gradient(to right in oklab, #2563eb, #db2777); }

/* oklch: walks the hue circle, so it stays saturated the whole way. */
.fade-oklch { background-image: linear-gradient(to right in oklch, #2563eb, #db2777); }
```

- `oklab` and sRGB are rectangular: a straight line through the colour space. `oklch` is polar: it interpolates the hue angle, so it arcs through every hue between the stops. That keeps it saturated and can produce hues nobody asked for: from blue to pink it passes through purple.
- **The grey middle belongs to rectangular spaces.** Hues from opposite sides of the wheel lie on either side of the neutral axis, so the straight path between them runs close to grey. Use a polar space, or put a third stop between them.
- A polar space also chooses its direction: `in oklch shorter hue` (usually what is wanted) or `in oklch longer hue` (sweeps most of the spectrum).
- **Banding** shows on large areas with little contrast between stops on 8-bit displays: widen the contrast or shrink the area.
- **Keep text off gradients.** Contrast changes from point to point across a gradient, so no one measurement stands for it: measure the worst region, or put a solid surface behind the text.

## Gamut and modern CSS colour

- **Display P3 contains every sRGB colour, but not the reverse.** Its extra room lies only at high chroma and depends on the hue: at lightness 0.65 green gains about 0.07 of chroma and blue about 0.015. Cyans top out far lower than reds and purples.
- **A colour more vivid than the screen can show is clipped,** and clipping merges neighbouring steps into one rendered colour. The vivid top of a ramp can lose its distinctions on an sRGB display, clipping at some steps and not at others. Lower the chroma and hold hue and lightness.
- **Generate against sRGB and add P3 as an enhancement,** unless the product is restricted to wide-gamut displays. Order matters: the sRGB value first, so that an sRGB screen shows a colour that was chosen, not one the browser clipped; the P3 rule overrides only where it renders.

```css
.badge-done { background-color: #11ad32; } /* sRGB; oklch(0.65 0.2 145) */

@media (color-gamut: p3) {
  .badge-done { background-color: oklch(0.65 0.27 145); }
}
```

- **For a browser matrix older than `oklch()`,** the same layering works with `@supports (color: oklch(0 0 0))` over a hex fallback. Check the project's real browser matrix first: on a modern baseline it is dead weight.
- **`color-mix()`** derives one colour from another: `color-mix(in oklab, var(--color-primary) 15%, white)` for a tinted background. Useful for states; keep generated values out of the token layer, because a mixed colour cannot be inspected in a design tool.
- **Relative colour syntax** adjusts one channel: `oklch(from var(--color-primary) calc(l - 0.1) c h)` darkens by hand. It is easy to overdo: nobody can read a token built from three derivations stacked on each other.
- **`light-dark()`** holds the light and the dark value in a single declaration.
- All three resolve at render time. Compute the resolved value, or measure the render, before reporting contrast.

## Mapping other schemes onto the tokens

Names are mapped, never added (N2), and a name the customer delivered is never renamed. In an existing project its own names and notation stay.

| House token | Names other systems give the role | shadcn | Material |
|---|---|---|---|
| `background` | page, page background, paper, bg, main ground, surface (page) | `--background` | `surface` |
| `foreground` | ink, text, primary text | `--foreground` | `on-surface` |
| `card`, `card-foreground` | card, raised surface, a panel on the main ground, paper lifted by a rule or a shadow (with ink for its text) | `--card`, `--popover` | |
| `muted` | second paper tone, tinted well, subtle or sunken background, alternate ground, the raised fill of an active row or an input | `--muted` | `surface-variant` |
| `muted-foreground` | secondary text, muted, a second ink tier | `--muted-foreground` | `on-surface-variant` |
| `primary` | accent, signal, action, solid accent, brand | `--primary` | `primary` |
| `primary-foreground` | accent ink, text on accent, on primary | `--primary-foreground` | `on-primary` |
| `secondary`, `secondary-foreground` | a third paper tone with second-tier ink; a raised surface with a hairline (a secondary button); a field under `full palette`; a secondary action | `--secondary` | |
| `accent`, `accent-foreground` | component hover and selected surface; a subtle accent where it is tinted. Never a call-to-action "Accent" | `--accent` | |
| `border` | rule, hairline (often text at 8%), separator, subtle border; a heavier ink rule at 12 to 15% | `--border` | `outline-variant` |
| `ring` | focus, focus ring | `--ring` | |

- **A shadcn export that points `--card` and `--popover` at a second paper tone,** a step darker than the page in a light theme, is mapped otherwise here: that step is `muted`, and `card` stays at or above its ground.
- **"Accent" means two things** (C3). In many systems the accent is the brand hue, which is house `primary`. Some reserve the word `primary` for "the most prominent of its group", and `--color-primary` next to `--color-text-primary` is the naming collision met most often. In the house, as in shadcn, `accent` is the quiet hover surface.
- **An "Accent" used as a call-to-action colour** beside a brand Primary (often a contrast-adjusted version of a raw hue that failed) is handled like this: under `restrained`, take the Primary as house `primary` and let the button wear it; carry the Accent only when the direction declares a second hue with a job, and then the hue on the button is `primary` and the other is `secondary`.
- **No token:** status and destructive colours (state is words and an icon), an input edge (`muted-foreground`), a popover (`card`), a scrim (`foreground` with alpha), chart series ([Diagrams and charts](diagrams-charts.md)), an inverse surface (`bg-foreground text-background`).
- **More fields than the tokens hold.** A palette with four or five flat fields (poster and pastel families, a `full palette` direction) is outside the default. It needs the brief or variance 8 to 10, and its extra fields are named theme values, never raw colours in a section ([Tokens and systems](tokens-systems.md)).
- **Notation** (C6): OKLCH for ramps and theme tokens; hex is accepted as input and kept as the brand's stated value. HSL channels written without the `hsl()` wrapper, so that opacity modifiers work, are a Tailwind v3 habit; an existing project keeps whatever it uses.
- **In Tailwind v4** ([Web stack](stack-web.md)): declare the tokens as `--color-*` in `@theme` so the semantic utilities exist (`@theme { --color-primary: oklch(...); }`); use `bg-primary`, never `bg-blue-500` repeated through components and never `bg-[var(--color-primary)]` for a registered token. Opacity is a modifier on the colour (`bg-black/50`, `text-white/80`), not a separate `opacity-50` class; but a colour that carries alpha cannot be contrast-checked against a fixed ground, so `bg-primary/50` never sits under text.

## Generic palettes

The last authority (C1). When one is used, the direction says so, and every pair is measured again on this page. Devault's own are in two catalogues ([Catalogues](#catalogues)): the 50 themes in `themes.json` each hold a palette by token role, and the 192 business profiles in `business-profiles.json` each carry a palette for that kind of product, service or place.

### Families of palette

Generic palettes fall into a handful of families, and each family implies a strategy:

| Family | What it is | Strategy |
|---|---|---|
| Light neutral | A near-white or pale ground, dark ink, one accent | `restrained` |
| Dark neutral | A near-black ground; the accent is the only colour | `restrained` |
| Neutral with one loud hue | Neutral grounds and a single shouting colour | `restrained` |
| Two-tone | Two colours that serve as each other's text, with no third | `committed` or `drenched` |
| Single field | One saturated colour floods the page | `committed` or `drenched` |
| Flat and loud | Poster colours, each owning whole sections | `full palette`, with more fields than the tokens hold |
| Pastel fields | Soft flat blocks, one to a card or chapter | `full palette`, with more fields than the tokens hold |
| Photographic neutral | Neutral grounds that leave colour to the photographs | `restrained` |

Earthy palettes usually sit inside one of these as a second character, not a family of their own.

### Choosing and mapping

- **How to choose:** take three candidates suited to the trade, leaving out any used on the account's last three pages, and use the first. Move to the next only when the first clashes with the client's logo or photographs. For a `place`, only light, low-saturation grounds qualify. Name the choice in the direction with one sentence on why it fits, built from what the palette does for that trade (a ground the colour of flour and an accent the colour of a bread oven's brick, say), never from a fact the brief does not give.
- **Mapping a six-colour palette:** ground to `background`, surface to `muted`, ink to `foreground`, muted text to `muted-foreground`, accent to `primary`, the accent's text to `primary-foreground`.
- **What to check after mapping**, because generic palettes fail in the same places: muted text on the second ground often lands just under 4.5:1 (darken `muted-foreground`); a pale accent (mints, lemons) is often under 3:1 against the ground, so it cannot serve as a link or a ring; pure white grounds, a pure black ground and #000 or #fff inks need C4's softening unless the brand states them; a value near hue 270 needs C5's check; a pure white card on a ground that is not white is a finding; a primary or ring under 3:1 against its own ground or card is a finding.
- **Generic tables are narrow.** Most rows of a by-product-type table are a slate neutral with one saturated primary and a warm or green action colour; many primaries are Tailwind stock values; a fair share sit in the purple range (C5 excludes them with no brand). Choosing "the palette for the product or industry" is the fallback here, used only when sources 1 to 3 are silent.

### Neutral ramps for reference

Starting values for three worlds, to be moved by the direction. Warm is for anything human, such as paper, wood, food and craft; ink for anything technical, such as night, sky and water; graphite for apps and dashboards. Their dark versions are in [Reference dark grounds](#reference-dark-grounds).

| Light ramp | Page | Card | Raised (active row, input) | Primary text | Secondary text | Muted text and icons |
|---|---|---|---|---|---|---|
| Graphite | `#fafafa` | `#ffffff` | `#f4f4f5` | `#171717` | `#525252` | `#737373` |
| Warm | `#f7f4ee` | `#fdfbf7` | `#efe9df` | `#1f1b16` | `#5e554a` | `#7b7266` |
| Ink | `#f5f7fa` | `#ffffff` | `#eceff4` | `#111827` | `#4b5565` | `#6b7487` |

Each ramp's hairline is its primary text at 8%. For study: a section never types these values; it uses only the fourteen tokens (N3, COL-14).

### Association tables

Colour-psychology tables pair hues with feelings (blue with trust and stability in finance, healthcare and technology; green with growth and nature; red with energy and urgency; gold with luxury; purple with creativity; orange with friendliness; black with sophistication; white with simplicity), and industry matrices list a primary, a secondary, an accent and colours to avoid by industry. They serve a logo or a brand's first palette ([Brand and collateral](brand-collateral.md)), and they are category association, the weakest reason to pick a page's hue. Their technology rows tend to reach for purple (blue and purple for tech, indigo and violet "tech professional" palettes, a violet secondary for SaaS), which C5 overrides.

## Changing colour on a page that exists

The procedures (`colorize`, `recolor`, `quieter`, `bolder`) are in [Modes](modes.md); these are the colour rules they apply.

- **Audit before choosing.** Read the design record, the tokens, the assets, the themes and representative states. Identify which colours are confirmed brand commitments; the current surface, text, action and semantic roles; where greyscale hides hierarchy or state; contrast failures and meaning carried by colour alone; what light, dark or data colour the page needs; and whether the task asks for more colour or for a new identity. A new identity is a new direction, not a colour edit.
- **Keep the world.** Colour comes in to carry hierarchy, meaning and atmosphere. Confirmed brand and semantic conventions stay; adding colour is never a cover for replacing a page's visual world.
- **Build roles, not swatches:** text, primary and secondary; surfaces, the ground and those raised above it; separators and borders; selection, focus and action; the four statuses (success, warning, error, information); and the categories or scales of data. Work in the project's colour space; for a new web palette prefer OKLCH.
- **Apply at the scale of the system:** the strongest colour owns a region or a role; the primary action stays easy to find; neutrals are tinted only when the brand hue creates cohesion (neutral grey is valid); on a coloured surface secondary text derives from the foreground or the surface hue, never a washed-out grey; semantic meanings stay consistent and respect domain conventions; data is told apart by lightness, chroma, shape, label or pattern; a dark theme's elevation and contrast are designed, not inverted; primitive values and semantic tokens are defined so that a theme change remaps roles.
- **Inventory before restructuring.** Collect every literal (hex, `rgb(`, `hsl(`, `oklch(`, utility-class prefixes, SVG fills and strokes, chart configurations, email templates); sort by lightness within each hue family; collapse near-duplicates (two colours within 0.02 of OKLab ΔE are one colour that drifted: keep the one used most, never average them); give each survivor a role; count what is left. A count of ramps beyond what the system needs says the palette has outgrown its structure; it does not say the product wants more colour. Report the inventory first: consolidating changes pixels on screens nobody asked about.
- **Notation is not a defect.** Match the notation the project already uses: hex used consistently is better than hex with stray `oklch()` values mixed in. Convert only when asked or when a migration is in scope, and then change values and nothing else: leave keywords (`currentColor`, `inherit`, `transparent`, `initial`, `unset`), leave gradient functions and convert only the stops inside them, leave third-party configurations that expect a format, keep comments and formatting. Bulk conversion shifts every rendered colour by a rounding margin, so it is a task, never a side effect.
- **Never invent a value on a page that has a palette:** reuse what is there, derive any in-between shade from the nearest existing colour, and say how.
- **Quieter:** bring saturation from full to 70 to 85%; soften to muted tones; use fewer colours more deliberately; let neutrals carry more, with colour as an accent of about a tenth of the surface; high contrast only where it matters most; tinted greys in place of pure grey; never grey text on a coloured ground, but a darker shade of that colour. It lowers saturation and weight and keeps the point of view.
- **Bolder** commits further to what the page already owns in one move and adds no hue ([Modes](modes.md)).
- **A new brand colour on an existing page** (a hue swap). Take the shortest signed OKLCH hue distance between the current primary and the target. Every chromatic colour (chroma 0.04 or more) keeps its lightness and chroma and rotates by that amount; the primary is pinned to the target's exact lightness, chroma and hue; neutrals (chroma under 0.04) are left alone, so text, surfaces and rules stay readable; gradients and hex-valued variables are rewritten. Lightness is preserved by default. Then check gamut and measure every pair again.
- **At polish:** semantic tokens whose meanings hold across themes, and text, control and focus contrast verified in every state. The same pass checks the icon family (one family, one stroke and weight, size, optical alignment) and the images (aspect ratios that prevent layout shift, responsive sources, useful alternative text): see [Polish](polish.md).

## Outside the page

Colour rules for other outputs. Each belongs to the module named and is recorded here so that it does not leak into page rules.

- **Film** ([Film](video.md)). One saturated hue a film, with one meaning, plus at most one signal colour.
  - **Main ground:** whichever theme dominates the site, a near-white (`#FDFDFD`, `#F7F7F7`, `#ECEEEB`, warm paper `#F8F5EF`) or a near-black (`#000`, `#110F14`, `#120F13`, warm brown `#1E1212`), never a flat mid-grey. So that a dark ground does not look dead, it may be a diagonal charcoal gradient running from near-black to `#242B2E`.
  - **Grounds from the capture:** when the capture holds photography, a signature graphic or product screens, every ground is built from them at least once (cropped, blurred, tinted, pushed in); a flat hex is used only for a flood or a dive of under 1 second; the storyboard header names the file each act's ground came from. A film of hex grounds is a deck of swatches.
  - **Ground by act:** the same ground in every scene, and a different flat swatch for every scene, are both defaults. Use a surface per act that flips at act boundaries by a carried object or a hard cut (dark bookends around a light middle, or one world per act), with surface greys kept neutral.
  - **Ink:** for statements, a charcoal leaning warm or cool within the ground's hue family (`#383837` against `#FDFDFD`; `#575756` or `#5D5E5C` against a near-white), since charcoal is gentler at headline size; pure black is saved for the single hero figure or the wordmark. On dark, white or an off-white (`#FAF9F6`), with secondary text between `#808086` and `#A6A09E`.
  - **A monochrome site:** derive one hue from the logo, or pick a calm one (lavender `#BCAEF5`, indigo `#6259EC`, coral, teal `#4D8296`).
  - **Colour as light:** a brand colour more often works as light than as paint: light catching an edge, a glow along the horizon, the tint of the scene's single light, or a small detail blown up into weather (an icon's iridescence turning into a halo around a phone). A light ground follows the same logic: a soft key light from one side, real shadows that fall off, a paper or print texture, and a warm or cool cast that agrees with the key.
- **Slides** ([Slides](slides.md)): commit to one cohesive look held in CSS variables; dominant colours with sharp accents.
- **Diagrams** ([Diagrams and charts](diagrams-charts.md)): every saturated colour maps to the meaning of a node or a relationship; an accent is never added to make a surface lively; the seven category colours are never interchangeable accents; and the light, dark and specialised themes may change material and contrast but keep each category's identity and the order of information priority.
- **Canvas and social pieces** ([Brand and collateral](brand-collateral.md)): two to five colours in one cohesive system, in OKLCH, each shade carrying meaning (for example primary `oklch(0.55 0.22 264)`, accent `oklch(0.75 0.18 45)`, neutral `oklch(0.90 0.02 264)`, dark `oklch(0.25 0.15 264)`; that accent is outside sRGB as written). For social graphics: 4.5:1 at the least, the design tested at 50% size, the platform's light and dark modes considered, the brand primary dominant and the secondary as accent.

## For product UI

App screens are `operate`: people look at them for hours, so the content carries the colour.

- **Surfaces stay neutral:** backgrounds, surfaces, borders and text come from graphite or an equally grey ramp. Once a background reads as orange, brown, blue or green it has gone too far. The page's world appears in the accent, the charts and the one or two moments; the surfaces stay out of it.
- **`restrained` is the floor.** The accent is spent on the primary action, the current selection and state, and on nothing else, decoration included. A single surface may earn `committed`: a dashboard where one category colour carries a report, an onboarding flow with a drenched welcome screen.
- **Colour still does real jobs:** state colours, data series, selection, one signature move, and a committed shell where the direction names it (a coloured rail or header, a tinted ground). A grey screen with one accent and none of those jobs done is the category's default without its polish, not restraint.
- **A second neutral layer** carries sidebars, toolbars and panels, slightly cooler or warmer than the content surface.
- **Standardise a state vocabulary:** hover, focus, active, disabled, selected, loading, error, warning, success, info.
- **Status ramps exist here,** built as in [Status colours](#status-colours), and the fuller role inventory applies: surfaces (page, surface, raised, sunken, overlay scrim), borders (subtle, default, strong, focus ring, separator), text (primary, secondary, disabled, inverse, on-accent), accent (subtle background, border, solid, solid hover, text), and for each status shipped a subtle background, border, solid and text.

## Checks

| Id | What to verify | How to tell | Fix | Kind |
|---|---|---|---|---|
| COL-01 | Text contrast | Any text under 4.5:1, or large text (24px, or 18.67px bold) under 3:1, against the ground actually painted behind it, in each state and theme. Body under 7:1 is a note | Change the foreground's lightness, hold its hue | machine |
| COL-02 | Non-text contrast | An icon that carries meaning, a focus ring, a field edge or a filled control under 3:1 against what it sits on | A stronger token; `muted-foreground` for a field edge | machine |
| COL-03 | The action | `primary-foreground` on `primary` under 4.5:1 (7:1 when the brief targets AAA); `primary` under 3:1 on any ground it sits on; a label within 5% lightness and 0.05 chroma of its fill | The three tests of the button section; a fill between lightness 0.52 and 0.60 passes with neither label, so move it | machine |
| COL-04 | Band text | A word that is read on a brand band under 7:1, or a label under 4.5:1 | Darken the band colour | machine |
| COL-05 | APCA, second reading | Body under Lc 75 (aim 90); other text under Lc 60; large text or an outline icon under Lc 45; a solid icon or component under Lc 30; a divider under Lc 15; disabled or placeholder text under Lc 30. Compare the absolute value | Lightness, as above; on dark, lighter secondary text | machine |
| COL-06 | Footprint | With no declared strategy: `primary` (solid fills, accent headings, bands; pictures excluded) over 5% of the 1440 by 760 first screen or of any later screenful (aim for 3%; past 8% it is beyond argument, 30% on a direction built on atmosphere). Under `committed`: the field colour outside 30 to 60% of the surface | Retreat, or declare the strategy | machine |
| COL-07 | One meaning | Two chromatic tokens (chroma 0.04 or more) within 15° of hue doing different jobs; a second hue with no stated job; `primary` on something that is not an action, a link, a state or a mark | Merge, separate by 15° or more, or remove | judgement |
| COL-08 | Status | A status hue within 15° of `primary`; a state shown by colour with no word or icon | Move the hue or change the treatment; add the cue | judgement |
| COL-09 | Purple | With no brand colour: a chromatic token at hue 270 to 330, or a gradient from purple to blue or pink | Turn the hue to 255 or 345, or choose again | machine |
| COL-10 | Pure values | #000 or #fff (lightness 0 or 1) outside the token block; `foreground` outside lightness 0.15 to 0.22 on light or 0.88 to 0.96 on dark; a pure surface other than a white `background`, unless the brand states it | Tint toward the anchor hue, chroma 0.005 or more | machine |
| COL-11 | Neutral tint | Neutrals in more than one hue; zero-chroma neutrals on a page with an anchor hue; under `restrained`, chroma over 0.02 on a neutral or over 0.015 on the ground, or a light ground under lightness 0.92 | One hue, chroma 0.005 to 0.02 | machine |
| COL-12 | Cream reflex | A ground at lightness 0.90 or more and hue 55 to 105, with a high-contrast serif display and `primary` at hue 15 to 55, and no reason in the brief | Move the accent, then the ground, then the face | judgement |
| COL-13 | Stock swatch | A token within ΔE 3 of a framework default (a Tailwind 500 or 600, slate-900 and kin) that the project did not already use | Mix a colour for the page | machine |
| COL-14 | Raw values | A hex, `rgb(`, `oklch(` literal, an arbitrary colour class or a palette class in a section | The token utility ([The kit](kit.md), [Web stack](stack-web.md)) | machine |
| COL-15 | Grounds | More than three ground colours, footer included; a second inverse band besides the footer; an inverse band taller than one screen, before the page's middle, directly under the hero or on a `place`; a different order at 390; `muted` off the ground's hue by more than 20°, outside 0.02 to 0.06 darker (the check's tolerance around the 0.03 to 0.05 default), or under lightness 0.89; the main ground under 55% of the page's height (60% on software and product); a brand band used twice, in the first half, or on a place outside luminance 0.03 to 0.60 or under saturation 0.25 | Re-plan the bands | machine |
| COL-16 | Ramp shape | Hue drifting along a ramp; neighbours under 0.03 apart; 50 to 200 further apart than 0.05; mid steps outside 0.07 to 0.10; full chroma at either end; an end at pure black or white; fewer neutral steps than accent steps; `hsl()` steps differing only in lightness | Rebuild in OKLCH | machine |
| COL-17 | Gamut | A declared colour outside sRGB with no sRGB value declared before it | sRGB first, P3 inside `@media (color-gamut: p3)`; lower chroma | machine |
| COL-18 | Dark derivation | Dark tokens equal to the light ramp reversed; ground outside lightness 0.12 to 0.18 or untinted (chroma under 0.008); ink outside 0.88 to 0.96; a raised surface not lighter than its ground (3% a level); a drop shadow; the accent's chroma not lowered (0.02 to 0.04) or its lightness not raised (5 to 10%; about 0.58 or more where it is link text); secondary text under lightness 0.76; a hue that moved; pairs not measured again; two switching mechanisms | Derive by the table | machine |
| COL-19 | Gradients | A gradient between hues; more than three stops across hues; a two-stop linear gradient as decoration; gradient text or a gradient button the brief did not ask for; gradient text whose stops are over 40° apart or are not tokens; a drawn ground whose chroma is 0.12 or more; `bg-gradient-to-*`; text on a gradient measured anywhere but its worst region | A solid token; a tone fade `in oklab` | machine |
| COL-20 | Alpha under text | Text on a surface whose colour carries alpha (`/50`, `rgba(`, `color-mix(` with `transparent`) and no measurement of the composite | A solid token | machine |
| COL-21 | Grey on colour | `muted-foreground`, or any neutral grey, on `primary`, a brand band or a coloured field; a painted surface whose text colour was not set with it | The surface's partner token | machine |
| COL-22 | Colour alone | A state, a link inside running text, a chart series or a validation result told by colour only; red against green as the only difference | Add text, an icon, an underline or a pattern | judgement |
| COL-23 | Increased contrast | Where shipped: one `prefers-contrast` block shared by both appearances; a gap widened by under 0.15 of lightness; body under Lc 90 | A value for each appearance | machine |
| COL-24 | Palette size | More than two or three colours in one component; two colours within 0.02 of OKLab ΔE; a count far past what one neutral ramp, one hue and the rendered states need | Collapse to the one used most | machine |
| COL-25 | Brand fidelity | The stated brand value changed, or a fill step that differs from it not named in the direction | Restore the value; name the step | judgement |
| COL-26 | Accent strength | `primary` chroma under 0.12 where its hue could reach it, or over 0.22; saturation at 80% or more | Adjust chroma | machine |
| COL-27 | Ring colour | `ring` off the primary's hue, more than 5% of lightness from it without a contrast reason, or duller than chroma 0.18 to 0.22 where the hue could reach it; under 3:1 against a colour it crosses | Re-derive; swap it on the band | machine |
| COL-28 | Hairline | `border` outside `foreground` at 6 to 10% (white at 6 to 10% on dark); on dark, a hairline that disappears on `card` or `muted` | 8%; the top of the range where it disappears | machine |
| COL-29 | Quieter | After a `quieter` pass: saturation not between 70 and 85% of what it was; colour over about a tenth of the surface | Adjust | machine |
| COL-30 | Theme decided | Light or dark with no line in the direction saying what decided it; a dark page or dark hero on a non-tech kind with no brief or brand reason; a dark request served by a palette whose ground luminance is 0.18 or more | State the reason, or return to light | judgement |
| COL-31 | Brand reading | A colour taken from the customer's site as the brand's with confidence under 0.5, or with nothing vouching for it: no declared variable, chroma under 15, not on an interactive element, under 0.5% of the painted area; a "button" over 800 by 120px counted as an action; a secondary within colour distance 60 of the primary | Confirm with the user; look at the rendered page | judgement |
| COL-32 | Drawn and lit grounds | More than two drawn grounds beyond the three ground colours, one used twice, one on a card, two strong ones as neighbours, more than one loud one; a lit ground behind interface under 3:1 against the card on a dark page, or not a clear step darker than the stand-in on a light one | Remove or re-plan ([Imagery](imagery.md)) | judgement |
| COL-33 | Stand-in colour | The accent more than once in one product fragment; a coloured primary button, switch or mark inside it; a row of status dots in colour | Ink and ink tints; one accent | judgement |
| COL-34 | Recolour | After a hue swap: a neutral (chroma under 0.04) that moved; a chromatic colour whose lightness or chroma changed; the new primary not exactly the target; pairs not measured again | Redo the rotation; measure | machine |

## Other approaches

- **Palette source (C1).** House: brand kit, then a Devault style or asset, then the scene, then a generic palette. Other approaches: a palette mapped from the product type, dealt from a library, or derived from an imagined world. They are the fallback, right when nothing better exists, and named as a default.
- **How much colour (C2).** House: a stated strategy, `restrained` by default at 5% (aim 3%). Other approaches: under 3%; under 5%, with a rendered check failing past 8% (30% on a direction built on atmosphere); one accent, rarely; 60 to 70 / 20 to 30 / 5 to 10; 60/30/10; about a tenth when quietening; grey plus one accent called timid on `persuade`. The bolder positions are right at variance 8 to 10 or when the brand asks; the fixed splits describe a `committed` page or collateral.
- **What "accent" names (C3).** House: the accent of other systems is `primary`; `accent` is the hover surface. Other approaches: `primary` reserved for the most prominent item of a group; an Accent that is a call-to-action colour beside a brand Primary, right only under a declared two-hue strategy.
- **Black, white and neutrals (C4).** House: near-black ink in the ground's hue (lightness 0.15 to 0.22), white or a quiet tint for the ground, tinted neutrals. Other approaches: pure white forbidden as well, and zero chroma a finding; a pure grey ramp as a perfectly good default that sits under any accent hue and never needs revisiting when the brand changes, with tinting a matter of style rather than a correction; six fixed blacks; #111 in place of #000; a zero-chroma near-black itself listed as template chrome; ink lifted to charcoal for film; ink allowed up to lightness 0.24. Pure values are right when the brand kit states them, pure grey under a modern-minimal direction.
- **Cards.** House: a raised `card` is never darker than its ground and never a neutral white on a visibly tinted one. Other approaches: white cards on tinted pages, which generic palettes do in most rows; cards forbidden there outright; "cards" as flat panels in the second ground, which is house `muted`. A white card is right on a neutral near-white ground.
- **Text roles.** House: two text tokens. Another approach: three or more, right in product UI as a named theme value.
- **Purple (C5).** House: avoided with no brand colour; a purple brand is used as given. Other approaches: rotating the hue regardless, overruled when a brand supplies it; lavender and indigo as calm hues for film; association tables that recommend purple for technology and creative work.
- **Colour space (C6).** House: OKLCH for ramps and tokens, hex kept as the stated brand value. Other approaches: OKLCH everywhere; match the project, since hex is no defect; HSL channels. In an existing project, its notation.
- **Dark or light (C7).** House: decided by brief, brand, assets, scene; light with nothing deciding, dark only on tech. Other approaches: never a default either way; dark for tech only; dark wrong for ordinary SaaS and light wrong for developer tools.
- **A second theme (C8).** House: on request, derived. Other approaches: dark support on every page through `dark:` variants (`dark:bg-gray-900 dark:text-white`), with a light-only page called a fault; never both unprompted. Two themes are right where the project already has them, and then the swap is in the tokens, not in a `dark:` class on each element.
- **Dark ground and accent values.** House: ground at lightness 0.12 to 0.18, tinted, never #000 unless stated; `primary` lighter and less vivid. Other approaches: #000 and five neutral greys; near-black and never charcoal; the accent shifted by 5 to 10% of lightness; the accent moved one or two ramp steps; an off-white button; only a dark accent lightened. Use the lightness shift for a signal and the step move where `primary` is also text.
- **Grounds (C9).** House: three ground colours, one inverse band. Another approach: field palettes with up to five, right at variance 8 to 10 or on the brief.
- **Brand colour and the button (C10).** House: `primary` fills; a failing value moves a step and says so; a pale one yields to ink. Other approaches: never darken the brand quietly; darken a client colour in steps until the label passes 4.5:1 and the colour passes 3:1 on both grounds; a darker fill or a dark label; an ink button always, with blue only for soft accents and links and never on the primary button, right for a monochrome brand; white kept on any saturated fill, which holds only where white measures 4.5:1.
- **Gradients (E2, E3).** House: none drawn; tone fades only. Other approaches: every background flat, fade overlays included, with a grey gradient on the hero heading; tone shifts only; three stops at most and a 40° guard; four to six stops in one hue on tech; a gradient only as the brand's material, as data or as one real light; gradients used freely in some named styles. The stop limit is about gradients across hues; a single-hue fade may take more eased stops.
- **Alpha.** House: `border`, scrims and shadows only; text sits on solid tokens. Other approaches: darker and lighter surfaces built from transparent greys and never a solid grey, right for hover washes that carry no text of their own; alpha never part of a colour's definition at all.
- **Words on a picture.** House: in the hero and one closing band, with a scrim only when the direction names it. Another approach allows no scrim at all.
- **Hairline strength.** House: `foreground` at 8% (6 to 10%). Another approach draws hairlines at 12 to 15% of the ink, right for a table of many repeated rules.
- **The dark hairline (S2).** House: `border` is white at 8% (6 to 10%). Another approach draws the dark rule as a solid colour at lightness about 26 to 34%, right only in a project that already keeps a solid rule. [Tokens and systems](tokens-systems.md) carries the same numbers.
- **Dark text lightness.** House: aim for 0.92 to 0.96, 0.88 at the lowest, every pair measured. Other approaches: 0.92 to 0.96 strictly; text tiers at 91% and 88%.
- **The contrast metric.** House: WCAG 2 decides, APCA is a second reading. Another approach accepts either, and states the APCA line lower as an alternative to the ratio: Lc 60 for body (where the house asks 75), Lc 45 for large text, icons, rings and field edges.
- **Repair or report.** House: the builder repairs in `generate` and `polish`. Another approach reports a failing pair and leaves the colours alone, right on an existing design outside the named scope.
- **The focus ring's step.** House: `ring` at 3:1. Another approach puts the focus ring on step 300 or 7 with the borders, which is a border's weight.
- **Status colours (N2).** House: no token; words and an icon. Another approach ships them, right in an existing project and in product UI.
- **A monochrome brand.** House: a monochrome page. Another approach derives a hue from the logo; an invented blue on such a brand has been seen to read as another company's.
- **Product UI.** House: neutral surfaces and `restrained`. Another approach asks for a committed shell and calls grey plus one accent the category default; right where the direction names the shell.

## Catalogues

Generic palettes are the last authority (C1): used only when the brand kit, a Devault style or asset and the use scene leave the palette open, named as a default, and measured again on the page.

| File | What it holds for colour |
|---|---|
| [themes.json](../data/catalogues/themes.json) | 50 complete page themes, each with a palette by token role (the fourteen tokens in OKLCH) beside its type, radius, density, motion level, signature move and fit. Also the record to compare a chosen hue against, so a page does not repeat a theme |
| [business-profiles.json](../data/catalogues/business-profiles.json) | 192 business profiles (kinds of product, service and place), each carrying a palette alongside the visitor job, type, imagery, section order, proof and cautions. The palette for a trade when nothing better decides it |
