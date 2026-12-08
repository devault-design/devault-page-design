# Brand and collateral

> Decides how a brand's real values are established and respected, what an identity system contains, how a logo is chosen, placed and protected, how brand colour and voice are written down, what a brand guideline document holds, and the rules for collateral that is not a page: logos, corporate identity sets, banners, social images and icon sets. **None of this is a page output.** Inside the product a page receives its brand through the brief and the brand kit and never makes, generates or fetches brand assets; this module is a reference for brand work done with the skill directly. Read it when a brief names a real brand, when a logo or brand file is supplied, or when the task is brand work and not a page. Left to other modules: fetching and extracting a brand's facts from its site ([Reading references](reference-analysis.md), section 8); turning brand colour into the fourteen tokens ([Colour](color.md)); choosing faces ([Typography](typography.md)); brand voice in page copy ([Copy](copy.md)); other companies' logos on a page ([Imagery](imagery.md), [Sections](sections.md)); design-system documents ([Tokens and systems](tokens-systems.md)); decks ([Slides](slides.md)).

## Contents

1. Essentials
2. What this module is, and is not
3. Brand truth
4. Establishing a brand's values
5. Brand essence
6. The identity system
7. Logos
8. Brand colour
9. Brand voice and messaging
10. Brand guideline documents
11. Corporate identity programmes
12. Banners
13. Social images
14. Icons as a set
15. Keeping a brand consistent
16. Naming
17. Checks and other approaches

## Essentials

1. Never theme a real brand from memory. Every brand colour, face and mark on a page traces to the brand kit, a project file, the brand's own fetched CSS or the user's words. Recalled hex values are confidently wrong.
2. A fetched spec is evidence, not authority: the brief, the user's stated palette and a written design system outrank it.
3. A brand is something chosen: a logo, colour or face the project names or the user states. A framework default or a generated-looking habit (a purple-to-blue gradient, the default sans as display, a stock swatch) is not a brand; restyle it and say so.
4. Use the supplied logo file. Never redraw, retype, recolour or approximate a mark, and never take one from a network library (one exception, film only: a name morphed glyph by glyph, section 7.3). A near-miss logo reads as a fake.
5. With no logo supplied, set the name in type as a declared stand-in: the page's display face at 20px and weight 500 in the nav, repeated in the footer. No gradient wordmark, no sparkle tile, no glossy ball.
6. Never rename the product, and never ship a competitor-adjacent palette as close enough.
7. Clear space on every side of a logo equals the height of its mark.
8. Minimum size: full logo 120px wide on screen, icon 24px as a favicon and 32px in an interface; in print 35mm and 10mm. A brand's own guideline overrides these.
9. A light ground takes the full-colour or dark single-colour logo; a brand-primary or dark ground (`#333` or darker) takes the reversed one; over a photograph, check contrast first.
10. Never stretch, rotate, crop, rearrange or outline a logo, and never add a shadow, gradient or transparency to it.
11. Co-branding: equal height, clear space around both, a divider if needed, each mark in its own approved colours.
12. A mark must work at 16 by 16 pixels, in one colour and in black and white.
13. An identity palette is small: 1 to 2 primary colours, 2 to 3 secondary, 3 to 5 neutrals, 4 semantic. On a page they map onto the fourteen tokens, the neutral ground carries the area, and `primary` covers 5% of a screen at most unless the direction commits to more.
14. The 60 to 70 / 20 to 30 / 5 to 10 colour split, with at most 20% off-palette, is a check for standalone collateral, not for a page.
15. Voice is constant and tone adapts: 3 to 5 traits written as "this, not that", a chart of do and don't examples, and tone by context.
16. A message must be clear, differentiated, credible, compelling and consistent. A line a competitor could say is not yet the brand's.
17. Brand essence read from a site (warmth, energy, weight, era; one of 12 archetypes) describes what exists and cites its evidence. It does not prescribe a direction.
18. Collateral has fixed canvases: critical content in the central 70 to 80%, one action, at most 2 typefaces, body 16px and headline 32px or more, contrast 4.5:1, ad text under 20% of the image. Print: 300 DPI, CMYK, 3 to 5mm bleed.
19. The skill does not call an image model. Logo concepts a user generates are concepts: plain white ground, no lettering in the mark, never photorealistic, and never on a customer's page until the customer adopts one and uploads it.
20. Industry tables (colours by sector, logo styles by sector, starter palettes) are the last authority and are named as defaults when used. Several of their defaults are exactly what reads as generated.

## 2. What this module is, and is not

The product designs one page. It receives a brand; it does not make one. Logos, identity sets, banners, social images and icon sets are separate deliverables with their own canvases and rules, and the page rules of this skill do not apply to them unless a section here says so.

Used directly, the skill can do brand work, and this module holds the method for all of it: voice, identity, messaging, consistency and assets; logos, identity programmes, banners, social images and icons. It runs no scripts and calls no image model; where a check could be scripted, the check is written here as a rule.

What a page needs from a brand:

| A page needs | It comes from | What happens to it |
|---|---|---|
| The mark | The supplied logo file | Placed untouched in the nav and footer (section 7) |
| Brand colour | The brand kit, or a spec the user confirmed | Anchors the `primary` token at its stated value; the other thirteen are derived and checked for contrast ([Colour](color.md)) |
| Brand type | Inside the product, the kit's open-licensed catalogue; in the brand's own project, the font files it already ships | In the product the nearest face by trait, named as a substitution when it is not the brand's own. A very common face is right when the brand already uses it ([Typography](typography.md)) |
| Voice | The brand kit and the brand's existing copy | Page copy written in that voice ([Copy](copy.md)) |
| What the brand owns | The inventory ([Reading references](reference-analysis.md), section 8) | The signature move of the direction ([Direction](direction.md)) |

## 3. Brand truth

**Never theme a real brand from memory.** This applies whenever the brief names a real company or brand: a page for a named company's team, "our site, we are X", a company's address as the subject. A brand colour recalled from training is a failure whatever the value, because remembered hex values are confidently wrong.

**What counts as a brand.** A brand is chosen. It is a logo, a colour or a face that the project names (named tokens, a logo asset, its own font file, a brand file) or that the user states. It stays at every depth of a redesign, and its values are read from the project's files, never from memory.

**What does not.** A framework default, or a look that reads as generated, is not a brand: the purple-to-blue gradient, the default sans used as the display face, a stock swatch, sparkles and glow even when they sit in the logo. Restyle and replace it, and say so in the report in case it was chosen after all. The user's word settles it.

**Order of authority.**

1. The user's explicit palette and instructions.
2. A written design system in the project: it is the system at every depth.
3. The brand kit and brand files.
4. A spec captured from the brand's site: evidence, to be confirmed.
5. Nothing else. Not memory, and not a generic table.

**The capture never does these things:** fetch beyond the homepage and same-origin CSS; run remote scripts; redraw or approximate a real logo; ship a competitor-adjacent palette as "close enough"; override an existing design system or the user's stated palette.

**In a redesign.**

- Do not rename the product, even when its name has "AI" in it.
- Keep a real logo exactly as it is.
- When the existing "logo" is itself a generated-looking tile (an emoji, a sparkle in a gradient tile), replace it with the wordmark alone in the page's type. A simple one-colour glyph drawn from the product's idea may be proposed, declared as a proposal. Never a glow, a gradient tile, or a shiny or gradient-filled sphere: those look generated at a glance.

**Literal and invented.** Keep literal the logo, the typeface, the colour values and what each colour means, the real interface and the real copy. What may be invented is the stage around them (layout, light, metaphor, motion), drawn in the brand's own grammar (the radius of its corners, the weight of its strokes, its type and its pace). Where the brand allows, the logo has work to do on the page; a mark that only sits in a corner is the least a brand can do.

## 4. Establishing a brand's values

| Source | Standing | Notes |
|---|---|---|
| The brief and the brand kit | Decide | The product's only sources |
| A design-system document in the project | Decides | Outranks any fetched reading |
| Project files: named tokens, a logo asset, a font file | Decide | Read the values from the files |
| The brand's own site | Evidence | Captured under the fetch rules, verified by eye, kept as a brand spec and refreshed after 90 days ([Reading references](reference-analysis.md), sections 3 and 8) |
| The user, asked once | Decides | One line asking for the primary hex and the fonts if known, or for leave to build with no brand lock |
| Memory | Never | |
| A generic table | Never for a named brand | It describes a category, not this brand |

A **brand spec** records: the brand and the date fetched; the address fetched and the CSS files read; the primary hex with what it is used on and how many times; the surface values; the ink; the fonts as declared, with the fallback; the address of the brand's official logo page; and a line attesting that the values came from the fetched sources and not from memory.

When nothing can be established, build without brand claims: no "brand blue", no company name in palette comments, and the brand colour listed as a question for the user.

Captured values are heuristics until someone has looked. The headline ink is what the H1 is set in, not the body grey; the brand's one saturated hue, often called its accent and mapped by the house to `primary`, is a colour visible on the primary button or in the product imagery, not the most frequent saturated pixel. The symptoms and fixes are in [Reading references](reference-analysis.md), section 8.

## 5. Brand essence

A brand's personality can be read off a site with arithmetic and no model: four axes, each from −1 to +1, computed from extracted values, every call citing the numbers behind it. A missing signal counts as 0. It describes a brand that exists; it is never a way to choose one, and with a low confidence it is not worth stating.

| Axis | Poles | Formula |
|---|---|---|
| Warmth | warm, cool | clamp(cos(hue − 40°) × min(1, saturation × 1.5)) on the first chromatic brand colour (primary, secondary or accent with saturation above 0.15). Warmest at orange, about 40°; coolest at azure, about 220°; greys neutral |
| Energy | kinetic, composed | The mean of: tempo clamp((350 − median duration in ms) / 250); roundness clamp((median radius − 12) / 12); saturation clamp(saturation × 2 − 1); and +0.6 when a spring, bounce, elastic, back or overshoot easing is present or the motion reads as playful or snappy |
| Weight | bold, understated | The mean of: clamp((maximum font weight − 600) / 200); clamp((min(12, contrast of the brand colour against the lightest background) − 4) / 4); clamp(saturation × 2 − 1) |
| Era | modern, timeless | The mean of the typeface class (serif −0.7, sans 0.4, mono 0.8; the display face is the first family) and the material label (glass, aurora, gradient, neumorph, frosted 0.8; material 0.3; flat, minimal, clean, swiss 0.2; skeuomorph, textured −0.3; editorial, print, classic, vintage, retro, brutal −0.8) |

**Archetype.** The nearest of twelve fingerprints by Euclidean distance, with confidence = clamp(1 − distance / 2.5, 0, 1) and a runner-up.

| Archetype | Warmth | Energy | Weight | Era | Signature words |
|---|---|---|---|---|---|
| Innocent | 0.4 | 0.2 | −0.4 | −0.2 | optimistic, pure |
| Everyman | 0.2 | −0.1 | −0.3 | −0.1 | approachable, grounded |
| Hero | 0.2 | 0.4 | 0.8 | 0.1 | courageous, driven |
| Outlaw | −0.1 | 0.5 | 0.9 | 0.4 | rebellious, raw |
| Explorer | −0.1 | 0.3 | 0.2 | 0.3 | adventurous, independent |
| Creator | 0.3 | 0.4 | 0.4 | 0.6 | imaginative, expressive |
| Ruler | −0.2 | −0.3 | 0.7 | −0.1 | authoritative, premium |
| Magician | −0.2 | 0.4 | 0.3 | 0.7 | visionary, transformative |
| Lover | 0.9 | 0.1 | 0.3 | −0.2 | sensual, refined |
| Caregiver | 0.6 | −0.2 | −0.2 | −0.2 | nurturing, reassuring |
| Jester | 0.7 | 0.9 | 0.2 | 0.3 | fun, irreverent |
| Sage | −0.3 | −0.6 | −0.2 | 0.1 | thoughtful, knowledgeable |

**Words and sentence.** Adjectives take the pole of each axis whose absolute value is 0.25 or more, strongest first, then the archetype's two words, five at most. The positioning sentence has one form: `<host> is a(n) <Archetype> brand: <adjectives>, anchored on <primary hex> and <display font>, <feel> motion.` The evidence lists the top three axes whose absolute value is 0.15 or more, with the archetype fit.

Use it for a brand book of an existing identity (section 10), or to check that a proposed direction does not contradict what the brand already is. A reading built on a wrongly picked primary is wrong throughout, so verify the colour first.

## 6. The identity system

| Element | Holds | Counts and sizes |
|---|---|---|
| Logo | Primary (full, horizontal or stacked), secondary (abbreviated), icon or mark; clear space; minimum size | Section 7 |
| Colour | Primary; secondary; neutrals; semantic | Primary 1 to 2; secondary 2 to 3; neutrals 3 to 5; semantic 4 |
| Type | Heading, body and mono families; a scale | A typical guideline scale: H1 bold 32 to 48px, H2 semibold 24 to 32px, body regular 16 to 18px, caption regular 12 to 14px |
| Voice | Traits, a voice chart, tone by context, prohibited terms | Section 9 |
| Imagery | Photography (lighting, subject, composition, editing), illustration (style, colour, complexity), icons (outlined, filled or duotone; stroke weight; corner radius) | [Imagery](imagery.md) |

On a page these collapse into the theme: brand colour into the fourteen tokens, families into `font-display`, `font-sans` and `font-mono`, radius and density into the theme's scales. A section never holds a brand hex or a family name; [Kit](kit.md) and [Tokens and systems](tokens-systems.md) say how.

## 7. Logos

### 7.1 Types

| Type | What it is | Suits | Caution |
|---|---|---|---|
| Wordmark (logotype) | Text only, in custom letterforms with its own kerning | Established brands with a distinctive, memorable, pronounceable name (Google, Coca-Cola, FedEx) | The name carries everything |
| Lettermark (monogram) | Initials, usually a bold geometric sans | Long names; abbreviations of 2 to 4 letters (IBM, HBO, NASA) | |
| Pictorial mark | A simple, scalable standalone symbol | Brands already recognised (Apple, Target) | Needs brand equity to work alone |
| Abstract mark | A non-representational geometric shape carrying values | Technology and differentiation (Pepsi, Airbnb, Spotify) | Says complex ideas simply, or says nothing |
| Mascot | A friendly, expressive character | Family brands, sports teams, food (KFC, Pringles, Michelin) | Can evolve while keeping recognition |
| Emblem | A symbol enclosed in a badge, seal or crest | Traditional brands and organisations (Starbucks, Harley-Davidson, NFL) | May not scale down well |
| Combination mark | Icon and text in a lockup with flexible arrangements | New brands: the most versatile, and the parts can separate later (Burger King, Lacoste, Doritos) | |

The companies are named as examples of each type. Naming them here gives no right to show their marks anywhere.

### 7.2 Styles, and how to choose

Logo styles fall into four groups:

| Group | Styles |
|---|---|
| By type | the seven types in 7.1 (wordmark, lettermark, pictorial, abstract, mascot, emblem, combination), plus minimalist |
| By aesthetic | corporate, luxury, playful, organic, art deco, vintage or retro, watercolour, grunge, neon |
| Modern | flat, geometric, line art, duotone, gradient, 3D or isometric, built to animate |
| Clever | monoline, negative space, adaptive (responsive), split or fragmented |

Six of them described: **Minimalist**, clean lines, essential elements, high white space, 1 to 2 colours (technology, professional services). **Vintage or retro**, distressed textures, muted colours, script or slab serif (craft, artisan). **Luxury**, gold, black and white with thin serifs or a refined sans (fashion, jewellery). **Geometric**, mathematical precision, circles, triangles, squares, symmetry (architecture, technology). **Organic**, flowing imperfect lines, earth tones, a hand-drawn feel (ecological, wellness). **Gradient or modern**, colour transitions and dimensional depth (apps, start-ups).

A wider vocabulary, for briefing a designer or a tool:

- **55 styles**, each describable by its category, keywords, colours, type, effects, what it suits and does not, its complexity and its era: Minimalist, Wordmark, Lettermark, Pictorial Mark, Abstract Mark, Mascot, Emblem, Combination Mark, Vintage/Retro, Art Deco, Hand-Drawn, Geometric, Gradient, Flat Design, 3D/Isometric, Negative Space, Line Art, Neon/Glow, Brutalist, Luxury/Premium, Playful/Fun, Corporate/Professional, Tech/Digital, Organic/Natural, Swiss/International, Bauhaus, Grunge, Watercolor, Monogram Luxury, Vintage Badge, Responsive/Adaptive, Motion-Ready, Duotone, Split/Fragmented, Outline/Stroke, Stamp/Seal, Calligraphic, Pixel Art, Symmetrical, Asymmetrical, Mascot Modern, Monoline, Letterform, Wordmark Script, Crest/Heraldic, Circular, Hexagonal, Dynamic Mark, Eco/Sustainable, Healthcare/Medical, Legal/Financial, Food/Restaurant, Real Estate, Education, Music/Entertainment.
- **55 industries**, each with its usual styles, colours, type, common symbols, mood, good practice and what to avoid: Technology, Healthcare, Finance, Legal, Real Estate, Food Restaurant, Fashion, Beauty Cosmetics, Education, Sports Fitness, Entertainment, Automotive, Construction, Agriculture, Travel Tourism, Pet Care, Non-Profit, Gaming, Photography, Consulting, E-commerce, Crypto Web3, Wedding Events, Coffee, Brewery, Insurance, Logistics, Dental, Cleaning Service, Security, Energy Renewable, Pharmacy, Childcare, Aerospace Aviation, Jewelry, Marine Maritime, Accounting, Music Recording, Architecture, Hotel Hospitality, Telecommunications, Biotechnology, Cybersecurity, Interior Design, Laundry, Printing, Florist, Bakery, Landscaping, Plumbing, Electrical, HVAC, Pest Control, Moving Relocation, Spa Wellness.
- Starter palettes by sector (primary, secondary, accent, background and text) are in [Colour](color.md).


**A starting point by kind of brand.** This is a generic table: use it last, and name it as a default.

| Brand | Logo type or style | Also worth trying | Colours | Type |
|---|---|---|---|---|
| Technology start-up | Minimalist, Abstract | Geometric, Gradient | Blues, purples, gradients | Geometric sans |
| Law firm | Wordmark, Emblem | Lettermark | | |
| Restaurant, food | Mascot, Badge | Vintage, Combination | Warm reds, oranges | Friendly or script |
| Fashion | Wordmark, Luxury | Monogram, Line Art | Black, gold, white | Elegant serif |
| Healthcare | Professional, Line Art | Abstract, Combination | Blues, greens, teals | Clean sans |
| Finance | Corporate, Emblem | | Navy and gold | Serif or clean sans |
| Non-profit | Combination, Emblem | Organic, Hand-Drawn | | |

Blue-to-purple gradients for technology are the commonest generated default there is ([Tells](tells.md)). The table records convention; departing from it is usually the point of a brand.

### 7.3 The logo on a page

- **Supplied.** Use the customer's file, preferably SVG, in the nav and repeated in the footer. Use the file for the mark and for the wordmark; a logo typed out to imitate the real one is nearly always a little off, and reads as counterfeit. The one exception is a film that morphs the name glyph by glyph: the name is retyped only for that animated passage, and the supplied files are used everywhere else; that belongs to [Film](video.md), never to a page.
- **Not supplied.** Set the name in type, and declare it as a stand-in in the list of placeholders:
  - In the page's display face at 20px in the nav, when the direction has a display face distinct from the body: weight 500 and tracking 0, the house values for type under 24px. A wordmark may take a different face from the body, and on a page rich in tone it should: set in the body family it flattens the hierarchy, and the page looks as if it had no brand. The heavier form, weight 600 with `letter-spacing: -0.015em`, is right for a heavy or condensed display face, and 600 then counts as one of the page's three weights.
  - In the page's one family when the brand's voice is its body text (a long document, a letter, a manifesto) or the direction has a single family: the display cut or the heaviest weight, 16 to 18px with a line height of 1 and weight 500 to 600. A product page whose wordmark is simply the body face at 600 is the un-designed default, so choose it on purpose.
  - The name alone is the default: leave out before inventing. A simple geometric glyph (an arc, ring, stack, dots, petal or leaf) or an initial may sit beside the name only as a declared placeholder, and must not resemble any real company's mark.
- **Never:** a gradient wordmark, a sparkle tile, a glossy orb, a glow, an emoji.
- **Other companies' logos** (customers, integrations, press) appear only as supplied files, in their own colours; otherwise the name in text. Never invented, never drawn as look-alikes, never recoloured. Rows of them are in [Sections](sections.md) and [Imagery](imagery.md).

```tsx
// A stand-in wordmark: the name from content, 20px in the display face. Declared as a placeholder.
<a href={content.brand.href} className="font-display text-xl font-medium text-foreground">
  {content.brand.name}
</a>
```

### 7.4 Usage rules

A brand's own guideline overrides every value below. These are the defaults when it has none.

**Variants.**

| Shape | Use | Colourway | Use |
|---|---|---|---|
| Full horizontal | Headers, documents | Full colour | White and light grounds |
| Stacked | Square spaces, avatars | Reversed | Dark grounds |
| Icon only | Favicons, app icons, small spaces | Single colour, dark | Light grounds when colour is not possible |
| Wordmark only | Where the icon is already present | Single colour, light | Dark grounds when colour is not possible |

The primary logo exists as a vector (SVG, AI, EPS) and scales from a favicon to a billboard. Its variations are horizontal, vertical or stacked, icon only, and single-colour versions in black, white and reversed.

| Rule | Value |
|---|---|
| Clear space | On every side, the height of the logo's mark (the icon part) |
| Minimum size, screen | Full logo 120px wide; icon 24px as a favicon, 32px in an interface |
| Minimum size, print | Full logo 35mm wide; icon 10mm |
| White or light grey ground (`#F5F5F5` and lighter) | Full colour, or dark single colour |
| Brand-primary or dark ground (`#333` or darker) | Reversed (white) |
| Photograph | Ensure sufficient contrast first |
| Scalability | Recognisable at 16 by 16 pixels; clear at business-card size; works in one colour and in black and white; no tiny detail that vanishes when scaled |

**Never:** stretch or compress; rotate; add a drop shadow; fill with a gradient; apply transparency; use unapproved colours; add a stroke or outline; place on a busy background; crop; rearrange the elements; add elements.

**Co-branding.** Partner marks at equal visual weight (the same height), with adequate separation and a divider line if needed, each in its own approved colours, clear space applying to both. Two layouts: side by side with a divider, or stacked with a plus sign between.

**File formats.** Web: SVG, with a transparent PNG as fallback. Print: vector PDF, with EPS for legacy systems. Documents: PNG at 300 DPI. Keep them in folders by variant: full horizontal, icon only, single colour.

**Sizes by place.**

| Place | Variant | Size |
|---|---|---|
| LinkedIn avatar | Icon only | 300 × 300 |
| X avatar | Icon only | 400 × 400 |
| Facebook avatar | Icon only | 180 × 180 |
| Instagram avatar | Icon only | 320 × 320 |
| Website header | Full horizontal | 120 to 200px wide |
| Website footer | Full horizontal | 100 to 150px wide |
| Favicon | Icon only | 32 × 32 |
| Apple touch icon | Icon only | 180 × 180 |
| Letterhead | Full horizontal | Top left |
| Presentation | Icon and wordmark | Title slide |
| Report | Full horizontal | Cover and footer |

Platforms change these sizes; treat them as a snapshot and check the platform's current specification before production.

### 7.5 Where a mark comes from

A mark is used only as its owner supplied it, in its own colours; otherwise the name appears in text. That is the floor.

- Inside the product the logo arrives as an upload in the brand kit. Nothing is fetched.
- Used directly, for the customer's own brand: ask for the vector file, or take the official file from the brand's own asset page with the customer's confirmation. Record that address in the brand spec.
- A common search order for an official mark runs from a logo library to a brand-icon set, then the site's own icon or header SVG, then a raster icon, never drawing or recolouring, falling back to the name in type, treating the use as nominative only, and rendering the file once to look at it. Keep that discipline (the official file only, never drawn, never recoloured, looked at once), but not the first two places to look: a brand-icon library is not the owner supplying a mark, and its address in a page is a hotlink.
- An extraction may record where a logo sits and how large, with its clear space; it does not take the mark ([Reading references](reference-analysis.md), section 7).
- A logo that arrives as a raster in a white box is not shippable: ask for the vector, or set the name in type.
- Never invent a mark to fill a gap. Ask for it.

### 7.6 Logo concepts with an image model

Designing a logo is brand work, done only when the user asks for it, and its results are concepts for the user to judge. The skill does not call an image model: the user runs their own tool, and whatever they adopt comes back as an upload. What follows is the method without the tooling, kept so that a brief for such a tool is written well.

- **Order:** a design brief first (brand, industry, style, colours, mood, symbols), then variations, then a side-by-side review.
- **Always a plain white ground** for concept images, so marks can be compared; say "plain white background" in the prompt. Usable variants with transparency are made afterwards from the chosen concept.
- **Prompt structure:** professional logo design for the brand or industry; a visual description; `Style:` keywords; `Colors:` palette; `Requirements:` technical specifications.
- **A quick form:** professional industry logo, style design, colour, clean modern aesthetic, scalable vector style. **A detailed brief:** brand name and industry; visual style; primary colours as hex; mood; symbols; then the technical line (vector-style illustration, scalable, works in one colour, centred on a plain background, no text unless specified). **A variation request:** what to keep, what to change, the new style direction.
- **Always exclude,** in a negative block: photographs and photorealism, realistic 3D texturing, stock or clip art, more than one logo, a busy ground, watermark text, blur, distortion, low quality, intricate patterns.
- **Technical phrases worth including:** for scalability, vector-style, clear silhouette, works as a favicon, simple shapes; for versatility, works on light and dark grounds, a single-colour version, horizontal and stacked layouts, a mark that can stand alone; for quality, print-ready, crisp edges, balanced and centred.
- **Five pitfalls:** too much detail (ask for simple); an unclear ground (say plain white); lettering (models struggle with text, so generate the mark alone and set the name in type); the wrong aspect (state 1:1 square, or horizontal); realism (add illustration, vector-style, not photorealistic).

| Style | Keywords that steer a model |
|---|---|
| Minimalist | flat, one colour, plenty of white space, simple geometric shapes, only the essential elements, clean lines, negative space |
| Vintage or retro | heritage, distressed texture, badge style, hand-lettered, sepia tones, aged paper |
| Luxury | gold accents, metallic, thin lines, serif typography, foil effect |
| Modern or technology | gradient colours, geometric, abstract, futuristic, circuit-like |
| Playful | rounded shapes, bright colours, cartoon-like, hand-drawn elements |
| Organic | botanical, earth tones, leaf elements, imperfect lines |

Ready prompts exist for a technology start-up (an abstract geometric mark, gradient blue to purple), healthcare (a cross or heart, calming blue and teal, conservative), a restaurant (warm colours, a vintage badge, chef or utensil imagery), fashion (an elegant wordmark, black and gold, thin type) and an ecological brand (a leaf motif, earth green and brown). Each is the cliché of its sector, which is useful only as the thing to move away from.

## 8. Brand colour

**The hierarchy a brand writes down.**

| Tier | Count | Spent on |
|---|---|---|
| Primary | 1 to 2 | The main brand colour on calls to action, headers and key elements; a supporting primary for secondary emphasis |
| Secondary | 2 to 3 | Accents for highlights and interactive states; supporting colours for icons and illustration |
| Neutral | 3 to 5 | Page, card and dialog backgrounds; heading, body and muted text; borders, dividers, shadows |
| Semantic | 4 | Success, warning, error, information. Common defaults: `#22C55E`, `#F59E0B`, `#EF4444`, `#3B82F6` |

**How it is recorded.** As a table (name, hex, RGB, HSL, usage), as CSS variables and as a Tailwind theme, all from one source so the three cannot disagree. Contrast is recorded beside the palette: at AA, 4.5:1 for body-size text and 3:1 for large text and interface parts.

**Proportions.** A common compliance rule for a branded asset is primary 60 to 70% of the design, secondary 20 to 30%, accent 5 to 10%, with at most 20% of the area in colours outside the palette. Apply it to standalone collateral, where the brand colour is the ground: a banner, a social image, a printed piece. On a page the colour strategy in [Colour](color.md) governs. `restrained` is the default: neutrals and one hue, with `primary` on 5% of any screen at most. `committed`, where one colour holds 30 to 60% as grounds, is for variance 8 to 10 or a brand that asks for it.

**From brand tiers to page tokens.**

- The brand's primary becomes `primary` (and `ring`), kept at its stated value. If it fails 4.5:1 with its label, fills take a darker or lighter step of the same hue and the direction says so; if it is too pale to fill, the button is ink and `primary` keeps links, focus and marks.
- What a brand calls its accent is not the `accent` token, which is the quiet hover and selected surface. A second brand hue is used only when it has its own job and sits 15° or more of hue from the first.
- Neutrals map to `background`, `card`, `muted`, `border` and `foreground`. `foreground` is a near-black in the ground's hue, not `#000`, unless the brand kit states pure values.
- Status colours have no token in the fourteen. Until one is added, state on a page is carried by text and an icon.
- With no brand colour, `primary` is not taken from OKLCH hue 270 to 330 and no purple-to-blue or purple-to-pink gradient is made. A purple brand is used as given.

**Do:** use the primary for main calls to action and key elements; keep hover and active states consistent; test every combination for contrast; write down colour decisions. **Do not:** use more than 2 to 3 colours in one component; mix warm and cool tones without intent; set text in pure black (`#000`; use about `#111`); rely on colour alone for meaning.

Colour meanings by sector (blue for trust, green for growth, gold for luxury and the rest) and harmony types are catalogued in [Colour](color.md). They are conventions, the last authority, and never a reason to override a brand that exists.

## 9. Brand voice and messaging

Summarised here because a brand document carries them; writing page copy in a voice is [Copy](copy.md).

**Voice and tone.** Voice is the brand's personality and stays constant. Tone is how the voice adapts to context and varies: a friendly brand is celebratory in a win announcement and empathetic in a support reply.

| Spectrum | From | To |
|---|---|---|
| Tone | Formal (legal documents) | Casual (social media) |
| Language | Simple (consumer) | Complex (technical business-to-business) |
| Character | Serious (finance) | Playful (entertainment) |
| Emotion | Reserved (corporate) | Expressive (lifestyle) |

**Developing a voice.**

1. Choose 3 to 5 traits, each written with its limit, for example friendly but never unprofessional, authentic but never casual, confident but never arrogant, innovative but never gimmicky, knowledgeable but never condescending.
2. Write a voice chart: trait, what it means, a "do" example, a "don't" example.
3. Write the tone shift by context: social media more casual, support more empathetic, legal more formal, sales more confident. A guideline adds marketing, error messages and success messages.
4. List prohibited terms with reasons. A fair default list: revolutionary and seamless (overused), best-in-class (a vague claim), synergy (jargon), leverage (say "use").

**The voice test.** Does this sound like the brand? Would a competitor say it? Does it resonate with the audience? Is it consistent with the brand's values? A voice guide holds four parts: who we are, what we sound like, what we do not sound like, and sample rewrites from generic to branded.

**Messaging hierarchy.** Mission (why the brand exists), vision (where it is going), value proposition (what it offers), positioning statement (how it differs), key messages (what it says), proof points (why to believe it).

| Statement | Form |
|---|---|
| Mission | We [action] for [audience] by [method] so they can [outcome]. |
| Vision | A world where [the change we want to see]. |
| Value proposition | For [target customer] who [need], [product] is a [category] that [key benefit]. Unlike [competitors], we [differentiator]. |
| Positioning | [Brand] is the [category] for [audience] who want [outcome] because [reason to believe]. |

**Message architecture.** One primary message in a sentence; 3 to 5 supporting messages, each tied to an audience need and a proof point; pitches at 10 seconds (one sentence that sparks interest), 30 seconds (problem, solution, difference) and 60 seconds (the full pitch with proof); and a table by audience segment of pain point, key message and action.

**The message test.** Clear (no jargon). Differentiated (competitors cannot say it). Credible (it can be proved). Compelling (the audience cares). Consistent (it fits the brand). Under the floor, a proof point is a fact from the brief or it is a declared placeholder.

## 10. Brand guideline documents

Brand documents take three shapes. Devault's own design-system documents and export formats are in [Tokens and systems](tokens-systems.md).

### A written guideline

A written guideline is versioned ("Brand Guidelines v1.0", with a date and a status) and holds:

| Part | Holds |
|---|---|
| Quick reference | Primary colour, secondary colour, primary font, the voice in three traits |
| 1. Colour palette | Primary, secondary and neutral tables (name, hex, RGB, usage); accessibility ratios |
| 2. Typography | The font stack as CSS variables for heading, body and mono; the type scale table |
| 3. Logo usage | Variants, clear space, minimum size, don'ts |
| 4. Voice and tone | Personality, voice chart, tone by context, prohibited terms |
| 5. Imagery | Photography style, illustration, icons |
| A fuller version adds | 6, design components (button, spacing and radius tables); a section of prompts for generated imagery; a changelog |

Guideline starters commonly arrive filled with example values like these: primary `#2563EB` with a dark step `#1D4ED8`, secondary `#8B5CF6`, accent `#10B981`, neutrals `#FFFFFF`, `#F9FAFB`, `#111827`, `#6B7280`, `#E5E7EB`, the four semantic colours above, Inter as the family, and the voice "Professional, Helpful, Clear". It claims 7.2:1 for text on white and 4.6:1 for the primary on white. These are placeholders to replace, not recommendations: a default blue with a default sans is what a brand with no decisions looks like.

Five generic starter palettes, for a user who asks for a ready-made one. Name whichever is used as a default:

| Mood | Primary | Secondary | Accent |
|---|---|---|---|
| Calm and professional | blue, `#3B82F6` | amber, `#F59E0B` | emerald, `#10B981` |
| Bright and creative | coral, `#FF6B6B` | purple, `#9B5DE5` | mint, `#00F5D4` |
| Quiet and natural | green, `#059669` | brown, `#92400E` | yellow, `#FBBF24` |
| Night | violet, `#7C3AED` | pink, `#EC4899` | cyan, `#06B6D4` |
| Warm | orange, `#F97316` | red, `#DC2626` | yellow, `#FACC15` |

A visual guideline covers logo usage (correct and incorrect), colour specifications (a palette table, with 4.5:1 for text and AA for buttons) and imagery style (photography: lighting, subject, composition, editing; illustration: style, colour, complexity; icons: style, stroke, radius). When the guideline changes, the tokens derived from it change in the same step; a guideline and its tokens are never updated separately.

### A brand book extracted from a site

A brand book extracted from a site documents an identity that already exists, in fourteen chapters numbered 00 to 13:

| Chapter | Documents |
|---|---|
| 00 Essence | Positioning statement, archetype and its confidence, adjectives, the four-axis meter (section 5), every reading tied to the signals it came from |
| 01 About | What the page is for, its material language and imagery, its component library and stack, its tone of voice |
| 02 Logo | The logo as extracted, with its dimensions and clear space |
| 03 Colour | Brand colours with hex, RGB, HSL and usage; a neutrals grid; the full palette; an accessibility note |
| 04 Typography | Display and body families, weights, a scale table, a large specimen |
| 05 Spacing | Base unit, scale length, rhythm bars |
| 06 Shape | Border radii shown; the shadow elevation system |
| 07 Iconography | The icon library detected, and a grid of captured icons |
| 08 Motion | Feel, durations, easings, whether springs are present, a scroll-linked flag |
| 09 Components | Detected components with slots, variants and sizes |
| 10 Voice and tone | Tone, pronoun posture, heading case, the top action verbs, sample headings |
| 11 Accessibility | Contrast score, a table of failing pairs, suggested replacements |
| 12 Tokens | Drop-in code blocks (CSS variables, a Tailwind theme) |
| 13 How to use | Rules of thumb for derivative work |

Chapter 13 gives four rules:

- **Lead with the primary:** on calls to action and one accent moment per screen, not on body copy.
- **Two type families, three weights:** display for headlines, body for paragraphs; resist a third without a real reason.
- **Snap to the spacing scale:** one-off pixel values accumulate into noise.
- **Treat accessibility as a hard constraint:** when a colour pair fails, fix the colour, not the check.

The book is itself designed as an editorial artefact, which is worth copying for any brand document: a light paper ground `#f6f3ec` with a second paper `#efebe1`, ink `#131313`, soft ink `#555048` and faint ink `#8a8579`; a dark theme of paper `#0d0c0a` and `#15140f` with ink `#ece8de`; a display family, a body family at weights 400, 500 and 600, and a mono at 400 and 500; a cover that leads with the brand primary as a full-bleed band; one-line data summaries in place of lede paragraphs; a type specimen set in the site's real headlines; the primary shown as a full-width card with secondary and accent beside it; failing contrast pairs shown as stacked swatches; and a page break per chapter when printed.

A book made from someone else's site is a study of that brand. It is not a set of assets to reuse.

### A brand spec

The short record of captured facts in section 4. It is the least a page needs when a brand is named and no kit exists.

## 11. Corporate identity programmes

A corporate identity programme applies an identity across physical and digital deliverables: about 50 of them in a full programme, with 20 styles, 20 industries and 20 mock-up settings to choose from. Mock-ups are made with a supplied logo: settle the logo first if there is none. The skill does not call an image model, so mock-ups are the user's uploads or are built in HTML and CSS.

| Category | Deliverables |
|---|---|
| Core identity | Primary logo, logo variations |
| Stationery | Business card, letterhead, envelope, folder, notebook |
| Security and access | ID badge, lanyard, access card |
| Office environment | Reception signage, wayfinding signage, meeting-room signs, wall graphics, window graphics, desk accessories |
| Apparel | Polo shirt, T-shirt, cap, jacket, apron |
| Promotional | Pen, tote bag, paper bag, gift box, USB drive, water bottle, mug, umbrella |
| Vehicle | Saloon car, van, truck |
| Digital | Social media profile, social media cover, email signature, website favicon, presentation template, document template, invoice template |
| Product | Packaging box, packaging label, product tag, retail display |
| Events | Trade-show booth, banner stand, table cover, backdrop, event name badge, event lanyard |
| Documents | Certificate |

For each deliverable, specify its dimensions, file format, logo placement, colour use, type notes, mock-up setting, good practice and what to avoid.

**Specifications.**

| Deliverable | Specification |
|---|---|
| Business card | 3.5 × 2 inches or 85 × 55mm; 300 to 400gsm stock; finishes matte, spot UV, foil, emboss |
| Letterhead | A4 or Letter; a header area for logo and contact; digital and print versions |
| Envelope | DL, C4, C5; logo on the flap or front; return-address styling |
| Reception signage | Dimensional letters; backlit LED options; acrylic, metal or wood |
| Wayfinding | A consistent icon system; a clear hierarchy; accessibility compliance |
| Wall graphics | Mission and values displays; large murals; window frosting |
| Polo shirt | Embroidery preferred; left chest; piqué cotton |
| Uniforms | Colour coding by department; name-badge integration; safety requirements where they apply |
| Vehicles | Door-panel branding; a partial or full wrap; contact information visible; one design across the fleet; professional installation |
| Social media | Profile pictures in the icon version; covers per platform; post templates |
| Email signature | Responsive HTML; 600px wide at most; essential contact details only |
| Trade-show booth | Modular; easy to assemble; the key message visible |
| Promotional items | Quality over quantity; useful items; brand colours prominent |

**Styles.** Twenty are catalogued: Corporate Minimal, Modern Tech, Luxury Premium, Classic Traditional, Fresh Modern, Bold Dynamic, Warm Organic, Soft Elegant, Dark Premium, Playful Colorful, Industrial Raw, Scandinavian Minimal, Retro Vintage, Geometric Modern, Monochrome Elegant, Gradient Modern, Nature Biophilic, Art Deco, Swiss Minimal, Memphis Bold. Eight are described:

| Style | For | Colours | Type by trait | Materials and finishes |
|---|---|---|---|---|
| Corporate Minimal | Finance, legal, consulting | Navy `#0F172A`, white, blue accents | Clean sans | Premium matte paper; matte, spot UV on the logo |
| Modern Tech | Technology, software, start-ups | Purple `#6366F1`, cyan `#0EA5E9`, green `#10B981` | Geometric sans | Smooth surfaces, gradient prints; gloss, metallic accents |
| Luxury Premium | Fashion, jewellery, hotels, fine dining | Black `#1C1917`, gold `#D4AF37`, white | Elegant serif, thin sans | Heavy cotton paper, leather, metal; gold foil, emboss, deboss, soft-touch |
| Classic Traditional | Law firms, heritage brands, finance | Navy, burgundy, gold | Traditional serif | Laid paper, wood; letterpress, gold emboss |
| Warm Organic | Food, organic, wellness, craft | Brown `#8B4513`, green `#228B22`, cream | Friendly serif, organic script | Kraft and recycled paper; uncoated |
| Bold Dynamic | Sports, entertainment, gaming | Red `#DC2626`, orange `#F97316`, black | Bold condensed sans | High contrast, metallic; gloss |
| Fresh Modern | Healthcare, wellness, financial technology | Mint `#10B981`, sky `#0EA5E9`, white | Rounded sans | Light, clean surfaces; matte |
| Soft Elegant | Beauty, weddings, spas, fashion | Pink `#F472B6`, gold, white | Elegant script, thin sans | Soft-touch, quality paper; rose-gold foil, emboss |

Style guides often name a typeface for each style. A named face is not thereby usable: take the trait, and let the catalogue or the brand's own licence supply the face.

**Industries (20):** Technology, Finance Banking, Legal, Healthcare, Real Estate, Hospitality, Food Beverage, Fashion, Beauty Cosmetics, Education, Sports Fitness, Entertainment, Automotive, Construction, Agriculture, Non-Profit, Consulting, Retail, Manufacturing, Logistics. **Mock-up settings (20):** Marble Desk, Wooden Table, Concrete Surface, Dark Background, White Studio, Office Lobby, Meeting Room, Retail Store, Street Scene, Parking Lot, Highway Motion, Trade Show, Conference, Outdoor Event, Lifestyle Desk, Hand Holding, Flat Lay, Unboxing, Fashion Model, Product Grid.

**Presenting a set.** A presentation page for a set has a hero with the brand name, industry, style and mood; a card per deliverable with its mock-up image and a description of concept, purpose and specifications; a dark theme that works on desktop and phone; and images embedded so the page is one portable file. The prompt forms for photographic mock-ups are catalogued in [Imagery](imagery.md).

## 12. Banners

A banner is a fixed canvas, built in HTML and CSS at the exact pixel size and exported as an image. A page hero is not a banner: it follows [Layout](layout.md) and [Sections](sections.md).

**Sizes.** A snapshot; platforms change them, so check before production.

| Social | Size (px) | Display advertising | Size (px) |
|---|---|---|---|
| Facebook cover, desktop | 820 × 312 | Medium rectangle (highest click-through) | 300 × 250 |
| Facebook cover, phone | 640 × 360 | Leaderboard (top of page) | 728 × 90 |
| Facebook event cover | 1920 × 1080 | Wide skyscraper (sidebar) | 160 × 600 |
| X header | 1500 × 500 | Half page | 300 × 600 |
| X ad banner | 800 × 418 | Large rectangle | 336 × 280 |
| LinkedIn company cover | 1128 × 191 | Mobile banner | 320 × 50 |
| LinkedIn personal banner | 1584 × 396 | Large mobile | 320 × 100 |
| YouTube channel art | 2560 × 1440 | Billboard | 970 × 250 |
| YouTube safe area | 1546 × 423 | | |
| Instagram story | 1080 × 1920 | | |
| Instagram post | 1080 × 1080 | | |
| Pinterest pin | 1000 × 1500 | | |

| Website | Size (px) | Print | Size |
|---|---|---|---|
| Section banner | 1200 × 400 | Roll-up | 850mm × 2000mm |
| Blog header | 1200 × 628 | Step-and-repeat | 8ft × 8ft |
| Email header | 600 × 200 | Vinyl outdoor | 6ft × 3ft |
| Full-width hero image | 1920 × 600 to 1080 | Trade show | 33in × 78in |

**Rules.**

| Rule | Value |
|---|---|
| Three zones | Top: logo or the main value. Middle: supporting message and visuals. Bottom: the action (button, QR code or address) |
| Safe zone | Critical content in the central 70 to 80% of the canvas; no text or action within 50 to 100px of an edge. YouTube: 1546 × 423 inside 2560 × 1440. Instagram and Facebook: the central 80%, clear of interface chrome |
| Action | One per banner; high contrast against the ground; bottom right; at least 44px tall; an action verb (get, start, download, claim) |
| Type | At most 2 typefaces; body 16px or more, headline 32px or more; contrast 4.5:1 or more; in ads at most 7 words a line and 3 lines |
| Text against image | Ads: text under 20% of the image. Social covers: 60 image to 40 text. Print: headlines 70pt or more for viewing from 3 to 5 metres |
| Print | 300 DPI minimum, 150 DPI for large format; 3 to 5mm bleed on every side; CMYK; about 1pt of type per foot of viewing distance |

The under-20% rule began as a platform penalty. Treat it as a legibility default and check the platform's current policy.

**Where the visual comes from, in order:** the user's supplied or licensed assets; visuals built in CSS (gradients, geometric forms, type; the page rule against drawn gradients is a page rule and does not bind a banner); a generated background only as the user's own upload, made from a prompt free of text, letters and words so the copy stays editable. The skill does not call an image model. Apply only brand rules the user supplied; do not invent any.

**How it is made.** Settle purpose, platform and size, content (headline, subtext, action, logo placement), brand, style and how many options (3 by default). Choose 2 to 3 art directions that differ and say how each serves the purpose. Build each at exact size. Export at exact pixel dimensions and verify size, safe-zone crop, font loading and image quality. Show the options side by side with the style name, the reasoning and the dimensions. Name files `style-widthxheight`.

**Twenty-two art directions** are catalogued: Minimalist, Bold Typography, Gradient or Colour Wash, Photo-Based, Illustrated or Hand-Drawn, Geometric or Abstract, Retro or Vintage, Glassmorphism, 3D or Sculptural, Neon or Cyberpunk, Duotone, Editorial or Magazine, Collage or Mixed Media, Retro Futurism, Expressive or Anti-Design, Digi-Cute or Kawaii, Tactile or Sensory, Data or Infographic, Dark Mode or Moody, Flat or Solid Colour, Nature or Organic, Motion-Ready or Kinetic. Choosing among directions is [Direction](direction.md); several of these (glass, neon, gradient wash) are tied to the kind of business by the effects rule in [Imagery](imagery.md).

## 13. Social images

Social images are built the same way: HTML and CSS at exact size, exported as an image, checked by eye.

| Platform | Type | Size (px) | Aspect |
|---|---|---|---|
| Instagram | Post | 1080 × 1080 | 1:1 |
| Instagram | Story or reel | 1080 × 1920 | 9:16 |
| Instagram | Carousel | 1080 × 1350 | 4:5 |
| Facebook | Post | 1200 × 630 | about 1.9:1 |
| Facebook | Story | 1080 × 1920 | 9:16 |
| X | Post | 1200 × 675 | 16:9 |
| X | Card | 800 × 418 | about 1.91:1 |
| LinkedIn | Post | 1200 × 627 | about 1.91:1 |
| LinkedIn | Article | 1200 × 644 | about 1.86:1 |
| Pinterest | Pin | 1000 × 1500 | 2:3 |
| YouTube | Thumbnail | 1280 × 720 | 16:9 |
| TikTok | Cover | 1080 × 1920 | 9:16 |
| Threads | Post | 1080 × 1080 | 1:1 |

**Defaults.** With no platform named: an Instagram post at 1:1 and a story at 9:16. Three variations. Produce 3 to 5 concepts that differ in composition, colour and type, and have the user approve concepts before any are built.

**Canvas rules.** The viewport is the exact pixel size; the file is self-contained; nothing scrolls; text is readable at thumbnail size; critical content sits in the central 80%; there is one focal point and a clear reading flow.

| Element | Minimum at 1080px wide | Weight |
|---|---|---|
| Headline | 48px | Bold or black |
| Sub-headline | 32px | Semibold |
| Body | 24px | Regular |
| Caption | 18px | Regular or light |
| Action | 28px | Bold |

There is also an absolute floor at that width: 24px for headlines and 16px for body. Work to the table; never go under the floor.

**Colour and contrast.** 4.5:1 or more for all text; test at 50% size for legibility; allow for the platform's dark and light modes; the brand primary as the dominant colour and the secondary as the accent (section 8).

**Export and check.** Wait 3 to 5 seconds after load so fonts and images have rendered before capturing; capture at twice the device scale where the tool allows. Then open every exported image and look: fonts loaded and not fallen back to a system face; no overflow or clipping; nothing outside the safe zone; contrast; alignment. Fix the HTML and export again until every image passes. Fonts are self-hosted and open-licensed here as on a page, never linked from a font network.

**By platform.** Instagram: visual first, text under 20%, strong colour. Facebook: informative, room for more text, must catch the eye in a feed. X: bold headlines, contrast that survives dark and light mode. LinkedIn: professional, clean, data-led. Pinterest: vertical, text over image, how-to. YouTube: close-up faces perform best; bright colour; readable small. TikTok: energetic, bold type.

**Out of scope for this kind of work:** video, animation, print production files, posting or scheduling, and generating images (supply them, or use a separate tool the user has).

## 14. Icons as a set

A page uses one fixed icon set at one stroke weight (1.5, or 2 when the page's text is heavier) at 16, 20 and 24px, and never an emoji ([Imagery](imagery.md), [Kit](kit.md)). Outside the product it uses the project's set. Designing a set of icons is collateral; the styles and rules below are the reference.

| Style | Stroke | Fill | Suits |
|---|---|---|---|
| Outlined | 2px | None | Interfaces, web apps |
| Filled | 0 | Solid | Mobile apps, navigation bars |
| Duotone | 0 | Two tones | Marketing and landing pages |
| Thin | 1 to 1.5px | None | Luxury brands, editorial |
| Bold | 3px | None | Headers, heroes |
| Rounded | 2px | None | Friendly apps, health |
| Sharp | 2px | None | Technology, finance, enterprise |
| Flat | 0 | Solid | Material-style interfaces |
| Gradient | 0 | Gradient | Modern brands, software |
| Glassmorphism | 1px | Semi-transparent | Layers over imagery |
| Pixel | 0 | Solid | Games, retro brands |
| Hand-drawn | Varies | None | Craft and creative brands |
| Isometric | 1 to 2px | Partial | Technical documents, infographics |
| Glyph | 0 | Solid | System interface, compact |
| Animated-ready | 2px | Varies | Interactive interface, onboarding |

**Twelve categories:** navigation (arrows, menus, home, chevrons), action (edit, delete, save, download, upload), communication (email, chat, phone, notification), media (play, pause, volume, camera), file (document, folder, archive, cloud), user (person, group, profile, settings), commerce (cart, bag, wallet, card), data (chart, graph, analytics, dashboard), development (code, terminal, bug, version control, API), social (heart, star, bookmark, trophy), weather (sun, moon, cloud, rain), map (pin, location, compass, globe).

**Rules for every icon in a set.**

| Rule | Value |
|---|---|
| View box | `0 0 24 24` as standard, or `0 0 16 16` for a compact set |
| Colour | `currentColor`, so the icon inherits from CSS; no hard-coded colours |
| Accessibility | A `<title>` element when the icon carries meaning by itself |
| Paths | Keep nodes to a minimum; never embed a font or a raster image |
| Sizing | Drawn at 24px, then checked at 16px and at 48px |
| Stroke | `stroke-linecap="round"` and `stroke-linejoin="round"` for outlined styles |
| One set | One style, one stroke weight and one corner treatment across the whole set |

Stroke weight is a brand decision with no single right value (2px is common for outlined icons, 1.5px for a lighter set). A designed set states its own; a page takes the weight of its fixed set.

## 15. Keeping a brand consistent

**An audit covers** visuals (the right logo version, clear space, approved colours, legibility at every size, no unauthorised modification; palette colours only and their ratios; brand fonts, weights and hierarchy; imagery in the brand's style), voice (tone that matches the personality and the context, the same across channels; brand terminology, capitalisation and abbreviations; key messages, a clear value proposition, consistent actions) and channels (the website's homepage, product pages, content, footer and navigation; social profile and cover images, biographies, post templates; email headers, footers, templates, signatures, automated messages; presentations, one-page documents, business cards, promotional material).

| Asset | How often |
|---|---|
| Website | Monthly |
| Social profiles, email templates, sales materials | Quarterly |
| The whole brand | Annually |

| Common issue | Fix |
|---|---|
| An outdated logo | Replace with the current version |
| Off-brand colours | Return to the palette |
| The wrong font | Replace with the brand font |
| An inconsistent voice | Apply the voice guide |
| Mixed messages | Align to the messaging hierarchy |
| A logo too small | Raise it to the minimum size |
| Low contrast | Adjust the colour |
| A blurred image | Use a higher-resolution source |
| Missing alternative text | Write it |
| A weak action | Rewrite it as an action |

**Approving an asset** runs through six areas: a quick review (it serves its purpose and audience and has no obvious error); visuals (logo, colour, type, imagery, including that imagery is licensed and credited); accessibility (4.5:1 for text, 3:1 for large text, visible focus, colour never the only signal, alternative text); content (voice, no prohibited term, a clear value, benefits before features, proofread); technical (format, resolution, file size, naming, the platform's dimensions; email under 1MB); and legal (stock images licensed, no trademark violation, user content authorised, required disclosures, no misleading claim, accurate pricing). Before using a logo, confirm the version, the ground, the minimum size and the clear space; a non-standard use needs a mock-up with its context, approval from whoever owns the brand, and a record of the exception.

Assets are kept in folders by kind, with one registry and a naming pattern of type, campaign, description, date and variant. The audit, approval and folder rules above are the checklist; the cross-cutting checks are in [Checks](checks.md).

## 16. Naming

A name creates identity. A coined, memorable name can be worth more than a descriptive one, so when a new thing is being named it is fair to give up some discoverability for memorability. This applies to naming something new. An existing product is never renamed (section 3), and a name for a placeholder brand is coined, not borrowed from a real business ([Copy](copy.md)).

## Checks

| Id | What to verify | How to tell | Fix | Kind |
|---|---|---|---|---|
| BRD-01 | No brand value from memory | A brand hex, face or mark with no trace to the brand kit, a project file, a fetched source or the user's words | Capture it, ask once, or build without brand claims | judgement |
| BRD-02 | The mark is the supplied file | A logo redrawn, retyped, recoloured, approximated, or loaded from a library address | Use the supplied file; with none, the name in type as a declared stand-in | machine |
| BRD-03 | A default is not mistaken for a brand, or a brand for a default | A framework default treated as the brand; a chosen brand colour restyled away | Ask; restyle only what was not chosen, and say so | judgement |
| BRD-04 | The product keeps its name and palette | A renamed product; a palette that is another company's | Restore | judgement |
| BRD-05 | Clear space | Anything closer to the logo than the height of its mark | Move it out | machine |
| BRD-06 | Minimum size | Full logo under 120px wide on screen; icon under 24px as favicon or 32px in interface; in print under 35mm or 10mm | Enlarge, or switch to the icon variant | machine |
| BRD-07 | Variant matches ground | Full colour on a dark ground; reversed on a light one; a logo over a busy photograph | Light ground: full colour or dark single colour. Primary or `#333` and darker: reversed | machine |
| BRD-08 | The logo is unmodified | Stretched, rotated, cropped, rearranged, outlined, shadowed, gradient-filled or semi-transparent | Restore the file | machine |
| BRD-09 | Co-branding is even | Partner marks at different heights, touching, or recoloured | Equal height, divider, clear space on both | judgement |
| BRD-10 | The mark scales | Not recognisable at 16 × 16; fails in one colour or black and white | Simplify; remove fine detail | judgement |
| BRD-11 | The stand-in wordmark is plain | A gradient wordmark, sparkle tile, glossy orb, glow or emoji; a stand-in not listed as a placeholder | Name in type, one colour; declare it | machine |
| BRD-12 | The palette is small | More than 2 primary, 3 secondary, 5 neutral or 4 semantic colours; more than 3 colours in one component | Consolidate | machine |
| BRD-13 | Collateral colour proportion | On a standalone asset: primary outside 60 to 70%, secondary outside 20 to 30%, accent outside 5 to 10%, or more than 20% off-palette | Rebalance. Not applied to a page | machine |
| BRD-14 | The voice is defined | Fewer than 3 or more than 5 traits; a trait with no "not"; no do and don't example | Complete the chart | judgement |
| BRD-15 | A message passes its test | Jargon; a line a competitor could say; a claim with no proof | Rewrite from the brief; drop or declare what cannot be proved | judgement |
| BRD-16 | Essence is stated with its evidence | An archetype with no confidence or no cited axes; a reading built on an unverified primary | Verify the colour; cite the top axes; omit when confidence is low | judgement |
| BRD-17 | Banner canvas | Content outside the central 70 to 80%; text or action within 50 to 100px of an edge; more than one action; action under 44px tall; more than 2 typefaces; body under 16px or headline under 32px; contrast under 4.5:1; ad text 20% of the image or more; over 7 words a line or 3 lines in an ad | Fix to the values | machine |
| BRD-18 | Print file | Under 300 DPI (150 for large format); RGB; bleed under 3mm | Re-export | machine |
| BRD-19 | Social image type | At 1080px wide: headline under 48px, sub-headline under 32px, body under 24px, caption under 18px, action under 28px; content outside the central 80% | Enlarge; recompose | machine |
| BRD-20 | Export was looked at | An exported image never opened; a capture taken before fonts loaded | Wait 3 to 5 seconds, capture, open and check | judgement |
| BRD-21 | Icon set | A view box other than `0 0 24 24` or `0 0 16 16`; hard-coded colour; mixed stroke weights or styles; not tested at 16px and 48px | Normalise | machine |
| BRD-22 | Generated images arrive as uploads, and concepts stay concepts | An image model called by the skill; a concept on a ground other than plain white, with lettering baked in or photorealistic; a concept on a customer's page before the customer adopts and uploads it | The user generates and uploads; keep concepts off the page | judgement |
| BRD-23 | A generic table is named | An industry colour, logo style or starter palette used with no statement that it is a default | Say so, or replace it with a decision | judgement |
| BRD-24 | Starter values replaced | `#2563EB`, `#8B5CF6`, Inter or "Professional, Helpful, Clear" left in a finished guideline | Replace with the brand's own | machine |
| BRD-25 | Email signature and card | A signature wider than 600px; a card off 85 × 55mm or 3.5 × 2 inches without reason | Fix | machine |

## Other approaches

- **Colour proportion.** House: a strategy stated in the direction, `restrained` by default with `primary` on 5% of any screen at most; `committed` (30 to 60% as grounds) at variance 8 to 10 or when the brand asks. Other approaches: primary 60 to 70%, secondary 20 to 30%, accent 5 to 10%, right for standalone collateral where the brand colour is the ground; the primary kept to actions and one moment a screen, right as a rule of thumb for work derived from a brand book; primary under 3%, right for a very quiet page.
- **What "accent" means.** House: what a brand calls its accent is the house `primary`; the token `accent` is the quiet hover and selected surface. Another approach: a third brand colour named the accent in the brand's tiers; on a page it is used only as a second hue with its own job.
- **Where a mark comes from.** House: supplied files only, in their own colours; otherwise the name in text. Other approaches: the brand's media page, a brand-icon library, a logo library then an icon set then the site, or an extractor that saves the site's logo. Taking the official file from the brand's own asset page is right for the customer's own brand, with their confirmation; the others are not used.
- **Generating images.** House: no image model is called; a generated image is a customer upload. Another approach: generating logos, identity mock-ups and icons with image and text models, or offering generation for banners; its prompt forms are kept (section 7.6) as a way to brief a tool the user runs.
- **Drawing a logo.** House: never invent or redraw a mark for a page; the stand-in is the name in type, declared. Another approach: redrawing a generated-looking logo as a flat glyph, right as a declared proposal in a redesign of the user's own product.
- **The stand-in's typeface and weight.** House: the display face where the direction has one distinct from the body, at 20px, weight 500 and tracking 0; otherwise the one family's display cut or heaviest weight. Other approaches: weight 600 at -0.015em in a face different from the body, right for a heavy or condensed display face on a tone-rich page; the main family at 16 to 18px and weight 500 to 600, right for a one-family page or one whose body voice is the brand.
- **A placeholder glyph.** House: the name alone by default; a simple glyph or initial only as a declared placeholder. Another approach: assigning a mark (an arc, ring, stack, dots, petal, leaf or initial) to every client with no logo, right for a fictional or unbranded brief, declared.
- **Minimum logo size.** House: full logo 120px, favicon 24px, interface icon 32px; 35mm and 10mm in print. Another approach: 80px and 25mm, right when a brand's own guideline sets them.
- **Neutral count.** House: 3 to 5 neutrals. Another approach: 3 to 4, which sits inside the house range and suits a small palette.
- **Defaults that read as generated.** House: generic tables last, named as defaults; with no brand colour, `primary` is not taken from OKLCH hue 270 to 330 and no purple-to-blue gradient is made; a very common face needs a reason from the brief or brand kit. Other approaches: a default blue with Inter as a guideline starter, blue-to-purple gradients for technology, a violet starter palette; right when the brief asks for them or the brand already is that. A purple brand is used as given, and Inter is right when the brand already uses it.
- **Named typefaces.** House: ask for a trait, not a name; faces come from the kit's open-licensed catalogue, self-hosted. Another approach: a style guide that names a face for each style and links a font network; a named face is right in the brand's own project, which already ships its files.
- **Pure black.** House: `foreground` is a near-black in the ground's hue, not `#000` (about `#111` for collateral). Another approach: pure values, right when the brand's guideline states them.
- **The white ground.** House: plain white for comparing concepts, transparent vector variants for use. Another approach: white for everything, right for concepts only; deliverables need reversed and transparent variants.
- **Text share in ads.** House: under 20% as a legibility default. Another approach: the same figure as a hard platform rule; platform policy changes, so check it.
- **Stroke weight.** House: on a page, the kit's one set at 1.5, or 2 when the page's text is heavier. Another approach: 2px for every outlined icon; a designed set states its own weight.
- **Renaming.** House: never rename an existing product. Another approach: trading discoverability for memorability, right when naming something new.
- **Essence by formula.** House: a computed reading describes an existing brand, with its evidence, and never prescribes. Another approach: choosing a direction from a computed archetype; not used, because a direction is formed from the brief, the brand and references.
