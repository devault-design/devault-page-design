# Other pages

> Decides the job, the outline, the first screen and the ending of every page type beyond landing, pricing and waitlist: a feature page, a comparison page, about, contact, a changelog, a documentation or support front page, a link page, the not-found page and legal pages, and three special forms (an explainer, an open-source project page, a scroll journey). These types are outside the product's first phase, which builds one landing, pricing or waitlist page per task; this module serves the skill used directly in a project, and the later phase. The general rules of [Landing page](page-landing.md) hold on every page. Section recipes are [Sections](sections.md); tables and forms are [Components](components.md); diagrams are [Diagrams and charts](diagrams-charts.md); scroll-driven film is [Scroll and 3D](scroll-3d.md); recognising a page type in a reference is [Reading references](reference-analysis.md).

## Contents

- [Essentials](#essentials)
- [Which page is it](#which-page-is-it)
- [What every page keeps](#what-every-page-keeps)
- [Pages for reading](#pages-for-reading)
- [Feature](#feature)
- [Comparison](#comparison)
- [About](#about)
- [Contact](#contact)
- [Changelog](#changelog)
- [Documentation front page](#documentation-front-page)
- [Support front page](#support-front-page)
- [Link page](#link-page)
- [Not found](#not-found)
- [Legal pages](#legal-pages)
- [Explainer](#explainer)
- [Open-source project page](#open-source-project-page)
- [Scroll journey](#scroll-journey)
- [For product UI](#for-product-ui)
- [Checks](#checks) · [Other approaches](#other-approaches)

## Essentials

1. **Name the page type before the outline.** Each type has one job and one action. A page that tries to be two types is split into two pages, or the second becomes an anchor.
2. **The landing rules still hold:** one primary action in working form, material before sections, only supplied facts, every link real, and a first screen that says what this page is.
3. **The visitor mode changes with the type.** Feature and comparison pages `persuade`, on the landing page's dials (`motion` 9, in GSAP, with smooth scrolling) unless moved. Documentation, support, a changelog, legal text and an explainer are `read`: a calm column of 16 to 18px text on 60 to 75 characters, a short hero, no signature moment, `motion` 1 to 3 and native scrolling.
4. **On a page for reading the first screen is the document's shell:** where the reader is, the title and an opening that answers their question, the start of the column, and the way forward.
5. **Feature:** one capability, shown working, with each claim beside its proof and the landing page's action in the same words.
6. **Comparison:** a real table, row by row, facts only. Every statement about another product is on the fact sheet with its source and date. Other companies' marks only as supplied files, otherwise the name in type. No scores, and no wall of ticks against crosses.
7. **About:** begin in a moment, not a thesis. People only as the brief names and pictures them. End on how to reach them.
8. **Contact:** a plain contact before any form; a form of six fields at most that says when the reply comes; a map only for a street the brief gives.
9. **Changelog:** real entries with real dates, newest first, the latest set larger. Nothing invented.
10. **Documentation or support front page:** the index or the top questions begin on the first screen; a search field only when search works; categories as links, not icon tiles; a way to reach a person for what stays unanswered.
11. **Link page:** the links are the buttons, in one column, designed at 390 first, with no hero image.
12. **Not found:** say what happened and link home, in the site's voice and tokens. Nothing else.
13. **Legal pages:** linked from the footer; drafted only when asked, marked as drafts, never presented as legal advice.
14. **Explainer:** the conclusion first in one paragraph, up to four reasons, then panels that each answer one question. A diagram replaces the paragraph that would describe it.
15. **Scroll journey:** `experience` mode at `motion` 8 to 10 from film the customer supplies: five to seven scenes drawn from the subject's own value chain, the last carrying the product and the action, and a complete page without the film.
16. **A dashboard or a sign-in screen is product UI,** not a page of this kind.

## Which page is it

| Type | The visitor came to | The one action | Mode | Read |
|---|---|---|---|---|
| `landing` | Decide whether this is for them | Start, book, buy, join | `persuade` | [Landing page](page-landing.md) |
| `pricing` | Choose a plan | Start the plan | `persuade` | [Pricing page](page-pricing.md) |
| `waitlist` | Leave an address for something to come | The email field | `persuade` | [Waitlist page](page-waitlist.md) |
| `feature` | Understand one capability | The landing page's action | `persuade` | [Feature](#feature) |
| `comparison` | Choose between this and an alternative | The landing page's action | `persuade` | [Comparison](#comparison) |
| `about` | Know who is behind it | Get in touch | `read` | [About](#about) |
| `contact` | Reach a person | Send, call or visit | `persuade` | [Contact](#contact) |
| `changelog` | See what changed, and that the product is alive | None of its own | `read` | [Changelog](#changelog) |
| `docs_home` | Find the page that answers a question | The first step, or search | `read` | [Documentation front page](#documentation-front-page) |
| `support_home` | Solve a problem | Search, then contact | `read` | [Support front page](#support-front-page) |
| `link_in_bio` | Get to one of a person's destinations | Each link | | [Link page](#link-page) |
| `not_found` | Get back | Home | | [Not found](#not-found) |
| Legal (privacy, terms) | Read the terms | None | `read` | [Legal pages](#legal-pages) |

- **Recognising a type in an existing site.** Eleven types can be told apart: landing, pricing, docs, blog, blog post, product, about, dashboard, auth, legal and unknown. The signals are structural: a pricing page is two to six cards of similar size together with currency signals ("$", EUR, GBP, INR, "per month", "per user", "per seat", "/mo", "billed annually", "free plan", "start free"); documentation is a sidebar beside a long article; an auth page is a short page that is a form. The full method is in [Reading references](reference-analysis.md).
- **Mapping those types.** A product page is a landing page for the buy job; a blog is an index and a blog post a long document, both `read` pages ([Pages for reading](#pages-for-reading)); `dashboard` and `auth` are [product UI](#for-product-ui).
- **Many landing pages are named for their job,** not their type: an event page, a webinar sign-up, a newsletter page, a portfolio, a directory. They are landing pages, and their outlines are in the job table and the pattern table of [Landing page](page-landing.md#the-visitors-job).
- **Inside the product** a project is one page with anchors and no routes. Each type here is a page of its own, never a route inside another page.

## What every page keeps

- One job, one action, the same words for that action wherever it appears.
- Only facts from the brief; what is invented to fill a design is declared and listed.
- The site's nav and footer, so that there is a way back from every page; the logo links home.
- Every link lands somewhere real; a link whose address is not given points at the part of this page that does the job, and the report names the address needed.
- Neighbouring sections never share a composition; a section exists only with material.
- The head (title, description, share image) and the legal links ([Performance](performance.md)); landmarks, one h1 and a skip link ([Accessibility](accessibility.md)).

## Pages for reading

Documentation, a support front page, a changelog, legal text, an article and an explainer are `read` pages. Its reader arrives wanting to understand something, so before anything else the page is a proper document of its kind.

- **The reader's question leads,** and understanding and wayfinding hold at every step: documentation must still read as documentation, and the same goes for a guide or a changelog.
- **The direction owns the frame and serves the column.** The frame means the masthead, the navigation, the ground, the openings of the title and each section, and how code, tables and notes are set: there the palette, the type and the signature commit fully, so that the page could belong to no other product. The column inside stays calm: a reading face, real contrast, a real measure (60 to 75 characters at 16 to 18px), nothing performing behind the text.
- **The first screen is the document's shell:** navigation and the reader's place in it, the title, an opening that answers the question or sets it up, the top of the column, and the route onward (contents, section headings, previous and next).
- **Standard forms for standard things.** Code, tables, notes and figures sit in the forms readers already know, set in the page's own type and palette. A monospace face is for code and parameters, never for running text or headings. The signature is a single system, used only where it earns a place, never a frame drawn round every element.
- **The direction never sets the reading order,** and never swaps the navigation for something a reader must learn. A document never passes for a poster, the cover of a magazine or a photograph of a book.
- **A short hero:** about half the screen (the Short band posture in [Layout](layout.md#hero-postures)), so that the content starts on the first screen.
- **Prose** is one column with line-height 1.65 or more; headings step one level at a time ([Typography](typography.md)).
- **Motion 1 to 3:** state feedback only. No entrance, no reveal, no moment. Native scrolling, with no smooth-scroll library and nothing pinned: the house's other approach to X3, right in `read` mode.
- **Two checks on every render.** Does a reader know where they are and where to go next, and can they read the body in comfort? Then hide the name: might this be some other product's documentation? If it might, the direction has not reached the frame. If it reads as an artefact before it reads as a document, the direction has reached the column: pull it back to the frame.

## Feature

A page about one capability of a product, for a visitor who already knows what the product is.

- **First screen:** the capability named in the visitor's words, one sentence, and the capability itself seen working. The action is the landing page's, in the same words.
- **Outline:** `nav` · `hero` · `showcase` (the product at work on this one thing) · `features` (two to four named moments, each shown in a screen with the outcome it brings) · [`how_it_works`, only for a real sequence] · [`integrations`] · [`testimonials`, beside the claim it supports] · [`faq`, the questions about this capability] · `cta` and `footer`.
- **Shapes that fit** ([Landing page](page-landing.md#twenty-one-whole-page-shapes)): Paired proof when every claim wants a visual proof; Product walkthrough when seeing it in use is the sale; Numbered stages when the capability is a real sequence (vary the object from stage to stage, or three stages read as three features); Pinned tour for a paced story at `motion` 8 to 10 (the default), as the page's one pinned chapter; Mixed tiles for many unlike small things.
- **Patterns that fit:** product demo and features, the broad feature showcase, the bento showcase, and before and after when the capability changes something visible.
- **Rules:** one capability a page. Features as named moments shown in screens, never icon tiles. This page shows the part: it does not repeat the landing page's hero or its picture of the whole product. It is shorter than the landing page, because it argues one thing.

## Comparison

A page for a visitor choosing between this product and an alternative: the last of the [four layouts](page-landing.md#four-layouts). Use it when the search includes alternatives ("X vs Y", "best for"), usually alongside other pages made for search.

- **Honest content decides everything here.** Every statement about another product is a fact the brief supplies, with its source and the date it was checked. A row the brief cannot support is left out. No invented benchmark, no "winner" the facts do not carry, no score column. Other companies' marks appear only as supplied files; otherwise the name is set in type.
- **First screen:** who the comparison is for, in one line, and the top of the table. Never "the best".
- **Outline:** `nav` · `hero`, short · `comparison` · `features` (the two or three differences that decide, each shown) · [`pricing`] · [`faq`, which is where limits are admitted] · `cta` and `footer`.
- **The table** is the one in [Pricing page](page-pricing.md#the-comparison): rows by what the buyer weighs, a value, a tick with a text alternative or a dash in each cell, only the deciding cells marked, restacked per product on a phone, nothing sticky. This product takes the first column after the row names and may stand on the `muted` ground.
- **Against the way the job is done today** (a spreadsheet, an agency, doing nothing) is the safer comparison when the brief gives no facts about competitors: the product beside the present way, row by row.
- **Two landing patterns cover it:** the comparison table and action (hero, the problem, the table against competitors, optional pricing, the action; the action in the table's right column and below it) and the comparison-led page (a problem statement, the matrix, a deep dive into features, the action after the table and at the close). Take the outline and their notes: show the unique value, be factual, include pricing and the free trial where they favour the product. Leave the dressing: a highlight colour on the product's row or column, green ticks, striped rows, a sticky header, animated ticks.
- **Indexing.** This page is made for search: index it, with a title that names both things plainly.
- **Mistakes:** a wall of ticks against crosses; a competitor's logo that was not supplied; facts about others with no date; hiding where the other is better.

## About

A page about who is behind the business, for a visitor deciding whether to trust or hire them.

- **Shapes that fit:** Long read (case studies, founder posts, mission pages), First-person note (personal brands, founder announcements, appeals) and Beliefs first (a studio's beliefs).
- **First screen:** a statement in the people's own voice, or one supplied photograph of the people or the place; then the story begins on the same screen.
- **Outline:** `hero`, short · the story as prose · `team` · what they do, as a short list · where they are · `contact`, or contact lines in the `footer`.
- **The story** starts in a moment the brief gives, not a thesis; values are behaviours with numbers, not adjectives; it ends in a modest present tense and says how to reach them. The seven rules are in [Copy](copy.md#about-and-story).
- **People** are the ones the brief names, in the brief's own photographs. No stock faces, no invented names or roles. With no photographs, set the team in type (name, role, one fact) rather than a row of empty portraits: four or more empty slots in a row is a wireframe.
- **For a studio, the work is the page** (the hire job): a list or index of projects with name, client, year and place, one opened as a case; then what the studio does; then where it is and how to reach each office.
- **Mistakes:** value pillars as three icon cards; a timeline of invented milestones; titles instead of people; an ending that is a vision statement.

## Contact

- **A plain contact comes first:** an email address, a telephone number, "Talk to us", in the nav and once more on the page. For the hire job no form is needed.
- **A form,** when the brief wants one: the fields on six or seven columns beside the heading and two to four facts (who answers, when, what to send); six fields at most; fields 48px tall; one primary action whose words say what is sent; a line under it saying when the reply comes, when the brief gives it. With no endpoint it says that nothing was sent ([Components](components.md#forms-and-fields)).
- **A business with a door** adds the visit: the address linked to a map search, the week's hours with today marked, access facts. A drawn map only for a street the brief gives; a telephone link only for a number the brief gives ([Components](components.md#hours-address-and-directions)).
- **Several offices:** contact details per office.
- **A booking system the brief names** replaces the form with its link.
- **Never:** a form as the only way to reach anyone when the brief gives an address or a number; a chat bubble; a pop-up; a map of a street the brief does not give.

## Changelog

- **What it is for:** it shows what changed and proves that the product is alive. On a landing page the same content is one `custom` section: the last three or four entries with their real dates.
- **Form:** an index. Newest first; 6 to 20 rows; the latest entry larger; each row a date in a `time` element, a plain title and one or two lines. Shapes: Link hub or Long read.
- **Entries are facts.** Only the entries and dates the brief supplies. A version number belongs here when supplied; in marketing copy elsewhere it is noise.
- **No action of its own.** The nav keeps the product's action.
- **Mode `read`,** with the rules of [Pages for reading](#pages-for-reading).

## Documentation front page

- **Documentation and marketing are different briefs.** A walkthrough wants the Product walkthrough shape; the product's landing page wants Mixed tiles with a Figure first opening. What the page is for decides. The trio for developer material (documentation, a CLI, an SDK, an API, open source) is Long read, Product walkthrough and Live components.
- **First screen:** what this documents, the first step, and the start of the index. For a developer tool the first step is the install command in a code block with a "Copy" button whose label changes to "Copied", never a toast.
- **Outline:** `nav` (with search when search exists) · `hero`, short · the index of sections as categorised links · [one worked example in capture blocks] · [the latest changelog rows] · `footer`.
- **The index** is the Link hub shape: a vertical list of categorised links, with a filter row above or a disclosure, hairlines between rows, and the links as the buttons. Not icon tiles above headings. A sidebar belongs to the inner documentation pages, where the usual signal of documentation (a sidebar beside a long article) is the convention; the front page is the index itself.
- **A component or design-system site** is the Live components shape: each category a real heading, a preview then its code, block after block, with a tab row to switch frameworks that scrolls sideways when narrow.
- **Variants** change the way navigation works (a tree in a sidebar, tabs along the top, contents in the text), the system of columns and margins, how dense the reference material is, and where the signature appears. The reading column stays the same in all of them.

## Support front page

- **The usual pattern:** a hero with a search field, popular categories, an FAQ and a way to contact support for what stays unanswered; the search is the primary action and contact the second. Its aims: fewer support requests, related articles shown, a clear path to a person.
- **Outline:** `hero`, short (the search field, or the most-asked question when there is no search) · `custom` (categories as links) · `faq` (the top questions) · `contact` (how to reach a person, the hours, and the reply time when the brief gives it) · `footer`.
- **A search field only when search works.** Search needs a back end. Without one, the hero's action is the first category or the first question, and no decorative field is drawn.
- **As a page of questions,** the Questions answered shape opens with a hero that asks the first question, then sets each question as a heading with its answer in one or two short paragraphs. Six or fewer answers stay open; more use native `details`.
- **Categories** are a list or rows of links with a line each, not three or six icon tiles.
- **The path to a person is always visible,** at the end of the page and in the nav.

## Link page

- **Shape:** Link hub. It suits link pages with substance, and a personal site offering its owner's time. The trio for a personal one-pager is First-person note, Link hub and Long read.
- **Outline:** the name and one line (who, and what they do) · the links as full-width rows in one column · [one line of contact] · a one-line footer.
- **The links are the buttons.** Each label says where it goes; each row is 48px tall or more with 8px between; no second style of button.
- **Designed at 390 first,** in one column of 44ch or less; at 1440 the column stays narrow and nothing is added to fill the width.
- **No hero image,** or one supplied photograph of the person and a small mark beside each entry.
- **Destinations only as supplied,** named in type; another company's icon only as a supplied file.

## Not found

- **What it does:** says what happened and links home, in the site's voice: a page made for this site, not a stock one. Where each framework keeps it is in [Performance](performance.md#the-404-page).
- **Outline:** the site's nav · one heading that says in plain words that the page was not found · one sentence · one link home, and two or three likely destinations where the site has them · the site's footer.
- **The same tokens, type and voice as the site.** A stock error page under a hand-tuned site gives the game away. No drawn illustration, no joke at the visitor's expense, no "Oops", no exclamation mark ([Copy](copy.md)).
- **Inside the product** no not-found page is built: a project is one document.

## Legal pages

- **Privacy and terms** are pages at `privacy` and `terms` (or `tos`), with links in the footer. An imprint appears only if the brief supplies the company's own details.
- **They belong to the customer.** Link to the customer's existing pages; if there are none, the links are declared placeholders. Write the text only on request, label it a draft for the customer to review, and never offer generated text as legal advice.
- **Form:** a `read` page in one column, with real heading levels, a contents list of anchors when it is long, the date it was last updated when the brief gives one, and the site's nav and footer. No hero, no motion.
- **Cookie consent** where the jurisdiction requires it. A page with no third-party code and no non-essential cookies has nothing to ask; tell the customer what would change that, and leave the wording to them ([Performance](performance.md#legal-links-and-consent)).

## Explainer

An explainer turns an answer that has a conclusion and some structure (an explanation, a comparison, a decision, a diagnosis, a review, a plan) into one page.

- **Order:** the title, which is the question; the direct conclusion in one paragraph; a flat list of up to four reasons straight after it; then panels, each headed by the one question it answers and holding a diagram, a table, steps or short text. It ends with a checklist panel when the reader has to act. Sources are cited where a reason rests on one.
- **Let the shape of the information pick the form.** Where a paragraph would describe something a diagram can show, the diagram replaces it: draw one whenever the answer turns on a hierarchy, a flow, relationships, a data model, a history or an exchange over time.
- **How much:** a typical page holds the conclusion, a single diagram and one or two tables or lists of steps. A small answer is the conclusion and one or two panels. A how-it-works, a diagnosis or a checklist usually needs three to five panels.
- **A worked skeleton:** a question as the title; the conclusion with its key phrase in a heavier weight; three reasons with their sources; a first panel with a sequence diagram and its steps, each step a short title that matches a label in the diagram plus one line of detail; a second panel with a comparison table that marks only the cells that decide; a checklist last.
- **A request to draw a system** is not an explainer: it takes a diagram type directly ([Diagrams and charts](diagrams-charts.md)).
- **In the house:** a `read` page. Marks such as "good" and "caution" are carried by a word and an icon, since the token set has no status colours.
- **On a marketing page** the same thinking gives one section: a how-it-works that is a real diagram of a real system beside a short list of steps.

## Open-source project page

One well-made open-source front page serves as a worked example: a logo lockup; a one-line promise; a hero image; links to a live demonstration, a start, a guide and the community; a 35-second demonstration film; installation by pasting one prompt; an explainer section; sponsors; a three-column gallery of what it makes; a case on a real repository; community stories and recognition; a preview of its dark and light themes; a quick start; a table of types; a two-by-two "why"; how it works; a table of controls; a table of installation routes; community; the licence.

Read as a page:

- **The job is try or sign up, for a developer.** The action is the install command, shown in a code block that can be copied, with the repository and the documentation as plain links beside it.
- **Outline:** `hero` (the name, the one-line promise, the install command) · `showcase` (the tool run on a real case) · `features` (what it makes, as a gallery whose items vary in size) · `how_it_works` · `custom` (reference tables: types, controls, installation) · [`logos` and `testimonials`: sponsors and community stories, only as supplied; sponsor logos six at most in a static row] · `footer` (the licence, the community links).
- **The worked example leads,** as in the Product walkthrough shape, and reference facts sit in tables.
- **The licence is stated,** in the footer at least.
- **Sponsors, stars, download counts and recognition** are proof like any other: supplied, current and dated, or absent.

## Scroll journey

A scroll journey builds the page as one film that the scroll plays: the camera flies through a sequence of scenes while a card of text changes beside it. In the house it is an `experience` page, allowed at `motion` 8 to 10 and only from film the customer supplies ([Scroll and 3D](scroll-3d.md)).

- **The journey.** Propose the ordered scenes from the subject's own value chain and let the user edit them; five to seven works well (for a tea brand: the farms, the kitchen, the flagship shop, delivery, the community square, the product itself). Each scene needs a description of what is in the picture, a headline, one line of body and up to three short proof tags. The last scene is usually the product and carries the action.
- **What such an engine draws:** a fixed sky (a gradient with a glow); a scroll-progress bar 3px tall; a top bar with the brand mark and name, a pill nav and an optional action; the stage of scenes; a text layer; a rail of dots on the right edge with labels on hover; a scroll hint with an animated wheel at the bottom centre; and a tall track that gives the scroll its length. The text card sits on the left at `clamp(18px, 5vw, 64px)`, `min(42vw, 460px)` wide and centred vertically. It holds a counter in the form "NN / NN", an eyebrow, an h2 at `clamp(2rem, 4.4vw, 3.5rem)`, body text of 40ch at most, the tags, and two buttons (a primary in ink and a ghost).
- **Its page template** is one document: a viewport that covers the safe areas, theme colours that match the scenes' ground, a top anchor, one container, and the scenes mounted in order with the hero first and the finale last, the finale carrying the action.
- **The house reading.** Keep the structure: one headline of three to six words and one sentence per scene, real text in reading order, the action on the last scene, the rail as the page's anchors. Drop what the house does not use by default: the eyebrow, the counter, the pill nav, the scroll hint, tags that are not supplied facts, and the glow. The ghost button stays only for a different job.
- **The page is complete without the film:** on a phone, under reduced motion and with scripting off, each scene is a still with its text, stacked in order.
- **Relatives** among the landing patterns are the story told on scroll, the sideways journey and the immersive experience ([Landing page](page-landing.md#thirty-four-landing-patterns)).

## For product UI

- **A dashboard and a sign-in screen are app screens,** in `operate` mode. Their rules are under "For product UI" in [Components](components.md), [Layout](layout.md) and [Accessibility](accessibility.md).
- **Deep links.** Every key screen of an application is reachable by its own address, so that it can be shared and opened from a notification. On a page the same need is met by an `id` on every section.
- **A way back.** Predictable back behaviour belongs to the application; on a page it is the logo and the nav.

## Checks

| id | What to verify | How to tell | Fix | Type |
|---|---|---|---|---|
| OTH-01 | The type is named | The plan's first line names the page type, its job and its one action | Decide it; split a page that has two | judgement |
| OTH-02 | A reading page reads | Body 16 to 18px on 60 to 75 characters; the content starts on the first screen at 1280 by 680; no entrance, reveal or moment; native scrolling with no smooth-scroll library and nothing pinned; a monospace face only in code | Shorten the hero; calm the column | machine |
| OTH-03 | Wayfinding | On a reading page the reader can tell where they are and where to go next (contents, headings, next and previous) | Add the shell | judgement |
| OTH-04 | Feature: one capability | One capability named in the h1 and shown working in the hero; the action's label equals the landing page's | Cut the rest; reword | judgement |
| OTH-05 | Comparison: facts | Every statement about another product is on the fact sheet with where it came from and a date; no score column; no third-party mark without a supplied file | Remove the row; set the name in type | machine |
| OTH-06 | Comparison: form | A real table; each cell a value, a tick with a text alternative or a dash with one; restacked under 768; nothing sticky | Rebuild as in the pricing module | machine |
| OTH-07 | About: people | Every person named or pictured is on the fact sheet; no stock or placeholder portrait; fewer than four empty picture slots in a row | Set the team in type | machine |
| OTH-08 | Contact | A plain contact is visible without sending a form when the brief gives one; six fields at most; a reply-time line only if supplied; no map without a street | Add the contact; trim the form | machine |
| OTH-09 | Changelog | Every entry and date is on the fact sheet; newest first; dates in `time` elements | Remove what was invented | machine |
| OTH-10 | Front pages | On a documentation or support front page the index or the top questions begin on the first screen; a search field exists only if search works; a support page shows how to reach a person | Shorten the hero; remove the field; add the contact | machine |
| OTH-11 | Link page | One column; each link 48px tall or more with 8px between; each label names its destination; no sideways scroll at 320 | Rebuild as rows | machine |
| OTH-12 | Not found | The heading says the page was not found; one link home; the site's nav and footer; the site's tokens; no drawn illustration | Rebuild from the site's shell | machine |
| OTH-13 | Legal | Linked from the footer; drafted text carries a visible "Draft" mark and the report says it is not legal advice | Mark it, or link the customer's page | machine |
| OTH-14 | Explainer | The first paragraph is the conclusion; four reasons at most; every panel heading is a question; a relationship, flow, sequence or hierarchy is drawn, not described | Reorder; draw it | judgement |
| OTH-15 | Scroll journey | Five to seven scenes; the film is supplied; the text is real text in reading order; a still per scene for phones, reduced motion and no script; the action on the last scene | Supply the stills; move the action | machine |
| OTH-16 | A way back | The logo links home; a not-found or legal page links home | Add the link | machine |

## Other approaches

- **Legal pages.** House: a single page has no routes, so it links to the customer's own pages or declares the links as placeholders; in a project, draft only when asked, marked as a draft. Other approaches: privacy and terms pages as routes of the site; the links required on every page; small pages written for the customer, or none, with an imprint only when the brief gives company details.
- **The not-found page.** House: yes wherever the page is hosted as a site; none inside the product. Other approaches: a custom, branded 404 as a condition of shipping; one in the framework's own place.
- **A sidebar on a documentation front page.** House: the front page is the index; inner pages take the sidebar. Other approaches: documentation recognised by a sidebar beside a long article; no sidebar by default anywhere; the navigation model as the thing variants change.
- **The support front page.** House: search only when it works, answers open when six or fewer, categories as links. Another approach: search with autocomplete, an accordion, category tiles with icons, feedback buttons.
- **Showing who wins a comparison.** House: row by row with no scores; the visitor draws the conclusion. Another approach: highlight the product's row or column and end on a "winner" action.
- **A changelog and version numbers.** House: dates and plain titles on a landing page, where the changelog proves the product is alive; version numbers on the changelog page itself, when supplied. Another approach: version strings in marketing copy, which read as generated writing and are right only on the changelog.
- **The scroll journey's chrome.** House: none by default; each part returns only where the brief or the direction asks for it. Another approach: an eyebrow, a numbered counter, tag pills, a pill nav, a scroll hint and a glowing sky on every journey.
- **Status marks in an explainer.** House: a word and an icon, since no status colour is in the token set. Another approach: badges marking table cells "good" and "caution".
- **Team portraits.** House: the brief's own photographs, otherwise type; never stock faces. Another approach: a face required beside every quotation and every person.
- **Brand icons on a link page.** House: supplied files only, otherwise the name in type. Another approach: real product icons pulled from pinned icon sets.
