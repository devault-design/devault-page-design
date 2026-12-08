# Landing page

> Decides what a landing page is for, which sections it carries and in what order for each business kind and visitor job, what the first screen must show, how the page closes, and the rules that turn a visit into the one action. It also holds the catalogues of whole-page shapes: an anatomy for each of the ten visitor jobs, 21 whole-page shapes, a plan for each business kind, 34 landing patterns, a twelve-part order and four layouts. Read it at the planning step, before any section is built, and again at review. [Pricing page](page-pricing.md) and [Waitlist page](page-waitlist.md) carry only what differs from this module; [Other pages](page-other.md) covers every other page type. The recipe of each section is [Sections](sections.md); the grid, hero geometry and compositions are [Layout](layout.md); words are [Copy](copy.md); pictures are [Imagery](imagery.md); movement is [Motion](motion.md); the look itself is [Direction](direction.md).

## Contents

- [Essentials](#essentials)
- [What a landing page is for](#what-a-landing-page-is-for)
- [Kind and job](#kind-and-job)
- [The first screen](#the-first-screen)
- [Section order](#section-order)
- [Page shapes](#page-shapes)
- [What a section may contain](#what-a-section-may-contain)
- [Length, rhythm and pace](#length-rhythm-and-pace)
- [Conversion rules](#conversion-rules)
- [The close and the footer](#the-close-and-the-footer)
- [Motion on a landing page](#motion-on-a-landing-page)
- [Links and what ships with the page](#links-and-what-ships-with-the-page)
- [Mistakes by kind](#mistakes-by-kind)
- [Checks](#checks) · [Other approaches](#other-approaches) · [Catalogues](#catalogues)

## Essentials

1. **One offer, one audience, one primary action.** A landing page wins one intent; a homepage serves several. Whatever serves a second intent is cut or becomes an anchor.
2. **Name the business kind and the visitor's job before any section.** The kind (`software`, `gaming`, `hardware`, `product`, `service`, `place`) decides the pictures and the plan. The job (one of ten: buy, book, visit, attend, try, sign up, subscribe, join, hire, listen) decides where the action lives, the category's own sections and how the page ends.
3. **The first screen says what it is and for whom, in one sentence, with the one action in working form and the thing itself.** h1 of two to eight words on three lines at most, sub-line of 20 words at most, all visible at the browser folds (H1) inside `min-height: 100svh`.
4. **One filled button, with the same words in the nav, the hero and the close.** At most one quieter second action, only for a different job. Competing actions on the first screen split the click.
5. **The nav uses the verb of the business's own job** (Tickets, Book, Listen, Shop, Start free), and the hero puts the thing itself on show (the screen, the room, the cover, the dates).
6. **Order follows the argument, never hero, three features, a call to action, footer.** Each section buys one belief; the strongest real thing comes straight after the hero.
7. **Six to nine sections counting hero and footer** (five on a thin brief; a place three to six, set by its photographs). Height follows content, about one screen each and never over two. Never pad toward a length.
8. **No true material in the brief, no section.** Counts follow content: four real features are four items, one quotation is one, no testimonials is normal. Five full sections beat eight padded.
9. **Every section has something worth looking at.** A heading over a paragraph is unfinished: give it its picture, set it as a statement, or merge it into its neighbour when it stands under 360px.
10. **Proof is what the brief supplies, placed beside the claim it proves.** Quotations word for word with name and role, figures with their source, six logos at most in a static row. With none, the section is left out and listed as missing.
11. **Steps only for a process the visitor actually goes through; a row of figures only for numbers stated outright in the brief.** Used by reflex, the pair is the mark of a generated page.
12. **The product shown whole appears in the hero and two more sections at most.** Its use, its parts, the people with it or a diagram carry the rest, and no view appears twice.
13. **Neighbouring sections never share a composition, a card layout appears twice at most, and a calm section follows at most two visual ones.**
14. **Objections get a section.** An FAQ of four to eight questions, moved earlier when the offer is high-friction. A risk reducer (trial, no card, cancel any time, guarantee) sits in one line under the action, only when the brief gives it.
15. **The page ends on what the visitor came to do:** the action once more in the hero's words, joined to the footer. An email field closes only a page whose job is a list (subscribe, join, attend, listen, visit), or when asked.
16. **Motion is 9 by default, in GSAP:** the hero enters once, one moment has its own section, one reveal family reaches three sections at most, one chapter pins, and wheel and trackpad scroll smoothly.
17. **Every link lands somewhere real.** Nav words and buttons go to an `id` on the page and the action goes to where it is done. No bare `#`, no invented route.
18. **On a phone the order holds and the action is on the first screen.** Splits stack text, then picture.
19. **Write the plan before building:** kind, job and action, then one line per section (type, its one idea, its picture, its composition).
20. **Two pages for two briefs must look like two sites,** not one template in two colours. Draw each open choice away from the account's last three pages.

## What a landing page is for

- A landing page exists to win a single intent, so it has **one offer, one audience and one primary action.** A homepage serves several intents, and a landing page that tries to is a weak homepage. Asked for a "homepage" for a business with one main job, build the landing page for that job and give the other intents a nav anchor or a section, never a second primary action.
- The page type is `landing` and the visitor mode is `persuade` unless the brief says otherwise. In `experience` mode (a portfolio, a showpiece) the work itself leads from the first screen and the action may wait until after it.
- Settle these on the fact sheet before the outline. Take each from the brief, assume the rest in one stated line, and ask at most two questions ([Process](process.md)).

| Settle | Why the page needs it |
|---|---|
| The one action (start a trial, book, buy, join, download) and what counts as done | It is the page's only filled button and its close |
| The offer: exactly what the visitor gets | The h1 and the sub-line are made of it |
| Who it is for and the problem they have | Chooses the visitor's job and the first section after the hero |
| The top three objections | They become the FAQ and decide how early it sits |
| Where visitors come from and what they already know | Message match, and whether the problem needs stating at all |
| Proof and assets in hand: screens, photographs, film, quotations, figures, logos | Decides which sections can exist and which shape fits |
| Terms that lower risk: trial, free plan, no card, cancellation, refund, guarantee | Only supplied terms may be printed |
| Voice | [Copy](copy.md) |

- **Message match.** When visitors arrive from an advertisement or an email, the h1 repeats that headline's promise and the first screen keeps its visual tone. A visitor who does not recognise the page they clicked through to leaves.
- **Indexing.** An evergreen offer whose promise matches what people search for is indexed, with its FAQ written as plain questions and answers so that answer engines can quote it. An ad-only campaign page or a time-bound offer is not: `noindex`, or a path that is not indexed. The title, description and the rest of the head are [Performance](performance.md).

## Kind and job

Two readings of the brief decide the page before any look does. The kind says what the business is; the job says what the visitor came to do. Write both on the first line of the plan. They are part of the direction and never ship in the page as attributes, meta tags or comments: the design record stays out of the page.

### Business kind

| Kind | The brief is | The page leads with |
|---|---|---|
| `software` | An app, SaaS, an AI product, a developer tool, a fintech or banking app, a studio selling its own software | The product's own interface at true size |
| `gaming` | A game, or a studio launching one | The game's name and its world as key art |
| `hardware` | A technical device: a drone, a robot arm, a keyboard | Photographs of the device, in use and close up |
| `product` | Any other physical product or brand: a chair, a bicycle, coffee sold online | Photographs of the product, two or more a screen |
| `service` | People are hired: a clinic, a law firm, an agency, a creative studio, a trade | Photographs of the work, the people and the rooms |
| `place` | People come to it: a café, bar, bakery, restaurant, guesthouse, small hotel, shop, bookshop, florist, bike shop, gym, local studio | Photographs of the place, 12 to 20 on a full page |

- **The door decides.** A maker that also welcomes visitors or runs classes (a bakery that sells online, a ceramics studio) counts as a `place`, and what it sells online becomes the goods section; it is a `product` only when nobody comes to the door. A creative agency stays a `service`.
- **Tech kinds** are `software`, `gaming` and `hardware`. Only they may carry an effect family, a dark page or a loop, each under its own condition ([Imagery](imagery.md), [Colour](color.md), [Motion](motion.md)). `product`, `service` and `place` are photographs, flat colour, type, the hero's entrance, one moment and the hover layer.

### The visitor's job

Anatomy is what a page is built around. It comes from the visitor's job, as read off the homepages of about fifty real independent sites. The look dresses the anatomy and the shape orders it; neither replaces it. The run of text beside a picture, a row of figures, three steps and an email band is how software pages look, and it fits almost nothing else.

| Job | The business | Where the action lives | The category's own sections | The page ends on |
|---|---|---|---|---|
| subscribe | A newsletter, a waitlist, a podcast | In the hero, which it often becomes: the name, a line, the email field. For a podcast, the newest episode with its play control below | The latest issue or a sample, set the way it arrives; who writes it; past issues as a dated index; a reader count only when given, set like a circulation figure | Another field below the archive, or the archive itself. No other job may close on an email field |
| book | A clinic, a class, a restaurant, a studio | A booking picker (date, time, party size) that both the nav and the hero open, or buttons for the next free slots; offered again next to the menu or the classes, never only at the bottom | The food or the room as a photograph with little or no heading; the menu (priced rows, or a lunch and dinner switch); classes as a timetable; directions; opening hours and address as a section of their own | The booking again with the hours and address. A fine room may need only a photograph, the menu and the booking |
| visit | A shop, a gallery, a venue | The address and today's opening hours, shown in the hero or the nav; a tickets or donate button only when the brief has one | The current show leads as the main picture; coming shows follow as dated rows, switchable between this week and next; for a shop, its shelves (a grid or rail of its own goods); how to get there | Visitor information with the address, or the mailing list for the next show |
| attend | An event, a festival, a race, a conference | A tickets link in the nav from the first screen, with the date and the venue as the headline | Speakers or the line-up (names set large, as an index or a dense grid); the programme by day as a schedule; ticket tiers and prices; the venue and how to travel; questions. Figures only when given | Tickets once more, the questions, or a list to hear about next year. Between editions the page comes down to the list, the date and the place |
| buy | A small shop, a physical product | The product, priced and with its options, frequently as the hero; the buy action after the sections that earn it | The whole range, priced, in tiles or a rail; close views of the product being used; the making of it; delivery terms and the guarantee stated plainly; reviews if the brief has any | The offer again, new arrivals, or the guarantee. An email field goes in the footer, not the close |
| try | An app, a game, a desktop tool | Store or download buttons just under the heading, one for each platform the brief names | Key art, the trailer or the main screen taken from the product; features as named moments shown in screens rather than icon tiles; a before-and-after view wherever the product transforms something; the platforms | The download once more next to a final screen. Games stay short: five or six blocks make a full page |
| sign up | Software, an API, a developer tool | Start free in the nav and the hero, its terms in one line below; for a developer tool the install command can be the action | The product at work, captured or built; its capabilities as named moments; the integration or a code sample; plans with their period switch; questions | A short band repeating the hero's action, or the code sample. Never a newsletter sign-up |
| hire | A studio, a freelancer, an architect | A plain contact route (an email address, a phone number, "Talk to us"), in the nav and again after the work; no form required | The work is the page: projects as a list or index (client, name, place, year) with pictures, one opened up as a case study; a short list of what the studio does; where it is | Contact details, for each office when there are several |
| join | A club, a community, a membership | Join, or "your first visit", in the hero | A session shown as it really is; times and places in a list or a schedule; membership options as priced rows; what to expect on a first visit; people only in the brief's own pictures | A field to sign up, the first visit, or the membership options |
| listen | A band, a podcast, a film or a publication | The current issue or new release with its buttons to listen, watch or order, side by side | The record, film or issue (its cover, and its tracks or contents as an index); tour dates as rows, each with its ticket link; back catalogue as covers in a rail or grid; videos | Dates, more of the catalogue, or the mailing list. With no release the act itself leads (the players, a plain account of the sound, where it plays) and the close is the enquiry. An artist's page can be very short |

For every job:

- **The nav's action is the word this job uses** (Shop, Book, Tickets, Start free, Listen), never a generic verb.
- **The thing itself is the hero's picture:** the screen, the room, the dates, the cover.
- **Proof comes in the category's own form** (a press line under a menu, the next dates of a tour, a circulation figure under a masthead), never a generic band of numbers.
- **The action sits where the job puts it:** in the hero, in the nav, beside the content that earns it (the booking beside the menu, Add beside each product, the plan buttons in the pricing table), and at the close. Between hero and close it appears only as that content's own control, never as a floating copy of the hero button.
- **Page types follow jobs.** `waitlist` is the subscribe job ([Waitlist page](page-waitlist.md)). `pricing` serves sign up with plans, and buy, join and attend with prices in rows ([Pricing page](page-pricing.md)).

The anatomy test at review: does the job's action sit where real sites in this category put it; are the category's own sections present (the record, the issues, the line-up, the menu); and would this exact run of sections work under another business's name? If it would, the page does not yet have an anatomy.

## The first screen

### What it must show

- **What it is and for whom,** in the brief's own nouns: the h1, two to eight words, 20ch, three lines at most ([Copy](copy.md)).
- **One sentence** of 20 words or fewer that says how, or adds the one specific.
- **The one action in working form:** the control the category's visitors came to use (an airline's route-and-dates search, a clinic's open appointment times, a shop's Add to cart, the email field of a list). A decorative link pointing at the action somewhere else does not count. On a single page with no back end, working form means the real field, button or link, and a form with no endpoint says that nothing was sent ([Components](components.md)).
- **The thing itself:** the product at work, the place, the work. It demonstrates something only this business can show; it is never a colour field or a mood.
- **A proof signal only when supplied:** one row docked under the hero's content (customer logos that may be shown, six at most, a rating line the brief gives, or three facts), 96px tall at most, still, and only on `software` and `product`. `service` and `place` dock nothing.

The first screen is a thesis, not a header. Show the mechanism at once, at the size it has in life, and do not trap the idea in a stock hero or a card. The memory test: picture a visitor who leaves after this screen; an hour on, what can they describe? When the honest answer is only a mood, the page has not committed. Prove, do not claim: show the subject doing its job with specifics a competitor could not paste in. Sample data inside a product stand-in is design material, written at full fidelity and declared as a placeholder; claims are never invented.

Conversion lives inside the page's own form: a hook that works in a single line, a primary action you can see, and a reading order that is easy to follow. A bold direction that hides the offer or the action has not finished its job.

### Rules for every hero

- Exactly the first screen: `min-height: 100svh` with the fixed nav over its top, never `vh` or `dvh`. Headline, sub-line, action and the visual's point are visible at the browser folds: 1512 by 800, 1440 by 760 and 1280 by 680, and 390 by 664 where the visual need only begin (H1); the visual is sized by the height as well as the width ([Layout](layout.md#the-frame)).
- One h1, first in the content, never smaller than a section heading. One plain claim, never a slogan.
- An optional notice line 16px above the h1 only when it carries a fact with a number (changed hours, a delivery cut-off): one line at 14px in the body face at 4.5:1, never a bar above the nav and never a label.
- At most two buttons (one on a place), above the fold at every width; never three button styles.
- The picture ends inside the hero: behind the words as a layer, beside them, or above or below them only when the whole hero still ends on the first screen. Never a first screen that ends on a visual sliced by the fold; a large picture may bleed on purpose.
- No caption under the picture, no second float card, no words over the busy part of a picture.
- On a phone the text comes first; a photograph may sit above it only when the whole hero still fits the screen. Buttons stack at a single width unless both fit side by side.
- At most one motion of its own, which rests under reduced motion and on a phone.
- Hero kinds allowed: a still photograph run full-bleed; the whole product standing on a stage; a frame set in from the edges; a statement with the work after it. On tech kinds only, at `motion` 8 to 10 as the direction's effect family (E1) or when asked: a film, framed or behind the text (shown as its poster first, then muted and inline with a pause control), or a 3D hero (a poster first, replaced by the canvas once it is ready). On other kinds a film is a still that plays on a click.
- Never a carousel or cross-fade cycling through screens or products, a gate before entry, a loading screen, or an entrance that keeps the words hidden.

### By kind

| Kind | The first screen shows | Never |
|---|---|---|
| `software` | Its own interface, whole and at true size, showing what the product actually works on (a diff in red and green with its Accept action, for a code-review tool) in a single plain frame; the action with its terms on one line beneath; for a developer tool the action can be the install command | A generic dashboard; little fragments centred on coloured panels as the product's only view; stock photos of people at screens; a render of an object where the product should be |
| `gaming` | The game named in the h1 with its genre ("…, a co-op survival game": 40 characters at most beside the art, 32 over a photograph), or the supplied wordmark over an h1 naming the genre; a launch line with the date or status the brief gives; the world as full-bleed key art or the trailer's poster | A hero in which the game is never named; an abstract effect, a pattern or a bare statement standing in for key art; interface fragments, dashboards or widgets; a drawn object; an invented date (with none, the status: "Coming to PC") |
| `hardware` | The device in its photographs or the customer's CAD render, whole and large | A split hero holding only an order form; a drawn SVG; a render the brief did not ask for |
| `product` | The product whole and large: 80 to 100% of its frame's width, or standing on the page ground across 8 or more of the 12 columns (the full column at 390). A photograph may run edge to edge down to the fold | The product mid-size in a grey rounded panel on a grey ground; a composition that cannot show it at 80% of the content width |
| `service` | A photograph of the work, the people at work or the room, with what the firm does and for whom; the booking or contact as the action | Product interface the firm does not run; stock handshakes |
| `place` | One still photograph of the place across the full width under the nav, with nothing on it; below it the h1 (the kind of place and where), a sub-line with today's hours, and the one action | Words, a scrim, a gradient, a fade or a box on the photograph; a mood shot, scenery, a cut-out or a hazy file; the visit details squeezed into the first screen |

**With no picture supplied** the order in [Imagery](imagery.md) applies: a fitting Devault asset, then a coded product stand-in with real-shaped data (software only, declared), then a type-led composition; never a grey box or a wash. A game with no art gets no abstract effect in place of its world, and a product with no photographs gets no drawing and no unrequested render. Each keeps a named slot for the missing picture, listed in the report with the shots to take, and until the slot is filled the composition leads with type: the game's name set large with its launch line, the product's claim and its facts. The page stays the full product page, never a shortened one. Photographs of a similar thing are never fetched to fill such a hero, and nothing abstract or drawn stands in for the product or the world.

### First-screen compositions

Eleven heroes serve as first-screen compositions, chosen by kind and by the material the brief really has (a photograph, an interface, film, an object, a setting). Their measurements at 1440 and 390 are in [Layout](layout.md#hero-types-by-kind-and-material), beside the eight [hero postures](layout.md#hero-postures) (Centred split, Wide split, Short band, Low headline, Narrow column, Full bleed, Action first, Content first) and the posture that suits each job. The Action first posture (the action is the visual) and the Content first posture (the list is the visual) are the ones the job table above points to.

| Composition | What it is | Its one motion | Fits |
|---|---|---|---|
| Split | Text beside one picture that is top-aligned with the h1, with one opaque float card on the picture's lower left; text then picture on a phone | The float card's status dot (tech) | `software`, `service`; only when the picture is the strongest thing |
| Photograph | A full-bleed photograph with the words on its calm, dark side and four facts at the foot; on a phone the photograph is cut to the top with the words below it | None | `product`, `service`, a game with a picture of its setting |
| Product stage | A head row (h1 on the left, sub-line and buttons on the right), then the product itself, big, with nothing on it: a photograph edge to edge down to the fold, or a cut-out on the page ground ending 24px above it, its widest view 80% or more of the width | None; a render is a still unless the brief asks for a live one | `product`, `hardware`, a game naming itself |
| Headline as picture | The headline is the picture (156px on three lines; 56px on four at 390), with one or two photographs set into the line as pills | The pills open once as the page loads (tech kinds); elsewhere still | `variance` 8 to 10, and a display face with a weight or width axis |
| Collage | Text beside a lit frame that holds the product window, cut by the frame's bottom, with one result card; the window alone on a phone | One card loop (tech) | `software` |
| Live word | An oversized h1 (144px on two lines; 54px on three at 390) whose last word is live and underlined, with four facts | The live word changes for two rounds, then rests (tech) | Only without a strong photograph |
| Film | A cinema frame holding the poster, the h1 in white on a calm part of it, a play control at its foot | Plays on a click | `gaming` or `product` with supplied film |
| Statement | One calm sentence (56px on two lines; 34px on three at 390) on the page ground, with the sub-line, the buttons and four facts | None | Only without a strong photograph |
| Changing collage | A narrow h1 (52px) beside a collage of three to five pieces whose sets change every 2.8s, and one large button | The set change (tech; still elsewhere) | A product with several outputs to show |
| Centred stack | A notice pill, a centred h1 (72px), the sub-line and two buttons over a lit frame holding the product window, which fades over its last 18% | The window's own story (tech) | `software`; the only composition centred on the page axis |
| The place hero | One photograph with nothing on it and the words on the ground below (next heading) | Enters once on load | Every `place` |

How to choose:

- By kind and material first. A `product` takes only the Product stage, Photograph or Film; with a cut-out, or a render the brief asked for, always the Product stage. A game never takes an interface composition. Live word and Statement are for a brief with no strong photograph. A place takes the place hero.
- Then by draw among what fits, away from the compositions of the account's last three pages ([Direction](direction.md)). Not by preference, and not the Split by default.
- The sizes above are measured values; set them on the house scale: the nearest step, 128px at most at 1440 and 36 to 48px on a phone ([Typography](typography.md)). "Four facts" are facts the brief gives, in plain text. A notice pill appears only when it is true and supplied. A loop or a timed change needs `motion` 8 to 10 (so the default allows one, on a tech kind); below that the hero is still. The hero is never the pinned chapter.
- From a template or a reference take the hero's structure only: never its nav, its other sections, its footer or its credit line, and every word and picture becomes the customer's.

### The place hero

Every place page opens the same way: one still, full-bleed photograph of the place under the nav with nothing on it, and the words on the ground below. It enters once on load, and no moment plays in the hero itself.

| Width | Layout (measured values) |
|---|---|
| 1440 | Photograph 480px tall (y 72 to 552), its subject within the central 640px; a 40px gap. Underneath, on columns 1 to 6, the h1 set at 48/53, no more than 40 characters or three lines; from column 7, the sub-line set at 20/30 (what kind of place, where, and today's hours; two lines and 80 characters at most) with one filled 48px button 24px beneath it. The row finishes around y 760 and never below 836 |
| 1440, a shop or bookshop | Can use a letterbox photograph within the column instead: 1200 by 504, 24px below the nav |
| 640 to 1023 | Photograph 56vw tall at most, the words stacked under it, the hero ending 24px above the fold |
| 390 | Photograph 390 by 292 at least (a phone crop, subject centred), growing to 390 by 488 at most so that the screen finishes on the button rather than on blank space; 24px gap; h1 at 32/37, three lines at most; sub-line 18/28; one button 342 by 48; the stack ends 24px above the fold |

- On the house scale the h1 is 60px at 1440 and 36px at 390 (the low end of the h1 range: on a place the photograph is the display element), and the lines fall to two.
- The photograph is real, of this very place, taken in daylight: the room seen from the door, the counter and its coffee machine, loaves on the shelves, the shopfront with people in it, the workshop, the best room or the house itself. A florist never opens without flowers. A remote guesthouse or lodge whose brief names its region may lead with that region's landscape, because a remote place is sold by where it stands.
- The visit block is the second section, never inside the first.
- With no photograph at all the hero is a statement on the brand's ground: the h1, the sub-line and an inverted button.

### The customer's named assets

If the brief mentions key art, a trailer, in-engine screenshots, CAD renders, a motion video or an exploded model the customer holds, each one gets a designed slot at the file's final ratio that reads as finished now: a real `<video>` with a poster and a play control only when there is something to play, a strip of three to five frames for screenshots, a frame for the render. The slot is named for the customer's file in the content data and listed in the report with what belongs in it. Never an empty, grey or broken frame, and never a line on the page saying that a file is missing. The slot recipes are in [Sections](sections.md#client-asset-slots).

## Section order

### Where the order comes from

1. **The brief.** An outline the brief gives is the outline.
2. **The visitor's job,** which fixes where the action lives, the category's own sections and the ending (the table above).
3. **Devault's pattern statistics** for this page type and industry: which sections real pages carry, where and in what order. A figure is kept only with 30 or more pages behind it; below that it falls back to the page type alone.
4. **The fallback by kind** below, when the first three leave the order open.
5. **Generic tables last:** the landing patterns and the twelve-part order below, and the business profiles ([Catalogues](#catalogues)), each named as a default when used.

Wherever the order comes from, three rules hold:

- **Each section buys one belief,** and the page runs as a story: what it does, then seeing it, then the proof, then room to explore.
- **Lead with the strongest real thing after the hero,** and put each fact where it does work.
- **Never hero, three features, a call to action and a footer.** That sequence is the template, whatever dresses it.

### Fallback order by kind

Section names are the house's section types; the words in brackets say what the section holds. Square brackets mark optional parts, which exist only when the brief has their material. No page takes every part: choose six to nine. The recipes are in [Sections](sections.md), with the forms each type takes ([house types and their forms](sections.md#house-types-and-their-forms)).

| Kind | Order |
|---|---|
| `software` | `nav` · `hero` · [`logos` docked in the hero] · `showcase` (the product whole: its list beside the open item in one window, as section 2 or 3) · two or three of `features`, `bento` (always, D4), `how_it_works` in different layouts (a two-by-two, the bento, text beside a picture, a click-through tour, a chapter, steps) · [`integrations` as one diagram card; a grid only for nine or more tools the brief lists] · [`testimonials` with a quotation the brief gives, or `logos` of customers it names; with neither, the calm section is the pricing or the FAQ] · [`pricing` with three or two plans, or `comparison`] · `faq` · `cta` and `footer` |
| `gaming` | `nav` · `hero` (the game, named) · [`showcase` (the trailer frame)] · `showcase` (the world: one or two full-bleed sections) · `bento` (what you do: four to six unequal tiles, one verb each, each with its capture, D4) · [`custom` (a diagram card showing one of the game's systems, such as its stores, saves or matchmaking)] · `pricing` (platforms and editions, with prices from) · [`testimonials` (press lines or a quotation the brief gives)] · [`faq`] · `cta` and `footer` with the main action (Add to wishlist, Pre-order) |
| `hardware` | The `software` order when the device is one product (`hero`, the device whole, `features`, `how_it_works`, proof, `pricing`, `faq`, close); the `product` order when it is a range with specifications. Either way the product-page rules below apply, with the tech allowances: one effect, a diagram that moves, the device's own app where it has one |
| `product` | `nav` · `hero` · `showcase` (the range or line-up, within the first three sections) · two or three `features` (one benefit each, each in its own composition), one of them the `bento` (the product's parts and details, D4) · `custom` (specifications as rows) or `comparison` (between models) · `testimonials` (a review or press line the brief gives) · [`contact` (a map for a showroom)] · [`faq`, five questions at most] · `cta` and `footer`, the footer carrying the newsletter |
| `service` | `nav` · `hero` · `features` (the services: one line each, with a price from when the brief gives one; a list that reveals a photograph per service when each has its own) · `showcase` (the work: three to six project photographs, or a pair per case) · `bento` (what the service covers, D4) · `how_it_works` · `team` · `testimonials` (a quotation the brief gives) · [`pricing` (two fixed prices, or a price list in rows)] · [`faq`] · `contact` (the booking form with the address) · `footer` |
| `place` | `nav` · `hero` · `contact` (the visit: always second) · `pricing` or `showcase` (the offer: menu, prices, rooms or goods; a second offer may follow) · `showcase` (the place) · `bento` (its parts: rooms, dishes, details, D4) · [`contact` (orders or booking when taken, last before the footer, in place of the close)] · `footer` |

Notes that travel with the orders:

- **Pictures.** `software`: the customer's screens as live HTML, else a coded stand-in rewritten to its names and showing the product's own subject; diagram cards for how things connect; supplied icons for the tools it works with. `product`: each main section shows the world the product lives in, with two or three photographs to a screen (or a grid of four to eight cut-outs on one backdrop). `service`: the work, the rooms and the team working, with one or two photographs to a screen, with real icons only for tools the studio really uses. `product` and `service` take one still diagram at most, flat grounds and one brand band, and a canvas only for a product render the brief asks for.
- **Prices.** Plan cards and a billing switch are for software. A `product` gives "from" prices, on its cards or in a table, and never uses a plan table or a monthly switch; and only prices the brief gives (with none, no price is shown; "Price on request" only when the brief says prices are quoted that way). [Pricing page](page-pricing.md) has the rest.
- **Tabs** only on `software`, and click only.
- **Platforms on a game.** Store and platform marks only as supplied files; otherwise the platform is named in type, never drawn.

### A product page

The bar is a hardware maker's product page that shows the thing large and never repeats itself. Seven rules, for photographs, cut-outs and requested renders alike, `hardware` included; the full form is in [Sections](sections.md#product-and-hardware).

1. **Big.** In the hero, and in one other section or more, the product takes up most of its frame (long side at 80 to 100% of the frame's width, or cropped to run off an edge), or stands straight on the section's ground across 8 or more of the 12 columns at 1440 and the whole column at 390. Never medium-sized inside a rounded grey panel on a grey ground.
2. **Shown whole in no more than three sections, each with its own picture.** A view recoloured, mirrored or saved smaller is still that view.
3. **Each headline promise has its picture.** A family bike appears with its child seat and straps; "carries four crates" appears with four crates. A promise without a picture either gets one or goes.
4. **Each picture section in its own composition, on one contrasting ground.** Text beside one big picture happens once and never straight after a full-bleed picture; no structure of heading, panel and picture appears twice; one section stands on a contrasting ground and holds the strongest view.
5. **The colour choice changes the picture,** and every colour offered is shown at least once on the page.
6. **No fact twice.** Three figures that sell (load, range, price) never repeat the specification rows below them. One fact, one place, one wording.
7. **Buttons answer hover and press,** and a feature card that leads somewhere is a linked card ([Interaction](interaction.md)).

### A place page

Photographs lead a place page, and the number of usable ones the customer supplied sets its length, whatever the trade. Where a section's general recipe and the place rules differ, the place rules win. Its palette comes from the place itself (a logo, a painted shopfront, a label on its bags, given in the brief) before any palette made for the trade ([Colour](color.md)).

| Page | Photographs | Length | Order |
|---|---|---|---|
| Full | 12 to 20, two or three to a screen | No more than six sections | Hero, visit, the offer (a second may follow, such as a roaster's beans after the menu), the place, orders or booking when the business takes them (the last section before the footer, its cards or form standing in for the close), footer. Past six, the place goes before the booking does |
| Compact | 8 to 12 | Four or five sections | Hero, visit, the offer, [the place], footer |
| Short | Under 8 | Three sections, 2,700px at most at 1440 (four and 3,600px when there is no photograph and a statement section carries the moment) | Hero, one section holding the visit and the offer, footer |

- The three names mean only these lengths. The nav is not counted; the close and footer count as one; at 8 good photographs a short page grows to compact, at 12 to full.
- **Photographs per section,** none repeated: the hero 1; the visit 1 (or none when it has a map); rooms 2 to 6; the menu or prices 1; goods 4; the place 3 in a row, 1 next to a story, or a wall of them; orders 2 or 3, or a booking 1; the close 1.
- **The visit is always the second section:** the address with its map link, the week's opening hours with today picked out, one or two rows of practical facts (where a florist delivers, when a guesthouse's guests arrive and leave, how long a bike shop takes over a repair, "By appointment" for a studio), and a photograph of the shopfront or of the room as seen from the door. Hours, address and directions are never only in the footer. A map only when the brief gives the street.
- **The offer is text, whole, with prices visible:** menu rows, room prices, goods with their price. Never an image, a PDF, tabs or an accordion. List text is 16px at least; a description is marked by the muted colour, never a smaller size.
- **Variety without effects.** No two sections are built round a single picture: the visit keeps its even split and one photograph, while the offer and the place each use a different composition of several photographs. One display-type moment a page: the address set large under the visit heading and linked to the map (with no street in the brief, the district alone, never an invented street), or the name set wide at the close. One main action to a screen: a transaction (Order a cake, Book a room) is the button in the nav and in the hero, comes back only at the booking or the close, and "Get directions" appears once. The compositions and the rest of the place rules are in [Sections](sections.md#place).
- **On a phone** the action stays in the nav bar. When the direction names it, a place may instead carry one bar at the foot of the screen (the order or the booking as one full-width button; with neither, Get directions and Call), which stays off the first screen until the hero's button has scrolled away ([Components](components.md#what-else-may-float)).
- **The short page.** Its single section is open type set straight on the page ground, never in a card or box: the offer as ruled, priced text in groups, then the visit in three columns (the address; the hours with today picked out; access, plus a phone number only if the brief gives one). A maker's story is a single paragraph opening the visit block, never a section by itself. With one or two good photographs, the hero takes the best and the other joins the groups in the section's row; with none, the hero is a statement on the brand's ground and the section is deliberately picture-free. The nav has three or four words, one for each group.

Order by trade, each starting hero then visit, four to six sections in all:

| Trade | After the hero and the visit |
|---|---|
| Café | The menu in text with its photographs; the place (a composition, or a story row); beans or other goods only if it sells them |
| Bakery | What comes out of the oven (goods with prices); orders (a card for each kind); how it is made (a strip or a trio, no more than one screen). With several shops, a ruled list giving each one's street |
| Guesthouse, small hotel | When the brief names the region, the hero is its landscape; the visit becomes the location (how to get there; the address set large suits it); the rooms; the house (shared rooms and breakfast, with one full-bleed picture of the land around it and no labels); booking. Check-in and check-out times beside the rooms and in the footer |
| Shop, bookshop | New arrivals (goods with Add); categories as a plain list of words; one story row; a footer with every shop's address and hours, and the newsletter. A nav of four to six category words |
| Bike shop | The visit with the workshop (how long a repair usually takes); the workshop's prices in ruled rows, with "Book a service"; new arrivals (cut-outs on white with name and price); the brands as a plain list of words; the story |
| Florist | A notice line giving the delivery area, the cut-off and the price; delivery and visit together as the second section; bouquets (four 4:5 tiles, each priced from); weddings and events (three photographs of installations it really made, and what to send: the date, the venue, the guest count and the budget); workshops as ruled rows |

### The twelve-part argument

This order is the most complete generic argument for a software offer. The house treats its twelve parts as jobs the page must do, never as twelve sections.

| Part | What it asks for | House section | House reading |
|---|---|---|---|
| 1 to 5, above the fold | Headline (outcome plus audience); sub-headline (how, with a specific); primary action (a verb plus what they get); one proof signal (logo strip, figure or short testimonial); hero visual (product screenshot or video, or a strong illustration) | `hero`, with `logos` docked | The proof signal only if supplied; no drawn illustration above icon size |
| 6 | Problem to solution, one section | `problem` | Second on the page only when the visitor does not yet know the problem; a visitor who knows it sees the product instead |
| 7 | Benefits, three to five, each an outcome | `features` | Counts follow content; never three equal cards |
| 8 | How it works, three steps | `how_it_works` | Only a process the visitor really goes through |
| 9 | Social proof: testimonials or a case study | `testimonials` | Supplied only, and beside the claim it supports |
| 10 | FAQ, six to twelve questions | `faq` | Four to eight |
| 11 | Risk reversal: trial, cancel any time, guarantee | One line in `cta` or `pricing` | Supplied only |
| 12 | Final action, identical to the top | `cta` | The same words, once |
| Also | A tagline in large type, two lines at least, as its own section mid-page (after the hero or after the benefits) | `custom` | One candidate for the signature moment, not a requirement |

### The software deck

A B2B software page in a Mixed tiles, Figure first, Product walkthrough or One statement shape can be built from a deck of cards. Each card has a role rather than a position. Base cards are what any page can show honestly without inventing a thing; material cards exist only when the customer has handed over the material.

| Base card | Role | House section |
|---|---|---|
| Spec sheet | The product in the figures it ships with: limits, formats, versions, regions | `custom`, as a table or rows |
| Worked example | The product doing one real task on the customer's own material: a command with its output, a capture with its caption | `showcase` |
| Changelog | The latest three or four entries with their real dates, as proof the product is alive | `custom`, as rows |
| Comparison anatomy | The product set against today's way of doing the job, row by row, without scores | `comparison` |
| Pricing table | The real price across two or three tiers; "Contact sales" on every tier tells buyers they are not trusted with the number | `pricing` |
| FAQ | Real objections answered the way a person would: "Yes, both providers work as soon as you connect them" beats "integrates with leading providers" | `faq` |
| CTA strip | The ask, made once, with one button | `cta` |
| Footer | The close | `footer` |

| Material card | What it needs | If it is missing |
|---|---|---|
| Hero visual | A real capture | The product built as a declared stand-in, or a typographic hero; never a fake interface presented as the product |
| Logo row | Marks of the customer's own customers, with permission to show them | No card: no made-up marks and no "Trusted by" line |
| Three features | Three named capabilities, each with a capture or figure | Fold them into the worked example or the spec sheet |
| Testimonials | Quotations supplied word for word with the name, role and company given | No card: no names that merely sound real, no paraphrase |

**Every deal departs twice from the deck.** First, drop one base card or more and name it (most often the CTA strip, but the house keeps a close by default, so another card goes first; the footer is never dropped). Second, either promote a second base card to the hero (a spec sheet in that place says "the figures are the pitch"; a worked example says "see it work"), or swap one neighbouring pair for a stated reason (pricing ahead of the example says "the price is the pitch"). Record both moves in the plan. Keep at least five cards: under five it is a landing strip, not a landing page.

The deck is not a template. The shape decides how each card looks: a Mixed tiles page interleaves the spec sheet and the example in the grid, a Figure first page runs them top to bottom under the figure, a One statement page lets the statement carry the claim and the example the proof. It does not apply outside software: a bakery needs no tier comparison.

### What may vary by kind

The plan is fixed per kind, and the parts a template would freeze are dealt instead: how the nav is arranged, the footer, the close, the rhythm of grounds and the look of the buttons. The lists below are what suits each kind; draw among them rather than taking the first ([Direction](direction.md)).

| Kind | Nav | Footer | Close | Rhythm | Buttons |
|---|---|---|---|---|---|
| `software` | mega, cards, centre | dark, statement, columns | type, word | dark band, surface pair, space | solid, pill, tonal, arrow |
| `gaming` | mega, centre, cards | dark, statement | word, type | dark band, media band, space | solid, pill, block |
| `product`, `hardware` | cards, split, mega | columns, dark | photo, type, word | dark band or brand band: one contrasting ground | arrow, solid, block, pill |
| `service` | mega, split, centre | visit, dark, columns | type, photo | surface pair, dark band, space | solid, tonal, block, arrow |
| `place` | split, cards | visit, columns | photo, while a photograph is left to show | surface pair, space, colour band | block, solid, arrow |

- **Nav.** Centre puts the anchors in the middle; split puts them left with the name in the middle. Mega (link columns and one picture card in a panel) and cards (three or four picture cards in a panel) are for sites with more destinations than one page has: on a single page the nav is one line of three to five anchors and the action ([Sections](sections.md)).
- **Footer.** Columns (a quiet directory), dark (set on the inverse ground), statement (on a lit ground, tech only) or visit (address and hours leading, for a place, or for a service people visit).
- **Close.** Type (a heading, a line and one big button), photo (a head row, then a photograph not used earlier), word (heading and button, then the name set wide across the page).
- **Rhythm.** Dark band (one inverse section at the middle of the page or later, holding the strongest visual), media band (one full-width photograph section mid-page, never on a place), surface pair (one band of the quiet second ground over one or two sections), space (one ground, parted by space only), brand band (one section in the brand's own colour, in the second half of a product page), colour band (a place's close on the brand colour as a flat fill). Never a rhythm of hairlines. In house terms these are the three grounds of [Colour](color.md): `background`, `muted` and one inverse or brand band, never directly under the hero.
- **Buttons.** One look a page. A pill needs the `round` radius preset.
- **With no photograph to show,** a part that needs one is drawn again from the same list without it: a picture nav becomes split or centre, a photo close becomes a heading with its button, a media band becomes space, a place's hero becomes the statement on the brand's ground.
- A small abstract mark beside the name (an initial, an arc, a ring, a stack, dots) is never dealt: the house uses the supplied logo, or the name in type.

### Worked orders

Worked plans, one per kind and one for a product without photographs, with sample names removed. They show the rules meeting real material; none is a template.

| Brief | Order |
|---|---|
| Software: invoicing for small agencies; no customers named | `hero` (an open invoice, one payment notice over its edge) · `showcase` (the invoice list beside the open invoice's thread) · `features` as a two-by-two (payments matched, reminder rules, a diagram of one invoice split to three ledgers, a client's question) · `custom` (a statement, the page's one moment) · `features` (text beside real receipts) · `features` as a click-through tour on the inverse band · `integrations` (one diagram card beside its text) · `pricing` (three plans) · `faq` · `cta` and `footer`. No logo row and no quotation, because the brief names no customers. As dealt that is ten sections; the house count is six to nine (L5, LND-05), so the rule that a short block merges into the section above applies: the one diagram card of `integrations` becomes the last element of the click-through tour, and the page ships nine |
| Product: oak standing desks built to order | `hero` (the desk in a real room) · `showcase` (the cut-out with three facts: load, height range, delivery time) · `showcase` (three sizes with prices from) · `features` (the oak top: a photograph of the grain) · `showcase` (one photograph band: where it is built) · `features` (the handset: a photograph, since a product never shows an interface it does not have) · `custom` (specification rows beside a photograph of the frame) · `testimonials` (one supplied review, merged into the section above) · `faq` (four questions) · `cta` and `footer` |
| Product with no photographs: a desk lamp | The same plan with every picture a named slot: the lamp whole in the hero; the dial close up with three facts; the pool of light on a desk; three steps for how it is used; specification rows; an order card with the finishes as named swatches, delivery and price; `faq`; `footer`. The lamp whole twice, never in every section. Nothing on the page says a picture is missing; the report lists the shots to take |
| Gaming: a co-op sailing game with a trailer | `hero` (the trailer's poster in a cinema frame, playing on a click; the name and genre; players and launch season; the wishlist action) · `showcase` (two in-engine shots as a pair, one grade) · `custom` (a statement, the one moment) · `features` (three open cards, one verb each with its shot) · `showcase` (key art full-bleed as the media band, its heading on the calm sky) · `pricing` (platforms and editions, prices from) · `faq` · `cta` and `footer`. No interface fragment, dashboard or widget anywhere. With no art files the order holds, every picture is a named slot (the trailer's poster, the world, three frames for what you do), the hero is led by the game's name, and the one effect, if any, stands in a section of its own, never over a picture |
| Place: a pottery studio and shop with fourteen photographs of its own | The place hero (the workshop in the morning light; what classes and where; when; "Book a class") · `contact` (street and district set large with a map link; the week's hours; the step-free entrance; the shopfront) · `pricing` (classes and their prices as two open groups next to a tall and a small photograph) · `showcase` (the place, as an offset trio) · `contact` (the booking form next to a photograph of the class room) · `footer` (address first) |
| Service: a dental clinic | `hero` (a treatment room at 4:5) · `features` (six treatments priced from, next to a photograph of reception) · `how_it_works` (booking online, the check-up, the treatment plan, each with a photograph) · `team` (the four dentists named in the brief) · `pricing` (two fixed prices) · `faq` (merged with one supplied quotation from a patient) · `contact` (the booking form with the address and hours) · `footer` |

## Page shapes

A shape is a whole-page form: where headings sit, how the body is composed, how sections part, how the action speaks, how images are treated and what moves. Three catalogues describe shapes. They rank below the brief, the job and the evidence, and they are a vocabulary, not a menu: design the page the brief asks for, then name the shape it took. Reaching into a catalogue first and building what comes back is how twenty-one shapes collapse into the same three.

### Twenty-one whole-page shapes

Name the shape the page landed on; never build outward from the list.

| # | Shape | The page is | Use for | Avoid for |
|---|---|---|---|---|
| 01 | Mixed tiles | Blocks of mixed sizes in an irregular grid, each holding a feature, figure, picture or quotation the brief supplied | Lots of small things to show: a feature page, a SaaS landing, several equally good ways in | A message that is a single idea (take One statement or Figure first) |
| 02 | Long read | A memo, letter or journal entry: running prose with headings inside it and no marketing structure | Case studies, posts by a founder, mission pages, products sold by an argument ("tell a story" rather than "list features") | Transactional pages with one decisive action, which prose buries in its sentences |
| 03 | One statement | One statement or one visual filling the first screen; beneath it the page turns into something else (a list, a grid, prose) | A brand or a person that is the message: portfolios of designers and directors, independent products with one declarative voice | Products whose value has to land in seconds: here the visitor must scroll first |
| 04 | Figure first | A figure from the brief as the hero, with a line saying what it means; everything after backs it up or qualifies it | "Our proof is in the numbers": enterprise and B2B, fundraising, climate and impact | A brief without a number. Each figure is the customer's, with unit and source; a made-up big number is worse than none |
| 05 | Product walkthrough | A guided tour of the app in use: real captures make up the content, with short captions instead of marketing copy | SaaS, developer tools, editor extensions, anywhere seeing it work is what sells it | Conceptual or service-led offers: it needs an interface to show |
| 06 | Questions answered | Questions in bold with quick answers, reading like a frank interview with the product | Close to pricing, for products that meet doubt, for regulated or educational fields | Nothing stated. As the main page, its hero asks the first question; otherwise it sits with a shape that opens the page |
| 07 | Beliefs first | Large, argumentative type saying what to believe before what to buy | Announcements of a new position, mission-led independent products, a studio's beliefs page; its single action is to turn up, sign or join | Checkout, pricing, a product tour |
| 08 | Picture per screen | One very large picture to a screen, with text as small annotation: look first, read second | Fashion, hospitality, photographers' portfolios, lifestyle shops, any brand whose product is a feeling | A subject with nothing to photograph |
| 09 | Quote first | A supplied quotation and its attribution as the hero: the headline is in someone else's voice | B2B with strong customer voices, an agency's case studies, fundraising, wherever "people like me use it" opens the door | Any brief lacking a quotation given word for word with name, role and company: then the shape cannot ship, and no quotation is ever written or paraphrased |
| 10 | Set in type | A large serif display, asymmetric spans, hairline rules, an action set in type, plenty of white space | Only briefs about writing, publishing or type (a press, a journal, a type foundry, a specimen sheet), or when the user names it | Everything else. An editorial look does not qualify on its own: it is the most copied look in the field, and a vague brief that ends up here has not been read. Nor product pages that need a demonstration |
| 11 | Even range | An even grid of variations of a single thing (typefaces, palettes, products), as a visual index of stock | Foundries, palette tools, font shops, colour systems, small capsule collections | Narrative brands: it treats every item as equal |
| 12 | First-person note | A note in the first person, opening with a greeting, that reads as if the founder wrote it | Personal brands, announcements from independent founders, pages about a sabbatical or a change of direction, appeals for donations | Transactional commerce: it is intimate where the visitor wants it functional |
| 13 | Link hub | A list of links with no hero picture and no story: navigation is the design | Documentation hubs, knowledge bases, archive front pages, entry points to design systems, link pages with real substance; a personal site that offers its owner's time | A hard sell such as a launch or a checkout |
| 14 | Numbered stages | Numbered stages telling how the product is used over time, a section for each phase | Products with explicit workflows: project management, pipelines from design to development, writing tools | Tools that do their work in one moment: it needs a real sequence |
| 15 | Paired proof | A diptych: each major block splits the screen, text on one side and proof on the other; the proof stays on its side and rows vary in weight | SaaS feature pages, developer tools that pair an explanation with code, anything where every claim wants something to show for it | Narrative or photographic brands: a split halves attention |
| 16 | Pinned tour | A pinned left pane holding the heading while the right pane scrolls through related captures, paced like a film | Premium products, complex feature stories, anywhere the pace of the scroll should be controlled | Audiences mostly on phones without a strong fallback: pinned, synchronised scrolling is rough on small screens |
| 17 | Typeface showcase | The typeface itself is the design | Type foundries, design systems whose own face sets them apart, font product pages | A brand using a face anyone can buy |
| 18 | Work grid | Project cards that can be filtered | Design studios, agencies, photographers, creative businesses whose work is the pitch | Products: it is a shape for service businesses |
| 19 | One big map | One large spatial diagram organising the page: a flowchart, a floor plan, a network graph, a system map | System overviews, maps of an ecosystem, process diagrams, organisation charts | Standing in for a story: some stories should not be read as space |
| 20 | Browse hub | Several ways in to discover things (featured, newest, by category, by people): the value is in browsing, not in a statement | Community platforms, content marketplaces, asset stores, front pages of curated catalogues | Single-product pages: it needs several things to surface |
| 21 | Live components | Blocks of preview and code as the content, each showing a thing and how to copy it | Design systems, component libraries, snippet sites, framework documentation | Marketing pages: it is a utility, not a pitch |

What each shape fixes; the house reading of these values follows the table.

| Shape | Heading and body | Dividers and action | Image and motion |
|---|---|---|---|
| Mixed tiles | A display head above the grid's first row, the grid beginning inside or just below a one-screen hero, never after a tall empty band. Six to nine blocks with spans mixed between 1×1, 1×2, 2×1 and 2×2, image tracks `minmax(0, 1fr)` | One gap and no rules. An outlined button in the hero; a link with a verb inside tiles | Cropped close inside the blocks, never full-bleed. No reveal, or a single fade as the grid arrives. A block with a figure or quotation exists only when it was supplied |
| Long read | Headings rise out of the paragraphs as short bold phrases. A single column, line height 1.65 or more, a measure of 60 to 65ch | Empty space, at most one centred ornament. The action is a link with a verb inside a paragraph, and it is the first screen's only action | Inline pictures sized to the measure, never full-bleed. No reveal |
| One statement | Display type fills the first screen at `clamp(4rem, 10vw, 9rem)`, running to the container's edges; a capitalised head that may wrap keeps a line height of at least 1.0. Under the first screen, a list of work or a single block: the hero does not carry on | A heavy rule or an abrupt change of ground. One action beneath the statement and its sentence, either a small link in type or one button | Nothing in the first screen, or a single full-bleed photograph as its ground. The first screen holds still; further down, content may slide in from the side |
| Figure first | A numeral at graphic scale in tabular figures, paired with a worded headline: the figure is the largest thing and never the hero's only words (for example "Four seconds. From the alert to the slow request."). Each section rests on a supporting figure or chart | Hairlines between figure blocks. An outlined button with a verb under the qualifying line ("Read the report") | Charts; product photographs only in slots the customer asked for. The hero figure may count up from 0, allowed only because it is real, with the final value in the markup |
| Product walkthrough | Plain working headings at section size. A run of capture blocks, each a `figure` whose `figcaption` gives a fact, with one annotation on the capture | The figures themselves divide the page. The hero's single action, then a bar at the foot repeating it after the third capture, worded as a verb ("Start a project") | The real capture with no frame and no browser or device chrome; until it arrives, the product built in a slot. One type unmask on the first caption; captures appear at once |
| Questions answered | Every section is a short, direct question ending in "?", answered in one or two short paragraphs beneath | A hairline between pairs, or a change of ground. A link with a verb inside an answer ("Read the policy"), and one outlined action at the foot | Sparse: one diagram at most for a long answer. Nothing on load; a disclosure opens by animating `grid-template-rows` from `0fr` to `1fr` |
| Beliefs first | Capitalised display, level or tilted by -2 to -4 degrees, in one weight and one colour throughout: emphasis comes from where the lines break, never from a coloured or italic word. A line height of 1.0 or more where it can wrap. Short paragraphs, each a single assertion, big enough to read from across a room | Changes of ground or the theme's own rules, never cards. One solid block button beside or below the declaration on the first screen, and again at the foot as the final word | None when the cause is an idea; for a physical cause (repair, housing, a river) photographs, one to a screen at most. One sideways sweep on the first claim below the first screen |
| Picture per screen | Small: the headline and its sentence on a plate of page ground at the picture's foot, plus a caption giving a fact near one corner; never centred display type. Full-bleed photograph bands alternating with sections in the theme's material (the menu as rows, the hours as a table, a statement) | The edges of the pictures, no rules. A link with a verb on the plate beneath the sentence | Full-bleed, edge to edge, supplied by the customer; photographs cover up to about 45% below the hero and never lead two sections in a row. No movement in space |
| Quote first | The quotation in italic display (the whole heading in italic, never one word), its attribution beneath in the body face on one quiet line. Then further supplied quotations, case studies or a quiet list of features | A quotation-mark glyph or a short rule between quotations. A link with a verb under the attribution ("Read the case study") | The real person's photograph or the company's mark next to the attribution, or nothing. Nothing moves in the first screen; quotations further down may stagger in |
| Set in type | A large serif phrase on its own; any real ordinal comes from an ordered list, never typed next to the heading. A narrow margin column (captions, dates, side notes) next to a wide content column | Hairline rules. A link with a verb and no box, fill or arrow ("Open your studio") | None, or a single photograph of the face printed on something real (a spread from a book, a sign, a poster). A fade-up stagger on first load |
| Even range | A single line at display scale over the grid, never pushing the first row past the first screen. Cards of one size, three to five to a row, each a variant of the main product, image tracks `minmax(0, 1fr)` | Hairlines between rows. Each card links to its detail, and there is no page-wide action: the first card's link is the first screen's action | A specimen thumbnail or swatch on each card when supplied; otherwise each card set in type (name, one fact, price, a colour swatch). Never empty frames. No reveal |
| First-person note | The greeting in italic display ("Dear reader,") at 1.5 to 2 times body size, the whole line in one style. Prose in a single narrow column of 50ch, as though typed | Paragraph spacing alone, with the odd `* * *`. No button: a sign-off link with a verb at the foot ("Join the list") carries the action, and on the first screen the one action is the link in the opening paragraph | A scanned signature, one quiet inline photograph, or nothing. No reveal. The footer is a letter's close |
| Link hub | A short head at hero size that names the index ("Everything published here, newest first") with one line, the index itself starting on the first screen. A vertical list of links in categories, with a filter row or a disclosure over it, and by default no sidebar | Hairlines between rows, or bands of ground. The links serve as the buttons | None, or a single photograph of the collection itself, with a small mark next to each entry. No reveal |
| Numbered stages | The stage number sits inside the heading or comes from an ordered list, never as a label beside it. Every stage is a short explanation plus one object at full size: a capture 360px or taller when screens are supplied, otherwise a figure or rows from the brief. Change the object from stage to stage: three stages showing the same kind of object read as three features | A rule between stages. The hero's single action, coming back once at the foot ("Start at stage one") | A real capture for each stage, often annotated; with one screen or none, never a slot for every stage. One sideways sweep on the first stage, or one pinned chapter |
| Paired proof | A heading across half the screen, the other half a capture or a supplied quotation. Rows of text and proof that vary in weight rather than side: one lead row gives the proof the bigger share, the rest split evenly, with one column gap throughout | A clear gutter between the halves, no rules. An outlined button beneath the text half | On the proof side of every row, a real capture or the product built in a slot. The two halves of the hero fade in once, 60 to 100ms apart, and the rows beneath simply appear |
| Pinned tour | The heading stays in the pinned pane while the content changes. Two columns: the left one pinned, the right one running through three to six captures a section | Bands per section; the pane re-anchors for each section under a pinned nav. The button lives in the pinned pane and appears once the section's last capture is reached; with scripts off it is just there | Real captures, or the product built in slots; never a sequence of empty frames. No fades: the pinned scroll is the motion, one scroll pattern a page. Below 60rem the pane turns into a heading over its captures, stacked in the flow |
| Typeface showcase | The typeface set at several sizes to show its range: display, body, italic, the languages it covers, its OpenType features | A `figcaption` under every specimen. One outlined action on the first screen ("Buy the family"), coming back at the foot | None: the type is the imagery. One type unmask on the first specimen as it renders |
| Work grid | A short line over the grid, no display type. A responsive grid of project cards of one size or slightly varied, image tracks `minmax(0, 1fr)` | A filter row over the grid, no rules inside it. Each card links on ("View the case study") and there is no page-wide action | A thumbnail of the customer's work on each card; until it arrives, the projects set in type with one slot at most. Cards fade when the filter changes |
| One big map | A heading at section size that orients the reader, above or next to the map. Then the map, with its nodes, edges and a legend | None: the diagram is a single composition. Links inside the nodes; the page's one action sits with the orienting phrase on the first screen, never below the map | An SVG drawn from real places or a real system, with hover states, either labelled or hidden from assistive technology behind a text legend that carries every fact. Nodes ink in one at a time as the map enters, five at most, once. Below 60rem the map scrolls sideways in its own wrapper or folds into an ordered list of its nodes |
| Browse hub | A line of positioning, no display type. Several rails or grids, each cutting the content a different way | Every rail opens with its own `h2`, never a band of labels; a hairline or a change of ground between rails. A link with a verb at the end of each rail ("See all templates"), and seldom a page-wide action | Thumbnails throughout, all of them the platform's real content. No reveal |
| Live components | Every category is headed by a real `h2` in the display face and in sentence case ("Buttons", "Forms", "Cards"), not a band of labels. A preview followed by its code, block after block, often with a row of tabs for frameworks (the row scrolls sideways under 60rem) | A change of ground for each category, hairlines between examples. A "Copy" button on every code block that changes its label to "Copied", never a toast | The previews are the imagery; at most one photograph band of the real setting. No reveal |

The house reading of these values:

- **Display size.** `clamp(4rem, 10vw, 9rem)` is a poster scale; the house caps display at 128px and allows it only for a type-led hero or at `variance` 8 to 10 ([Typography](typography.md)).
- **Capitals and italics** (Beliefs first, First-person note, Quote first) apply when the direction names that shape: capitals need a display face made for them, and italic belongs to quotations and salutations. The Beliefs first rule of "never a coloured or italic word" holds with one exception (T5): a theme whose signature is an accented word uses it once, in the hero, when the direction names it.
- **Sticky and pinned elements** (Pinned tour, a pinned chapter in Numbered stages, the bottom bar of Product walkthrough) need `motion` 8 to 10, so they are open at the default 9 with one pinned chapter a page, and are off under reduced motion, on touch and below 768px; two-pane shapes stack under 60rem (960px), the safer line for them. The bottom bar is replaced by the fixed nav's button ([Scroll and 3D](scroll-3d.md)).
- **A count-up** (Figure first) runs once on a supplied figure at `motion` 6 and up.
- **Photographs' share.** The 45% in Picture per screen is that shape's allowance; elsewhere photographs fill a third of the page below the hero at most on tech kinds and half on `product` and `service`.
- **Captions** (Picture per screen, Product walkthrough, Typeface showcase) are facts from the brief and are right when the picture is evidence; by default a picture carries alternative text and no visible caption.
- **Splits.** A one-composition shape (Paired proof, Pinned tour, Even range) is the exception to "a split appears twice at most": neighbours change ratio instead. The proof keeps one side; the house allows no mirror.
- **A sideways-scrolling map** is allowed inside its own box; the ordered list is the better phone form.
- **Bento** on every new page (D4): once, never beside another card grid, carrying the features or the product's parts, with Devault's ASCII piece or gradient in a tile.

### Choosing a shape

1. **Read the material.** A shape built on screens or figures needs them, real or as slots the customer asked for. With neither, pick a shape that carries type and facts.
2. **Look in the brief for words that point to a shape:** "a personal note", "many small features", "tell a story", "a list of links", "data heavy".
3. **Exclude the shapes of the account's last three pages.**
4. **Match the brief to a shape** from the first table and the domain table below. Most briefs match two to four; take the one most distant from the recent ones, and check that the result would not be mistaken for the page a neighbouring brief would get.
5. **Say the choice once,** in the plan.

When nothing fits, describe the page as a fingerprint and give it a short name ("a season page").

| The brief is about | Trio to choose from |
|---|---|
| Listening: a podcast, audio, music | Quote first · Picture per screen · First-person note |
| Selling things: a shop, a product, merchandise, commerce | Picture per screen · Mixed tiles · Even range |
| Developer material: documentation, a CLI, an SDK, an API, a library, open source | Long read · Product walkthrough · Live components |
| A B2B tool, a platform, infrastructure, observability | Figure first · Mixed tiles · Product walkthrough |
| A studio or agency: case studies, a portfolio | Link hub · Work grid · Paired proof |
| One person: a one-pager, an about page, a CV | First-person note · Link hub · Long read |
| Food and drink: a restaurant, café, bar, menu | Even range · Picture per screen · Long read |
| Fashion, clothing, beauty, a lookbook | One statement · Picture per screen (with real photographs) · Even range |
| Money: fintech, banking, payments, trading | Product walkthrough · Figure first · Long read |
| A cause: a manifesto, a campaign, advocacy | Figure first · Beliefs first · Quote first |
| Words and type: editorial, a foundry, a magazine | Typeface showcase · Set in type · Long read |
| A product launch, SaaS marketing | Product walkthrough · Figure first · Mixed tiles |
| An event: a conference, speakers | Picture per screen · One statement · Beliefs first |
| Nothing to go on | Beliefs first · Mixed tiles · Long read |

- The three in a trio come from different families (grid-led, document-led, poster-led, product-led), never near-twins.
- Developer documentation and developer marketing are different briefs: a walkthrough wants the Product walkthrough shape, the landing wants Mixed tiles with a Figure first opening. So are a one-pager and a case-study portfolio. What the page is for decides.
- A loose tone word ("clean", "modern") is interpreted through the kind of business and written down as an inference; it is never turned into a question.

### The fingerprint

A shape is one choice on each of six axes, written like `Hanging | Asymmetric spans | Hairline | Outlined | Margin-aligned | None`.

| Axis | Options |
|---|---|
| Heading placement | In the left margin, beside the body · hanging in air above it · centred display · resting at the base with content above · overlapping a photograph or a block of colour · pinned or sticky · numbered by structure (a real ordered list, or a single numeral at graphic scale) · inline with the body |
| Body composition | One column · two unequal columns (a wide body and a narrow margin for captions) · several justified, hyphenated columns · marginalia · three equal columns (reference density) · full-bleed with the margin reset (a 65ch body that pull quotes and pictures break out of) · asymmetric spans on the grid (ratios such as 2-1-3) |
| Divider language | Hairline (0.5 to 1px, inset or edge to edge) · an ornament · empty space · a block of colour (the change of ground is the edge) · a double rule |
| Button voice | Solid (one filled primary) · outlined · a plain link · an oversized solid · type alone (a word in a weight, with no box) · the form itself as the action |
| Image treatment | Full-bleed · tightly cropped to the grid · inline with the text · margin-aligned · none |
| Reveal | Fade-up stagger, once · horizontal sweep · type unmask (a clip opening over text) · number tick, on real figures only · typewriter, in a terminal only with the caret inside a typed command · none |

- **Coherence.** The six choices come from one world: a justified newspaper body wants a typographic action, not an oversized solid button.
- **No repeats.** A new page shares no more than three of the six axes with any of the account's last three pages. A "none" on image or reveal that the material forces is not a shared choice.
- **One divider language a page,** its weight and placement changing from seam to seam. The identical rule at the identical gap at each seam is the template.
- **The one placement that reads as a mistake:** a narrow centred heading over full-width, left-flush content. A label beside a heading is an eyebrow, whatever its geometry.
- **Two pages for two different briefs must look like different sites,** not colour swaps of one template.

### Four layouts

Pick one and say why.

| Layout | Use when | House form |
|---|---|---|
| A. Classic hero plus sections | The product is understandable from a hero screenshot. The most common | The fallback order by kind |
| B. Long-form story | The page must educate and overcome scepticism | The same sections with the `problem` second and the FAQ earlier; or the Long read shape |
| C. Minimal conversion page | High-intent traffic (an email to known users), or a short offer such as a download or a waitlist | Two to four sections: [Waitlist page](page-waitlist.md) |
| D. Comparison page | People are searching for alternatives ("X vs Y", "best for"); it usually sits alongside pages made for search | [Other pages](page-other.md), comparison |

### Thirty-four landing patterns

Thirty-four common landing patterns, each with its section order, where the primary action sits, and notes on conversion and accessibility. It is a generic table and the last authority: take the outline and the notes on honesty and accessibility. The colour strategies and effects often attached to such patterns are defaults that break house rules (a colour per tier or per step, neon accents, glow, pulse, parallax on more than two decorative layers or on text, carousels) and are left behind.

| Pattern | Outline in house sections | The action sits | Fits | House reading |
|---|---|---|---|---|
| Hero, features, close | `hero` · `features` (the value) · `features` (three to five) · `cta` · `footer` | Hero and close | A product understood from one screen | This is the stock sequence: use it only with a shape or a signature that changes it; features never as three equal cards |
| Hero, testimonials, close | `hero` · `problem` · `features` (the solution) · `testimonials` · `cta` | Hero, and after the proof | Supplied customer voices are the strongest material | A concise set of supplied testimonials with photograph, name and role, static, never a carousel |
| Product demo and features | `hero` · `showcase` (film or product, centred) · `features` (one per section) · [`comparison`] · `cta` | Beside the demonstration, and the close | Software whose value shows in use | A demonstration only where it explains better than a still: captions, a transcript, visible play and pause, a non-video fallback, no autoplay under reduced motion |
| Minimal single column | `hero` · `features` (three bullets at most) · `cta` · `footer` | One large centred button | High-intent traffic, a short offer | Large type, much white space, no nav clutter, phone first; the centred stack is right with no visual or at `variance` 1 to 3 |
| Three-step funnel | `hero` · `problem` (step 1) · `features` (step 2, the solution) · `how_it_works` (step 3, the action) · `cta` | A small action per step, the main one last | An offer that must be walked through | One action in the same words; show only what each step needs; steps only for a real process; no colour per step |
| Comparison table and action | `hero` · `problem` · `comparison` · [`pricing`] · `cta` | In the table's right column, and below it | Visitors choosing between named alternatives | [Other pages](page-other.md) |
| Something free for an email | `hero` (the benefit) · `showcase` (a preview of the thing) · `contact` (the form) | The form's own button | Giving something in return for an email | Ask only for what delivery needs; preview its value; show submission progress |
| Pricing page | `hero` · `pricing` · `comparison` · `faq` · `cta` | In each plan, and the nav | A pricing page | [Pricing page](page-pricing.md) |
| Film-first hero | `hero` (film as ground) · `features` · `features` (benefits) · `cta` | Over the film, and the close | Tech kinds with supplied film, `motion` 8 to 10 | Film only where it shows value better than a still; captions; a visible pause; a poster under reduced motion that keeps the message and the action; text contrast measured on the frames |
| Story told on scroll | `hero` (the hook) · `problem` (chapter 1) · `custom` (chapter 2, the journey) · `features` (chapter 3, the solution) · `cta` | After each chapter, and at the end | A narrative product at `motion` 8 to 10 | The story must read without scroll effects: reading order complete in the DOM, no parallax or scrubbing under reduced motion, simpler on a phone ([Scroll and 3D](scroll-3d.md)) |
| Personalised landing | `hero` (personalised) · `features` · `testimonials` · `cta` | Placed by visitor segment | Products with consented analytics | Needs a back end: outside a single static page. The page for a new visitor is the page |
| Waitlist or coming soon | `hero` · `showcase` (a teaser) · `newsletter` (the form) · `stats` (the count) | The email form on the first screen | A launch | [Waitlist page](page-waitlist.md) |
| Comparison-led | `hero` (the problem) · `comparison` · `features` (a deep dive) · `cta` | After the table, and the close | As above | [Other pages](page-other.md) |
| Price-led | `hero` (the value) · `pricing` (three plans) · `comparison` · `faq` · `cta` | In each plan, the nav and the close | Price is the pitch | [Pricing page](page-pricing.md) |
| App store style | `hero` (the app on its device) · `showcase` (screens) · `features` · `testimonials` (reviews) · `cta` (store buttons) | Store buttons throughout, one per platform | The try job on phones | Real screens; only current, verified ratings; screens as a static row or a rail the visitor moves, never rotating by itself |
| Help or documentation front page | `hero` (search) · `custom` (categories) · `faq` · `contact` | The search field, and contact for what stays unanswered | A help or documentation front page | [Other pages](page-other.md) |
| Immersive experience | `hero` (a full-screen interactive piece) · `showcase` (a guided tour) · `features` · `cta` | After the interaction, with a way to skip | `experience` mode on a tech kind at `motion` 8 to 10 | Skip, keyboard, reduced-motion and non-3D paths; a phone fallback is essential |
| Event or conference | `hero` (date and place) · `team` (speakers) · `custom` (the agenda) · `logos` (sponsors) · `cta` (register) | Register in the nav, after the speakers and at the close | The attend job | The deadline written as text; a countdown only for a supplied date; early-bird terms only as supplied |
| Reviews and ratings | `hero` (the product with its rating) · `stats` (the breakdown) · `testimonials` (reviews) · `cta` (buy) | After the summary, and beside the reviews | A product with supplied, verified reviews | No review, rating or badge is invented |
| Community or forum | `hero` · `custom` (topics) · `team` (members) · `cta` (join) | Join in the hero, and after the members | The join job | Member and activity counts only when current, verified and dated; "live" only with a real-time source; moving feeds can be paused |
| Before and after | `hero` (the problem state) · `problem` (before and after, compared) · `how_it_works` · `cta` | After the comparison, and the close | A product that changes something visible | Arrow buttons and keyboard steps so that dragging is never required; real results with specific figures |
| Marketplace or directory | `hero` (search) · `custom` (categories) · `showcase` (featured listings) · `custom` (trust and safety) · `cta` (list yours) | The search field | A two-sided platform | Search needs a back end; featured listings as a grid or a rail, not a rotating carousel |
| Newsletter, content first | `hero` (the value and the form) · `blog_teasers` (recent issues) · `stats` (the subscriber count) · `team` (the author) | The form in the hero | The subscribe job | Only the fields required; a link to a sample issue; a count only when current, verified and dated |
| Webinar sign-up | `hero` (topic, time, form) · `features` (what you will learn) · `team` (the speaker) · `contact` (the form again) | The form beside the hero, and at the foot | A dated session | The time and timezone in text; limited seats or live status only when verified and timestamped; no urgency ticker |
| Enterprise front door | `hero` (the mission) · `features` (by industry) · `features` (by role) · `logos` · `contact` (sales) | Contact sales, with sign-in as the quiet second | A large B2B company with several audiences | This is a homepage, with more than one intent; on a landing page choose one audience. Logos in a static row |
| Portfolio | `hero` (name and role) · `showcase` (the project grid) · `custom` (about) · `contact` | Each project card, and the footer | The hire job | The work first; a filter by category; fast loading |
| Sideways journey | `hero` (vertical) · `custom` (a horizontal track) · `showcase` (detail) · `footer` | At the end of the track | `experience` mode at `motion` 8 to 10 | A normal vertical path always exists; every chapter reads in vertical order under reduced motion, on touch and below 768; the track is the page's one pinned chapter, three screens at most, with anchors, the keyboard and find still moving the page (X3) |
| Bento showcase | `hero` · `bento` · `features` (detail) · `custom` (specifications) · `cta` | Below the grid | Many unlike small things | Cards usable without hover and stacked on a phone; no tilt, no film inside cards below `motion` 8 |
| 3D configurator | `hero` (the configurator) · `features` (synced highlights) · `pricing` (price and specifications) · `cta` (purchase) | Inside the configurator | `hardware` or `product` whose brief asks for 3D | Named rotate and zoom buttons and keyboard controls in place of dragging; a 2D and specification fallback; rendering paused off screen |
| Try-the-AI landing | `hero` (a prompt field) · `showcase` (the result) · `how_it_works` · `features` | The input field | An AI product best shown by trying it | A working input needs a back end; on a static page show one real input and its result as a declared stand-in; typing, shimmer and morphing rest under reduced motion |
| Broad feature showcase | `hero` · `features` (four to six) · `features` (use cases) · `testimonials` or `logos` · `cta` | Hero, after the features, close | A broad product | One message per item; vary the compositions; a card layout twice at most |
| Hero-led | `hero` (full-bleed) · `custom` (one line of value) · `features` or `testimonials` (one benefit or proof) · `cta` | The hero, and the nav | One picture or statement is the pitch | The hero dominates without hiding the cue to what comes next; the button label at 4.5:1 on its fill |
| Trust and authority | `hero` (credibility) · `logos` and `stats` (certificates, figures) · `features` (the solution) · `contact` | Contact sales or Get a quote, and the nav | Regulated or enterprise buyers | Every badge, certificate, case study and figure supplied; transparent pricing; a short form; nothing rotating |
| Live operations | `hero` (the product with a live preview or status) · `stats` (key indicators) · `how_it_works` · `cta` | The nav, and after the indicators | Monitoring and operations tools | Telemetry is labelled live only with a current source, an update time and a stale state; otherwise a still sample, declared |

Rules that almost every pattern with motion repeats, and that hold for any page:

- Under reduced motion the effect is removed or simplified and the page shows its final, readable state.
- Moving media and animation pause when off screen or when the tab is hidden.
- Anything that moves by itself has a visible pause or stop control, and every carousel, drag or swipe has buttons and keyboard steps that reach the same content.
- Decorative motion is never the only way to reach content.
- A count, a rating, scarcity or a live label appears only when current, verified and dated.

### Which catalogue to use

- Start from the job, never from a catalogue.
- Use the whole-page shapes to name and vary the form of the page, and the fingerprint to keep consecutive pages apart.
- Use the plans by kind for each business kind's order and picture rules.
- Use the twelve-part argument to check that the case is complete: is the problem clear, are the objections answered, is the risk lowered?
- Use the landing patterns when the page is a recognised special case (an event, a webinar, a directory), and for their accessibility notes.

## What a section may contain

- **Material first.** Without true material in the brief there is no section. Counts follow content: four real features make four items, one quotation is one quotation, two plans are two plans, and having no testimonials is normal. On a place the photographs set the count. Five full sections beat eight padded.
- **A whole page, not a hero and a sampler.** The page carries everything the customer has to say and show, each section resting on something worth a look: the product at work, a photograph, real facts at large size, something the visitor can try. A heading and a paragraph is a heading block, not a section.
- **Every section shows the real thing.** A section without a picture is allowed for a price list, an FAQ, a specification table, a form, or a statement that carries the page's moment, once each, and two such sections are never neighbours (the short place page with no photograph is the one exception). Without its speaker's face a quotation joins the section above. A picture claims a real share of its section: at least half a tile, half a split, or a full screen as a layer.
- **A single object never carries the page.** What is shown whole (the app window, the key art, the device, the product) leads the hero and two more sections at most. Another kind of picture the brief supports carries each remaining section: its use, its parts, the people with it, a diagram, a type moment. No kind is used more than twice and no view appears twice: the whole object cropped, recoloured or turned to a new angle is still the object, and a photograph counts as "in use" only when its setting fills half the frame or more. Write the kind of picture on each plan line, three "whole" lines at most. The carriers for each business kind are tabled in [Sections](sections.md#one-object-never-carries-the-page).
- **One idea per section,** under a single h2, and no more than one action besides the main one (two actions only in the hero, or where a product has to offer "compare" next to "buy"). A section two screens long holds a single list, table or form, or one idea split into two groups; never two ideas.
- **An organising idea may break the template once.** When the brief has one (a founder's letter, a timetable, the whole page as a menu, a single object followed down the page from different sides), let it shape the page. The limit on the whole object still holds.
- **Steps, figures and a schedule are not standard parts.** Steps only for a process the visitor actually goes through (getting a ticket, booking, joining). A row of figures only for numbers stated outright in the brief, never ones worked out from it (365 mornings from "every day"). Most generated pages carry them; on a designed page each is a decision.
- **Proof comes as small, exact objects,** and only from the brief: a named quotation with a face, a footnoted figure, press lines, a rating line, customer logos with permission. No row of big figures, no filler strip of figures, no list of ticks, no wall of logos.
- **No more than two boxes deep:** a card holding its picture, or a panel holding its interface. Never a card inside a card.

When the brief leaves a gap:

- **Leave out before inventing.** A section with no material is left out and listed in the report as missing.
- **A category's own section may be built as a sample.** When the job needs the section (a menu on a restaurant page, an example issue for a newsletter, a track list for a record) and the brief gives none of its content, build a sample the customer replaces: dishes typical of the cuisine, three candles named plainly, placeholder track titles. It is flagged in the content data and listed. A sample shows the shape of the real thing and never states a fact a visitor might believe: a count, a price, a review, a date or someone's name.
- **A section made entirely of facts nobody supplied** (a line-up, a tour) is one line and a marked slot, or it waits.
- **A missing fact the page cannot do without** (a price, a date, a venue) takes a marked slot: two a page at most, the two a visitor needs in order to act. The rest wait in the report. A row, a column or a line that would hold only a missing fact is cut, never announced.
- **A section the user asked for but supplied nothing for** becomes its heading, a line saying what will go there and a single marked slot, or it joins a neighbour. Never a block of rows waiting for content.

## Length, rhythm and pace

- **Count.** Six to nine sections counting hero and footer; five on a thin brief and never fewer; a place by its photographs (three to six). The nav is not counted, and the close and the footer count as one.
- **Content sets the height.** With pictures and a full brief a page often runs 5,000 to 8,000px; on a thin one, 3,000 to 4,000px. A section is about one screen at 1440 by 900 and never over two; over two it splits. Never pad toward a height: an empty-looking page wants a bigger heading, a bigger visual or a fuller section, not more space.
- **Merge short blocks.** A quotation, logo row, supplied figure or short FAQ that would stand under 360px becomes the last element of the section above, 64 to 96px below that section's content, without a heading or ground of its own. Never a strip section.
- **A paged direction** (every section exactly one or two screens in `100svh` steps, the hero alone on the first screen, content of 495 to 708px filling one screen and anything under 495px merged) is right at `variance` 8 to 10 or in `experience` mode.
- **Variety.** Neighbouring sections never share a composition. A card layout (a two-by-two, a bento, three cards, open tiles) appears twice at most. A split appears twice at most, text on the left, never alternating. A product page has one full-width visual at least. A calm section (a quotation, the prices, the FAQ) comes after no more than two visual ones, and the last third of the page settles before the close.
- **The easy reaches** are a statement, steps, a row of figures and a closing band. When the account's last page used one, make that beat another way.
- **Balance.** Below the hero, photographs take a quarter to a third of the page on tech kinds, up to half on `product` and `service`, and lead a `place`. They never lead two neighbouring sections; the sections in between are made from the direction's own material: type, a supplied figure, rules, the product, a table, a form.
- **Pace.** After a dense section (a table, a grid, an index, a bento) comes a quiet one (a showcase or a statement). Vary density, scale, image and quiet inside one grammar, and end on a real close.
- **Grounds.** Three at most, with one inverse band besides the footer, never straight under the hero and none on a place. Sections part by space or a change of ground, never a rule plus a gap ([Layout](layout.md), [Colour](color.md)).
- **One scaffold.** Heading position, padding and the logic of grounds repeat down the page so that the visitor learns them once; the compositions inside vary.

### How a section opens

The reflex is a small label over the heading, which the house never allows. Ask what the reader does not know yet. If the answer is nothing, open with nothing; if it is something, carry it on a fact, a destination or an identifier, never on a label naming what follows. Twelve ways in:

| # | Opening | Limit |
|---|---|---|
| 1 | Nothing: the heading sits flush, with air above it | |
| 2 | The heading introduces itself, naming its subject within the first two words | Most often the right choice |
| 3 | A heavier-weight lead-in that opens the paragraph | Never set on a line by itself |
| 4 | A drop cap | Once a page, in the first paragraph only |
| 5 | A divider doing more work than a plain rule: a hairline, an ornament, a double rule, a colour edge or a pure gap | One divider language, varied from seam to seam |
| 6 | A numeral at graphic scale (a fluid `clamp(6rem, 16vw, 14rem)`, capped at 128px on the house scale) | Once a page, never in the hero out of habit, and only when the number is real and is itself the point (a year, an issue number, a price that is the offer) |
| 7 | A real ordered list with generated counters | Only a genuine sequence |
| 8 | A caption below the content instead of a label above it | Where the picture is evidence |
| 9 | Marginalia in the outer margin beside the body | |
| 10 | A change of ground: the band's edge is the break | |
| 11 | A running head or folio: chrome that stays put at the page edge | Allowed: it stays rather than announcing anything |
| 12 | Persistence: the heading holds its place on screen as its content scrolls under it | `motion` 8 to 10 |

Two openings may share a section; three is noise. Use one opening down the page, or two alternating, and vary the choice from the account's last pages.

### The plan

Write it before any section is built: the first line carries the kind, the job, the action, the dials and the shape; then one line per section with its type, its one idea, its picture and its composition. Add the section that holds the moment and, at `motion` 8 or more, the one that pins. A person present approves it; an unattended run goes on ([Process](process.md)).

```text
software · job: sign up · action: "Start free trial" · dials 6 / 9 / 4 · shape: Product walkthrough
1  hero        what it is, for whom           the open invoice in a plain frame     text left, product right
2  showcase    the product whole, at work     the list beside the open item         full width
3  features    payments match themselves      one matched payment, close up         two-by-two
4  custom      the one claim, set large       none (a statement: the moment)        three lines, left
5  features    receipts file themselves       real receipts inside the product      pinned: three states, one visual
6  pricing     three plans, real prices       none; the FAQ merged beneath          three peers
7  cta+footer  the action again               the button                            joined
```

At 768 and 390 plan again: the order and the grounds hold, each picture follows its text, and a section that grows past two screens when stacked is cut or split ([Responsive](responsive.md)).

## Conversion rules

1. **One primary action.** Never two competing actions on the first screen. A second action is quieter and does a different job (see pricing, watch the demonstration).
2. **The same words everywhere.** The action reads the same, word for word, in the nav, the hero and the close, and is a filled button nowhere else.
3. **The next step is always obvious.** The fixed nav keeps the action within reach, and each section leaves a way forward.
4. **Outcome first.** A feature is what the product does; a benefit is what that changes for the visitor. Each feature section names the outcome, and a long list of features with no outcomes is cut to the few that change something.
5. **Specific, not vague.** "Cut weekly reporting from 4 hours to 15 minutes" beats "save time and streamline", but only with a figure the brief gives. Without one, name the thing done, in the brief's nouns.
6. **Lower the risk, honestly.** A page does best with at least one of: free trial, free plan, no credit card, cancel any time, money-back guarantee. Print the ones the brief supplies, in one line under the action in the hero and at the close. With none supplied, print none and list it as worth adding.
7. **Objections are a section, not a footnote.** An FAQ of four to eight questions in the buyer's words. For a high-friction offer (a high price, a long commitment, a regulated field) it moves up, to straight after the first proof.
8. **Proof beside the claim it supports.** A quotation about speed sits next to the claim about speed. Proof gathered at the bottom of the page is proof nobody reads.
9. **Message match** with the advertisement or email that sent the visitor.
10. **The nav carries the job's action word,** and the hero shows the thing itself.
11. **The phone is the page.** At 390 the action is on the first screen, labels stay inside their buttons, nothing scrolls sideways and body text is 16px.
12. **No invented pressure.** No scarcity, countdown, "only 3 left" or "join 10,000 teams" that the brief does not supply, current and dated.

| Pitfall | Fix |
|---|---|
| Too many actions above the fold | One filled button; at most one quiet second action for a different job |
| A vague value proposition ("streamline", "optimise") | Say what it is and what it does, with the brief's noun and number |
| A large feature list with no outcomes | Fewer features, each with what it changes, each with its picture |
| Proof buried at the bottom | Move each proof beside its claim; a docked row under the hero when supplied |
| A phone layout that breaks readability | Stack text then picture, 16px body, one column, check at 390 and 320 |
| No clear next step | The action in the nav, the hero and the close, in the same words |

## The close and the footer

- **How real pages end, most common first:** a short band repeating the hero's action; the practical facts (address, opening hours, contacts); a further slice of the catalogue (new arrivals, the archive, more of the work); a brief trust tail the customer provides (press, awards, a guarantee); a mailing list, for what recurs (releases, issues, events, editions). A mailing list is one ending in five and never the default.
- **The house default for a `persuade` page:** the action once more, in the hero's words, in a short closing block joined to the footer so that the two read as one unit. A heading of six words or fewer, one optional quiet line (the trial terms, today's hours), one button.
- **The close is the job itself, not a form.** Finish on the thing the visitor came for, in whatever form that job takes: the next times to book, the buy box, the store buttons beside one last screen, the next date and the address, the latest issue. See the last column of the job table.
- **An email field closes a page only** when a mailing list belongs naturally to the job (listen, attend, join, subscribe, visit) and the anatomy wants it, or when the user asked for it. A form whose button books, enquires, orders or starts the product is not an email capture.
- **One beat, arriving by cause.** The close follows from what the page has just shown (the last proof, the price, the last screen) and is smaller than the strongest section before it. A close that appears by default, the same on every page, is what makes pages end alike.
- **When the action need not repeat.** On a page whose job ends elsewhere (hire ends on contact details, visit on hours and address, listen on the dates) and on a page of four sections or fewer, the page may end on its last strong section and the footer. The fixed nav still carries the action.
- **Forms of close** (a large line with a large button, a head row over one unused photograph, the heading and button over the name set wide) are in [Sections](sections.md#the-close-cta); the table under [What may vary by kind](#what-may-vary-by-kind) says which suits which business.
- **The footer** runs 200 to 400px: a wordmark or a single closing line, the page's anchors, and the contact and legal lines. Columns and social icons only for destinations the brief supplies. A single line under a hairline is right for a letter, a document or a manifesto; the form leads the footer only on a subscribe page.

## Motion on a landing page

The default dial is `motion` 9, with GSAP for the scroll and time and Motion for component state, both on every new page (D5, G2, G3). What that buys, and what each step down removes, is [Motion](motion.md) and [GSAP](motion-gsap.md); the page-level rules are these. A direction that lowers the dial says why; at 7 or less nothing pins and the page scrolls natively. Under reduced motion, through `gsap.matchMedia()`, scrolling is native, nothing pins or scrubs, and every animated element shows its end state at once.

- **The hero enters once on load,** as one GSAP timeline: the h1 split into lines or words, then sub-line, action and visual, each 500ms and 80ms apart, 1.1s in all, with nothing hidden before its script runs. Nothing below the hero enters on load.
- **One signature moment,** in a section of its own, with a still for phones and reduced motion.
- **No reveal on every section.** A marketing page has more latitude than product interface (an explanatory animation and a single hero entrance may stay), but a reveal repeated down the page still fails: it is seen once per section on every visit, and it holds content back from anyone scrolling fast. One reveal family on three sections at most, by ScrollTrigger, once (from `motion` 6, so on by default); its content is in place without script and is never left hidden when the visitor scrolls past quickly.
- **One scrubbed effect and one pinned chapter** (X1, X2). One structural effect is scrubbed by the scroll, never on body text. One section is the pinned, scroll-driven chapter: three screens of scroll at most, with parallax on two decorative layers at 10% travel, never on text. The chapter never holds the hero or a form; it unpins below 768, on touch and under reduced motion, where each state shows as a still. The moment may be that chapter.
- **The Three.js scene** (D6) is the pinned chapter's scrubbed effect by default, or sits in the hero's visual column when made from the hero's Devault asset (D3); it draws only when the scroll or the pointer changes it, and its still is in the markup first ([Three.js](threejs.md)).
- **Smooth scrolling** by ScrollSmoother on a wheel or trackpad, native on touch, below 768 and under reduced motion (X3). Anchors, the keyboard (Space, the Page keys, the arrows, Tab to a focused element) and the browser's find still move the page, the fixed nav stays fixed, and nothing traps the scroll. Snapping between full screens only when the direction names it.
- **Nothing moves by itself** but the one ambient loop, Devault's animated gradient (D3; 8s or longer, paused off screen, a pause control past 5s: M12): no carousel, no rotating testimonials, no timed tabs. Logos sit in a static row, six at most; a marquee is the one place more appear, at `motion` 8 to 10 with eight or more supplied logos and a pause control (K7).
- **Where the moment lives.** Its host is a section, or the heading or row inside it for a type moment. A statement moment is one section with its heading first. A moving row or a counter merges into the section above as its last row rather than standing as a strip. A transition's host is the whole section on the new ground. The section keeps the same height live and at rest, and only a chapter sequence may run past two screens (three at most, at `motion` 8 to 10, so at the default). A demonstration page of an effect is not a model for a page, and its copy and pictures are placeholders. A moment's section is built from its recipe in [Motion](motion.md), placed inside a real page of its kind (a place or a service).
- **Moments by kind,** each within what the dial allows. A `place` or a `service` takes a moment made of photographs or type: photographs in chapters or a sentence whose words light up on a place; pinned chapters or a picture that develops on a service. Tech kinds may make the one effect their moment.
- **A tagline as the moment.** One option is a large-type statement of two lines at least, separate from the hero, whose words turn from a muted tone to full colour one at a time as the section scrolls into view. In the house it is one candidate for the signature moment; the recipe is in [Motion recipes](motion-recipes.md).
- **Showing breadth** ("any X", "one X powers many Y") at `motion` 8 to 10 on a tech kind, with real items only: keep one view and change the caption while the work accumulates; let many small, varied output cards drift at different depths over a flat field of the brand colour for two to three seconds, too many to read one by one; or fork a single node into two or three branches that resolve into real items, lit only while they generate. These come from film and are catalogued in [Film](video.md).
- **The three standing rules** for anything that moves (final state under reduced motion, paused off screen, a visible pause control) are under [the landing patterns](#thirty-four-landing-patterns).
- Transitions for the nav sheet, tabs and disclosure are house recipes in [Motion recipes](motion-recipes.md), and they are the default.

## Links and what ships with the page

- **One page, real links.** Each nav word, each button and each footer link targets an `id` on the page, and the logo targets the top. The main action goes to where it is done: the form's or the order section's `id`, the visit section for directions, or a `mailto:` when the page has no form. Never a bare `#` and never an invented route such as `/contact`.
- **A link with no address in the brief** goes to whichever section of this page does most of that job (`#lookbook`), and the report names the address still needed.
- **Every section has an `id`,** so that any part of the page can be linked to and shared.
- **A way back from every page:** the logo returns to the top, and any further page (legal text, a not-found page) links home.
- **It works without the extras.** The content and the action are there with scripting off, every image has alternative text, and an unsupported feature falls back to something that still reads.

What ships around the sections, and who owns the detail:

| Item | Rule | Detail |
|---|---|---|
| `lang`, title, description | In the page's own words; the description is one sentence in different words from the title | [Performance](performance.md) |
| Share image | 1200 by 630, a still of the page's own hero; a `twitter:card` tag alone does not count | [Performance](performance.md) |
| Favicon | From the supplied logo; never a drawn mark posing as the brand's | [Performance](performance.md) |
| Privacy and terms links | In the footer, to the customer's own pages; with none, declared placeholders. Legal text is drafted only when asked, marked as a draft, and never presented as legal advice | [Performance](performance.md) |
| Cookie consent | Where the jurisdiction requires it; a page with no third-party code and no non-essential cookies has nothing to ask | [Performance](performance.md) |
| A not-found page | Wherever the page is hosted as a site: it says what happened and links home, in the page's voice | [Other pages](page-other.md) |
| Skip link, landmarks, one h1, alternative text | `nav`, `main`, `section` with a heading, `footer`; `article` and `aside` where they apply | [Accessibility](accessibility.md) |
| Form validation | Email format and required fields, checked on submit | [Components](components.md) |
| The 390 check | No sideways scroll, labels inside their buttons, the action on the first screen | [Responsive](responsive.md) |

Inside the product the page is one document: no not-found page and no legal pages are built, legal links are declared placeholders until the customer supplies addresses, and the head's fields are handed over as data ([The kit](kit.md)).

## Mistakes by kind

| Kind | Mistakes specific to it |
|---|---|
| Any | The stock anatomy (text beside a picture, a row of figures, three steps, a split, a showcase, an email band); the stock close; steps and figures by reflex; one fact printed in four or more sections; a section that is a heading and a paragraph; a hero followed by three or six identical cards; a nav and footer taken by reflex rather than chosen |
| `software` | Stock photos of people at screens; a render of an object where the product belongs; the product only ever as little fragments centred on coloured panels; a generic dashboard; a newsletter as the close; "Contact sales" on every plan |
| `gaming` | A hero that never names the game; an abstract effect, a pattern or a bare statement in place of key art; interface fragments, a dashboard or SaaS widgets; a drawn figure, an empty panel or a toy object of some other kind where the world belongs; stock photos of players at screens; an invented launch date |
| `hardware` | A split hero holding only an order form; an effect in place of the device; a drawn figure; a render nobody asked for |
| `product` | Screens of an app the product does not have; a photograph of some other thing; tabs; rows of logos; anything apologising for what is missing; the product at medium size in a grey panel; the whole product in more than three sections; any view shown twice; a headline promise without its picture; a colour on offer that never appears; a fact repeated; a plan table or a monthly switch |
| `service` | Interface of a product the firm does not run; stock handshake photos; logos of clients that do not exist; tabs; a form where a plain contact would do |
| `place` | An effect, canvas, gradient, grain, glass, loop, count-up, interface fragment or diagram; cards for features or plans, tabs, accordions, switches, rows of logos, timelines; the address or hours as a strip of labelled facts; a calendar card; a map of a street the brief never gave; any rating, review, figure or quotation not in the brief; words over a photograph; a photograph with rounded corners or a filter; a nav you can see through or that blurs; display type that is outlined, pale, blurred or rotated; a headline in two tones, a filled button paired with an outlined one, a dotted timeline rail, a carousel; any dark section besides the one brand band; hours and address only in the footer |

The full catalogue of marks that make a page read as generated is [Tells](tells.md).

## Checks

| id | What to verify | How to tell | Fix | Type |
|---|---|---|---|---|
| LND-01 | One action | Exactly one filled-button label on the page, the same string in the nav, the hero and the close; at most one quieter second action in the hero | Merge or demote the others | machine |
| LND-02 | The first screen is complete | At the browser folds (1512 by 800, 1440 by 760, 1280 by 680; 390 by 664) the h1, the sub-line, the action and the visual's focal point are inside the viewport; the hero is `min-height: 100svh`, with no `vh` or `dvh` | Smaller display step, a two-line sub-line, less padding | machine |
| LND-03 | Headline lengths | h1 two to eight words, three lines at most, 20ch; sub-line 20 words at most; section headings six words or fewer | Rewrite | machine |
| LND-04 | The action works | The hero's action is the real control, or a link to an `id` that exists, or a supplied `mailto:`; never a decorative link to the action elsewhere | Put the control in the hero | judgement |
| LND-05 | Section count | Six to nine with hero and footer (close and footer as one); five at least on a thin brief; a place three under 8 photographs, four or five at 8 to 12, six at most at 12 to 20 | Merge, cut or split | machine |
| LND-06 | Section height | No section over two screens at 1440 by 900; no stand-alone block under 360px except one band | Split; merge into the section above | machine |
| LND-07 | Not the template | The sequence is not hero, three equal features, call to action, footer, and not the stock anatomy (split hero, figure row, three steps, email band) | Rebuild the order from the job | judgement |
| LND-08 | Anatomy | The action sits where the job puts it; the category's own sections are present; the sequence could not sit under another business's name | Read the job row again and re-plan | judgement |
| LND-09 | The stock close | The last section before the footer, or the footer, is a form with one or two fields, one of them an email, while the page's job is none of subscribe, join, attend, listen or visit. Guard: the user asked for it, or the button books, enquires, orders or starts the product | End on the job's own action or the last strong section | machine |
| LND-10 | Every section has mass | Below the hero each section holds a visual 300px tall or more (the design target is 360), a set of three across, a list or table of three rows, a working control, or a statement at section size | Add its picture, set it as a statement, or merge it | machine |
| LND-11 | Rhythm | Neighbours' compositions differ; a card layout twice at most; a split twice at most with text left (a one-composition shape aside); a calm section after at most two visual ones; no two picture-less sections adjacent | Change a composition or reorder | judgement |
| LND-12 | One object | The product is shown whole in three sections at most, and no image or view is used twice | Replace with its use, its parts or a diagram | judgement |
| LND-13 | Promises pictured | On `product` and `hardware`, every promise in a heading has its picture | Add the picture or cut the promise | judgement |
| LND-14 | Proof | Every quotation, figure, logo and rating is on the fact sheet; six logos at most in a static row (more only in a K7 marquee); each proof sits beside its claim; with none, no proof section and a line in the report | Remove, or move beside the claim | machine |
| LND-15 | Steps and figures | Steps describe a process the visitor goes through; every figure is stated in the brief, none derived (365 mornings from "every day") | Remove, or carry the fact in a sentence | judgement |
| LND-16 | The echo | A single fact (a date, a price, a count, a time) printed in four sections or more, or a section's last line restating its heading | Say it once, where it does work | machine |
| LND-17 | Words | 700 on the page (450 at `density` 1 to 3, never over 900); 80 in any 900px window on tech kinds and 50 elsewhere, outside stand-ins, tables and FAQ answers | Cut copy, never shrink type | machine |
| LND-18 | FAQ | Four to eight questions of 60 characters at most; answers under 50 words that begin with the answer; open when six or fewer | Trim, or merge under the section above | machine |
| LND-19 | Risk line | Every trial, free plan, "no card", cancellation, refund or guarantee claim is on the fact sheet | Remove, and list it as worth adding | machine |
| LND-20 | Links | Every `href` is an `id` on the page, a supplied address, or a supplied `mailto:` or `tel:`; no bare `#`, no invented path | Point at the section that does the job; list the address needed | machine |
| LND-21 | Place: the visit | The visit is the second section; hours and address appear outside the footer; the offer is text with prices; no map without a street in the brief | Move the visit up; set the menu as rows | machine |
| LND-22 | Place: the hero photograph | Nothing lies over it: no text, scrim, gradient, fade or box | Put the words on the ground below | machine |
| LND-23 | Gaming: the hero | The h1 contains the game's name; a launch line carries a supplied date or a status; no date the brief does not give | Rewrite the h1; use the status | machine |
| LND-24 | Product scale | Where the product is shown whole it spans 80% or more of its frame, or 8 or more of 12 columns at 1440 | Enlarge, crop off an edge, remove the panel | machine |
| LND-25 | Motion budget | The hero entrance runs once, 1.1s in all, over a start state that reads without script; one moment at most; no scroll reveals at `motion` 4 to 5 and three revealed sections at most from 6; one scrubbed effect at most; at 8 to 10 one pinned chapter of three screens at most that holds neither the hero nor a form; smoother and pin come from the page's one engine, are off under reduced motion, on touch and below 768, leave anchors, keyboard and find working and trap nothing; nothing left hidden after a fast scroll; nothing moves by itself below 8, and one ambient loop at most above it, on a tech kind | Remove extra reveals and pins; restore native scrolling where it must be; make moving parts still | machine |
| LND-26 | Phone | Source order equals the desktop order; the action is on the first screen at 390; no sideways scroll at 320 to 1920; labels stay inside their buttons | Re-plan the stack | machine |
| LND-27 | Different sites | The fingerprint shares three of six axes at most with each of the account's last three pages; the shape and the first-screen composition are not among theirs | Draw again from what fits | machine |
| LND-28 | The deck | A software page built from the deck drops one base card at least, promotes or reorders once with a stated reason, and keeps five cards at least | Add cards back or change shape | judgement |
| LND-29 | Message match | When the traffic source is known, the h1 carries its promise | Rewrite the h1 | judgement |
| LND-30 | The record stays out | The kind, the job, the shape and the plan are in the direction, not in the markup: no `data-type`, no page-type meta tag, no design comments | Remove them | machine |
| LND-31 | Samples are declared | Any sample section is flagged in the content data and listed; two marked slots at most; no sample states a price, date, name, count or review as fact | Flag it, or cut it | machine |
| LND-32 | Head and surroundings | `lang`, title, description, a 1200 by 630 share image, favicon, legal links, skip link, landmarks, alternative text | See [Performance](performance.md) and [Accessibility](accessibility.md) | machine |

## Other approaches

- **Where the order comes from.** House: the brief, then the visitor's job and Devault's pattern statistics, then a fallback by kind (the fixed plan per kind, adopted as that fallback). Other approaches: a fixed twelve-part order, a pattern row per page type, or a fixed plan per kind as the starting point. Here all of them are fallbacks.
- **The problem section.** House: second only when the visitor does not yet know the problem; a visitor who knows it sees the product whole instead. Another approach: problem-to-solution second on every page, right for a long-form story told to a sceptical visitor.
- **Twelve parts or six to nine sections.** House: six to nine sections; the twelve parts are jobs, several of which share a section, and a four-block outline is a waitlist or a campaign page. Other approaches: the twelve parts as twelve sections; four or five blocks a page.
- **Section height.** House: height follows content, about one screen. Another approach: exactly one or two screens, right for a paged direction at `variance` 8 to 10 or in `experience` mode.
- **A place page's length.** House: three, four to five, or six sections by the count of photographs on a `place`, and never fewer than five sections elsewhere. Another approach: never fewer than five sections on any page.
- **Proof above the fold.** House: only supplied proof; with none, the section is absent and listed. Other approaches: one proof signal required in every hero; a proof section in most patterns.
- **A section the brief gives nothing for.** House: leave out first; a sample only for a section the job needs, declared; no library photographs. Other approaches: always build a sample of the category's own section; fill picture slots from a photograph library; leave `{{placeholder}}` tokens in the copy.
- **FAQ length and form.** House: four to eight, open when six or fewer. Other approaches: six to twelve in an accordion; five to eight, always open, five at most on a product page.
- **Risk reversal.** House: only the terms the brief supplies. Another approach: at least one on every page, right as a question to put to the customer.
- **The tagline section.** House: one candidate for the signature moment. Another approach: a word-by-word tagline reveal on every page.
- **Reveals.** House: one family on three sections at most from `motion` 6, so on at the default 9; none at 4 to 5. Other approaches: a reveal on every section (32px over 600 to 800ms); no reveal anywhere.
- **Scrolling.** House: at the default `motion` 9, smooth scrolling on wheel and trackpad and one pinned chapter, in GSAP. Another approach: native scrolling with no smooth-scroll library and nothing pinned, right at `motion` 7 or less, on a `read` or `operate` surface, and when the brief asks for a plain page.
- **Repeating the action at the close.** House: once by default; the action need not return where the job ends elsewhere, or on a page of four sections or fewer. Other approaches: always, in the same words; never needed once the action sits in the hero or a sticky bar, with the CTA strip as the usual card to drop.
- **The action between hero and close.** House: a filled button nowhere but the nav, the hero and the close, the action reappearing only as the content's own control (the booking beside the menu). Another approach: the action again after the features, after the testimonials and after each step or chapter.
- **Sticky bars.** House: nothing sticks but the nav, which carries the action at every width; a bottom bar on a place is right when the direction names it, in place of the nav's button and never with it. Other approaches: a sticky price or action bar on a buy page or in a Product walkthrough shape; sticky actions, floating buttons and sticky forms; a bottom action bar required on every place's phone layout.
- **The email close.** House: only where a mailing list is native to the job, or when asked. Another approach: end every page on a newsletter band, as common practice does.
- **Stand-in pictures.** House: the floor allows only the customer's uploads and Devault-made assets, so the slot is named and listed, the composition becomes type-led, and a place is counted by the customer's own photographs. Other approaches: licensed photographs of the same kind of thing for a product or game that has none; a place topped up from a photograph library until it has eight frames; library photographs placed in slots.
- **Declaring the kind in the page.** House: the plan and the direction hold it, and nothing internal ships in the markup. Other approaches: the kind written into `<html>` attributes and meta tags; the picks stamped into the CSS.
- **Dealing or choosing.** House: the brief and the evidence choose what they settle; what stays open is drawn from the options that fit, away from the last three pages. Other approaches: deal hero, nav, footer, close and shape by script with a history; choose by judgement alone.
- **Mirrored splits.** House: text left, picture right, never alternating. Other approaches: a zig-zag; one mirror allowed.
- **A picture running to one edge.** House: a hero visual may run off an edge. Another approach: fail any hero whose picture reaches only one viewport edge.
- **Display size.** House: 128px at most, for a type-led hero or at `variance` 8 to 10. Other approaches: 156px and 144px for the headline-as-picture and live-word heroes; up to 9rem for the One statement shape.
- **The place hero's h1.** House: 60px at 1440 and 36px at 390, the low end of its h1 range. Another approach: 48px and 32px.
- **The close's heading.** House: six words, as for any section heading. Another approach: eight words at most.
- **Rotating and counting parts.** House: nothing moves by itself below `motion` 8, and at the default 9 only the one ambient loop (Devault's animated gradient, D3) or a marquee of eight or more supplied logos; a countdown or a count needs a supplied, current, dated fact; the accessibility conditions hold whenever such a part is used. Another approach: carousels, countdowns, tickers, counters and parallax across many patterns, each with its conditions.
- **Colour per pattern.** House: the palette comes from the brand, the chosen style or asset, then the use scene. Another approach: a colour strategy per pattern (a colour per pricing tier or funnel step, urgency reds, neon for AI).
- **The nav.** House: one fixed opaque line with three to five anchors and the action; panels belong to sites with more destinations than one page has, and a floating pill is right when the direction picks it at `variance` 8 to 10. Other approaches: mega and card panels, dealt; a nav whose form varies (a floating pill, a masthead, a slab); a floating blurred pill.
- **Figures.** House: a supplied figure sits in the sentence it proves, or alone at display size with its unit and source; no strip of figures over labels. Other approaches: a figure counted as a proof signal; real figures set as a row; key metrics in many patterns.

## Catalogues

| File | What it holds | Used for |
|---|---|---|
| [`business-profiles.json`](../data/catalogues/business-profiles.json) | 192 business profiles (kinds of product, service and place): visitor job, palette, type, imagery, section order, proof, cautions | A category's usual order, proof and cautions, as a fallback named in the plan ([Where the order comes from](#where-the-order-comes-from)) |
| [`themes.json`](../data/catalogues/themes.json) | 50 page themes: palette by token role, type, radius, density, motion level, signature move, fit | The material a page is made of, never its sections, order or space ([Direction](direction.md#themes)) |
