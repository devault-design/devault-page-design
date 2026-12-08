# Imagery

> Decides what a page shows and where it comes from: photographs, captures of the real product and their frames, coded stand-ins, grounds, gradients and textures as assets, effects (light, glass, grain, shaders) and the business-kind rule that gates them, icons, logos, drawn illustration, video, and what stands in when a picture is missing. Read it when the plan names each section's picture (step 4 of the method), while building any section that holds one, and at review. It leaves hero composition and the grid to [Layout](layout.md), section recipes to [Sections](sections.md), palette construction and the contrast method to [Colour](color.md), loading budgets, the favicon and the share image to [Performance](performance.md), the full practice of alternative text to [Accessibility](accessibility.md), WebGL and scrubbed film to [Scroll and 3D](scroll-3d.md), figures to [Diagrams and charts](diagrams-charts.md), the marks of generated design to [Tells](tells.md), and logos, banners and social images as collateral to [Brand collateral](brand-collateral.md). Inside the product, [Kit](kit.md) says how a slot is written.

## Contents

1. [Essentials](#essentials)
2. [Where pictures come from](#where-pictures-come-from)
3. [What the page shows, by business kind](#what-the-page-shows-by-business-kind)
4. [How much of the page](#how-much-of-the-page)
5. [Slots, stand-ins and missing pictures](#slots-stand-ins-and-missing-pictures)
6. [The product on the page](#the-product-on-the-page)
7. [Choosing photographs](#choosing-photographs)
8. [Size, ratio, crop and placement](#size-ratio-crop-and-placement)
9. [Treatment and blending](#treatment-and-blending)
10. [Text on pictures](#text-on-pictures)
11. [Captions, credits and alternative text](#captions-credits-and-alternative-text)
12. [Grounds and backgrounds](#grounds-and-backgrounds)
13. [Gradients](#gradients)
14. [Texture and print artefacts](#texture-and-print-artefacts)
15. [Effects: light, glass, shaders and code treatments](#effects-light-glass-shaders-and-code-treatments)
16. [Icons](#icons)
17. [Logos and brand marks](#logos-and-brand-marks)
18. [Illustration and drawn pictures](#illustration-and-drawn-pictures)
19. [Diagrams inside a page](#diagrams-inside-a-page)
20. [Video](#video)
21. [Generated pictures](#generated-pictures)
22. [Delivery in markup](#delivery-in-markup)
23. [Reading the imagery of a reference](#reading-the-imagery-of-a-reference)
24. [For product UI](#for-product-ui)
25. [Checks](#checks)
26. [Other approaches](#other-approaches)
27. [Catalogues](#catalogues)

## Essentials

1. **Pictures come only from slots.** A slot holds the customer's upload or a Devault-made asset (gradient, ASCII art, animated gradient, icon); code draws only icons, real-data charts, diagrams and plain geometry. No stock or remembered address, hotlink, image model or unsupplied mark.
2. **Show the real thing, chosen by business kind.** Software leads with its captured interface, a game with its own art, hardware and physical products with photographs of the thing whole and in use, a service with its people and work, a place with daylight photographs of itself. A render only on request.
3. **Every picture carries a fact.** If the screen says the same without it, cut it. A picture never stands in for a number, a customer or a testimonial.
4. **A product that runs is captured, never mocked.** 2x captures at 1440 by 900 and 390 by 844, in a telling state, cropped to the part that sells, in a plain frame with no drawn browser bar or notch.
5. **No picture supplied: a ladder, never a grey box.** A fitting Devault asset; then a coded product stand-in (eight or more real elements, real-shaped data, declared as a placeholder); then a type-led composition. No wash, no "your image here", no empty frame. The report lists each missing picture.
6. **Big or not at all.** Hero visual: six or seven columns and 60% of the screen height, or off an edge; a product fills 80% of its frame. Elsewhere six columns and 440px tall or more, or full-bleed, or a true set in equal frames; nothing over 708px tall outside the hero.
7. **Ration them.** Below the hero, photographs fill at most a third of a tech page and half of a product or service page; a place is photograph-led; never two photograph-led sections running on a tech page.
8. **One visual world.** One light, one grade, one register; one ratio per row, from 4:5, 4:3, 3:2 and 1:1; never the same frame twice.
9. **Photographs as they are.** No filter, duotone, grain, blend mode or tint. One treatment only when the direction names it, then on every photograph, and never on a Devault asset outside the scene's shader (D8).
10. **Words on a picture only in the hero and one closing band, never on a place.** Live text in a layer above the image, on a calm area, 4.5:1 measured on the pixels at the desktop and phone crops.
11. **No visible caption or credit beside a picture; alternative text always.** `alt=""` when the subject is named beside it or the image is decoration.
12. **Effects follow the business kind.** `product`, `service` and `place`: flat colour, photographs and type. Tech kinds: one effect family a page, in the hero or one framed visual, never behind body text.
13. **No drawn gradient.** A gradient is a placed Devault asset with a job, one per screen; code draws only tone fades within one hue. No gradient text or buttons, no purple-to-blue.
14. **No glow, glass card, grain, blob, orb, sparkle or grid-line ground.** A tech direction may declare one light; any direction may name one texture family at 0.08 opacity or less.
15. **Icons: one set, one stroke (1.5, or 2 beside heavier text), 16, 20 or 24px, `currentColor`.** Never an emoji, never in a coloured tile, dropped where they add nothing.
16. **Logos: supplied files only, in their own colours and proportions, six at most in a static row; more only in a marquee.** Otherwise the name in text.
17. **No drawn illustration above icon size, no counting marks, no text baked into an image.**
18. **Video is the customer's footage or Devault's animated gradient:** muted, inline, with a poster and a pause control past five seconds; a loop at motion 8 or more, D3's from 4.
19. **Deliver without shift or blur.** Dimensions on every image, `object-fit: cover` with a focus point, the hero eager with `fetchpriority="high"`, the rest lazy; hero 400 KiB, others 250, the page 2,400.
20. **Devault's three on every new page and kind (D3):** a gradient, an ASCII piece and an animated gradient (the hero's, always) from `search_assets` in the page's theme, saved as page files, each with a job.

## Where pictures come from

The floor allows three origins for a picture. Any other origin is refused, though the art direction it would have brought survives as the test an upload must pass.

| Source | What it supplies | Standing |
|---|---|---|
| The customer's uploads | Photographs, product captures and recordings, renders, logos, pictures they generated or licensed | Win every slot |
| Devault-made assets | Gradients, ASCII art, animated gradients, icons from `search_assets` (slot kinds `gradient`, `ascii`, `animated_gradient`, `icon`); hero backgrounds inside the product only | Three of them on every new page (D3); otherwise a slot the customer left open, where the business kind and the direction allow one |
| Code | Icons from the one set, charts of real data, diagrams of a real system, plain geometry, tone fades, and a product stand-in declared as a placeholder | What a page draws, never what the world paints |

Fill each slot with the first that fits:

1. The customer's own image or recording.
2. A capture of the real product (an upload inside the product; taken in the project when the skill is used there and the product runs).
3. A fitting Devault asset.
4. The product built in code as a declared stand-in, only when nothing can be captured.
5. Type at full scale, when the page is about words or nothing above fits.

A photograph archive and then a generated still are often slotted in between steps 2 and 5. Both are out. The order above is also the ordinary rule for banners: assets the customer supplied or properly licensed first, then forms built in code, then type.

| What is refused | Why it is out | What the slot holds instead |
|---|---|---|
| Querying a public archive such as Wikimedia Commons, dealing frames from Commons or Unsplash, searching live for stand-ins, or checking that stock addresses resolve | The floor: no stock, no hotlink. Unsplash, Pexels and Pixabay also bar AI-driven selection in their terms | The customer's own picture, or the ladder in [Slots, stand-ins and missing pictures](#slots-stand-ins-and-missing-pictures). The rules such archives are vetted by become the acceptance test in [Choosing photographs](#choosing-photographs) |
| Generating stills, comps, plates or scenes with an image model | The skill calls no image model; a generated picture enters only as an upload | A written brief in the report; see [Generated pictures](#generated-pictures) |
| Pulling brand marks from an icon package or a brand-icon address | Marks are trademarks. A package licence covers the compilation, not each mark, and a press-kit download is not a grant | Supplied files, otherwise the name in text; see [Logos and brand marks](#logos-and-brand-marks) |
| A draft that links a thumbnail from a remote collection | No hotlink | A file in the project, or a slot |

Rules that hold for every source:

- **Never write an image address from memory, take one from a stock site, or guess a file.** Slots filled with the customer's own material are the answer every time, not only when no picture tool is at hand.
- **Every picture is a file saved in the project or an asset in a slot,** never a temporary address. A broken image, an image with no source and a paid stock photograph are floor failures.
- **A raster region needs a real source.** Before building, give each region of the planned page a medium, and do not let one change medium silently during the build: downgrading a painted surface to a CSS gradient is how a committed plan becomes a flat page. A CSS gradient or a layered background is not a texture.

| Medium | Right for |
|---|---|
| Code (CSS, SVG) | Whatever the page draws itself: rules, type, geometry, diagrams, and anything that animates, reacts or has to reflow |
| Raster (a slot) | What the world paints: photographs, true depth, fabric and paper fibre, grain, surfaces that were painted or carved |
| Neither | A region the plan invented and the copy does not support. Cut it now, not after building it |

- **Author assets, never substitute decoration.** A gradient, a glass panel, a generic icon tile or a many-vertex `clip-path` polygon where a real asset belongs is the gap wearing decoration. Filling every blank at production fidelity (names, entries, covers, thumbnails, textures) is the fuller version of this; under the floor a stand-in written that way is a declared placeholder, and a picture still comes from a slot.
- **Provenance is kept for every raster:** its kind of source (the customer's own, commissioned, shot on a phone, a supplier's, an illustration, licensed stock, a stand-in) and its subject; for a generated picture the exact prompt and tool; for a supplied mark its source, licence and owner. An abandoned raster is deleted, and one replaced in a fix round is recorded like any other. The record lives in the slot's data and the report, never on the page as attributes (a `data-source` or `data-subject`) or comments.
- **Vary across pages.** An asset used on the account's last three pages goes behind fresh ones; a better-rated picture gets a head start, not a guaranteed place (in numbers: a frame rated 8 or more starts 0.3 ahead in a draw scored 0 to 1, and a history of what was used is kept for each site and across projects).
- **Licensed stock that the customer uploads is an upload,** but a picture of somewhere else stays in detail slots: hands, tools, materials, a process (kneaded dough, a coffee roaster turning, cut stems, a mallet at a bench). It never fills the hero or shows a room, a shopfront, a product or a person, and such pictures make up at most one in three of the page's pictures.
- **A brand kit decides** what kind of picture, treatment and icon style the page uses wherever it speaks; these rules fill what it leaves open.

## What the page shows, by business kind

Pictures of the real thing (the place, the food, the object, hands at work, the product running) make a page read as made; a gradient box, a drawn loaf or a heading with nothing beneath make it read as generated. Spend effort first on more and better real pictures where they fit, and only then on better grounds. A hero visual shows something true: the customer's own product, place or work, not a mood or a field of colour.

| Kind | Leads with | May add | Never |
|---|---|---|---|
| `software` | Its real interface, captured: the hero visual is the product | One or two scene-setting photographs (the setting it is used in, what it works on, someone's hands doing the job it helps with, a real person), each passing the deletion test | A city at night, a laptop on a desk, an office building, stock people at screens |
| `gaming` | Its own art: key art, in-engine shots, the trailer's poster. With no art supplied, its name set large in a type-led hero | A diagram of one of the game's systems (saves, the store, matchmaking), never instead of its pictures | Archive frames, an abstract effect or a random object where the game's world should be |
| `hardware` | Photographs or the customer's own CAD render of the device, whole and at work | A lit ground behind a cut-out; one effect family | An effect or an order form alone; a shader standing for the machine |
| `product` | The customer's photographs: the product whole, in use, its parts, the people with it | Cut-outs of its own subject; supplier pictures inside a product grid | Mood stock (a forest for "the ride", groceries for "what it carries"), a part for the whole (a wheel for a bicycle), a render unless the brief asks for 3D |
| `service` | Photographs of the people at work and the work itself; when there is nothing to show, type and colour carry the page | One still diagram | Stock handshakes, stock faces as proof, invented portraits |
| `place` | Its photographs, two or three on every screen | A map of the real streets for an address the brief gives | A mood shot, another region's scenery, another business's room, a cut-out or a hazy file as the hero |
| Words-led pages (docs, an API, a command-line tool, a type specimen, a manifesto or letter about an idea) | Type and code | One photograph as a full-bleed band at most | Pictures to fill a count. A manifesto whose subject is physical (a street, a river, mending things) shows that subject like any other page |

- **Use pictures only when there is something to look at.** A place, food, people working, an object or a craft gets a few large photographs, never a wall of them. Software: the product built and working. For a service, an idea or a text, type and colour are enough to carry it.
- **The deletion test.** Remove the picture: if the page loses a fact it stays; if the screen says the same without it, it is too weak or too small and goes. A mood-only picture goes.
- **The subject before the effect.** An effect, a drawing or an empty box never stands where the product, the device, the place or the game's world should be, and a photograph never stands where one of those would do. In side-by-side trials an industrial robot presented as a silky shader beside an order form lost to the page that pictured the robot, and so did a game presented only as an abstract effect; a cargo-bike page that never pictured the bike scored 3 out of 10.
- **No photograph replaces a fact.** Numbers, names and claims are set as text; a portrait never poses as a customer, a colleague or a quote.

### The hero picture

- An app: a phone holding one fragment in its phone layout. A workable build is 280 by 570 with an 8px bezel, a 32px radius and `role="img"`; see the frame rule in [The product on the page](#the-product-on-the-page).
- A web app: one window, set 56px in from the frame's top and left and cut by its right and bottom edges; at most one second piece (a cursor or a notification) over the window's lower-right edge, hidden between 1024 and 1279 and on a phone. Text and interface never share a half of a split.
- A technical product: its own object on a lit ground (tech kinds only).
- A product, a place or a service: a photograph of the thing being used, of the place itself, or of its people.
- App actions are text buttons ("Download for iPhone"), never store badges set beside system buttons.
- **The product view carries a moment, not a plain card:** a rendered object (a payment card on a figure), a rich chart, a small object from the product's world. These are kinds; any fitting one will do.
- **A scene hero,** when the customer supplies the scene: one picture from the product's world behind the whole hero, the subject on one side and calm empty space for the headline on the other, 16:9 or wider with its lower fifth calm, and the product view rising from the bottom edge and running past it. The scene carries colour and mood while the interface chrome stays quiet. It is the strongest hero there is, and it cannot be made without an uploaded scene.

### A place

- The hero photograph is real, taken here, by day: the shopfront with people going in, the room seen from its door, the counter and its machine, loaves on the shelves, the repair stand in the workshop, flowers arranged in a real room, the finest bedroom or the whole house. A florist never opens without flowers. The visit block is the second screen.
- A remote place (a guesthouse, a lodge, an inn) is sold by where it stands, so its own region's landscape may lead; in trials a remote guesthouse presented as a band of type scored only 3.5, which is why the report presses for the photograph. A landscape is only ever the customer's own region: a broader tag, a neighbouring region, a cafe's street and the sky never stand for it, and names match whole.
- Rooms are the customer's own photographs first: one detail per room beside its facts.

### A product with no photographs

A maker of a physical thing with no pictures of it gets no mood stock and no other trade's pictures to fill the page. The product is still shown, never hidden. Whatever picture the brief supplies comes first, whether a cut-out, a CAD view or the maker's own render; one the brief mentions without attaching counts as missing. What the set must cover: the thing whole and in use, close-ups of the parts the page names, and where it lives, with no other brand's name, logo or badge legible, no face presented as a customer's, and one light and grade across the set. Filling that set with stand-in photographs of a similar thing is refused: the missing-picture ladder applies instead, the page stays a full product page rather than the short one, and the report gives the shot list: three angles of the product against a single plain backdrop, a close-up of every part the page mentions, and the product being used. A shop, repair workshop or hire business that deals in every make is a `place`, not a `product`.

## How much of the page

- **Every section has one thing to look at,** and it need not be a picture: a photograph, a product fragment, a diagram, a figure set at display size, a table, a form. One view puts a real picture at the head of every main section of a product, service or place page; another allows a visual only where it helps, usually just the hero. The house sits between the two, by kind:

| Kind | Share of the page below the hero that photographs may fill, at 1440 | Rhythm |
|---|---|---|
| Tech kinds | A third at most. Product captures do not count toward it | Never two photograph-led sections running: follow a picture with a section that type, rules, colour or the product carry alone. One or two photographs in all |
| `product`, `service` | Half at most | Photographs may lead consecutive sections; the product whole in three sections at most (the hero and two more), and the rest show it in use, its parts and the people who own it |
| `place` | Photograph-led: two or three on every screen | One dominant picture per screen or a row of three or four |
| Words-led pages | One picture at most | Type and code |
| A gallery or portfolio of the customer's own work | Up to 45% | A photograph-led layout or a portfolio grid |

- Past the cap the page reads as a stock gallery and the direction never gets to speak. Keep the strongest pictures, set them big, and carry the rest in type, figures, the product or a table. If unsure, drop the weakest picture and print its fact big.
- **A photograph-led page after its hero:** two to four further pictures carry it, one of them big, each showing what its own section is about (a picture off its subject goes rather than staying to make up numbers), and between them sections with no picture at all: a menu or price list as rows, hours and address as a table, a statement, a form. A calmer setting gives pictures a quarter to a third of the page; it is right at density 1 to 3 or when the customer has few pictures.
- **On a place the count decides the page's length, not the trade.** Under eight usable pictures: the short page (three screens, 2,700px at most at 1440). Eight to twelve: the compact page. Twelve or more: the full page. With none, the hero is a statement on the brand ground and the next section carries no picture on purpose. No drawn box, grid or effect takes a photograph's place.
- **Photographs by section on a place, no two alike:** one each for the hero, the closing section and the menu or prices; one for the visit block, or none when it shows a map; two to six for rooms; four for goods; for the place itself three in a row, one beside a story, or a wall; two or three for ordering, or one for booking. A navigation panel's pictures are not counted.
- **Never more than four picture frames in a row,** and never a row of frames for something the page cannot picture (venues, a team): those go in type.

### Pictures by section

| Section | The picture |
|---|---|
| `hero` | Plain, full colour, the customer's own. A software or product hero ends inside the screen. A place: one still photograph full-bleed under the header, 480px tall at 1440, with nothing on it and the words below it on the ground; on a phone at least 390 by 292, growing to 390 by 488 at most into what the words leave |
| `nav` | None. If the brief asks for a mega menu, only its one card carries a visual: a 160px panel holding one product fragment 24px in from the corner and cut by the right and bottom edges, rewritten to the newest feature, held still. No icons in the columns |
| `logos` | Supplied marks in a static row; see [Logos and brand marks](#logos-and-brand-marks) |
| `features` in a two-by-two | Tech: four different fragments or diagrams, each on the card group's still ground with its own seed, real application icons where a card names an application. Product or service: each panel is filled by a photograph of its feature. Linked cards lift 2px; a fragment may loop only where [Motion](motion.md) allows a loop, the others holding still |
| `showcase` | The product whole once more, or a detail cropped large |
| `integrations` | Supplied marks in their own colours, never drawn or tinted; five tiles in a card at most; only tools the product really supports. On tech kinds the first card may loop or its hub pulse where [Motion](motion.md) allows, the rest holding still |
| `testimonials`, `team` | A portrait only when supplied. Never stock faces, never blank frames |
| Menu, goods, rooms (a place) | Plain-text rows next to the offer's composition; no photograph per row and no tabs. One detail per room beside its facts |
| Photograph bands | Product or service: one or two. A place: one, never next to the hero. Never two sections built round one picture. Shapes that suit a place's pictures: a full bleed, two side by side, three, a strip, or a tall frame beside a small one |
| `cta` | May be the one closing band that carries words on a picture. A place closes on a 1:1 photograph of the shopfront with no words |
| `contact` | A photograph of the door. A map only as the real streets round an address the brief gives; never a contour or dot pattern standing in for one |

## Slots, stand-ins and missing pictures

A slot is any picture that can be replaced: a name (`hero`, `demo-2`, `photo-1`), a note of what belongs there, a real size (an aspect ratio or a fixed height) so the layout holds before and after the swap, a focus point, and a kind. Inside the product these live in the kit's slot record; the page itself carries no slot attributes and no swap script.

- **A slot is never blank:** it holds the customer's image, a placed asset or the product built at full fidelity. Its ground colour is only what shows behind a picture while it loads; a slot showing nothing but that colour, or a gradient field where a picture should be, is an empty picture.
- **No placeholder wording on show:** no "screenshot goes here", no ratio notes, no "sample" chips, no caption apologising for a stand-in. The slot's note and the report carry that; invented fill is declared in the placeholder list.
- **Layering:** anything that must survive the swap (a required credit, a plate number) lives outside the image element. Text laid over a slotted photograph goes in a sibling layer stacked above the slot, never inside it (`z-index` 2 or more, with the image at 1).
- **Captures are product pictures:** mark their slots as such so they do not count toward the photograph share.
- **A wireframe is not a page:** more than five unfilled slots, or four in a row, means the set belongs in type (names, roles and facts in a list or table).
- **A stand-in stays swappable:** it sits in its slot with the note naming what the customer's own picture should show, and it is listed in the report.

### When no picture is supplied

In order:

1. **A fitting Devault asset.** A gradient or hero background only where the kind and the direction allow one ([Effects](#effects-light-glass-shaders-and-code-treatments)); an icon wherever the set has the meaning.
2. **A coded product stand-in** for a software page: built to the rules in [The product on the page](#the-product-on-the-page), declared as a placeholder, in a plain frame.
3. **A type-led composition:** the headline, a real figure, a table or a form as the thing to look at. The page is composed without the frame; it does not ship a frame waiting for a picture.

Never a grey box, a wash, a blurred shape, a drawn scene or an effect in a photograph's place. Leaving a blank surface of the exact size with the layout's radius and no text, or filling every slot from a photograph archive, are both refused: the first by the house (never a grey box), the second by the floor.

The report then says, for each missing picture: the slot and section, the size and ratio, what the picture should show, how to get it, and the file name to save it under. For a place or a maker the best pages come from half a day with a local photographer; next best is a morning's shoot on a phone; then the products alone against one backdrop. Shots to take: the front of the shop squarely, the room as you enter it, the counter or workbench, three products together on one surface, hands working, a single close detail, and every room of a guesthouse; a 1x lens, window light, no flash, no filter, landscape and portrait.

```tsx
// A photograph in a slot. `slot` carries src, srcSet, width, height, alt and focus;
// inside the product the kit's media component writes these (see Kit).
<figure className="aspect-4/5">
  <img
    src={slot.src}
    srcSet={slot.srcSet}
    sizes="(min-width: 1024px) 45vw, 100vw"
    width={slot.width}
    height={slot.height}
    alt={slot.alt}
    loading="lazy"
    decoding="async"
    className="size-full rounded-2xl object-cover outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
    style={{ objectPosition: slot.focus }}
  />
</figure>
```

## The product on the page

A real screen beats any picture of one.

### Capture it

- **Ask where the product is before building one.** If the brief names an existing app, site or tool, points at its code, or gives its address, the page shows captures of it. A built stand-in is right only for a product that does not run yet, or where a capture would show private data.
- **Inside the product** captures arrive as uploads: ask for the main screen, a detail, a second screen and the phone view. **Used directly in a project where the product runs,** find it (an address in the request, a development server already running, a `dev` or `start` script, a built app, a path the user names), start it if it needs starting, set it up so it tells the page's story (sample data loaded, a real project open, the single screen where the job gets done), and capture it with the environment's own browser or the operating system's window capture. A desktop app built on a web runtime can be captured through its developer-tools port, clean and at its own pixel density; a phone app is captured from its simulator; a terminal tool is shown by running it and setting its real output in a code block, as live text.
- **Sizes:** 2x PNG at 1440 by 900 for desktop and 390 by 844 for phone, or one element on its own.
- **Use several:** the hero gets the main screen; further down go a close crop of one detail, another screen and the phone layout. They are the customer's own, so nothing is credited.
- **Look at every capture before it ships:** nothing personal on screen (names, email addresses, tokens, file paths), no error state unless it is the point, no debug overlay.
- **Crop to the fragment that matters** (`object-position`, or capture one element), with the product's real words. Keep text in it legible at its displayed size: scale 2, never upscaled. Never retouch what the product shows. A supplied capture left unused while invented interface ships is a failure of the brief.
- **It fills 80% of its frame,** never mid-size in a grey panel; a small interface floating on a void is the lazy default.
- **Context behind the focal fragment** (a map, a feed, a grid) stays under about 25% opacity with a radial fade, so it reads as place and not as content.

### Frame it

- A capture sits in its slot with the page's frame radius and the inner outline, and nothing else. Every window on the page takes the same radius: the preset's frame radius, 16 in `soft` (a software window looks right anywhere from 12 to 20px).
- **Never a hand-drawn browser bar, traffic lights, an address pill, a window title bar or a notch,** and never a frame round a coded stand-in. Drawn chrome is a floor failure.
- **One device or browser frame a page at most, and only round a real capture,** when the shape needs explaining: a phone capture beside desktop text is the usual case. Use the kit's frame component, not drawn chrome. A phone tilted 15 degrees with a drop shadow, and a full flat bezel, read as mock-ups; a cropped device held straight with its real thickness reads as an object.
- To show real interface on a pictured device, the device picture is straight on with no perspective: measure its screen rectangle, lay the HTML over it and rotate both together, so the text stays sharp and real.

### Build a stand-in only when it cannot be captured

- **It is the one moment that proves the headline, not the whole app.** A booking tool: one week with an appointment taken. A code review tool: a single diff carrying a comment. A habit tracker: one card showing the streak.
- **Real controls, at least eight elements, the brief's nouns, the page's own surfaces and type,** at the size the layout gives the hero visual. Use the project's own components where they exist, otherwise careful markup in the page's tokens.
- **Data is real-shaped and unclaimable.** Names, amounts and counts look like the product's (never "Item 1", never three identical rows), yet nothing a visitor could take as a claim: domains at `example.com`, a made-up business plainly named as an example, round plausible amounts, no real company, no performance figure.
- **One story inside one visual:** if the list shows invoice INV-0142 for a client, the phone beside it shows the same client, number and amount.
- **Showing what the copy already promises is not inventing a feature;** showing more than the copy claims is.
- A fragment taken from a collection of interface pieces has every name, number, subject and logo, and any text that arrives in a loop, rewritten to the customer's own. A product section shows the product's own subject, never a generic fragment; a gaming page takes none.
- It is declared as a placeholder, sits in a slot so the real capture replaces it, and the report names the screens to capture once the product runs. Inside the product a concept screen may stand in within the Studio only and never ships ([Kit](kit.md)).
- **It is a picture to assistive technology:** `role="img"` with a label that says what the screen shows, and its controls kept out of the tab order with `inert`.
- Previews look like the real app with plausible data; objects look like real things with weight, light and shadow.

**Fragment or diagram.** A fragment fits when the point is something a user sees or does (a drafted reply, a calendar, a dashboard); a diagram fits when the point is how things connect. Never a diagram of a screen, never a mock of a product that could have been captured, never a photograph of a screen showing someone else's interface.

## Choosing photographs

No photograph archive is used, but the standard a good archive is curated to is the test for every upload and every asset. Even a curated archive cannot carry a page: one reviewed frame by frame at full size held nothing usable for a wine shop or a bar, three frames each for an office, a florist, a farm, a shop and a wellness studio, four for a bakery, and for a workshop only frames of its own craft (four for a smith, one for an instrument maker, none for weaving or letterpress).

- **Name the subject concretely,** in a search of Devault's assets and in what the report asks the customer for. "Apple orchard in autumn" and "hands picking apples", not "farm". Look for the subject's physical object, not its category. Keep only a picture that fits the sentence its section makes, and before accepting a near miss, search again with different words (for where it happens, what it is made of, what is being done). A near fit, or a mood shot standing in for the subject, is not good enough. One decisive photograph beats five mediocre ones.
- **Each frame holds one subject, tightly cropped,** with its visual weight tipped toward the text. Several subjects or a busy collage stop reading in a second.
- **One visual world across the set:** one light, one grade, one register. Harsh sunlight on a product, or dark low-key shots on timber or steel, are fine only if every frame in the set shares them. No black studio backdrop next to daylight, HDR beside a snapshot, or two photographers' grades. Black and white is one deliberate frame.
- **No frame appears twice on a page,** and a resized copy, a crop or a flipped version counts as the same frame; nor do three nearly alike.
- **Look at every candidate at full size,** at its subject and at its centre, before it goes on the page:

| Check | Reject when |
|---|---|
| Sharpness and grade | Soft, hazy, over-graded, or a row picture blown up to lead. A soft frame is used only when no sharper frame of its subject exists, and never leads; a close-up or a hazy older file never opens a page |
| Quality | It rates under 7 out of 10, or a curator has marked it weak |
| Readable brands | Another business's name, sign, logo, cup, bag or product is legible: crop it out or drop the frame. A machine showing its maker's name counts |
| People | A face shown as the customer's staff, guest or client, or a recognisable stranger. Hands, backs and faces out of frame are safe |
| Places | Another business's identifiable room, counter or whole interior (a meeting room, a lounge, a breakfast room would pass for the customer's own); a landmark or another place's coast or street passed off as the customer's |
| Subject | A whole figure, an animal, a vehicle or a recognisable viewpoint in the frame; a car or a sign as the picture |
| Mood | Fog, a forest, grass, an open sky, a waterfall, the northern lights, the shadow of a curtain or a plant |
| The trade's stock shot | A flat-lay of latte art, a frame packed with coffee beans, a croissant posed beside a cappuccino, a neatly made bed, a cloud of flour on a black ground |
| Authenticity | A composite, a street-view grab, or a generated picture passed off as a photograph of the customer's own place, staff or product |

- **Resolution:** a full-bleed or hero frame needs 2400px or more on its long side, or it goes soft at 1920; a hero shown full width at 1440 on a 2x screen wants 2880. Useful working widths are 1200, 1600, 1800, 2144 and 2400.
- **On a dark page** pick photographs that hold on dark (mid and dark tones), or set a light one in a `muted` well so it reads as a plate.
- **A picture that fills letters or sits under a distortion** in a signature moment needs detail and edges in mid to dark tones: inside a letter a pale dusk sky turns lavender, and a flat sea shows no ripple. In a moment on a product, service or place page each photograph is the customer's own, used once on the page, with the page's real copy; never a stand-in picture brought in just to give the moment something to move.
- **Cut-outs** only of the customer's own subject (a transparent WebP), on the page ground or one backdrop, with no drop shadow or fake shadow; never stock, people or buildings. Supplier or maker pictures only inside a product grid, only of what is sold, never the hero. Illustration only when the customer already owns it, and still.

## Size, ratio, crop and placement

### Size

- **Big or not at all.** Each photograph takes at least six of the twelve columns and 440px of height, or runs full-bleed; shrunk to a thumbnail it looks like clip art. A true set (three dishes, three rooms, four or more goods) may run smaller in equal frames, each with its fact.
- **In the hero** the visual takes six or seven columns and 60% of the screen height (60 to 75% beside the text for a photograph), or fills the screen behind the headline, or runs off an edge. A portrait object takes four or five columns and 75%.
- **No photograph taller than 708px outside the hero.**
- Vary the size down the page (eight columns and four, a half and a third); equal frames only for a true set.

### Ratio

- **The page's ratios are 4:5, 4:3, 3:2 and 1:1;** a place uses 4:5, 4:3 and 1:1 only. One ratio per row, equal sizes in a row. A good default pairing: 4:5 next to text, 1:1 for two side by side.
- 16:9 is the ratio of video and of a desktop capture's native shape (a 1440 by 900 capture is 16:10); 21:9 only for a full-bleed band.
- Every image frame declares its ratio (`aspect-video`, `aspect-square`, `aspect-4/5`) and keeps it consistent across a set; a container with no ratio control is a fault.

### Edges and columns

- A photograph either spans the viewport as a layer or starts and ends on column lines, inside the container's edges (80 and 1360 at 1440): a half, a third or a quarter of the container (628, 410 or 302px on the 1280px container; a place page on a 1200px container, from 120 to 1320, uses 588, 384 or 282). At 390 it is 342 wide, or two tiles of 165 set 12 apart.
- Full-bleed only as the hero or as a section's layer, never out to one side only; left and right edges stay the same down the page.
- On the page-shape fingerprint, image treatment takes one of five values: full-bleed, tightly cropped to the grid, inline with the text, margin-aligned, or none. Pick one per page and keep it.
- Size mobile-first with breakpoint variants (`w-full md:w-1/2`, `w-full md:max-w-xl`); never one fixed desktop width at every viewport.

### Crop

- Crop with the frame: the ratio on the slot, `object-fit: cover` (or `contain` for a mark), and `object-position` at the subject's place, so a phone's square crop keeps the cup or the hand. A stretched image is always wrong.
- **Compose for the centre** in any picture or clip shown `cover` at every width: the focal subject horizontally centred with a little headroom, nothing essential at the far left or right edge, so a portrait crop opens cleanly.
- **Every full-bleed photograph that carries words has its own phone crop:** 4:5 (780 by 975) served under 640px (`<source media="(max-width: 639px)">` in a `<picture>`), the subject inside the middle 342px. At 768 a leading 3:2 picture shows only its central part; when that brings the words over the subject, they go under the picture as on a phone.
- A wide picture in a row of three keeps its 3:2 frame (a height of 66.7% of its width) at every width.
- Never a circle, polygon or radial-gradient cut-out approximating a subject's edge; it reads worse than no effect. Use a cut-out asset with a real alpha channel.

### Frame, radius and hover

- **Outline:** a content image takes a 1px inner outline at 10% black, white at 10% on dark (`outline-offset: -1px`), which holds a pale picture's edge on a pale ground. Anything from 6 to 10% of the ink colour works. Never a border and a wide shadow together.
- **Radius:** one radius for every photograph on the page, from the page's preset (frame radius 16 in `soft`). A place's photographs are square-cornered with no border, shadow, overlay or frame, which is the `square` preset; full-bleed pictures and cut-outs take no outline.
- **Hover:** a photograph inside a linked card zooms to 1.03 (1.02 to 1.03) over 500ms inside its own mask; the frame is `overflow: hidden` and never grows or moves, and the card may lift 2px. A photograph that is not a link does nothing, so on a place each picture that has somewhere to go is a link (a room opens its booking, an item its card). No tilt, no rotation, no slow zoom at rest; on a place the photograph never changes opacity. Reduced motion turns the zoom off. See [Interaction](interaction.md).

## Treatment and blending

### Treatment

- **Photographs are shown as they are:** no halftone, dither, duotone, engraving, grain, glitch, filter, blur or blend mode, and no canvas over half of one. Mixed light across a set gets a crop and one ratio system, not an effect. This holds on every kind; a print pass is a tech page's one effect, on a ground that is not a photograph.
- **One treatment when the direction names it.** Then it is written once in CSS and applies to every photograph in a slot, the customer's own included, never piecemeal; a photograph inside a product capture takes it only if the page adds it. Never on a Devault asset. Name it with one of these words:

| Treatment | What it does |
|---|---|
| `natural` | As shot |
| `warm` | A warm cast |
| `muted` | Lowered saturation |
| `mono` | Black and white |
| `duotone <dark> <light>` | Brightness mapped onto two of the page's tokens |
| `tint <colour>` | One token laid over the picture |

- Any of them may take whole-number adjustments, written out in full: `exposure=`, `contrast=`, `saturation=`, `vibrance=`, `highlights=`, `shadows=`, `sepia=`. For example `warm exposure=4`, `mono highlights=-20 shadows=-12`, `natural saturation=-100 contrast=35 exposure=8`.
- Pick what the direction's material would do to a photograph: newsprint prints it black, a risograph pulls it in two inks, a warm studio keeps it natural. A mono or duotone direction shows no colour photograph beside it, so the signal colour stays the only colour.
- **A duotone or a tint turns a pale subject** (a white wall, snow) **into a blank field:** pick frames with real tonal range, and check each one with the treatment applied. In CSS a duotone is a greyscale image under a `mix-blend-mode: color` layer, or an SVG `feColorMatrix` filter; it takes the slot's `::before`, so a keyline or a scrim is drawn with `::after` or a sibling.
- **A print style on one image** (engraving, woodcut, risograph) while the rest of the page is a plain modern interface reads as a filter. It works when the whole brand lives in it, with matching type and a paper palette.
- **One visual style for the whole page.**
- **Dark pages:** never CSS `invert` or `brightness` on a raster image. A multiply plate (a duotone, a texture) needs its dark-ground pair; a grain overlay's specks turn light.

### Blending a picture into the page

- **An image that does not blend is a mark of generated design:** a hard rectangle on a ground of a different colour, a different black. Match the image's ground to the page's, or fade its edges with a mask or a tone fade in the page colour.

```css
/* A mask reads only alpha: any opaque token will do. */
.blend { mask-image: radial-gradient(closest-side, var(--color-foreground) 70%, transparent); }
```

- **Two ways to float an object on the page:** a cut-out with real transparency, or a picture made on a flat ground of the page's exact colour (then nothing needs cutting). A picture on a white box needs one or the other. A knock-out removes only the ground connected to the border, so interior areas of the same colour (cream walls on a cream ground) survive.
- **Choosing cut-out or opaque:** an isolated figure, object or line drawing that sits on the page ground is a transparent cut-out (PNG or WebP with real alpha); a photograph, a full-frame illustration or a texture stays opaque.
- **Check a cut-out on light and on dark:** white paint stays solid, interior holes are clear, fine edges carry no halo; glass and soft shadows need a close look, since partial alpha alone does not make convincing translucency. Never key out a colour from a picture that already has alpha, and never flatten it.
- **Background removal eats dark areas close to the ground colour,** such as a switched-off black screen. The report asks whoever makes the picture for the screen in a contrasting flat colour, or an alpha rebuilt from the cut-out's outer edge.
- **A frame plate** (a window, a doorway, an arch) is a transparent cut-out whose opening is fully transparent: no baked view, glow or vignette across it. What is seen through the opening is its own picture at the opening's size.
- **Placing an object beside interface:** let it cross the edge of a card or window, turned a few degrees, casting a soft shadow in the palette's darkest colour, so it shares the interface's space.

### Placing a Devault asset

These rules exist only for Devault's own assets.

- Read the asset's record first: its kind, pixel size, dominant colours and name. The crop comes from the measured size, never from a guess at its ratio.
- Never recolour, tint, filter or blend it: choose another asset. Its dominant colours are a legitimate source of the page's palette ([Colour](color.md)).
- One gradient or hero background per screen, with a job: the hero's ground, or the ground of one framed visual, or a bento tile. Never a button or a headline.
- Text over it is measured on the pixels like text over a photograph, at 1440 and 390.
- On `product`, `service` and `place` a gradient or hero background is placed only when the brief asks for one, apart from D3's three, which every new page carries.

### Devault's three assets on every page

Every new page places three of Devault's own assets: a gradient, an ASCII piece and an animated gradient (HOUSE.md D3), and the hero always carries the animated gradient. They are files of the page, chosen like any picture, never decoration laid on top. On a product page without a model and on every service and place page, the gradient or the ASCII piece is also the material of the page's Three.js scene (D6): that is its placement, and it appears nowhere else.

1. **Search** with the Devault MCP server's `search_assets`, once a kind: `kind` `gradient`, `ascii` and `animated-gradient`, `theme` the page's (dark or light), and a `query` of one to three words from the direction's palette and mood ("deep blue mesh", "amber", "ribbons", "code rain"). For an ASCII animation in the hero: `kind` `animated-gradient` with the query `ascii`. Everyday colour words work ("pink" finds rose and magenta). Nothing fitting: drop the query, then the theme.
2. **Choose** by fit: its `colors` against the palette, its `width` and `height` against the job's frame (an animated gradient is 1280 by 720, or 720 by 900 for a tall one), and the contrast any text over it needs. One of each kind; never two on one screen; never on the screen of a 3D scene.
3. **Download at once** into the page's own files, named for the slot (`assets/hero-motion.mp4` with `assets/hero-motion-poster.webp`, `assets/bento-ascii.png`, `assets/band-gradient.png`): a gradient's `file_url` stops working at `expires_at` and refuses other sites, so the page never links it, nor anything on devault.design. Keep `asset_id`, `page_url` and the licence line in the slot's data and the report, never on the page.
4. **Give each a job,** written in the plan:

| Asset | Jobs it takes | Never |
|---|---|---|
| Animated gradient | The hero, always: its ground, or the place of the start site's hero visual (D2), the subject's own material in front where the hero shows it; the showcase's frame or the close only when no loop fits the hero | Behind body text without a solid panel; in a card of a pricing table; over a supplied photograph (on a product or a place it grounds the photograph's frame) |
| Gradient | A band's ground, the ground of one framed visual, a bento tile; the hero's, only when no loop fits | A button, a headline, a border |
| ASCII piece | A bento tile, a statement band, the close's picture; the hero's, only when no loop fits; a video piece plays only when on screen | Shrunk until its characters blur: at most a halving of its pixel size |

5. **The animated gradient's markup:** `<video muted loop playsinline preload="none" poster="…">` with the file as its source and `aria-hidden="true"`; it plays only when near the screen (Motion's `inView`, or an observer) and pauses when off it; under reduced motion, below `motion` 4 or with script off the poster stands still; while it plays a visible pause button sits beside it (`aria-pressed`, M12). It is the page's one ambient loop. Its poster is the hero's largest paint when it is the hero's ground: preload the poster, never the video.
6. **Text over any of them** sits on a calm area and is measured to 4.5:1 at 1440 and 390, against the frames of a video as well as its poster; where it fails, a scrim in the ground's own hue or a solid panel, never a lighter or darker copy of the asset.
7. **Without the server:** say so once, keep the three slots named in the plan and the report, empty, and draw nothing in their place.

## Text on pictures

- **Where:** the hero and one closing band a page, on tech kinds, `product` and `service`. **Never on a place:** there the words sit under the photograph on the ground.
- **On what:** the picture's calm part, empty and dark (or light) at the desktop crop and at the phone crop. Never centred white type over a busy frame.
- **Contrast:** 4.5:1 or better against the pixels under the text, measured on the worst region and not the average, at 1440 and at 390.
- **If the calm part is not calm enough,** in order: recrop or choose another frame; set the words in a solid plate of `background` or `foreground`; on tech kinds, or where the direction names it, a scrim; otherwise move the words off the picture. A scrim is a tone fade of `foreground` from the text's edge, 35 to 65% (print-styled directions go to 40 to 70% at the darkest part), behind the text's side only, never a fade across the whole picture. `product` and `service` skip that step by default: on those kinds nothing (scrim, gradient, fade or blur) is laid over a photograph at all.
- **Structure:** every word is live text in a sibling layer above the image, never baked into the picture and never inside the slot. A glyph, a fake button or a fake logo inside an image is a mark of generated design: real text on the page, a clean image without text.
- **Over a gradient** keep text off where possible, since contrast varies continuously across it; where it must sit there, measure the worst region or use a plate.
- **Over an effect** text goes only where the effect is quiet, at 4.5:1 or better; a ground of noise or fog never carries content, and text never sits directly on a high-contrast texture: add a veil or move the texture to an edge.

```tsx
// Words on a hero photograph: the image is a layer, the words a sibling above it.
<section className="relative isolate min-h-svh">
  <img
    src={slot.src} srcSet={slot.srcSet} sizes="100vw"
    width={slot.width} height={slot.height} alt=""
    fetchPriority="high"
    className="absolute inset-0 -z-10 size-full object-cover"
    style={{ objectPosition: slot.focus }}
  />
  {/* Only if the measured contrast fails: a tone fade on the text's side. */}
  <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-2/3 bg-linear-to-r from-foreground/65 to-foreground/0" />
  <div className="mx-auto max-w-7xl px-6 py-24 text-background">
    <h1 className="max-w-xl text-balance text-4xl font-medium lg:text-7xl">{content.headline}</h1>
  </div>
</section>
```

The example is a light theme over a dark crop, so the words take `background`. `alt=""` is right because the headline names the subject; when the photograph shows something the words do not say, describe it.

## Captions, credits and alternative text

### Captions

- **None visible.** Nothing written on or below a picture: no "Representative image", no line of name, price or link beneath a bare picture, no hashtags, no "sample" or "illustrative" note, no line calling a render a render. The set is named by a heading; what an item for sale is called and costs goes inside its card's padding. Either the picture shows the thing or it is not there.
- **Another approach captions pictures with facts from the brief,** in the label style beside or under them: the dish and its price, the room and its hours, a date, a place. That is right when the picture is evidence (a result, a dated event, a named work) or in `read` mode. Even then, never a credit line there, and never a caption claiming a stand-in as the customer's own person, place or product.

### Credits

- The customer's own pictures and captures are credited to nobody.
- When an uploaded picture's licence requires credit (CC BY and CC BY-SA do): **one line in the footer's legal row,** in the footer's small style, that links to or opens the full list. It names sources, not photographers, in 110 characters at most. The list gives each photographer, licence and source page, adds "adapted" after any picture cropped beyond its frame, and for a public-domain picture gives the mark's page and still names the photographer. Map data credit joins the same line.
- Its wording is plain: "Photographs via" followed by where they came from, or "Photographs:" followed by each credit.
- Never a credit per photograph in the footer (18 or 20 credit links in a row read as a wall), never under the picture. The credit line does not count toward the word budget. Footer links, the credit link among them, are set at body weight.
- A page that shows third-party marks carries one line: "Product names and logos are trademarks of their owners."

### Alternative text

| Image | Alternative text |
|---|---|
| A photograph that tells something the words do not | What is shown, in the page's language, written new: a file's title names someone else's place. The place's or product's name belongs here |
| A picture whose subject is named beside it | `alt=""` |
| A layer, ground, texture, gradient or effect | `alt=""`, or `aria-hidden="true"` with `pointer-events: none` on an overlay |
| A product capture | The screen and its state in a sentence, not every label on it |
| A coded stand-in or a pictured device | `role="img"` with a label; the inner controls `inert` |
| A logo | The company's name; in a row, a list |
| An icon beside visible text | `aria-hidden="true"` |
| An icon that carries meaning with no visible text | A text alternative |
| An icon inside a control | The control has the accessible name and exposes its state (`aria-pressed`, `aria-expanded`) |
| Video with speech | Captions |

Every word a visitor reads is live text. [Accessibility](accessibility.md) holds the rest.

## Grounds and backgrounds

A ground is a surface, not an atmosphere. Better grounds come from fewer, better colours.

- **Three ground colours at most:** `background`, `muted` and one inverse band (the usual main, alternate and dark grounds). One inverse band besides the footer, never directly under the hero, none on a place. [Colour](color.md) builds them.
- **`product`, `service` and `place` stay flat:** every ground and panel is a flat token colour and photographs are shown as they are. Their frames hold photographs on flat colour, never a code-drawn ground.
- **A ground is textured only from the subject's world.** Stripes (`repeating-linear-gradient`) and grids drawn in both directions are earned only by something real beneath them: a canvas, a map, a technical drawing, a ruler or a gauge. Without one they are decoration.
- **Build a ground from, in order:** the customer's own material (a photograph, a signature graphic or a product screen: cropped, pushed in, blurred to a plate, or used as the lit surface); a real material the product lives in (paper, a desk, a counter, fabric), supplied as a picture; a code-built surface with structure (a lit tone fade whose colours come from the product's own state colours). Film holds the same order more strictly: a ground there must carry light, texture or material, and a switch between light and dark happens on an object carried across or on a hard cut, never as a swatch change for rhythm. On a page the order holds inside the limits of the next three sections, and a flat ground is the default, not a failure.
- **A ground shows something behind something.** A band of effect behind a figure or a line of text that holds nothing is decoration; keep the card plain.

### On tech kinds

A tech page has one effect and, at most, one card group with still grounds. Every other frame takes the lit ground plain, a flat `muted` panel, a photograph or a diagram.

- **Quiet or focal.** A quiet ground is an even, soft field that holds interface: a soft colour field behind a window, never a pattern. A focal ground has its own subject (a sphere, a beam, peaks, a pool of light) and stands alone in the hero with nothing over it, or with one compact interface piece; never a big window, a capture or text.
- **Behind an interface fragment, a soft field** (a painted landscape, a grain gradient, a gradient mesh, silk folds). Never a pattern that fights the interface: no pulsing grid, ruled ground, contour lines, dot terrain, ridgeline, halftone screen or ordered dither behind a window, a list or a card. Such patterns stand alone as pictures: on a panel that holds no fragment, as the print on an object, or as data lifted out of the interface.
- **Card grounds:** one card group a page may hold quiet grounds from the family of the page's one effect, drawn once and held as pictures, each panel with its own seed, a smaller card of text or interface on top. Never the hero effect's own ground again (one effect repeated across the hero, the cards and the closing band looks like a stock motif), never a second live effect, never moving (speed, drift and grain motion all 0). Where a panel's bottom fade shows the ground, calm it there so the fade meets a quiet field. A calm hue of its own keeps `primary` rare; never violet. When the page's effect is a big scene, card panels take the lit ground plain and no second ground. A gaming page has no interface cards.
- **The lit ground** is one light, warm or cool tone (sand, sky or sage, say) given to every ground that holds interface, so page, card, panel and interface are never four near-black layers. On a dark page a panel that holds interface is clearly lighter than its card (3:1 or more); on a light page a clear step darker than white interface.
- **Sixteen CSS grounds** make up the set a tech direction may choose its family from, when the direction names one. Each has a weight: 1 is calm, 2 medium, 3 loud (the one section a visitor remembers from the screen).

| Kind | Ground (weight) |
|---|---|
| Soft: melts into the page over 120px and can sit beside anything | wash: a wash of colour (1); heading light: a light behind a heading (1); edge grid: a fine grid along the container's edges, left clear behind the heading (1); margin dots: dots in the margins only (1); rising rings: rings climbing from below, for the closing section (1); slow mesh: large colour ellipses drifting as a mesh, the only ground that moves (2) |
| Hard: its own colour and edges across the whole box | grained tint: a tint carrying film grain (2); melt: one tone dissolving into the page (1); second tone: a band in the lit ground's second tone (3); grainy gradient (3); photo layer: a photograph as a layer (3); lit rim: a dark band with a lit edge (3); cool pool: near-black holding a pool of cool light (2) |
| Panel and page | stage: around one visual card (2); paper: on the page itself (1); top light: around the nav and the hero (1) |

Rules for the set: beyond the flat tokens a page uses two at most, each only once and never on a card; two strong ones never sit next to each other, and only one may be loud. Any that carries grain, dither or texture (grained tint, grainy gradient, stage, cool pool) or motion (slow mesh) counts as the page's one effect. On every one, ink keeps 7:1 and muted text 4.5:1; none changes a section's height; tints lean toward `primary`, never violet. Heading light, top light, edge grid, margin dots and rising rings are a light or a pattern, so under the house they need the direction to declare them.

### Code-drawn grounds

On tech kinds, when the direction declares the light as its signature (a drawn radial at variance 8 to 10): calm and specific as a studio photograph, one light, one palette, grain noticed only up close. Colours from the tokens, mixed in OKLCH, ground chroma under 0.12, with a lighter tone at lightness +0.12 and a darker at -0.18. Build the light first, as a radial of four to six stops in one hue, then grain at 0.08 opacity or less (the one texture figure, see [Texture and print artefacts](#texture-and-print-artefacts)); every dark gradient gets a static dither; a two-tone seam is a hard stop. All still.

| Recipe | Where | Values |
|---|---|---|
| Lit studio sweep | Behind a cut-out or an interface window | An elliptical radial 50 to 60% wide by 40 to 50% tall, centre 35 to 42% down, a faint floor bounce, grain at 0.04 to 0.06 opacity, a soft contact shadow |
| Corner glow | A dark footer, a closing band, a pricing card | A radial near one corner, radius 110 to 130%, five eased stops so no ring shows |
| Painterly field | Under an interface window or a closing band | Four to six big blurred ellipses in the tones (60 to 120px of blur), drawn 10% oversize and cropped, with grain |
| Spotlight floor | A stage for hardware, or a dark hero on a dark page | A pool of light 70% wide, the object's shadow blurred and stretching away from it, vignettes at the sides |
| Product-colour wash | A hardware card or a model switch | A radial from below in the product's tint; cross-fades on a click, never on scroll |
| Woven tile, ordered dither | A band, the footer, a technical panel | One texture a page at most |
| Grid marks | One dark technical band, a data panel or the footer; never over text | Dots or plus signs at column crossings, 12 to 18% ink |
| Hairline rules | Header cells, a line-up, a footer frame; never between sections | 1px repeated sibling rules at 12 to 15% ink |

### Grounds that are a direction's material

Some directions carry a signature ground generated in code, never a picture. What they share: the ground is drawn from the product's own material; where it moves, it pauses off screen, and a still frame takes its place without script and under reduced motion; no type sits on its densest part. Seven such grounds:

| Ground | What code draws |
|---|---|
| Character field | One canvas of characters: noise sampled in cells of 8 by 16 and mapped onto a ramp of characters |
| The medium's own grid | The grid of the subject's medium (bars and beats, rows) built from stacked line gradients, with clips sitting in lanes |
| Survey map | A map traced from noise: contour lines, hedges, walls, pins and routes |
| Lit paper and plastic | Paper with visible fibre under window light that drifts, beside tinted plastic surfaces |
| Desk stationery | Stationery lit by one light from the left, with generated cotton and felt |
| Torn paper | Generated paper with torn edges and the shadows of sheets stacked on one another |
| Warm air | A WebGL field of warm air rendered at half size behind the page, card stock above it |

## Gradients

- **None drawn by default.** A gradient is a placed Devault asset with a job, one per screen, with any text over it measured. Code draws only tone fades within one hue: a scrim, an edge fade, a loading ground.
- **Never gradient text, a gradient button, a gradient card or a gradient border by default,** and with no brand colour no purple-to-blue or purple-to-pink at all ([Colour](color.md)).
- **No two-stop linear gradient for decoration.** A linear gradient appears only as an edge fade within a visual.
- **A drawn light** (the recipes above) is right on tech kinds at variance 8 to 10, in one hue: a radial of four to six stops, then grain.
- **A soft gradient or glow earns its place** only as the brand's own material, as a named object doing a job, or as a single light source that shifts with the mood. As a fixed two-colour backdrop, or the same glow repeated under every section, it fails.
- **Interpolation space is a look, not a correctness setting.** A blue-to-pink `linear-gradient()` between two tokens in sRGB darkens and mutes at the midpoint; `in oklab` keeps brightness even and is the default; `in oklch` travels round the hue wheel and stays vivid, so blue to pink routes through purple, which is either the look or a surprise. oklab and sRGB are rectangular spaces, oklch is polar.
- **The grey dead zone** belongs to rectangular spaces: two hues on opposite sides of the wheel pass near grey and the middle goes lifeless. Switch to a polar space or add a third stop. In a polar space `in oklch shorter hue` is usually wanted; `longer hue` sweeps most of the spectrum.
- **Banding:** across a big area, a gradient whose stops are close in value shows visible steps on 8-bit screens. Fix it with more contrast between the stops, a smaller area, or a faint static noise on top.
- **A fade with a visible edge** needs an eased gradient: extra colour stops placed along an ease curve.
- **Reading someone else's gradients:** class each parsed gradient (linear, radial, conic or repeating, with its direction and stops) by how many stops it has: two reads as brand, three or four as bold, more than four as complex, anything else as subtle.

## Texture and print artefacts

Texture is a treatment with a budget, never ambience over everything because the page felt flat.

- **Who earns it.** A direction whose material names one: a print lineage (risograph, letterpress, ticket stock, line printer) picks the one artefact that lineage used. For instance a risograph direction takes grain with misregistration, a halftone direction a dot screen, a paste-up direction a wash of paper fibre, a darkroom direction film grain, an arcade direction scanlines. Never a texture the direction does not name, never grain on a modern-minimal page.
- **A page uses one artefact family, never two:** grain, halftone, misregistration, scanline or deckle. A risograph's grain and misregistration are one family. A halftone that is a photograph's named treatment belongs to the image and does not count.
- **Opacity, declared once as a token:** 0.08 or less, page-wide or on one plate or card alike; 0.05 or nothing under running body text. This is the one figure for grain and texture everywhere in this module. Higher budgets are recorded under [Other approaches](#other-approaches), not used.
- **Never animated:** no drifting grain, no pulsing dots.
- **Never over a photograph, interface or text.** Inside the page's one effect, grain may be a single tile generated at load, at the same 0.08 or less.
- **Every overlay** has `pointer-events: none` and `aria-hidden="true"`, is pure CSS or a data-URI SVG filter (no image request), and never lowers text contrast below the floor: measure on the textured result, not the flat token.
- **Brand-bearing material is a real asset.** A divider or accent that carries the brand (leaf, dust, oxidation, clockwork) is a raster in a slot, never a hand-drawn SVG approximation. Code draws only straight hairlines, layout grids and functional structure: no synthetic dot rails, fake dust strokes or pseudo-circuit motifs, which also produce rendering artefacts. The footer may carry the strongest accent (a seam and an edge) as a final signature.
- **Never put grain in a picture brief.** A request for film grain, paper grain or mottled texture bakes a fine checker pattern into the image; add texture in code.

| Artefact | Recipe | Use |
|---|---|---|
| Grain | An SVG `feTurbulence` (`fractalNoise`, `baseFrequency` 0.85, `numOctaves` 2, `stitchTiles`) with its alpha remapped to noise x 9 - 4 (a linear `feFuncA` of slope 9 and intercept -4, or an `feColorMatrix` alpha row of `0 0 0 9 -4`), tiled at 200px, as a `::after` overlay | A single plate or accent card, or the whole page, at 0.08 or less |
| Halftone | A radial-gradient dot of 1.5px on a 12px grid | Section bands and the fills of plates; never beneath type or overlapping it; dots in ink or in one spot colour, never `primary` at full field strength |
| Misregistration | Two copies of a word behind its ink, offset -2px, -2px and 2px, 2px (1 to 3px; more reads broken) in the direction's two spot colours | One focal word a page, in the hero; never every heading; may settle once on load over the long duration, static under reduced motion, never loops |
| Scanline | A fixed overlay of `repeating-linear-gradient(transparent 0 2px, <ink at 0.06 alpha> 2px 3px)` | Directions with a retro arcade look only; atmosphere, never a drawn monitor bezel |
| Deckle | An inset 1px rule, masked by `radial-gradient(6px at 0 50%, transparent 97%, black)` at 12px by 24px repeating down one edge | One edge of one element class a page (a ticket, a stamp perforation); never a card border |

```css
/* Grain as discrete specks: the noise's alpha is remapped to noise x 9 - 4 and
   filled with one flat colour. Raw turbulence at these opacities is a haze nobody notices. */
:root {
  --grain-tile: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='speck'%3E%3CfeTurbulence numOctaves='2' baseFrequency='0.85' type='fractalNoise' stitchTiles='stitch'/%3E%3CfeComponentTransfer result='mask'%3E%3CfeFuncA type='linear' slope='9' intercept='-4'/%3E%3C/feComponentTransfer%3E%3CfeFlood flood-color='black'/%3E%3CfeComposite in2='mask' operator='in'/%3E%3C/filter%3E%3Crect filter='url(%23speck)' width='200' height='200'/%3E%3C/svg%3E");
}
.has-grain { isolation: isolate; position: relative; }
.has-grain::after {
  content: "";
  inset: 0;
  position: absolute;
  background: var(--grain-tile) repeat 0 0 / 200px 200px;
  opacity: var(--texture-alpha, 0.08);
  z-index: 1;
  pointer-events: none;
}
/* Dark grounds need light specks: make the flood colour white. */
```

## Effects: light, glass, shaders and code treatments

An effect is anything a shader, a canvas, WebGL, a print pass or a scroll drive makes: a live ground, a WebGL part, an object, a big scene, a film or 3D hero, a timed loop. An effect can also be a part of the page and not only its ground: a map, the area under a chart, an icon chip, an outline, the fill of a button, the letters of a headline, an object drawn in dither, the picture in a feature card. A grain, dither or texture ground counts. Photograph-led and type-led moments are not effects.

### The gate

| | Tech kinds (`software`, `gaming`, `hardware`) | `product`, `service` | `place` |
|---|---|---|---|
| Lead picture | The product's interface; hardware its photographs or CAD render; a game its own art | The customer's photographs | The customer's photographs |
| Effect | One family a page, named in the direction | None unless the brief asks | None unless the brief asks |
| Card panel grounds | A single card group, held still, in the effect's own family | The customer's photograph, icons or a still diagram on a flat panel | No feature cards |
| Grounds | Flat tokens; up to two more from the catalogue when the direction names them | Flat tokens | Flat tokens |
| Gradient | A placed asset, one per screen; a drawn light at variance 8 to 10 | D3's placed gradient; tone fades | D3's placed gradient only |
| Glass | One floating layer that crosses imagery | None | None |
| Texture | One family when the direction names it | One family when the direction's material is print or craft | The same |
| 3D, WebGL, pointer effect | The Three.js scene every new page carries (D6), as the effect family: the product's own idea in 3D or a supplied model; one canvas | A supplied model as the scene, the photographs leading; without one, a quiet scene made from a D3 asset; one live context, its still beneath | A quiet scene made from a D3 asset, in a band of its own, never beside a photograph |
| Diagrams | 0 to 2; a pulse only where [Motion](motion.md) allows a loop | One, still | None |
| Video | In the hero or the one framed visual; D3's animated gradient | D3's animated gradient; the customer's film as a still that opens it on a click | The same |

D3's three Devault assets, D6's scene and D8's shader, on every new page, are outside this gate. Beyond them, by default `product`, `service` and `place` refuse, by name: any other WebGL or canvas, video that plays by itself, any CSS gradient (in grounds, panels, glows or scrims), grounds of SVG pattern or texture, `backdrop-filter` (the nav included), `filter`, `mask-image`, `mix-blend-mode`, glass, grain, dither, halftone, duotone, print passes, effect grounds, scenes, timed loops and count-ups, animated SVG, GIFs, Lottie, a custom cursor, and any scroll or animation library used for an effect on that list. What stays allowed: the hero's entrance; one or two moments led by a photograph or by type (chapters of photographs, pinned chapters, a picture that develops, a highlighted word); the scroll motion the `motion` dial adds, written in GSAP and carried by the customer's photographs and words (one reveal family, one scrubbed effect, the pinned chapter, smooth scrolling on a wheel or trackpad: X1 to X3); a street map baked still; plain photographs; real icons; one still diagram (none on a place). Two qualifications: a tone fade does not count as a gradient, and the brief can ask for anything on the refused list.

### One effect, and where it sits

- **One effect a page:** one live ground (the hero's, or the ground inside one framed visual under an h2), or one WebGL part, or one object, or one big scene. Every part that holds a WebGL context is that one effect (a dither object, a filled headline or statistic, a globe, an avatar ring, a logo or progress light, a prompt glow, a lit plan border, a spotlight, a button's fill on the one primary action or one pair, fading in on hover or focus); painted panels in a two-by-two are card grounds drawn still, not the effect.
- **Where:** the hero or the one framed visual, or the moment's own section. Not in a fixed layer, not behind running text, not as a canvas the length of the page; a 3D world belongs to the hero alone. Never beside a live hero ground.
- **One family, two grounds at most** outside a moment: the effect and one card group's still ground from the same family, each panel with its own seed. The closing band does not repeat the effect, and there is no pattern panel and no focal tile. A globe only for a product with global reach (payments, infrastructure, logistics, networks). On an inverse ground use an effect made for dark. If nothing fits a slot, drop the slot.
- **One pointer effect a page** where any is allowed; never a replaced cursor, never a magnetic button.
- **Everything not the effect** (a card ground, a moment, a scene or a product render aside) is a real capture or a real photograph.
- **Cost:** one canvas, pixel ratio 2 at most, paused off screen and in a hidden tab, a still for phones, reduced motion and failure. Where a page does run several canvases, the budget is four live WebGL contexts at most, one sample per CSS pixel (0.75 for large ones), roughly 1.5 megapixels and a pixel ratio of 1.5. [Scroll and 3D](scroll-3d.md) owns the detail.
- **Effects inside parts:**

| Part | Takes | Never |
|---|---|---|
| A feature card's panel | A soft painted field or a grain gradient; a ruled ground only for a technical product's panel that holds no interface | A pattern behind a window or fragment |
| Letters and digits | Silk folds or aurora curtains on dark and colour pages, still. On a light page statistic digits take a plain ink fade (on white, an effect inside digits looks like scratched metal) | Fluted glass, caustics, a halftone screen or line engraving in type |
| Small shapes (chips, pills, bars) | A grain gradient with still grain, low contrast | Silk, glass or metal sheen |
| A button's fill | Grain, even and low in contrast, that moves only under the pointer | Blobs that settle at one end of the button |
| Data | A plain `primary` fade under a line, or a still ruled ground; bars a still, low-contrast grain gradient | An effect laying its own grid or moving lines over a chart; a halftone screen in a chart area |
| A map | The real streets, baked still | An effect standing in for a map |

- **Twenty-five effect grounds a direction may name,** in seven families. Grain: a film light leak, a grainy gradient. Dither: shading in characters, ordered (Bayer) dither, a halftone screen, line engraving. Mesh: curtains of aurora light, a gradient mesh, a painterly landscape. Light: rays through haze, a glowing sphere, light split by a prism, soft bars of light, a spotlight cone, caustics, a lit edge. Pattern: dot terrain, a pulsing grid, ruled grounds, contour lines, a globe of dots, a ridgeline. Material: fluted glass, silk folds. Photo: a duotone grade. The quiet ones that can sit under interface are the grainy gradient, the painterly landscape, the gradient mesh, silk folds and fluted glass; the focal ones that stand alone are the glowing sphere, the spotlight cone, light rays, aurora curtains and caustics. Four are used only when named, never picked at random: the globe of dots, the duotone grade (never on a customer's photograph), the lit edge (the glowing border of the one key object: a prompt box or the recommended plan) and the ridgeline (as a divider band). Eleven are retired because they look cheap: riso print, ink bloom, liquid chrome, metaballs, brushed metal, paper texture, soft particles (stock-photo bokeh), pixel mosaic (a corrupted JPEG), truchet arcs (fat grey worms), marble warp (a zebra's stripes) and terrazzo speckle (a kitchen floor). Iridescent foil is called fluted glass here, and a mesh gradient a gradient mesh. The skill keeps these as names for a direction to use, not as shader code.

### Light

- **No glow, halo, coloured shadow or bloom by default.** A tech direction may declare one light as its signature.
- **Light logic:** a single source coming from one direction, a rim of light lifting the silhouette off its ground, a fall into darkness (on a light ground, into a darker tint), and a shadow where the object touches down. Every element in a flat fill with its own drop shadow and glow looks cheap.
- **Light only where it means something:** a glow is earned by an event, a light source or an object doing a job. One soft glow on the floor repeated under every scene marks a template; a radial glow, vignette and orb round a logo on near-black is premium pastiche. Use a plain tinted base and flat shapes, soft bands inside hard-edged shapes, and a halo only at an event (in film: a peak of 35px at 40%, dying away in about 0.3s).
- **Light sweeping across a surface looks expensive;** a broad flash hitting the whole object at once looks like a fault. Sweep once, on the one thing the idea is about. In film a strong still is an isometric field of identical objects with exactly one lit, held about 3 seconds at most unless something changes.
- **A glow,** where declared: on a dark ground only, a single time, behind the key object of the hero or of the framed visual, still, never spilling onto text or round a button. One lit border a page.
- Glows, nebulae, particles and gradient cards read as a template wherever they appear.

### Glass and blur

- **No glass cards and no frosted panels as decoration.** Translucency belongs to overlays. A menu curtain is a flat 40% dim, not a blur.
- **`backdrop-filter` on one floating layer that crosses imagery** (a nav over a hero picture), on tech kinds only. A recipe modelled on operating-system chrome: the layer's fill at 60% alpha, `backdrop-filter: blur(20px) saturate(180%)`, and along the top a 1px edge of white at 40%, which reads as light catching the material. Never animate it ([Motion](motion.md)).
- **Never stack one light translucent surface on another:** legibility collapses.
- **Blend modes** only for a job inside an effect (a glint), never on text.
- **Blur as focus,** a film lesson that carries to a layered composition of product panels: secondary panels blurred 4 to 15px (4px stays readable, 7 to 15px for panels that are not the lead), the lead panel sharp, type never blurred; behind a headline cap the blur at about 11px with the headline itself unblurred. A heavy backdrop blur (20px or more), or one fading to grey, is the default look. Focus tells the eye which panel is live.
- **When quietening a page** ([Modes](modes.md)): remove decorative gradients, shadows, patterns and textures that serve no purpose, reduce radius extremes, flatten layering, and reduce or remove blur, glows and multiple shadows.

### Decoration that stands in for content

Glossy 3D blobs, orbs, nebulae, liquid chrome, floating cubes, glowing grids, neon circuits, holograms, glowing brains, robots, rockets, crystal shapes and purple or blue glossy abstractions say nothing about the product and go, unless the product is literally about them. For anything to do with AI, remove the symbol or show what the AI actually produces. In their place: the product itself, or one concrete metaphor for what it does. [Tells](tells.md) has the full list.

### Code treatments over an image

Optional. One, only when it fits the direction's character, on the page's main visual only, never as decoration on other elements; it is the page's one effect and belongs to tech kinds.

| Treatment | Method | Suits |
|---|---|---|
| Glyphs | The image drawn as a grid of characters, brightness choosing the character. Cell 6 to 10px, the page's monospace stack, glyphs coloured from the image or the palette, a few cells changing slowly so the picture feels alive | Best when the characters are the product's own material: money `. : 1 7 4 0 8 $ %`; code `. : / { } < > = #`; music, note names and flat and sharp signs; writing, the lowercase letters of a word from the product; data `. · : \| + ▪` |
| Halftone dots | The same sampling, drawn as circles of radius brightness times half the cell, in one ink on the page colour | Editorial, print, crafted |
| Dithering | Ordered or error-diffusion dither into two or three palette colours, done once when the image loads | Retro, technical, playful |
| Duotone | Brightness mapped onto the palette's darkest surface and `primary` or the text colour | The simplest way to make a generated picture belong to the palette; only when it fits the character, never as new decoration |

Performance rules, learned on weak laptops: read the pixels once, after the image has loaded, never inside the animation loop; prepare glyph atlases ahead and draw them with `drawImage`; animate at 8 to 12 steps a second and change only a small share of cells per step; pause off screen; size the canvas for the device pixel ratio capped at 2. Under reduced motion show one still frame. On `product`, `service` and `place`, and on any customer's photograph, the answer stays no treatment.

## Icons

- **One set a page, one visual language** (stroke width, corner radius, style). Inside the product, the kit's set. In an existing project, the set it already uses. Never a second line set; two icon libraries on one page is a fault unless the second is a supplied brand or platform mark in two places at most.
- **Never an emoji, a Unicode glyph or a letter in a circle as an icon,** a bullet or a decoration. Emoji depend on the font, differ across platforms and cannot take a token. Replace each with a line icon from the set, a custom SVG or type.
- **Drop icons that add nothing:** one in every card title, one before every section label. A category that needs colour gets a small status dot.
- **Stroke:** one weight a page: 1.5px, or 2px when the page's text is heavier. Where a surface mixes label weights, match the rendered stroke to the weight of the text beside it; it is the same logic, finer grained:

| Adjacent text | Rendered stroke |
|---|---|
| Regular 400 at 14 to 16px | 1.5px |
| Medium or semibold, 500 to 600 | 2px |
| Bold 700, or an emphasised standalone icon | 2.5px |

- **Rendered pixels, not attribute values.** Shrinking an icon drawn on a 24px grid to 16px multiplies its stroke by 16/24, so a `stroke-width` of 2 renders near 1.33px. Use the set's absolute-stroke option (Lucide's is `absoluteStrokeWidth`) or `vector-effect: non-scaling-stroke` on the shapes.
- **Size:** 16, 20 or 24px, on the set's own grid: a 24 viewBox at 24px, never scaled to 19. Where the set ships per-size grids use the grid that matches; a 24px drawing at 16px lands off the pixel grid and renders soft. Beside text, 1em to 1.25em of the adjacent font size. Test each icon at the smallest size it renders, often 16px, and prefer a simplified glyph for small contexts over scaled-down detail.
- **Colour:** `currentColor`, taking the colour of its text role (usually `muted-foreground`), never a colour of its own. Hover, selected and disabled states come from CSS colour and opacity on one SVG, never from separate assets; strip a hard-coded fill such as `fill="#666"` on import.

```css
.icon-control { color: var(--color-muted-foreground); }
.icon-control:is(:hover, :focus-visible) { color: var(--color-foreground); }
.icon-control[aria-pressed="true"] { color: var(--color-primary); }
.icon-control:disabled { opacity: 0.4; }
```

- **Layout:** the icon box has the same width in every row and a fixed gap to its label (8px, or 10px), so labels align. An icon aligns to the first line of multi-line text. A button with an icon pads the icon side by its vertical padding.
- **Never in a coloured tile** above a title; that is the feature-card mark of generated design.
- **Outline is the default variant, fill marks the active state** (an active tab, a toggled bookmark). Filled everywhere leaves the active state with no signal. Cross-fade the swap only where it is infrequent; an active tab swaps at once.
- **Authored SVG:** viewBox `0 0 24 24` (or `0 0 16 16` compact), `currentColor` with no hard-coded colour, minimal path nodes, no embedded font or raster, round line caps and joins for an outlined style, designed at 24px and tested at 16 and 48. Give it `width` and `height` attributes as well as a size class (`<svg width="24" height="24" class="size-6" aria-hidden="true">`), so it holds its space before the CSS loads. Never redraw a set's icon from primitives: import its SVG and colour it by token. Always SVG, never raster.
- **Accessibility, by use:** decorative beside visible text, `aria-hidden="true"`; meaningful with no equivalent visible text, a text alternative (a `<title>` or a label); inside a control, the control carries the accessible name and its state. Prefer the most semantically precise icon the set has.
- **Right-to-left:** mirror icons whose meaning follows reading direction and leave the rest. Use one mechanism per element, since two flips compound back to unflipped: `[dir="rtl"] .icon-directional { scale: -1 1; }`, the utility `rtl:-scale-x-100`, or the opposite icon from the set. Analyse a composite icon part by part: a badge or slash overlay may keep its place while the base glyph flips.

| Mirror | Do not mirror |
|---|---|
| Back and forward arrows, chevrons in breadcrumbs and next buttons | Logos and brand marks, anything with Latin letters |
| Undo and redo, list indent, text-block glyphs for alignment and lists | Checkmarks, a search glass, a download arrow pointing down |
| Reply arrow, send, sidebar toggle | Physical objects: clocks, cups, pencils, a phone |
| Speaker and volume waves | Play, pause and other media controls |

- **Recognising a project's set** from its SVGs, when the skill must follow one: judge whether stroke or fill dominates, the average stroke weight, the cap style and the grid (24 most often; 16, 20, 32, 48 and 64 also occur). On a 24 grid, a stroke of 1.3 to 1.7 with square caps points to Lucide (confidence 0.8); 1.8 to 2.2 to Heroicons outline (0.8); fills to Heroicons solid (0.55) or Material (0.4); round caps to Phosphor (0.7), or to Feather when the stroke is over 1.8 (0.7); a stroke over 1.9 to Tabler (0.6); a mixture to Remix (0.45). Say what was found as an instruction someone can follow, such as "Lucide, 1.5 stroke, 24px grid". Raw sizes fall into xs below 16, sm below 20, md below 28, lg below 40 and xl above that.
- **Choose an icon by its meaning, then take the glyph from the page's set.** Name the meaning first, within its group (actions, navigation, status, media, commerce, files, data, layout, social, security, communication, people, devices, location, time, development), for example "status: warning" or "files: export", then pick the set's closest glyph for it, so the meaning stays fixed whichever set the page uses.

## Logos and brand marks

- **Supplied files only.** A mark the customer did not supply is the name in text. This covers customer logos, integration and tool marks, store badges, console marks and social icons. Licensing shows why: a brand-icon package's licence covers only the compilation; in one such package 37 Microsoft marks came with no redistribution licence at all; and the Xbox and Nintendo marks appear nowhere that permits reuse. So those consoles are named in type, never drawn, and a game's store row is built only from marks actually held. Here a store or console mark (Steam, PlayStation, Epic Games or any other) appears only if the customer supplied the file.
- **Never draw a look-alike,** recolour or tint a mark, stand a letter in a circle or a generic document glyph in for a real mark, or invent a logo wall. A mark keeps its own proportions and colours. A fictional business's own mark is designed, never borrowed.
- **Nominative use only:** name tools the product really works with, never imply endorsement.
- **A row of customer logos:** six at most in a static row, one treatment for the whole row, split evenly when it wraps (3 and 3, never 5 and 1). 32px tall (28 to 48); 20 to 28px in a footer. A marquee is the one place more appear: motion 8 to 10, eight or more supplied marks and a pause control ([Motion](motion.md)).
- **Colour or one colour.** In their own colours by default. One colour can look better in a customer-logo row, in the footer's social links, and for a brand with no colour version, and some pages set every logo row in one colour; that is right only when every file arrives in one colour or the brand kit says so, since the page never converts a mark itself. A proper one-colour version keeps a multi-tone mark's detail by cutting the paper-coloured parts out of the silhouette. Never colour marks beside ink marks in one set; a small mark inline beside text stays in ink.
- **On dark grounds** a black mark needs its white version, and a light mark that vanishes on a light tile is left out. In a tile, a mark sits on a light tile on every surface so each colour reads. Marks are files in the project: no page calls an icon host at run time.
- **Shape:** crop a mark to its drawn box with a 2% margin. Wider than 1.8:1 is a wordmark and takes a wide tile (a 2:1 slot); over 1.25:1 is landscape and is sized to 70% of the tile's width; under 0.8:1 is portrait and is sized to 68% of its height. A wordmark is illegible at tile size: use glyph marks in tiles.
- **Sizes:** file cards, integration grids and "reads from" lists show real marks at 20 to 40px, never a grey box. Reasonable defaults: 24 for an interface glyph and 40 for a colour mark, in tiles of 24 to 72.
- **A violet mark** is its owner's colour and stays as supplied, even though the page's own palette avoids violet, because the real logo is what makes a page look official. Keep it small (an icon tile, a diagram node), never a block of violet; or use its supplied one-colour version; or leave it out.
- **File types** (PDF, a spreadsheet, a document) are shown with a file-type icon from the page's set, which is a document type and not a brand.
- **The page's own mark:** a favicon and a large application icon exist as image files in the project's public folder and are linked (`rel="icon"`, `rel="apple-touch-icon"` or a web manifest); a component that draws the mark does not count. With no logo supplied, ask for one; a brand mark is never made up. [Performance](performance.md) holds the metadata.

## Illustration and drawn pictures

- **No drawing of a person, object, plant, animal, product, building, landscape or scene above icon size,** in SVG or CSS. Line-art style does not change that: an illustration with shading, perspective or a figure in it is a picture. As a test, flag any inline SVG 120px or larger that has three or more curves or three or more fills and no text.
- **No stock illustration sets or mascots:** isometric scenes, 3D blobs, Lottie mascots, or packs such as Storyset, Humaaans and unDraw. No sketch-style SVG scenes, doodles or `feTurbulence` grain passed off as hand work: they read as amateur.
- **Code draws geometry:** icons from the set, the customer's logo, labelled charts and diagrams of real data or a real system, crisp vector shapes, animated linework, and plain geometry such as a rule, a grid, or a dot pattern named as a texture. Geometry means shapes that can be specified exactly.
- **The one drawing a product page may carry** is a dimension figure beside the product's specifications, on a page whose photographs already show the product: the product seen from the side, one inline SVG drawn to scale (a unit per millimetre, the viewBox 6% larger than the product), with two or three dimension lines and their figures as live text. It is not the hero, not the product's only picture, not on `hardware` and not on a page without photographs. A drawn SVG robot arm tried as a robot maker's hero failed.
- **No counting device:** a quantity shown as 24 or more identical marks, one per day or per bottle. Print the number instead.
- **Illustration the customer already owns** is an upload like any other, shown still.
- **Decorative lettering is live text in CSS,** never an image, so it stays selectable and searchable: `::first-letter` and `::first-line`; `initial-letter` for a sized drop cap (Safari needs `-webkit-initial-letter`, Firefox has none); `-webkit-text-stroke` for outlines; `text-shadow`, which follows the letter shapes; `background-clip: text` for a clipped fill, which the house allows only when the brief asks. Lines appearing inside stroked letters mean the font's contours overlap, which variable fonts often leave unmerged; stroke the static cut instead.

## Diagrams inside a page

A diagram earns its place when the point is how things connect: steps in order, the tools a product draws on, one input fanned out into parallel jobs, many inputs gathered into one place, two systems kept in step, regions. When the point is what the user sees or does, show an interface fragment instead. One diagram a section; two a page at most on tech kinds, one held still on a `product` or `service` page, none on a `place`; on `gaming` only a system of the game. A hub holds up to 8 spokes and a card up to 12 nodes, and a crowded diagram should be a list. In a card a diagram is about 560 by 340, across a section 1200 by 560; a flat drawing with no patterned ground takes the next size up when it fits. Patterned grounds (rings around a hub, dots beneath a flow, nothing beneath an orbit, a timeline or a sync, and a glow beneath the diagram that opens a section), glow and pulses along the lines are for tech kinds only, and a pulse is a loop under [Motion](motion.md). Marks on its nodes follow the logo rules above. [Diagrams and charts](diagrams-charts.md) owns everything else.

## Video

- **The customer's own recording or footage.** When a supplied visual moves, it is probably a video: use the file, do not rebuild it in code. Never a video in a photograph's place.
- **Markup:** `autoplay muted loop playsinline` with a `poster`. A video autoplaying without `muted` is a floor failure. A hero video is the largest paint: preload its poster. A video with no poster or priority hint is a fault unless it is below the first screen.
- **Files:** AV1 or VP9 in WebM first, then H.264 in MP4; under 2 MB for ten seconds; separate phone and desktop files.
- **Devault's animated gradient (D3)** follows [Devault's three assets](#devaults-three-assets-on-every-page) on every kind; the rest of this section is the customer's footage.
- **Where and how long:** on tech kinds, in the hero or the one framed visual, as the page's effect or loop. A loop only at motion 8 or more, 8 seconds or longer (anything from 6 to 12 works), or a story that plays once and holds its last frame. Elsewhere, and below motion 8, a still frame that starts the film when clicked.
- **A visible pause control on anything that moves past five seconds; captions when it speaks.**
- **Keep the stills:** they are the posters, the lazy-load fallbacks and the frames for phones and reduced motion.
- A film scrubbed by scroll needs clips the customer supplies and belongs to [Scroll and 3D](scroll-3d.md).

## Generated pictures

The skill never calls an image model and never offers to connect one. A generated picture is the customer's upload, declared as generated in the slot's record, and it must never show text, logos, interface or people presented as real: code owns every letter and every interface. Other approaches look for an image tool, show the prompt, model and size and ask before spending, then save the result into the project, or generate only with a key and only when asked; both stop short of the house rule.

What survives is the art direction, as the brief written into the report for whoever makes the picture, never onto the page.

**First decide whether the screen needs one.** A landing hero and an empty state usually do; a dashboard, a settings page and most app screens do not.

**Write the subject as one plain sentence** from the direction's world and character. If it cannot be said in one sentence it is not clear yet. Name concrete props to anchor a scene (tanks, crates, an awning, string lights, benches, map pins).

**The brief, in this order:**

1. Subject: the one sentence, concrete and physical.
2. Setting: where it is, kept simple.
3. Light and palette: matched to the page; name the page's ground colour so the edges can blend, and the direction of the light.
4. Style: one clear direction that fits the character, not what is trending.
5. Composition: where the subject sits so the text has room ("the subject in the right half, the left half quiet and empty"). For a scene behind a whole hero, 16:9 or wider with the lower fifth calm.
6. Exclusions: no text, no letters, no logos, no interface, no watermark, no people facing the camera.
7. Format: the slot's aspect ratio at twice the display size (a common working still is 3:2 at 1536 by 1024). A picture of a surface is made at that surface's own shape: portrait at device size for a phone screen, desktop landscape otherwise; a phone screen composed in landscape misstates the composition.

Write it the way a photographer notes a shot: the one subject, where it is, how it is lit, which lens ("three sourdough loaves cooling on a floured steel bench, low morning light from a side window, 50mm, shallow depth of field").

| Style that works | What it is | Good for |
|---|---|---|
| Painted background art | A calm sky or landscape with one subject, crisp clouds, soft light, open sky left for text | Warm, hopeful, human products |
| Cinematic photograph of one object | One real object under simple, dramatic light against a plain field | Calm, serious, trustworthy products |
| Soft stylised 3D | One small scene or object, matte materials, gentle light | Products with a playful or friendly voice |
| Product object render | An object taken from the product and made to look real (a payment card, a phone, a package), lit like a studio shot with physically accurate materials, and placed inside the interface as a moment | Any product that meets the physical world |
| Light and optics | A single physical phenomenon against a dark field, such as light splitting through a prism | Technical or data products |
| Engraving or print | One ink on a soft tinted page, with type and palette from the same world | Heritage, craft, an editorial voice |
| A code treatment over an image | Glyphs, dots or a duotone in the page palette | Tech kinds, as the one effect |

**What fails:** a request for grain or mottled texture; a print style on one image of an otherwise plain page; several subjects or a busy collage; purple and blue glossy abstractions of any kind; the stock symbols of AI.

**Objects for moments.** A single object from the product's world (a payment card, a parcel, a coffee cup, a notebook) placed into the interface makes a coded preview feel real. The report asks the customer for one object, studio lit, on a plain ground in the page's exact colour, with a soft contact shadow and nothing else in frame, at the angle the layout needs ("tilted 20 degrees, seen slightly from above").

**Judging an uploaded picture before placing it.** The picture-maker is the customer or their designer; the skill makes no picture and calls no model. Every picture the customer uploads, and every Devault asset, is looked at full size against the slot's one sentence and the page's palette before it is placed. Six fingers, doubled furniture, melted labels, baked-in letters and a checker pattern keep it out of the slot: the slot takes the next step of the fallback order, and the report names the fault and asks the customer for a replacement with the brief changed where the fault came from it, never the same brief again.

**Plates.** A raster that sits inside a coded layout is a plate: the subject alone, with no interface text and no page chrome, at 1.5 times its displayed pixel size or more. Code draws the text, controls, radius, shadow and layout; the plate holds only what code cannot draw. A crop of a mock-up is a reference, never a shipping picture: that is how a sharp comp becomes a blurry site. A texture (paper, cloth, grain) is a clean patch mirror-tiled to size.

**Comps the customer brings.** The skill makes no comp and calls no model. Some teams picture a whole direction before building it; when a customer works that way and uploads comps, judge them by these rules before reading a direction from them: the comps for rival directions should be at the same full fidelity, each in its own grammar, one surface and one shape, since an unfinished comp skews the choice; a comp shows the surface edge to edge with the real product name and content, with no browser window, device or desk and no invented commercial claim; a comp made from a reference takes that reference's palette, type and finish, never its content or composition; and comps that share one composition are one direction, not three. What the report asks for, when the customer wants comps made, is the written brief above, one per direction, written from words and not from another comp, with sizes, positions, colours and component styling left to the page. A comp is a reference for direction and finish, never a shipping picture (see Plates).

## Delivery in markup

[Performance](performance.md) owns budgets and formats; these are the parts that change what the picture looks like.

- **Reserve the space.** Every image has `width` and `height` or sits in a frame with an aspect ratio, so nothing shifts when it loads. An image that sets the layout after it loads is a fault.
- **Fit:** `object-fit: cover` (or `contain`) on every image in a sized frame; never stretched.
- **The hero image:** eager, `fetchpriority="high"`, never `loading="lazy"`; `sizes="100vw"` when it is full width, never a `vh` term (with one, a tablet and a 3x phone both download the largest file); a 4:5 phone source under 640px. Only the first-screen image is given priority, never every image.
- **Every other image:** `loading="lazy"`, `decoding="async"`, `width` and `height`, and `sizes` set to its shown width (`50vw` for a half). A photograph inside a nav menu or a tab panel drops `lazy`; neither holds more than it must, and carousels and sideways rows are never built.
- **Weights:** hero 400 KiB, any other image 250, all images 2,400. A file over its cap is left out of the `srcset`; the largest file goes to a full-bleed band only inside the 250 cap. A blurred 24px colour placeholder may sit behind a picture while it loads.
- **Never upscaled:** a picture shown larger than its pixels is soft. A 4:3 file shown taller than its frame is blown up.
- **Format:** WebP or AVIF at twice the display size; a good setting for stills is quality 84 at 1800 wide, with alpha quality 95 for a cut-out.
- **Visible from the first paint.** A photograph never sits in an element that starts at opacity 0, is clipped or moved for a scroll reveal, or develops under a mask on load. Look at 1440, 1024, 768 and 390 for any empty frame: a grey, blank or half-loaded frame is a fault.
- **A broken image falls back:** an avatar that fails to load shows initials (`onError`), and `object-fit: cover` holds any aspect ratio.
- **Stack notes.** In a Next.js project use its image component for every image, with `width` and `height` or `fill` in a positioned parent with `object-cover`, `priority` on the first-screen image only, and each remote host listed in `remotePatterns`, never a wildcard. Inside the product the kit's media component does all of this from the slot. These notes assume Tailwind 4.3 and Next.js 16.2; [Web stack](stack-web.md) holds the rest.

## Reading the imagery of a reference

From a reference take the kind and proportion of its imagery, never an image ([Reading references](reference-analysis.md)). A vocabulary for measuring it:

| Measure | Values |
|---|---|
| Imagery style | Photography, 3D render, isometric, flat illustration, gradient mesh, icon only, screenshot, mixed, none. Scored from file names (screenshot or dashboard; 3d or render; illust or mascot; photo, portrait or team; gradient, mesh or blob), from raster extensions over 200px (+0.15), from an SVG share over 60% (flat illustration +0.4) and from an icon share (under 40px) over 70%; mixed when the top two are within 0.2 |
| Dominant shape | Ultra-wide over 2.2, landscape over 1.4, square-ish over 0.85, portrait over 0.5, tall. Ratios snap to 1:1, 4:3, 3:4, 16:9, 9:16, 3:2, 2:3 and 21:9 within 0.15 |
| Image pattern | Avatar (circular, area 22,500 or less), hero (600 by 200 or more with `object-fit: cover`), thumbnail (area 40,000 or less, rounded or square), gallery (400 by 400 or more, square), general |
| Corner profile | Square, soft over 4, rounded over 20, full; a shape is circular at radius 50 or more, a pill at 20 or more, rounded above 0 |

## For product UI

- **App screens rarely need pictures.** Dashboards, settings and most app screens take none; their moments come from the product itself: a carefully drawn chart, well-set figures, real content, a status that feels alive. A physical thing the product handles (a payment card) is better built in code with real materials (a tone fade, a chip, a number) than pictured.
- **A picture in an app** only for an empty state, onboarding or a marketing moment, or when the user asks.
- **Icon variants are a state pair:** outline in toolbars, rows and inline; fill for selected or active. One icon set per surface, never mixed on one toolbar; if the set offers no stroke variants, keep its own stroke and show emphasis through size or colour.
- **Avatars:** an initials fallback on error, `object-fit: cover`.
- **Material weight encodes hierarchy** on platform chrome: darker, heavier materials separate structural regions (a sidebar); lighter ones draw attention to interactive elements. On native platforms a nav, a toolbar or a sheet is a translucent layer with content scrolling beneath it; that is the platform's convention and stays there ([Native](native.md)).
- Some native app styles (bold typography, cyberpunk, academia, a web3 look) carry an icon configuration of their own; it belongs to the native app, never to a web page.

## Checks

| id | What to verify | How to tell | Fix | Type |
|---|---|---|---|---|
| IMG-01 | Every picture comes from a slot or a project file | An `http` address, a stock or icon host, or a literal path the customer did not supply, in `src`, `srcset`, `url()` or content | Use the slot; otherwise apply the missing-picture ladder | machine |
| IMG-02 | No broken image | An image with no source, or `naturalWidth` 0 after load, at 390, 768 and 1440 | Fix the slot or remove the frame | machine |
| IMG-03 | No empty picture | A slot, or a gradient block of 300 by 200 or more, showing nothing but its ground | Fill by the ladder, or compose without the frame | machine |
| IMG-04 | No placeholder label | Visible text such as "your screenshot here", a ratio note, "sample", "illustrative" on or by a picture | Remove; carry it in the slot's note and the report | machine |
| IMG-05 | Not a wireframe | More than five unfilled slots on the page, four unfilled in one row, or more than four frames in any row | Set the set in type | machine |
| IMG-06 | Every picture carries a fact | Remove it in your head: the screen says the same | Cut it; set its fact large | judgement |
| IMG-07 | The kind leads with the right picture | The hero of a software page is not its interface; a place's hero is not a daylight photograph of the place; an effect or mood picture stands for the subject | Replace with the subject, or go type-led and list the missing picture | judgement |
| IMG-08 | Photograph share below the hero | Sum of photograph areas over page area at 1440, product captures excluded: over a third on tech kinds, over half on `product` and `service`, over 45% on a gallery of the customer's own work | Keep the strongest, set big; carry the rest in type, figures or a table | machine |
| IMG-09 | Rhythm | On a tech or words-led page, two photograph-led sections running; anywhere, the product whole in more than the hero and two sections; two sections built round one picture | Reorder, crop to details, or make one section type-led | judgement |
| IMG-10 | A place's length matches its pictures | Usable pictures under 8 with a page over three screens or 2,700px at 1440; 8 to 12 on a full page | Use the short or compact page | machine |
| IMG-11 | Size | A grid photograph under six columns or under 440px tall that is not one of a true set in equal frames; any photograph over 708px tall outside the hero; a hero visual under six columns or under 60% of the screen height; a product under 80% of its frame | Enlarge, run full-bleed, or cut | machine |
| IMG-12 | Ratio | A row with mixed ratios; a ratio outside 4:5, 4:3, 3:2 and 1:1 (on a place 3:2 is out too), captures and video aside; an image frame with no declared ratio | Recrop to the page's set | machine |
| IMG-13 | No upscaling | Rendered width times device pixel ratio above the file's pixel width; a full-bleed frame fed under 2400px on the long side | Supply a larger file or shrink the frame | machine |
| IMG-14 | One visual world, no repeats | Two grades or lights in one set; the same frame twice (a crop, mirror or smaller file counts); three near-identical frames | Regrade by choosing, not by filter; replace the repeat | judgement |
| IMG-15 | Photographs vetted | A readable name, sign or logo of another business; a face shown as staff or customer; another business's room; a landmark; a mood frame; the trade's stock shot | Crop it out or drop the frame | judgement |
| IMG-16 | No treatment on photographs | `filter`, `mix-blend-mode`, `mask-image` or an overlay canvas on a photograph with no treatment named in the direction; any of them on a Devault asset; CSS `invert` or `brightness` on a raster | Remove; if the direction names a treatment, apply it to every photograph | machine |
| IMG-17 | Words on pictures: where | Text over a picture outside the hero and one closing band; any on a `place` | Move the words to the ground under the picture | machine |
| IMG-18 | Words on pictures: contrast | Under 4.5:1 on the worst region of the pixels beneath the text, at 1440 or at the 390 crop; centred white type over a busy frame | Recrop, then a solid plate, then a scrim of 35 to 65% on the text's side, then off the picture | machine |
| IMG-19 | No text in an image | Letters, a button or a logo inside a raster | Live text on the page; a clean image | judgement |
| IMG-20 | Captions and credits | A visible caption, label or credit on or under a picture (unless it is evidence or the page is in `read` mode); a required credit missing; more than one credit line, or one over 110 characters | Remove; one footer line that opens the list | machine |
| IMG-21 | Alternative text | An image with no `alt`; a decorative layer with text; a meaningful image with `alt=""`; `alt` copied from a file name | Write it by the table | machine |
| IMG-22 | Real product, not a mock | A built interface where the product exists and can be captured; a diagram of a screen | Capture it in a telling state and frame it | judgement |
| IMG-23 | Captures | Not 2x at 1440 by 900 and 390 by 844; text illegible at the displayed size; personal data, an error state or a debug overlay on screen; retouched | Recapture; crop to the fragment that sells | judgement |
| IMG-24 | No drawn chrome | Three dots, an address pill, a title bar or a notch drawn in markup; more than one device or browser frame; a frame round a stand-in; a phone tilted with a drop shadow | Plain frame: the page's radius and the 1px inner outline at 10% black (white on dark) | machine |
| IMG-25 | Stand-in quality | Fewer than eight elements; "Item 1" data or identical rows; a figure a visitor could take as a claim; two stories in one visual; not declared as a placeholder; focusable fake controls | Rebuild as the one moment; declare it; `role="img"` and `inert` | judgement |
| IMG-26 | Effects by business kind | On `product`, `service` or `place` with no request in the brief: canvas, WebGL, a gradient that is not a tone fade, `backdrop-filter`, `filter`, `mix-blend-mode`, grain, a pattern ground, autoplay video, a custom cursor | Flat colour, photographs and type | machine |
| IMG-27 | One effect, in its place | More than one effect family; a canvas in a fixed layer, behind body text or page-long; the effect echoed in the close; a live effect beside a live hero ground; more than one pointer effect | Keep the one in the hero or the framed visual | judgement |
| IMG-28 | Canvas cost | Device pixel ratio above 2; not paused off screen; pixels read inside the loop; more than 12 steps a second on a glyph treatment; no still under reduced motion | Apply the performance rules | machine |
| IMG-29 | Gradients | Any `gradient(` that is not a tone fade within one hue; a two-stop linear gradient as decoration; gradient text, button, card or border; hue 270 to 330 with no brand colour; more than one gradient asset on a screen; a drawn light below variance 8 or with fewer than four or more than six stops | Remove, or place one asset with a job | machine |
| IMG-30 | Grounds | More than three ground colours; an inverse band under the hero or on a place; stripes or a grid overlay with no referent; a strip of effect behind nothing | Flat tokens | machine |
| IMG-31 | Texture | More than one artefact family; opacity over 0.08 page-wide or over 0.05 under body text; animated; over a photograph or interface; an overlay that takes pointer events or is exposed to assistive technology | One family, tokened, static | machine |
| IMG-32 | Glass and glow | `backdrop-filter` on more than one layer, on a card, or outside tech kinds; a translucent surface on another; a zero-offset coloured shadow (flag one with a blur of 16px or more), a radial halo, an orb; the same glow under every section | Opaque surfaces; elevation by lightness; one declared light | machine |
| IMG-33 | No decoration standing in for content | Blobs, orbs, sparkles, nebulae, robots, glowing brains, circuit lines; an icon tile, glass panel or many-vertex `clip-path` where an asset belongs | The product, or one concrete metaphor, or nothing | judgement |
| IMG-34 | Icons | An emoji or glyph as an icon; two libraries (a supplied mark in two places aside); mixed stroke weights; a size outside 16, 20, 24 or off the set's grid; a hard-coded fill; an icon in a coloured tile | One set, one stroke (1.5 or 2), `currentColor` | machine |
| IMG-35 | Icon layout and access | Icon boxes of differing width or gap (8 or 10px) in a list; an icon-only control with no accessible name; a decorative icon exposed; a directional icon unmirrored, or mirrored twice, under `dir="rtl"` | Fixed box and gap; label the control; one flip mechanism | machine |
| IMG-36 | Logos | A mark that was not supplied; recoloured, redrawn or tinted; more than six in a static row; mixed treatments; a row split unevenly (5 and 1); a height outside 28 to 48px (20 to 28 in a footer); a wordmark (wider than 1.8:1) in a square tile | Supplied files, or the name in text | judgement |
| IMG-37 | No drawn illustration | An inline SVG 120px or larger, with three or more curves or fills and no text, that is not a named chart, a diagram or the customer's logo; an illustration pack or mascot | A real picture in a slot, the product, or type at scale | machine |
| IMG-38 | No counting device | 24 or more identical marks standing for a quantity | Set the number | machine |
| IMG-39 | Diagrams | More than one a section or two a page; more than one, or a moving one, on `product` or `service`; any on a `place`; over 8 spokes or 12 nodes in a card | Cut, hold still, or make it a list | machine |
| IMG-40 | Video | Autoplay without `muted` and `playsinline`; no `poster`; over 2 MB for ten seconds; no pause control on motion past five seconds; a loop below motion 8 or shorter than 8 seconds; speech without captions; `lazy` on a first-screen video's poster | Fix the attributes and files; below motion 8, a still that opens the film | machine |
| IMG-41 | Hero image loading | The first-screen image lazy, or without `fetchpriority="high"`; `sizes` with a `vh` term; no 4:5 phone source (780 by 975, subject in the middle 342px) for a full-bleed photograph that carries words; priority on more than the first-screen image | Correct the attributes | machine |
| IMG-42 | Other images | Missing `width` and `height` or a ratio; missing `loading="lazy"` or `decoding="async"` below the first screen; missing `sizes`; no `object-fit` in a sized frame | Add them | machine |
| IMG-43 | Weight | Hero image over 400 KiB; another over 250; all images over 2,400 | Re-encode, drop the largest candidate from `srcset` | machine |
| IMG-44 | Visible from first paint | A photograph in an element that starts at opacity 0, clipped, masked or moved for a reveal; an empty, grey or half-loaded frame at 1440, 1024, 768 or 390 | Show it; reveal something else | machine |
| IMG-45 | Blending and cut-outs | A hard rectangle on a ground of another colour; a halo, filled hole or lost dark area in a cut-out on light or dark; a geometric mask round an organic subject; a plate under 1.5 times its displayed size | Match the ground, mask the edge, or supply a proper cut-out | judgement |
| IMG-46 | Hover on pictures | A zoom outside a linked card, above 1.03, or that grows the frame; tilt or rotation; an opacity change on a place | 1.03 over 500ms inside the frame's mask, or nothing | machine |
| IMG-47 | The page's own mark | No favicon and large application icon as linked image files; an invented mark | Ask for the logo; link the files | machine |
| IMG-48 | Provenance and the report | A raster with no recorded source; a stand-in, generated picture or missing picture not listed for the customer; provenance attributes or comments shipped in the page | Record it in the slot's data and the report | judgement |

## Other approaches

- **Stock and archive photographs.** House: none; pictures come from slots (the floor). Other approaches: a public archive of 755 Commons photographs credited in the footer; a vetted archive capped at one picture in three, with a live search for stand-ins; checking that stock addresses resolve. All are refused. Their vetting rules stand as the test for uploads, and licensed stock the customer uploads keeps the limits (details only, one in three).
- **Image generation.** House: never called; a generated picture is an upload. Other approaches: finding an image tool and offering to connect one, asking before spending; generating only with a key and only when asked; paid generation; generating comps and plates, or plates for surfaces that are missing. All are refused by the floor; their prompt craft survives as the written brief.
- **No picture supplied.** House: a Devault asset, then a coded stand-in, then type; never a grey box. Other approaches: an empty surface of the exact size; a slot that always shows an archive photograph; unlabelled stand-in photographs, or a game's name over a stand-in photograph; treating every blank as the author's to fill, with no section left out. All are refused; authoring survives for the interface data inside a declared stand-in.
- **How many pictures.** House: one thing to look at per section; a third on tech kinds, half on `product` and `service`, photograph-led on a place. Other approaches: a real picture leading every main section; a third everywhere (45% on gallery shapes) with never two photograph-led sections running, right on tech and words-led pages; one visual, usually only the hero, right at density 1 to 3.
- **Treatment.** House: none; one when the direction names it, never on a Devault asset. Other approaches: no treatment ever, on any page; a treatment declared by every direction and applied to the customer's own pictures too, right when the direction is one of those materials; a duotone that makes a generated picture belong, right on a tech page as its one effect.
- **Scrims.** House: a calm crop first, then a plate, then a tone fade of 35 to 65% on the text's side. Other approaches: no scrim, gradient, fade or blur on a photograph ever, and no words on a place's photographs, taken as the rule for `place` and the default for `product` and `service`; a scrim every time, 35 to 65% (40 to 70% for print directions); a scrim, or the worst region measured.
- **Captions.** House: none visible. Other approaches: none ever, not even on a render; facts from the brief beside the picture, right when the picture is evidence or in `read` mode.
- **Picture frames.** House: a 1px inner outline at 10% black (white on dark) and the preset's radius. Other approaches: an outline at 6 to 10% of ink; a place's photographs bare and square-cornered, right for the `square` preset, full-bleed pictures and cut-outs.
- **Ratios.** House: 4:5, 4:3, 3:2, 1:1, one per row. Other approaches: the same set without 3:2 on a place; ratios varied across the page with 16:9 and 21:9 added, right for a full-bleed band and for video.
- **Device and browser frames.** House: a plain frame; one kit frame a page around a real capture when the shape needs explaining; never drawn. Other approaches: a device frame allowed once with real content, a drawn browser bar still failing; an app's hero as a phone frame built in CSS; a window or device only where it helps. A phone tilted with a drop shadow is the lazy default whichever approach is taken.
- **Sample data in a stand-in.** House: real-shaped and unclaimable. Other approaches: values that read plainly as samples; plausible data with real-looking names, never "Item 1". The house holds both at once.
- **Capture or build.** House: capture whenever the product can be reached. Other approaches: a coded preview built under a scene by default, right when nothing runs; interface fragments pasted and rewritten for the customer, as long as a product section still shows the product's own subject.
- **Effects outside tech kinds.** House: none unless the brief asks. Other approaches: banned outright; print and craft directions carrying their own texture and light, right when the direction names that material; aurora and glass styles, only when the brief names them; gradients, patterns and noise layered for atmosphere, right in a deck ([Slides](slides.md)).
- **Gradients.** House: none drawn; tone fades only. Other approaches: flat grounds always, plus a grey gradient on the hero heading (only if the brief asks); a radial of four to six stops in one hue with grain, right on tech kinds at variance 8 to 10; tone shifts within one neutral only. Treating a gradient as a colour question (space, banding, text) applies whenever one exists.
- **Glass.** House: no glass cards; `backdrop-filter` on one floating layer over imagery, tech kinds only. Other approaches: navigation, toolbars and sheets built as translucent layers, right on native platforms and for that one layer; none anywhere, with a menu curtain as a flat 40% dim; glass only in overlays; blur only to show that a background is dismissed.
- **Glow, grain and texture opacity.** House: no glow or grain; one declared light on tech; one texture family at 0.08 or less, which holds in every direction (E5). Other approaches: a budget adding 0.15 on one plate and 0.12 for a low-frequency wash (base frequency 0.02 or lower), with two fixed blooms in atmospheric directions; grain at 4 to 10% inside the one effect, held to 0.08 here; a ground that always carries light, texture or material, with photographic plates preferred to flat vector, right in film ([Video](video.md)) and met on a page by real assets in slots.
- **Code treatments on an image.** House: none on photographs; one on a tech page's main visual when the direction names it. Other approaches: never dither, halftone or print a photograph (it looked broken and low-resolution at every width); glyphs, dots, dither or duotone over a generated picture.
- **Icon set and size.** House: the kit's set, 1.5 or 2 stroke, 16, 20 or 24. Other approaches: Lucide as the default; Phosphor with Heroicons as the fallback; Phosphor, Solar or Iconamoon with Material Icons and Material Symbols banned, in pages and in Figma; 16 or 18px; 32 as well; filled, duotone and gradient icon styles for banners. Outside the product the project's set wins; 18 and 32 are right where that set's grid has them.
- **Icon stroke.** House: one weight a page. Other approaches: the stroke set by the weight of the text beside it (1.5, 2, 2.5), right in product UI where one surface mixes weights; one stroke weight across a whole Figma file.
- **Icon titles.** House: by use. Another approach: a `<title>` in every icon, with decorative ones hidden from assistive technology.
- **Third-party marks.** House: supplied files only, in their own colours. Other approaches: a tool the page names shown by its real colour mark from a pinned set, with one-colour marks in logo rows and footers; one-colour marks fetched from a brand-icon address for the platforms a page names. Those sets are out; their sizing and treatment rules stand.
- **Illustration.** House: none drawn above icon size; geometry, diagrams and linework are first-class media, and the dimension figure is allowed. Another approach: styles built on art (claymorphism, illustration-led pages), right only when the customer supplies the art.
- **Video.** House: a loop at motion 8 or more on tech kinds, 8 seconds or longer. Other approaches: any page looping the customer's footage with a pause control; 6 to 12 seconds, tech only, a still elsewhere.
- **Hover on a photograph.** House: zoom 1.03 over 500ms inside a linked card. Other approaches: the same over 600ms; an image that scales or rotates on hover counted as a mark of generated design; the hovered element never moving at all. The mask keeps the frame still, which answers both.
- **Provenance on the page.** House: in the slot's data and the report. Other approaches: `data-source` and `data-subject` on every image; a stamp in the page; the prompt embedded in the file.
- **Hero resolution.** House: the larger figure is the target and the smaller the floor. Other approaches: 2400px on the long side; 2880 for 2x at 1440.

## Catalogues

| File | What it holds for imagery |
|---|---|
| [`styles.json`](../data/catalogues/styles.json) | The 79 visual styles: what defines each, when it fits, what it forbids (an effect, a texture, a kind of picture) and its dial ranges. Read a style's entry before allowing an effect, a texture or illustration under it |
| [`business-profiles.json`](../data/catalogues/business-profiles.json) | The 192 business profiles: for each kind of product, service or place, the visitor's job, palette, type, the imagery it leads with, section order, proof and cautions. Use it with [What the page shows, by business kind](#what-the-page-shows-by-business-kind) to decide what each slot should hold and what to ask the customer for |
