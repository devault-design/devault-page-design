# Copy

> Decides what a page may say and how it says it: the fact sheet, voice and register, the hero lines, headings and body, buttons and links, proof and numbers, placeholders and sample data, form and error text, case, punctuation, the banned list, word budgets, and copy that survives translation. Read it at step 4, before any section is laid out, and again whenever wording is reviewed or edited. It leaves section order to [Landing](page-landing.md), [Pricing](page-pricing.md) and [Waitlist](page-waitlist.md); each section's layout to [Sections](sections.md); how text is set (wrapping, numerals, case transforms) to [Typography](typography.md); form behaviour and component states to [Components](components.md); accessible names and announcements to [Accessibility](accessibility.md); captions to [Imagery](imagery.md); and the full catalogue of marks of generated writing, with why each reads as generated, to [Tells](tells.md).

## Contents

1. Essentials
2. The fact sheet and what may be claimed
3. Voice and register
4. Shape the page from the reader's questions
5. The first screen: headline, sub-line, action
6. Section headings and body text
7. Copy by section
8. Buttons, links and labels
9. Proof, figures and numbers
10. Missing facts, placeholders and sample data
11. Forms, errors and system messages
12. Case, punctuation and worn-out words
13. Word budgets
14. Translation, plurals and right-to-left copy
15. Explaining instead of selling
16. Editing copy that exists
17. Check the copy
18. Copy in other outputs, and the skill's own replies
19. For product UI
20. Checks
21. Other approaches

## Essentials

- **Copy comes first.** The fact sheet, the outline, every heading, the hero lines and the action words exist before any section is built; the headings read alone must tell the offer.
- **State only what the brief supports, and no more strongly.** No invented testimonial, customer, logo, figure, price, date, award, scarcity or urgency. Leave a thing out before inventing it; a fact the visitor needs to act (a price, a date) takes a marked slot, two a page at most; anything invented as fill is flagged in the content data and listed in the report. Never lorem ipsum, brackets, "TODO" or a link to `#`. This is the floor.
- **The h1 names what it is and for whom**, in the brief's own nouns: 2 to 8 words, 20ch, three lines at most, no full stop. Never a riddle, pun, question, command, greeting or mood. A place: what and where in 40 characters. A game: its name and genre. Understood in five seconds.
- **The sub-line is one sentence of 20 words or fewer**: how it works or the one difference, carrying one hard fact (a number, place, price or date) when the brief has one. 12 words on a type-led hero, up to 30 in two sentences to explain a mechanism, 80 characters on a place.
- **Section heads say what the visitor gets** in six words or fewer, with a noun that names a thing. Never a category label ("Features", "Why us"), a question (FAQ entries aside), a bare command or a colon title.
- **A button is a verb and what it brings**, 1 to 5 words, on one line at every width. Never "Learn more", "Get started", "Submit" or "Click here". The main action reads word for word the same in the nav, the hero and the close; the hero holds two actions at most.
- **Proof is only what was supplied**: quotations word for word with name and role, figures with unit and source in the sentence they prove, six logos at most in a static row. With none, the section is left out and listed as missing. No strip of figures over labels.
- **The voice is the brand's.** Use the customer's own words first; otherwise choose one register by buyer, price and character, never the warm, wry, modest, slightly literary voice every model writes. Voice holds, tone moves: prices, FAQ and forms go plain.
- **Put a fact where an adjective wants to go**, then swap in a rival's name: a line that still reads true is rewritten from the fact sheet.
- **Keep to the budget**: about 80 words a screen on tech kinds and 50 elsewhere, outside stand-ins, tables and FAQ answers; landing 700, pricing 500, waitlist 150. Under a heading 10 to 40 words; a card body 25 at most.
- **Sentence case, quiet punctuation.** No full stop after a heading, button or label; no em or en dash, exclamation mark, middle-dot string or arrow glued to a link; curly quotes.
- **The banned list binds**: hype words (seamless, effortless, unlock, elevate, supercharge, powerful, revolutionary, game-changing, world-class), "Not X. Y." runs, one-word triplets, "Meet X", blanket "AI-powered", virtue words about ourselves (honest, calm, simply). Fix with a fact, never a synonym.
- **Each device once.** Two-fragment heading 1 a page; contrast frames ("X, not Y", "rather than") 2 in all; negation run 1; pun on the name 1 and never the h1; footer sign-off 0; label above a heading 0.
- **Say each fact once, in one wording**, and call each thing by one name; an action keeps its name through the flow.
- **Form words do work.** A label says what goes in; a placeholder shows a format; an error sits by its field and says what to type, with no "Oops"; the sent line appears only after a real response and uses the button's words; a form with no endpoint says nothing was sent.
- **FAQ**: four to eight questions in the buyer's words, 60 characters at most; answers under 50 words, answer first.
- **Write strings whole**: no sentence assembled around a variable, plurals by the locale's rules, numbers and dates through `Intl`.

## The fact sheet and what may be claimed

Generated copy goes generic for one reason: missing input. With no facts, a writer fills a template with plausible inventions. So the specific has to come from the brief, never from style rules, and the first thing written is a fact sheet, not a sentence.

Write down what the brief, the customer's files and their own existing site state, word for word where possible. Each field feeds a part of the page.

| Entry | Contents | Used in |
|---|---|---|
| The thing itself | A single plain sentence with no adjective in it | The h1 and the sub-line |
| Its buyer | Who fits best, and who would do better elsewhere | The h1 or sub-line; a line in the FAQ |
| The present workaround | What they use now: a spreadsheet, the market leader, the shop down the road, or nothing | The pain line; a comparison |
| What differs | What holds here and nowhere else, with the evidence for it | The claims that earn a heading |
| The customer's phrasing | Words lifted from reviews, emails and quotations in the brief | The pain line; headings |
| Figures | Each with its origin | Inside the sentence, next to the claim |
| People | The names and roles the brief supplies | The about block; a quotation |
| Odd true details | A piece of history, an object, a habit, a word the house uses, the awkward fact | Texture that would otherwise be made up |
| A limit | What it cannot do, whom it does not suit, when it is shut | One admission per page |
| An enemy | A practice or a kind of tool to argue against ("re-keying invoices by hand"); never the reader | The pain line; one section |
| The offer | What it costs, the trial, booking terms, the single thing to do | Buttons; the close |

- **Nothing is invented**: no feature, claim or data; no testimonial, customer, logo, benchmark, statistic, customer count, price, guarantee, licensing or deployment fact, and no quantified outcome study, when the evidence is absent. Build with the brief's real content and subject matter throughout, never generic filler: copy can make a design feel as templated as its visuals.
- **A supplied fact keeps its strength.** Rewording must not harden it: "sorts transactions on its own" does not become "sorts every transaction", "you never file anything" or a FAQ answer that opens with a flat "No". Every absolute (every, all, always, never, none, instantly, guaranteed, 100%) and every yes-or-no answer needs the brief's own word for it; where the brief is silent the line stays at the brief's strength, or the question takes a marked slot. This is where a careful page still overstates: the invented testimonial is easy to see, the hardened paraphrase is not. (House rule, added after the first test builds: the page built with this skill failed its facts check on exactly this.)
- **A blank entry stays blank.** The section it would feed gets smaller or is dropped, and the report names what the customer still has to provide. The page never shows `[NEED]`, square brackets or "coming soon".
- **Go ahead on a thin brief.** Make the strongest page the known facts can carry. Questions follow [Process](process.md): two at most, only for what the page cannot be designed without.
- **Limits and enemies are taken from the brief or from what is plainly true of the trade** ("shut on Mondays", "runs on macOS only", "stairs only, rooms on three floors" when the brief says it). A made-up weakness is as invented as a made-up strength.
- **Order of preference for content**: real captured copy and screens; then real-looking specifics declared as illustrative; then an honest abstract idea. Never invented statistics, users, testimonials, partners, songs or interface presented as real.
- **Claims and configuration come from supplied truth**; illustrative values are labelled honestly (in the content data and the report, see "Missing facts"). Naming a concept and then ironising it is not a claim.
- **A mock-up or comp is held to the same rule**: the real product name and real content only, and no commercial claim, price, benchmark or date the fact sheet lacks. The rule limits claims, not media: a subject that lives in photographs keeps its photographs, as slots.
- **A draft kept outside the page** (a notes file, a plan) is held to the same rules as the page; the voice card and the part labels in it are not page copy.
- **References teach form only.** A studied site is a description: copy how it is written (plain, category first), never its words, code, pictures or signature effect.

## Voice and register

**Voice holds, tone moves.** Voice is the brand's personality and stays constant; tone is how that voice bends to the moment. A friendly brand is celebratory in a win and steady in a support reply. Voice lives in which facts are picked, the sentence shapes, the one admission and the microcopy.

| Moment | Tone |
|---|---|
| Hero, story, about | Where the voice is strongest |
| A success, first-run steps, an empty state | Warm; a light touch is allowed |
| Everyday actions and settings | Neutral and brief |
| Prices, FAQ, booking, forms | Plain facts: the reader here is anxious |
| Errors, destructive confirmations | Calm and plain, short and kind, no play at all |
| Data loss, security, privacy, payment, deletion, lost access, blocked work | Serious and explicit; warmth yes, jokes no |

### Where the voice comes from

Take the first that exists.

1. **The customer's own writing**: a writing sample, their old site, the brief's wording. It overrides every menu below, but never the integrity rules or the rules for the h1, headings and buttons. When the brand has an official line, use it word for word: in one judged round of launch films the brand's own line scored 7 where a stock line scored 4, and a stock tagline is the cheapest mark of generated copy there is.
2. **A voice guide in the brand kit** ([Brand and collateral](brand-collateral.md) reads one).
3. **The voice the direction's theme declares**, when the direction is built on a theme that has one (below).
4. **A register chosen from the catalogue** (below).

Wherever the voice comes from, write it as the owner would say it across a counter: the brief's own nouns, a real place, a number the customer gave, the verb a customer would use. Write the way the brand speaks, then cut half. It should sound like a writer with real phrasing: a sentence-length line with an aside, a parenthesis or a small joke is allowed when that is the brand's voice. Keep the tone conversational: plain verbs, sentence case, no filler, matched to the brand and the audience.

**Reading a voice from existing copy** (the customer's own site only; anyone else's teaches structure, never words). Collect the button and link text, the headings and the section text, and note:

- **Tone by marker words**: friendly (we, our, you, let's, welcome, thanks); formal (enterprise, platform, solution, leverage); technical (api, sdk, webhook, cli, schema); playful (lines ending in `!` or `?`, magic, rocket, sparkle, emoji). A tone wins only when it holds more than 40% of the markers; otherwise the voice is neutral.
- **Pronoun posture**: we to you, you only, we only, or third person.
- **Heading style**: Title Case, sentence case or all lowercase. **Heading length**: tight (4 words or fewer), balanced (8 or fewer), verbose.
- **The verbs on its actions**, from the imperative list (get, start, try, build, create, ship, deploy, launch, learn, buy, shop, explore, join, subscribe, book, download, contact, talk, request, watch).

New copy keeps that posture, case and verb set. Where they break a house rule (a title-case heading, "Explore"), the customer's established style wins on an edit and the house rule wins on a new page, unless the brand kit says otherwise.

### The default voice is out

Generated copy has moved past "elevate" and "seamless". What marks it now is attractive copy applied the same way to every page:

- **The same voice for every client**: warm, wry, modest, faintly literary, gently against big companies. A build tool ends up sounding like a yoga studio.
- **The same devices in every section**: a strip of three made-up figures, two-fragment headings, "X, not Y", "No X. No Y.", a dry joke to close each paragraph, a pun to sign off the footer, three polished quotations.
- **Sincerity claimed instead of shown**: honest, calm, quiet, actually, simply, carefully.
- **Invented detail meant to look specific**: a batch number, a percentage nobody measured, the same handful of names on unrelated pages.

Professionals use these devices too. Five things set their copy apart: the details are true, and often slightly inconvenient; each device appears once, where it hits hardest; every brand gets its own voice; the copy takes risks (it names an enemy, it admits a limit); and the page is uneven, dropping whatever has nothing true to say. Underneath it all is missing input, so the cure is facts and decisions, never synonyms. Write the default voice only when the customer asks for it, and then within the device budget.

### The voice card

Written on the plan, never on the page. One line of it goes in the report.

| Line | Holds | Example |
|---|---|---|
| Voice | The register | technical and dry |
| Pairs | Three "this, not that" traits | precise, not chilly; confident, not shouting; a joke only in the empty state |
| Person | Who speaks to whom | "you" for the buyer's gain, "we" for the work done; in feature lines the product is the subject |
| Sentences | Length and shape | 8 to 16 words for most; one longer, explaining sentence per section |
| Humour | Where it may appear | kept out of the hero, the FAQ and the prices |
| House words | Nouns taken from the brief | rota, shifts, cover, never swapped for a synonym |
| Never | What this voice refuses | praising our own virtues, punning on the name, a strip of claims |

A worked card for an expert design tool: traits expert, opinionated, refined; in three words, "expert, decisive, editorial"; direct (no "maybe consider"), specific (no "improve the vibe"), grounded in craft (no hype, no hedging). It keeps out hedging words (might, could, consider, perhaps), teaching tones for readers who already know the problem, and over-decoration.

A brand kit may bring a fuller voice guide, and one written for a customer may take the same shape: three to five traits; a voice chart (trait, what we are, what we are not; or trait, description, do, don't); the voice placed on four scales (formal to casual, plain to complex words, serious to playful, reserved to expressive); tone by context with one sample line each (marketing that leads with the benefit, "Plan a week of shifts in ten minutes."; documentation that instructs, "Run the command to begin."; errors that are calm and offer the fix, "Reload the page to try again."; a short success line, "Shift plan saved"); phrases "we sound like" and "we never sound like"; generic-to-branded rewrites; and banned terms with a reason each (the usual starter list marks Revolutionary and Seamless as worn out, Best-in-class as an empty claim, Synergy as jargon, and Leverage, to be replaced by "use"). Four tests apply to any line: does it sound like this brand, could a rival say it, does it reach this reader, does it fit what the brand stands for. The usual starter voice (professional, helpful, clear, confident) suits every business, so it is a blank form, never a voice to ship; a success line in such a guide that ends in an exclamation mark loses it under the punctuation rules.

### The register catalogue

Twelve registers, each modelled on how professional sites wrote from 2014 to 2021, before language models. None is a default. A register colours the sub-line, body text, story and microcopy; it never overrides the rules for the h1, the nouns in headings or the verbs on buttons. Any sample line written for a register is for a made-up client: learn the move, never the line.

| # | Register | Its moves | Fits | Fails when |
|---|---|---|---|---|
| 0 | The model's default | Warm, wry, modest, faintly literary; deadpan last lines; sincerity asserted through "honest", "calm", "quiet", "actually"; a figure strip, three polished quotations, a footer pun | Only a customer who asks for it | Used unasked: every model writes it |
| 1 | Facts only | Flat statements carrying names, dates and counts; third person, or a clipped first person; exclusivity proved by a rule or a fact, never claimed by an adjective | A strong track record, professional services, business infrastructure, clubs, consultants | The facts are thin, and it reads like an empty CV |
| 2 | Technical and dry, with proof | Each label backed by a hard figure; how it works as steps that start with verbs; real commands, interface strings and file names shown on the page; a category as the enemy ("most staging pipelines"); expert jargon kept deliberately, or translated once; the product as the grammatical subject | Developer tools, infrastructure, APIs, technical software | It turns into a spec sheet that names no pain, or drifts into abstractions ("clarity and momentum") |
| 3 | The founder's letter | First person; a named habit or category cast as the enemy; the reader's pain in the reader's words; one refrain repeated deliberately; a single argument running through every section, each paragraph inside the length limits; a plain human sign-off inside the text, never in the footer | Products with a stance, small software firms, anything founder-led that pushes against how things are done | The stance is borrowed, or the founder has nothing real to argue |
| 4 | Self-aware and playful | Deadpan about a modest product; the joke goes in the sub-line or a card, with the fact directly beneath; house words taken from the brief; microcopy in full voice; failures shown openly; hype words kept out, even as jokes | Drinks, snacks, small consumer goods, small studios, playful apps | The jokes are random, aimed at the customer, or attached to a serious purchase (money, health) |
| 5 | Literary and formal | Precise, slightly elevated words; "clients" rather than "customers"; sensory notes in short lists; materials and botanicals named; no exclamation mark, ever; the button states the price plainly | Skincare, fragrance, design objects, high-end retail | It goes ornate without precision ("an indulgent journey for the senses") |
| 6 | Proper nouns and restraint | Places, history, buildings and landscape carry the copy; slow physical verbs (face, wander, linger); no price and no quotation in the hero; the story told in three sentences and a date; never the word "luxury" | Luxury hotels, heritage houses, architecture practices, galleries | The brief has no real place or history to name |
| 7 | Sensory facts, second person, present tense | What the reader will see, smell, hear or hold, each literally true (the kiln, the opening hour, the stone floor, the weight in the hand); craft shown as a repeated step and a limit; one defining absence ("no clocks on the walls"); oddly human numbers; never a metaphor or a paragraph of mood | Cafes, food, bars, fitness, yoga, spas, anything taken in through the body | Every section goes sensory; prices and booking must stay plain |
| 8 | Historical scene | Starts at a dated moment rather than with the brand; streets, furniture and people given names; old photographs used as evidence, without captions | Restaurants, family firms, anything with real lineage in the brief | The history is made up or generic ("steeped in heritage") |
| 9 | Plain-spoken activist | The mission in a single measurable sentence; the difficult subject named plainly; owns the harm it does; buttons that do something for the mission; proof in figures and published reports | Mission-led consumer brands, non-profits, firms with real impact figures | The mission is a paragraph of abstract nouns ("empowering thriving futures") |
| 10 | Refusal and narrowness | Defined by what it refuses to do; scarcity told as an honest limit; makers named where the brief names them; a ritual presented as community | Makers, small batches, specialists, single-product firms | The refusal is invented to sound focused (and it uses up the page's one negation run) |
| 11 | The product as the hero | Hardly any "we"; the product is the subject of each sentence; a turn of phrase followed at once by a specification; one moment from ordinary life ("the charger cable behind the bed at 01:00") | Hardware, physical products, apps with one strong feature | A play on words has no fact beneath it |
| 12 | Hurried and conversational | Speaks to one busy person; asides in brackets; laughs at itself; casual section labels that still name the thing; lets the reader leave | Small studios, freelancers, portfolios, founder-run direct-to-consumer brands | It gets matey ("Same, honestly.") or the jokes push out the information |

**Choosing.** Pick one register per customer and borrow at most one move from a second. Decide by the buyer, the price and the customer's actual character. When the brief leaves it open, list the registers that fit and draw one, skipping the account's last three ([Process](process.md), P4); a shorter form of the same rule is to take the one least like the previous page written. Then apply the **nine-trades test**: imagine this voice on nine businesses in nine other trades; if it would suit any of them, push it further toward this customer.

Starting points by trade (a generic table: the last authority, named as a default when used):

| Trade | Try first | Avoid |
|---|---|---|
| Cafe, roastery, bakery | 7, 8, 4 | 0 |
| Developer tool, infrastructure | 2, 3 | 4 in the hero |
| Software for small businesses | 3, 11 | Abstractions ("clarity and momentum") |
| AI product | 2, 11 | "magic", "superpowers" |
| Agency, studio | 1, 12, 4 | Stacked category nouns ("digital brand experience company") |
| Portfolio | 12, 1 | A credits list with nobody behind it |
| Luxury hotel | 6 | The word "luxury" |
| Guesthouse, small hotel | 12, 7, 6 | "boutique", "curated experiences" |
| Fitness, yoga | 7, 10 | "the best version of yourself" |
| Architecture | 6, 1 | "spaces that inspire" |
| Course, teaching | 3 (as the teacher's letter); 7 for a physical skill | "transform your life" |
| Skincare, beauty | 5, 10 | "clean" or "glow" with no ingredient |
| Finance | 1, 3 | Jokes about money worries; unsourced savings |
| Hardware, appliances | 11, 2 | Adjectives in place of the specification |
| Game | Its own world and tone; for the studio, 12 | 0 on the store page |
| Drinks, snacks | 4, 9 | 0 |
| Repair shop, trade | 10, 1 | "passion", "quality you can trust" |
| Wedding, events, photography | 7, 12 | "capturing your special day" |

### A theme's voice

A theme used by the direction may declare a voice of two or three lines beside its ground, ink and faces. When the direction is built on such a theme, that voice is the starting register. Three kinds of declared voice, with what each overrides (and only inside its own direction):

| Kind of theme | Voice | Overrides |
|---|---|---|
| A loud fairground theme | Short, noisy and funny through precision: the count, the price, the date, at most one joke a screen. Headings in capitals, six words or fewer, closed with a full stop; body text in sentence case and the present tense, figures as numerals | Sentence case and the no-full-stop rule for headings |
| A workshop theme for made objects | Hand-set and exact about the thing: what it is, what it is made of, how many were made, which days the door is open. No superlatives; never "shop now" or "discover" | Nothing |
| A land and farming theme | Plain, with a unit on every figure (3.6 ha, 10 ml, 28 days, a pound sign on a price); no number without its unit, no pastoral adjective | Nothing |

Such a theme also fixes motion and controls, which belong to [Direction](direction.md), [Motion](motion.md) and [Components](components.md); they are noted here only so the voice is read beside its material. The fairground theme is mostly still: hover changes colour only, the active state presses the offset to 1px, nothing lifts, and its single allowed loop is a word marquee at 8s a cycle or slower. The workshop theme fades in once the fonts load, unrolls its strips once on `--ease-out` over `--dur-long`, pauses its "air" when off screen, and under reduced motion or with no script shows a still with the first item selected. The farming theme's fields keep the label inside the box (small and muted at the top left, the value under it) at 52px, with figure fields in mono; its controls are moulded keys 48px tall with a 6px radius, the primary tangerine with ink text and a lit inset top edge, the secondary white with a 1px rule, and the active state sinks by 1px.

### Person, humour and rhythm

- **Address the reader as "you"**, never "the user". "We" is for what the business does ("We answer within one working day"); in an error "we" reads as deflection, so the error speaks plainly ("Couldn't load your invoices. Check your connection, then try again."). An established first-person voice may stay in low-stakes copy where it still reads clearly. Never mix perspectives in one flow ("My account" beside "Your settings").
- **Possessives sparingly**: "Favourites" beats "Your favourites".
- **Humour is aimed at ourselves, never at the customer.** It belongs in brackets, asides and microcopy, not as the last line of every paragraph. Keep it out of the h1, the prices, the FAQ, an error and a destructive confirmation, and out of a serious purchase (money, health) except in microcopy. The playful register may put the joke in the sub-line or a card, provided the fact follows directly; most voice cards keep the whole hero joke-free.
- **No idiom, colloquialism or joke that will not translate** on a page that will be localised.
- **Rhythm used deliberately, and once**: a string of short sentences that builds a scene, a list whose last item surprises, a long sentence set beside a short one.
- **One voice, one vocabulary.** A product's existing copy sets its voice; a local edit does not invent a new one. If it is "Archive" in the menu, it is not "Move to storage" in the confirmation.

## Shape the page from the reader's questions

Text belongs in a design only to make it easier to understand and to use. It is content, not ornament, and earns the same economy as spacing and colour. Before writing, ask what the page needs to say and how saying it helps the visitor find their way. Let each written element do exactly one job.

**The order of work.** Fact sheet, voice card, the page's shape, then all the copy, before anything is built: the outline, every heading, the hero lines and the action words. The direction carries the tokens and the first-screen idea alongside, so neither waits for the other. Copy is delivered as content data beside each component, never as literals inside it, so every string can be edited without touching code ([Kit](kit.md)).

**The reader's questions** come in roughly this sequence: what is it; is it meant for me; why should I trust it; how does it work; what will it cost; what happens if something goes wrong; what should I do next. What they already know decides where to begin:

| The visitor | Start |
|---|---|
| Has not noticed the problem yet | Begin the sub-line with a familiar moment |
| Knows the problem | Name it in the customer's words, then the product |
| Is comparing | Lead with the mechanism: what this does differently |
| Knows the brand | The product, the offer, the price, the action |

- **A section earns its place only with true material from the brief.** Five full sections are better than eight stuffed ones. Counts follow the content: four real features make four cards, one quotation makes one, two plans make two, and a page without testimonials is normal.
- **Look for an organising idea** when the brief offers one (a menu that becomes the page, a timetable, a letter from the founder, a single object followed through every section) and let it break the template once.
- **Vary what sections hold**: a list, a table, a short letter, one longer paragraph, a heading with one line under it. The skeleton of label, claim heading, two-line lede and three cards in every section is the template showing. Section order is the page modules' subject.
- **Message hierarchy for any state or screen**: the one fact the reader needs now; the next available action; supporting context that changes the decision; the right tone for the moment. Say each idea once: if the heading explains the state, the line under it adds something new or goes.
- **Read only the headings and the hero.** They should tell this customer's story with nothing else on the page; if they do, the rest is the right length. Copy is half the design: the owner's nouns, a fact in every head, no line a rival could lift as it stands.

**Messaging frameworks.** A brand kit may arrive in this form, or a customer may ask for it; map it to the page, never paste it in.

- **The hierarchy**: mission (why the business exists), vision (where it is going), value proposition (what it offers), positioning statement (how it differs), key messages (what it says), proof points (why to believe it).
- **The four statements**: mission, "We [action] for [audience] by [method] so they can [outcome]"; vision, "A world where [aspiration]"; value proposition, "For [target] who [need], [brand] is a [category] that [key benefit]. Unlike [competitors], we [differentiator]"; positioning, "[Brand] is the [category] for [audience] who want [outcome] because [reason to believe]".
- **The architecture**: one primary message in one sentence; three to five supporting messages, each mapped to an audience need and a proof point; pitches at 10 seconds (spark interest), 30 seconds (problem, solution, difference) and 60 seconds (the full pitch with proof); a table by audience (pain, key message, action).
- **Five tests**: clear (no jargon), differentiated (a competitor cannot say it), credible (it can be proved), compelling (the audience cares), consistent (it fits the brand).
- **On the page**: the value proposition's category and audience become the h1; its key benefit and differentiator the sub-line; the supporting messages the section heads; each proof point sits beside its claim. Mission and vision sentences stay off a `persuade` page: "Our values: quality, community, passion" is the weakest about block there is.

**Formulas come last.** Named copy formulas (PAS: problem, agitate, solution; AIDA: attention, interest, desire, action; FAB: feature, advantage, benefit; Cost of Inaction; Before, After, Bridge; value stack; proof stack; story arc) order an argument, and they sort by need: urgency (Cost of Inaction, Scarcity), trust (Social Proof, Testimonial), value (FAB, Value Stack), action (AIDA, a call to action), story (Before, After, Bridge; Story Arc), data (Proof Stack). They are generic tables: use one only when the reader's questions and the fact sheet leave the order open, and say that it is a default. The urgency and scarcity formulas need a real deadline, limit or loss figure from the brief; the proof and testimonial ones need supplied proof. [Slides](slides.md) holds the full set.

## The first screen: headline, sub-line, action

The first screen says what it is and for whom, in one sentence, with the one action in working form and the thing itself ([Layout](layout.md) composes it).

### The h1

It names the category, plus the buyer or the place when the brand is unknown, using the brief's own nouns. It says what the product does for whom in plain words, so that it could not sit on another product's page, using facts the brief already holds.

| Form | Shape | When |
|---|---|---|
| Category and buyer | "Invoicing app for building firms" | Software; a service nobody knows yet |
| Category and place | "Butcher on Harbour Lane, Whitby" | Every place |
| Category and a true, unexpected promise | "Expense app that needs one photo" | The category is familiar and the twist comes from the brief |
| Category and one notable customer | "Booking system for the ward rounds at two clinics" | Only when the brief names that customer and allows it to be shown |
| Category and scope | "Contactless payments for food trucks" | Infrastructure; business software with a real scope |
| Category, place and year | "Inn by the river crossing since 1958" | The brief supplies the year |
| A narrow superlative | "The last night train to the coast" | The brief proves it, and the following line explains how |
| Name and genre | "Saltreach, a co-op fishing game" | A game |

- **Length**: 2 to 8 words, 20ch, three lines at most. Professional heroes use 2 to 9 words in a single clause and never pile up two adjectives; seven words is the right target for a type-led hero.
- **No full stop**, at the end or between phrases. Two ideas are split on a line break ("Find the leaks" over "Fix the worst first"), never "Find the leaks. Fix the worst first."
- **Give it a shape of its own.** Two clipped fragments in a row is the shape every model reaches for.
- **A place**: what and where in 40 characters at most ("Four-table bistro by the canal").
- **A game**: its name and genre ("Emberfall, a two-player puzzle game"), 40 characters at most on a product stage and 32 over a photograph, or the wordmark above an h1 that names the genre. The next line gives the release date or status from the brief ("On Steam from 4 June", "In early access", "Coming to consoles"), never a made-up date; that status is the first screen's hard fact. In testing, a game page that never said the game's name and showed only an abstract effect scored 3.5 to 5.5 points lower.
- **Never**: a riddle, a command, a mood, a question, a pun, a greeting, a slogan or a boast, or a brand line set over a plain sub-line.
- **Forms barred from the h1** (a greeting, an address to the reader's mood, a question, an instruction, an enemy, a bent idiom, product news) may appear in the sub-line, the first line of a section, the close or the page's single brand line, each paired with a fact. The reader's mood: "Forty invoices waiting since Monday? Each one is matched to its receipt before you look." An enemy: "Most signup forms want your whole history. This one wants an email." Product news, plainly: "New this autumn: the 8-litre model, at the same price."
- **The brand line**: at most one per page, never the h1. It holds the page's single pun or figure of speech, with a fact on the line beneath.
- **Outcome-led forms** ("{Outcome} without {pain}", "Ship {result} in {time}", "Get [result] in [timeframe]", "From [pain] to [benefit]") lead with a result where the house leads with the category. They are right when the visitor already knows the brand or the brief supplies the line, and every result, time and figure in them is the brief's. "The {category} for {audience}" is the house form itself. The other stock patterns fail a house rule each: "Stop [bad thing]" is a command; "The [adjective] way to [action]" rests on an adjective; "Why [audience] choose [product]" and "[Number] ways to [goal]" are article heads, fair in `read` mode; "[Old way] is dead. Meet [new way]." and "Don't [bad]. Instead, [good]." are banned shapes; "[Number]+ [users] trust [product]", "Join [company] and [company]" and "As seen in [publication]" need the supplied count, names and permission.

### The sub-line

- **One sentence of 20 words or fewer** that says what it is, for whom and the one difference, or how it works and the main benefit, with one fact or one mechanism and never a row of adjectives.
- **12 words** on a type-led hero. **Up to 30 words, in two sentences at most,** when a mechanism needs explaining (15 to 30 is the workable range for such a line).
- **A place**: the fact, 80 characters at most, with today's opening hours ("Pies, pasties and sausage rolls from 8:00, Monday to Saturday."); a hotel gives its room count and its town.
- It is a sentence, so it keeps its full stop.

### The hard fact and the actions

- **One hard fact on the first screen** when the fact sheet has one: a number, a place, a price or a date. None is invented to satisfy the rule, and a proof signal appears only if supplied.
- **One filled primary action**, a verb and an object, word for word as in the nav and the close; one quieter second action at most and only for a different job ("See prices", "Watch the demo"); none on a place. A worked example: "Physiotherapy clinic in central Bergen"; "Back, knee and sports injuries from €80 a session. Book online, most appointments within three days."; "Book a session", "See prices".

### The opener by page shape

Each of the 21 page shapes opens in its own way. Any sample opening line is a fixture to imitate for specificity, never to reuse; what the opener does is the part that transfers. Most of these shapes serve pages beyond landing, pricing and waitlist ([Layout](layout.md) and [Other pages](page-other.md) choose a shape). A sentence-led shape (First-person note, Beliefs first) may end every standalone sentence with a full stop; on any other house page the heading drops it.

| Shape | The opener |
|---|---|
| 01 Mixed tiles | Category plus promise in about five words; or the product class and its reader; or the scale and the job |
| 02 Long read | A time-stamped moment, then the explanation; or the cadence and the reader; or a verb and a count with no claim |
| 03 One statement | Three or four words that treat the craft as material; names the practice without explaining; a promise about method |
| 04 Figure first | The customer's own number first, then what it measures; never a number they did not give |
| 05 Product walkthrough | Opens on a real command; names the inputs and refuses abstraction; or three concrete verbs |
| 06 Questions answered | Real questions with short concrete answers: what it is for, how it differs (a fact, not a comparison), who built it (date, place, count; no marketing) |
| 07 Beliefs first | Commits and does not hedge: defines by refusal; a number with a paired declaration; a one-line principle |
| 08 Picture per screen | Captions are dates, places and plate numbers, never marketing |
| 09 Quote first | A story-shaped quotation attributed to its speaker, or a short principle signed by the studio. On a build only the customer's supplied words go here: their sentence, their number, the attribution as given |
| 10 Set in type | A foundry's voice: a line that refuses the verb; a date-anchored line that names the method |
| 11 Even range | Inventory headers dated with a count: the count, the season, one qualifier; no adjectives |
| 12 First-person note | A first-person, dated greeting: the name and a full stop; a moment, then the explanation; a colloquial opening plus a principle |
| 13 Link hub | A header for what sits below: names the sort and the scope; or three words that sum up the site |
| 14 Numbered stages | Numbered, declarative stage headings in process language (plain, versioned or roman numerals), three verbs |
| 15 Paired proof | A positioning statement beside a proof column: verbs and the audience |
| 16 Pinned tour | Pin one statement, then walk through it: three verbs for three panes; or name the data path, then explain each step |
| 17 Typeface showcase | A foundry's voice naming the face, the weights and the use |
| 18 Work grid | Names the volume and the era: counts with no adjective; "indexed by year" |
| 19 One big map | Names the path or the territory: the hops in order and where the product sits; tiers, regions, one running account |
| 20 Browse hub | Rail headings dated with a count ("Featured this week", "Latest", "By category"); a second line that breaks the template |
| 21 Live components | Opens on a real example: try it inline; every example editable and every output real; from install to first result in a stated number of lines |

## Section headings and body text

Say what the thing is and does in words a stranger grasps within five seconds. Write only sentences the owner would say out loud to a customer. No metaphor, poetry, coined term or advertising wording; the single brand line is the only exception.

### Headings

- **Every heading carries a noun for a thing**: the product, a part of it, the place, a plain section noun (prices, rooms, menu, hours, questions, how to find us, visit) or a numeral.
- **It tells the visitor what they will see or receive** ("Two bakes a day"), in 1 to 6 words, on two lines at most.

| Shape | Example | Use |
|---|---|---|
| The name, with a claim on the line under it | "Rooms and prices" over "Five rooms, each facing the harbour" | The default |
| A verb and the thing it acts on | "Quote jobs from the site", "Plan next week's rota" | Where the reader does something |
| A plain claim with its noun, or "we do X for Y" | "Pays staff the day they finish" | A benefit that is a fact |
| A figure from the brief | "140 problems, reset every Monday" | The number is the point |

- **Never**: a category label ("Features", "Our story", "Why us"; the one-word stage names of a staged page shape are the exception); a bare command ("Get started", "Come and see"); a question (FAQ entries may be questions, and the line beneath the close's heading may put one plain question when the register permits); a colon heading ("Focus: the app for"); a line that makes sense only after the page has been read ("The quiet part", "It remembers what you chose").
- **Two fragments** ("Five rooms. Two ways to book.") at most once per page.
- **One weight, one colour.** A heading is set the same way from end to end: no faded second half, and no word picked out in an accent, bold, italic or another face ([Typography](typography.md)). The claim goes on its own line beneath it. A two-tone heading is a named exception, never a default (see "Other approaches").
- **Card titles**: a verb and an object ("Flags clashing shifts"), one line, real words; never a coy label ("The market run") or an abstract noun ("Peace of mind").

### Under a heading

- **One line to two sentences, 10 to 40 words.** At density 1 to 3, aim tighter: a one-line intro and paragraphs of two short sentences. No paragraph runs past five lines at 1440.
- **A card body**: one or two sentences, at most 25 words, in the buyer's language, with a single concrete detail.
- **A price does the selling**, not a mood heading: "Rooms from 125 € a night with breakfast".
- **Lists**: four items at most, each a label of three words over a line of ten; five only for steps that cannot be merged; beyond that, use a table. A table holds five rows. When the customer supplies a set, its real count stands.
- **Benefit bullets**: the benefit as the label, then the proof or the detail as the line ("Quicker drafts" with "three layout options from one click"). The label sits on its own line or ends in a colon, never joined by a dash.

### Sentences

- **A fact in place of an adjective.** Any "fast" is followed, inside the same sentence, by its figure or its mechanism; the adjectives that survive are physical or measurable (hand-thrown, 12 mm, step-free). Proper nouns beat categories: tools by name, the street, the river, the tram route.
- **Be specific**: "Month-end closed in 2 days instead of 9", never "Work smarter and faster", when the figures are the brief's.
- **Benefit first.** Features are what it does; benefits are what that means for the reader. Lead with the outcome and let the feature prove it ("Nobody misses a shift change", then how the reminder works).
- **Show the mechanism as steps that open on verbs.** Explaining how it works persuades better than claiming it is good: "Photograph the receipt. The app reads the amount and the VAT. It files the claim on Friday."
- **The pain in the customer's words, before the product**, when the brief supplies them. **One admission per page**, plainly put, taken from the brief. **Proof next to the claim it supports**, from named outsiders in the brief.
- **Describe, do not sell.** Say what a thing is or does in plain terms; specific and legible to a newcomer beats clever.
- **Write from the visitor's side.** Name things by what the visitor understands, not by how the system is built: a person manages notifications, not webhook configuration.
- **Active voice by default**, with a named actor: "Save changes", not "Changes will be saved".
- **Plain words.** Pick words a tired reader understands first time, and cut each word that does nothing. Aim at a reading age of about 13 to 14 (a US eighth grade); keep jargon only where it is the audience's own vocabulary (a developer page keeps "webhook", a colour tool keeps "chroma").
- **Skip needless gender** ("Subscribers can post recipes", not "his or her recipes"). **Match the input device**: "tap" for touch, "click" for a pointer, "select" where either applies.
- **Rhythm**: pair a short line with a longer one; prefer verbs to adjectives; one idea per sentence; never three adjectives in a row ("fast, simple, powerful").
- **Let meaning set sentence length.** Short sentences land points; long ones carry explanations. Neither every line punchy, nor variety for its own sake.
- **Use the product's name again** instead of rotating "the platform", "the tool", "the solution".
- **Tightening**: cut filler, not meaning; plain language over jargon; short paragraphs, bullets and clear headings so the page can be scanned; essential information only, with marketing fluff and hedging removed; no heading that restates its intro; nothing explained twice.

To fix a vague line, put the category noun first, add one count, place or price from the brief, and drop the figure of speech:

| Vague | Plain |
|---|---|
| "Every order, handled" | Order management for florists |
| "Where the city swims" | Lido with a 50 m heated pool in Bristol |
| "Come and swim" | Day ticket 6 £, towel hire 2 £ |
| "Your words, sharpened" | Copy-editing service for academic presses |

### Show it instead of saying it

- **A picture sits beside short copy, never instead of it**, and text never fills a space a photograph should take. All words are live text, never lettering baked into an image.
- **Captions** are off by default ([Imagery](imagery.md)). Where a direction or `read` mode shows them they are facts from the brief (a date, a place, a plate number), never marketing.
- **The product's own interface text outranks marketing text.** Present a feature at the spot where a user comes across it (a new tab appearing in the product's actual navigation; in film, the camera moving in on the real "Export" button until it fills the frame as the headline) instead of a headline describing it. On tech kinds the stand-in carries most of the words.
- **Show the consequence, not a caption.** When copy names a capability, let the visitor watch its result (a price line crosses its threshold and a real notification appears; a cursor drags a misplaced word into place); the product performs inside the sentence. Where there is a claim and a proof, the proof comes first: run the flow, then say the line. When the claim is a consequence, show it on or beside the type; do not set the claim larger.
- **Make an abstract claim countable.** When a line names something abstract (a number of users, privacy, speed, "the top 1%"), turn it into an object or quantity the visitor can count or watch: a hundred identical dots where all but one go dim, a coin scanned until only a ghost made of dots is left, hundreds of cells in a grid that never stops moving past. People believe a quantity they can count or watch, not a larger number. How much of this moves follows the motion dial ([Motion](motion.md)).

## Copy by section

Each section has its own copy form, given in the table; layout is in [Sections](sections.md). The last column holds what goes with that form outside copy, so that it is read whole: "loops" are short card animations, and under the house motion rules they run only at motion 8 to 10 on a tech kind and hold still otherwise.

| Section | The words | Mistakes | Outside the words |
|---|---|---|---|
| Navigation with a menu panel | Bar labels: one plain word each, in the buyer's vocabulary (Product, Clinics, Pricing, Resources, Company). Panel links: the feature's name in 1 to 3 words, then what it does in 3 to 7 ("Online booking", "Patients pick an open slot"; "Reminders", "A text before every visit"). A panel card: a status word only if true, the name, one line ("Deposits", "Take a deposit when they book") | | A panel suits software with many products; the default nav is three to five one-word anchors |
| Navigation cards | Title: the product's name or its plain job. Line: what it does ("Treatment notes", "Notes built from your own templates") | | |
| Hero | In 2 to 8 words the h1 gives the category plus the buyer or place; the sub-line explains how it works and the main benefit, with one hard fact; the primary action is a verb and an object, identical in the nav, the close and the phone's action bar; one quieter action (none on a place) | | A sub-line of 15 to 30 words is a common alternative; the house holds 20 |
| Customer proof row | Title: who did what. Stat: the thing counted, 28 characters at most, in whole numbers, with its change plus a before value and an after value | Customers absent from the brief; a percentage standing in for the count; a carousel; cards turned into quotation cards | The before and after go on separate lines, never "Before x · After y" on one. Tech: the first card's stat loops, the other two stay still |
| Quotation with a figure | A before and an after, with no praise: "Month-end used to eat our whole first week. Now it's done by Tuesday lunchtime." beside "2 days", "to close the month" | | Still; on tech the number may carry the effect only when it is the page's one effect |
| Feature grid, two by two | An h2 of six words or fewer, its claim on the line beneath (one h2 of up to 12 words with a muted second half is a named exception only); titles are a verb and a concrete object ("Books appointments online", "Takes deposits", "Writes care plans", "Texts reminders"); one or two sentences per card with one concrete detail; no buttons in cards | Noun titles | |
| Bento | The wide card holds the main feature as a verb and an object, with a line or two ("Reads every receipt"; "Forward a PDF or snap a photo. Date, total and VAT are filled in for you."); small cards in 2 to 4 words ("Matches bank lines", "Tracks VAT", "Sends invoices", "Exports for your accountant") | | Visual as in the feature grid; on a product, photographs in every panel. Tech: the wide card loops, the small ones stay still; never two loops in one bento |
| Split, text left | Heading: the job and its result ("Spots risky clauses in contracts"); sentences in the order the picture plays ("Drop in a contract and each clause is compared with your firm's standard terms."); a link that names where it goes ("See how review works") | | The picture: a document rising from below with one phrase highlighted. Tech: the frame carries the effect only when it is the page's one visual, otherwise a plain lit ground; the main piece shows the text step by step, the small one the output; one loop |
| Chapter | Heading: a verb and the thing ("Every load in one place"); one sentence on what the visitor does there ("Price each load your customers send and book a truck for it, all from one screen."); named parts with a few words each ("Imports orders", "From email or a CSV file") | Fragments set half-transparent or tilted; the action hiding the only readable rows of the main screen; repeats that alter the template | A single loop per chapter; in a series, only alternate chapters loop; nothing revealed or scrubbed by scroll |
| App frame | The h2 says what the window shows ("All your pull requests, reviewed in one place"); the paragraph lists the steps in the order the window plays them | | One loop, on the open item (a button pressed, a reply written); the list stays still; nothing scrolls inside the window |
| Tabs tour | Labels: a verb and an object in 2 or 3 words, one grammar for all ("Book a session", "Move a booking", "Pay by card", "Follow exercises") | Tabs built from `div`s; labels that are nouns; a frame that resizes; one fragment shown on two tabs; tabs at all on a product, service or place page | The indicator slides on a click; only the visible screen loops |
| Steps | The heading carries the count ("Start invoicing in 3 steps"); each step is a verb and an object with one sentence ("Add your receipts", "Forward PDFs or snap photos."; "Check the matches", "Confirm the few it is unsure of.") | Arrows or staircase cards; oversized display numerals; panels of uneven height | Tech: the first card loops, the rest stay still; never chained or staggered |
| Product statement | A heading saying what the object does, with how it does it on the line beneath (both in one heading with the second sentence muted is a named exception: "The Corvo lamp lights a whole desk without glare. A single dial sets the brightness and shifts it from candle-warm to daylight."); facts as a value then its label ("900 lm" Brightness; "2,700 to 6,500 K" Colour; "8 W" Power) | | At 390 the h2 is 30px, the frame square, and the facts listed beneath it. A cut-out stays still; a technical product's object turns slowly and follows the pointer, with its own pause button |
| Photograph band | A short fact as the heading ("Made to order in Sheffield") and one sentence ("Every chair is cut, sanded and finished in our own workshop before dispatch.") | Two bands on one page; words over the subject or a busy patch; the hero's photograph used again | |
| Pricing, three plans | A line on how pricing works and the trial ("Priced per clinic. Every plan is free for 14 days."); each plan says who it suits ("For clinics with 5 to 20 staff") and its price with its period ("€49/month") | Cards that change height when the billing switches; a saving the prices do not bear out; plans for something that is not a subscription (a product, a place) | No ground; still; on tech the featured plan's border may be lit when that is the page's one effect |
| FAQ | Questions in the buyer's words, 60 characters at most; answers under 50 words that open with the answer ("Can I stop whenever I like?", "Yes. Stop in Settings and no further bill is sent.") | Questions the company would like to be asked; evasive answers; answers left shut | |
| Booking or enquiry form | Labels name what to enter ("Check-in", "Party size"); the button repeats the main action exactly; one line says when to expect a reply ("We answer within one working day") | A form that posts nowhere; over six fields; a success line with no send behind it; a placeholder in place of a label; errors shown only in red, or only at the top; a modal | |
| Scroll story | A title of 3 to 6 words per stage: the first stage is the page's hero line, the last is the payoff and carries the action. Body: one plain sentence from the visitor's side. Tags: 0 to 3 short proof chips ("Baked daily", "Delivered in 30 minutes"), supplied facts only | | Such stories are often built with a 2 to 4 word eyebrow in an uppercase style as a value label, and with stock buttons ("Get started", "See more"): the house drops the eyebrow and both stock labels |

The businesses in these examples are made up to show the form. Copy how the lines are built, never the lines themselves. Proof, quotations, customers and figures come only from the brief.

### Features and how it works

- **Show the mechanism as steps that open on verbs**, as under "Sentences".
- **Outcome first, with the feature as its proof.**
- **A moment rather than a use case**: "The bassist drops out at five; the stand-in has the set list by 5:01."
- **Examples carry real values** (amounts, sizes, times), never the word "customisable".
- **Let the product do the work**: interface fragments that carry the customer's own data, names and numbers. On tech kinds the interface carries most of the words.
- **Names are copy as well**: rooms, plans, blends and models named in the brief are used identically every time.
- **Card length follows the material**: a title (a verb and an object) plus one or two sentences; a card the brief says plenty about may run longer than those beside it.

### About and story

1. Open on a moment the brief supplies, not a thesis: the day the first kiln was fired, the first Saturday stall.
2. Anecdotes, a timeline or questions; never value pillars.
3. Setbacks and lucky breaks belong in the story when the brief records them: the first shop that closed, the bank manager who took a chance.
4. Founders shown as people rather than job titles, named only where the brief names them.
5. Values written as behaviours that carry a number: "Our farmers get 40% above the going rate". A rule, not an adjective.
6. Finish in a modest present tense, not a vision: "Nine of us now, still at the same bench."
7. Tell people how to reach them: the form, the address, the opening hours.

On a portfolio, the about holds a line on what the person does (a self-deflating word is welcome), what they make and who for, one or two dated projects, a single sentence of belief, and when they are free, as a plain date.

### Prices, FAQ, booking: the plain zone

- Here the reader is anxious, so the tone falls back to plain facts.
- Extras are literal and carry their price: "Checkout at 13:00 for 20 euro", "Kayak hire 25 euro a day".
- A true risk reversal sits beside the button: "Free cancellation up to 48 hours before".
- Admit limits in the FAQ: "There is no Windows version yet; today it runs on Mac only."
- Put the buyer's real objection and answer it flatly: "Can I leave with my records? Yes: export any list as a spreadsheet, whenever you want."
- The recommended plan is marked by the filled button and one word, "Recommended"; "Most popular" only when the brief says so.

### The close and the footer

- **The close** repeats what the hero promised, adds one fact from the brief, and carries the main action word for word, once, joined to the footer. Its last line is never "Learn more" or "Get started free".
- **The footer holds facts**: the brand, the current year, Privacy, Terms, the anchors, the street and district, and opening hours for a place. No sign-off, no pun on the name, no tagline under the wordmark by default; a closing line, where there is one, is a fact or the close's promise. Columns and social icons only for supplied destinations. "All rights reserved" is a stock line: leave it out unless the customer's legal text carries it. A copyright year older than this year is a finding.
- **A newsletter** is asked for once, in or just above the footer, with "Subscribe" or "Sign up" and an email field only; never in a modal, never twice. An email field is the close only on a waitlist or a page whose job is a list.
- **Credits**, only when an upload's licence requires them (the customer's own photographs need none; the product places no stock): one short line at the very foot of the footer naming where the pictures came from, never the photographers (for example "Photographs via Wikimedia Commons and Unsplash"), 110 characters at most, on one line from 1024px wide, linking to or opening the full credits list. Each entry in that list holds the author, the picture's page, the licence with its link, and where it was found, and reads `"Title" by Author, CC BY-SA 4.0, via Wikimedia Commons`, with "public domain, via Wikimedia Commons" for public-domain items, "public domain (CC0), via The Metropolitan Museum of Art" for a museum's, and films marked as films. A photograph cropped beyond its frame or printed counts as adapted and is marked so; the credit sits in that one line, never under the picture. Never a credit link per photograph in the footer: 18 or 20 such links read as a credit wall. Map data credits join the line. A page that shows real third-party logos adds "All product names and logos belong to their respective owners".

## Buttons, links and labels

### Buttons

- **A verb plus what the visitor gets, 1 to 5 words**, on one line at every width. Its verb comes from the action set: to transact (buy, order, pre-order, book, reserve, add, configure), to begin (start, try, get, sign up, join, subscribe, download), to look (see, watch, read, find, compare) or to reach out (contact, email, send, request). A bare noun only where the link opens that thing ("Pricing").
- **It says exactly what happens on use**: "Save changes", not "Submit"; "Start free trial", "Book a demo", "Get the checklist". Use a specific verb and object wherever the outcome is not obvious. The label describes what will happen, not the gesture that triggers it, and stays literal even when the register plays.
- **Never**: "Learn more", "Read more", "Get started", "Submit", "Discover", "Explore", "More", "Click here", "OK!", "Let's go!", or "Yes" and "No" on a dialog. "Continue" only as the second step of a flow.
- **One name per action.** The same noun and verb name the same thing everywhere, and an action keeps its name through the whole flow: a "Publish" button yields "Published". Consistency is how people learn their way around.

### The main action

- **It names the transaction**: "Reserve a table", "Order a birthday cake", "Start a free trial". On a place it is the brief's order or booking, otherwise "Get directions", never a side event.
- **It reads identically, word for word,** in the nav, the hero, the close or the booking block, and the phone action bar where the page has one, and appears as a filled button nowhere else.
- **Counts**: two actions at most in the hero, one on a place; ten different labels a page at most; one screen shows the main action twice at most (the nav's button and the hero's), and a third copy on one screen is a finding. Wherever a page adds a phone action bar, hide it while the hero's button is on screen.
- **A place.** A transaction ("Reserve a table", "Order flowers") is the button in the nav and the hero, and otherwise appears only in the booking block, the close and the phone bar. "Get directions" is never repeated: it is the hero's one button and the phone bar's, plus the nav's on a desktop only when the nav carries a button at all (it is usually better kept out of the nav), two on a screen at most. The nav otherwise says "Visit" as a word linking to the visit block; the visit block adds no second button for it; the footer gives the address linked to the map, never a button. Tested: three "Get directions" on a page read as clutter.
- **The one quieter second action** may be an easy way out for people still browsing, where the register allows it ("Look at the rooms first").
- **A risk reversal beside the button** only when the brief gives it: "Free for 14 days, no card".

### Links and labels

- **A link leads where its label promises**: to a section of this page (`#menu`) or to a real page. The word "here" is never a link; one target never carries two different labels; no link points into an answer that is shut; no route is invented.
- **Link text makes sense out of context**, because screen-reader users move through a list of the page's links: "Read the export guide", never "Click here". A lone "Learn more" fails the moment a second one appears on the page; where an inline text link must say it, suffix it ("Learn more about exports").
- **Short labels**: "Search", not "Search anything...".
- **A precise label beats a safe, vague one.** Name a navigation item for its contents ("Progress", "Library"), not a vague umbrella ("Home"); specificity makes the destination predictable. A nav has three to five anchors of one plain word each, in the buyer's words.
- **Helper text answers an implied question** and does not restate its control. Uncommon detail goes behind a disclosure.
- **An icon-only control is named for its action** ("Delete project"), never for its glyph ("Trash icon"); screen-reader names match the visible labels. The attribute is [Accessibility](accessibility.md)'s.
- **Alternative text** says what the image shows that the page needs; a decorative image has an empty one. In the product it is a content field beside the slot ([Imagery](imagery.md), [Accessibility](accessibility.md)). Never let punctuation, colour or an icon carry a message alone.
- **Badges**: no "New", "Beta" or "Pro" unless true and supplied, and then quiet text.

## Proof, figures and numbers

### Proof

- **Only what the brief supplies.** No invented review, rating, review count, quotation, testimonial, statistic, customer count, customer name, portrait, client, award, press line or product; no invented metric, logo wall or case-study count. The fix for one found is the customer's own number, a marked slot, or nothing.
- **Quotations word for word**, with the name and the role or town. A real quotation stays as written, lowercase and all: rough beats polished. Three polished quotations, each a small story with a number and a punchline, are a mark of generated copy.
- **Superlatives belong in other people's mouths**, fully attributed.
- **A rule in place of a claim**: "The tailor who measures you cuts the cloth" shows the craft without naming it.
- **Logos**: only real customers the brief names and that may be shown, six at most in a static row, as supplied files in their own colours; otherwise the name in text. More than six appear in one place only: a marquee, at motion 8 to 10, with eight or more supplied logos and a pause control ([Components](components.md)). A tool the product connects to appears with its real icon in its own colours when the file is supplied, never a redrawn copy.
- **No proof is acceptable.** Craft businesses, luxury and small places often carry no testimonials, and their photographs and facts hold the page up. With no proof the section is left out and listed as missing. Plain facts from the brief (a price, the hours, a count) go into sentences; a menu with prices, a timetable or a single-unit column is a content table, not a stat strip.
- **Claims that cannot be checked** ("Loved by 10,000+ teams", "10x faster") found in existing copy become quiet and specific only if the user confirms they are real; otherwise they are removed. Ask, and list them in the report.
- **Counts, live labels and urgency.** Show a waitlist, subscriber, member, activity or rating count only when it is current, verified and dated. Label content "live" only when a real-time source backs it, with its update time and a stale state. Claim limited seats or live status only when verified and timestamped. Explain early-access benefits without fabricated scarcity. Show real screenshots and only current verified ratings. Give a countdown's deadline as static text, with the time zone for a webinar. This binds waitlist and coming-soon, community, newsletter, webinar, app-store, event and real-time pages alike.

### Figures

- **No strip of figures over labels, and no big-number hero.** A supplied figure sits in the sentence it proves, or alone at display size with its unit and its source. A bare figure as the hero's only headline is a reflex: it is fair only when the customer supplied it, and then it is paired with the line that says what it means.
- **Numbers sit in sentences with their unit** ("4.5 hours a week"), beside the claim they prove, uneven where real (212, 38%). Never a number without its unit.
- **Small, oddly human numbers persuade more than big round ones**, when the brief supplies them ("45 seconds on each side", "the first tasting drew eleven people").
- **Round or not.** A number is printed as given. Where the form is open: a claim lands on a round value (100.00, 10%, 30:00) and product data lands on a specific, un-round one (522.14, 119, 112/500, $194.67). Round reads as a claim; un-round reads as real. So data inside a stand-in is never round, and a claim is rounded only if the true figure allows it.
- **A change states what it compares to**: "+12% vs last month", "3 fewer vs last month".
- **A claim that needs a citation** gets a numbered footnote near the footer, at 14px or larger.
- **Recompute every derived number before delivery**: a quoted saving matches the prices, totals in tables add up, a percentage matches its parts. Where the reader may check it, show the arithmetic once ("990 of 1000 requests at 80 ms, so P99 is 80 ms; 11 slow, so P99 is 600 ms").

### Each fact once

- **One value, one wording.** An opening time, a price or an address appears again, in identical words, only where it belongs (hero, visit panel, phone sheet, close, footer); one day never gets two sets of hours.
- **No echo.** A single fact (price, time, date, count) that turns up in four or more sections is filler; repeats within one section count once, and a statement or table whose rows naturally repeat a value is exempt. A section's last line never restates its heading.
- **One response-time promise** a page, from the brief, in the same words wherever it repeats. **One "Since [year]"**, from the brief.

## Missing facts, placeholders and sample data

### The order of resort

1. **Leave it out.** Any row, column or line whose only content would be a missing fact is removed quietly, never announced. A section the customer asked for but gave nothing to becomes its heading, a line saying what will appear there and one slot, or is folded into the section next to it.
2. **A marked slot**, for a fact the visitor needs in order to act (a price, a date, a venue). At most two per page, each listed in the report. If the page's job calls for more facts than the brief supplied, give slots to the two a visitor needs to act and leave the others to the report. The slot's text names what is still to come ("Venue to be announced") and looks like a blank to be filled, never like a link or highlighted text. The house form is a `span` carrying `data-fill` with the fact's name: padding `0 0.25em`, a 1px dashed border in the muted colour at 70% (`color-mix(in oklch, var(--color-muted) 70%, transparent)`), radius 3px, muted text, and `box-decoration-break: clone` so a wrapped slot keeps its outline. With the house tokens:

```tsx
{content.price.value ?? (
  <span
    data-fill="price"
    className="rounded-sm border border-dashed border-muted-foreground/70 px-1 text-muted-foreground box-decoration-clone"
  >
    {content.price.pending /* "Price to be announced" */}
  </span>
)}
```

3. **Declared fill.** Anything invented to complete a design (the rows inside a product stand-in, a made-up business in a demo) is flagged in the content data and listed in the report. Inside the product that is the placeholder declaration ([Kit](kit.md)). A sample shows the shape of the real thing (three dishes typical of the cuisine); it never asserts anything a visitor might believe: a price, a date, a person's name, a count, a review.

**Never on the page**: square brackets, lorem ipsum, "your name here", "Your headline here", "to be added", "TODO", a `{{price}}` or `{{testimonial}}` token, kit sample text, `[X]`, `123,456`, a link to `#` or an empty `href`. Write the real words in the product's voice, or drop the element. Use "Coming soon" only for what the brief says is on its way. No "sample", "(sample)", "examples" or "illustrative" tag, note or asterisk footnote, and no on-screen disclaimer: the declaration lives in the content data and the report. A target the brief itself gives is worded inside the sentence ("target 2 days").

A link whose address the brief does not give points at the section of this page that does most of that job, and the report names the address needed. A form whose endpoint is not given is covered under "Forms".

### What may be assumed

Prices, addresses, hours and dates come from the brief. On a live page none is assumed: a needed one takes a marked slot and the rest are left out. A product or service with no price in the brief shows none; "Price on request" only when the brief says prices are quoted that way.

Two assumptions are allowed, and only as declared fill on a demo for a made-up business or a draft the user asked to see filled: a coined brand name (below) and, for a place, believable hours and prices for its trade, un-round and in the local currency (2.90, not 3.00). Each assumed price, hour, date or place is flagged on its own field (mark the element `data-assumed`) and listed in the report, and assumed hours never drive an "open now" line.

### Sample data inside a stand-in

A coded product stand-in shows the product in use, so its data is real-shaped, and it is declared.

- **Plausible and specific**: believable names, brands and numbers for the industry; pricing that looks like real pricing; metrics that carry a decimal or an odd final digit; dates that vary across a list. Never `[X]`, `123,456`, "Project Alpha", "Your Brand Here", "Acme", a sender called "Name" with "Re: Update", lorem ipsum or round-number statistics: each proves that nothing real was gathered.
- **Specific, slightly odd, well-made content is the cheapest proof a product is real**: a real sender with its icon and app name, a timestamp, a line in the product's own voice, something the customer would really sell (a shop for second-hand film cameras, a niche playlist such as "Sea shanty jazz"). Take it from the customer's own material first.
- **Names fit the town, the trade and the generation**, and are never the default cast. In alphabetical order, people: Aisha, Amara or Daniel Okafor, Dana, Elara, Ines, Isla, Jane Doe, Jess, Lena M., Mara and Theo, Marcus, Maya, Nora, Priya (Nair, Raman, Shah), Sarah J., Tomas; companies: Acme, Apex, Brightloop, Fieldnote, Halcyon, Kestrel, Nexus, Nimbus, Northwind, Nova, Vertex, Zenith.
- **Addresses on `example.com`**, the brief's own field names, and no phone number in a real format.
- **Never a figure a visitor could take as a claim about the customer's business.** Where a stand-in could be read that way (a results dashboard on the customer's own page), use values that plainly read as samples ("Example Kitchen", round amounts).
- **A demo for a made-up business** (no real customer behind it): testimonials and team members get full, specific names that fit the audience and region; customer brands fit the trade the product serves (a logistics tool's customers should read as hauliers and freight firms rather than generic startups); one face never stands for two people. Every one of them is declared. On a real customer's page none of this is written.
- **Every word a stand-in or an animated fragment shows, in any state, is content.** The finished picture is the markup as written (a note, a slider's value, a figure, a transcript and its timer), so it reads without script; other states are stored beside the text they change (for example as `data-done`, `data-busy`, `data-note`, `data-msg` and `data-work` attributes) or passed in as options. A count keeps its words and only its figure changes: "4 of 5 on" becomes "3 of 5 on".
- **Demo material in a scroll scene is a placeholder.** In a shipped scene every picture, word and object belongs to the customer; the scene's words are real text in reading order, and the finished composition says everything without the motion. No caption explains the scene; no card chrome, chips or labels fly with the scroll. Its photographs are credited in the footer's one line, "adapted" for one cropped beyond its frame.

### Names

- **Person names come only from the brief.**
- **The brand's name comes from the brief.** One is coined only for a demo or when the user asks for a name: not a dictionary word, not a business that exists, and not a name models keep coining (Fieldnote, Halcyon, Kestrel, Nimbus, Nova). If a search tool is available, look the coined name up with its trade and as a domain; if the first ten results show a business in that trade or a well-known person with exactly that name, coin a new one. Put the queries and results in the report (or in a `names.json` beside the page, with `"searched": false` when no search was possible), or state that the name went unchecked. A default-cast name as the page's own name (its title or h1) must be fixed; one elsewhere (a logo row, a stand-in) is a finding.

### Contacts the brief does not give

Print what the brief gives exactly as it gives it, and never fill in what it leaves out. Each kind of contact is judged on its own: a brief with only a phone number still falls under the rules for address, email and company details.

- **Address**: just a street and a district ("Rue Oberkampf, Paris 11e") when that is all that is known; never add a house number, postcode or map coordinates. One street address per page (in the visit block and the footer, at 390 as well), never legible only on a sign in a photograph. Several branches: each name followed by its street. A studio that works by appointment says so.
- **No street in the brief**: print the district only ("Ostend, Frankfurt"), or the town when no district is named, never an invented street or number, and list the missing street in the report as the customer's to supply. Where the address is set as a typographic moment, it sets that district.
- **Phone**: only when the brief supplies one. Otherwise the page has no number, no Call button and no `tel:` link; a form headed "Ask for a call" can take their place.
- **Email and web**: a form, or an "Email us" button. Never print an email address, a domain or a social handle the brief does not give, and keep the social row empty unless the brief gives the accounts. A stand-in address uses the reserved `.example` domain (`hello@brand.example`), is never shown as text, and is listed in the report as the address the customer must supply.
- **Company details**: no register number, VAT or tax id, company number, managing director or court, and no imprint page. The legal row carries the brand, this year, Privacy, Terms and the credits line; an Imprint link appears only when the brief supplies the company's own details.

## Forms, errors and system messages

Form mechanics (field size, validation timing, focus) are in [Components](components.md); these are the words.

### Form words

- **A label says what goes in** ("Arrival", "Guests"). Never a question, and never a placeholder in its place: labels are persistent and visible.
- **A placeholder is a believable sample** written in the field's accepted format (`name@example.com`, `DD/MM/YYYY`), never an instruction.
- **Helper text** shows a known requirement before input, not only in the error. It says why information is asked for only when that is not obvious, and promises only what the brief promises ("Only for this booking.").
- **The button is the main action word for word** ("Request a table").
- **The confirmation names what went off, using the button's wording**: "Table request received. We'll reply by tomorrow evening." It appears only after a real response. A form with no endpoint says so plainly ("Nothing was sent: this form is not connected yet.") and never prints a success state.
- **A line under the form says when the reply comes**, when the brief gives it.

```ts
const form = {
  label: "Email address",
  placeholder: "name@example.com",        // a format, never the label
  button: "Join the waitlist",            // the main action, word for word
  invalid: "Write an email address with an @",
  sending: "Sending",
  sent: "You are on the waitlist.",       // only after the endpoint answers
  failed: "That did not go through. Try again in a minute.",
  unwired: "Nothing was sent: this form is not connected yet.",
};
```

### Errors

An error is an instruction, and it sits beside the field that failed. It answers three things: what failed; why, when that is known and useful; and how to recover or what alternative remains (retry, edit, a help link). It says which field failed and what to enter there: "Pick the day you'd like to visit".

| Not this | This |
|---|---|
| Password too short | Use 8 or more characters in your password |
| Invalid date | Type the date as DD/MM/YYYY |
| Oops! Something went wrong. | Couldn't save. Check your connection, then try again. |
| Invalid input | Upload failed: the file is larger than 20 MB. |

- **No blame, no "Oops", no exclamation mark, no apology, no cute interjection**, and never vague about what happened. The error speaks in the interface's voice, not a person's.
- **Phrase hints positively**: "Use at least 8 characters", not "Don't use fewer than 8".
- **Never an internal code as the main message**, and never a cause or a fix the system cannot know.
- **Be serious** about privacy, payment, deletion, access loss and blocked work.
- **When the same error keeps firing, redesign the interaction** so it cannot happen.

### Confirmations and status

- **Confirmations are calm and specific**: "Invoice sent to Dana". A success line confirms what was done, and mentions what follows only if that changes what the person should do next; routine successes stay short.
- **Status lines name the real operation**, with a concrete verb and a number or an object ("Checking 12 invoices"), three at a time at most, each different; a vague status line reads as filler. Loading text sets an honest expectation; show determinate progress when it is available and never invent progress.

| State | Pattern | Example |
|---|---|---|
| In progress | An "-ing" verb plus the object | "Saving draft…", "Loading orders…" |
| Done | The object plus a past-tense verb, without "successfully" | "Draft saved", "Invite sent to lee@example.com" |
| Failed | What did not happen, then what to do | "Draft not saved. Check your connection, then try again." |
| Unavailable | The reason, and what unlocks it, next to the control | "Add a card to go live" |
| Partial | A count for each outcome | "14 of 16 photos uploaded. Retry the 2 that failed" |

- Keep the in-progress and done strings parallel: "Saving draft…" resolves to "Draft saved".
- **Timing**: a spinner appears after 150 to 300ms and stays at least 300ms, beside its label; text ("Loading…") joins it past 2s. A form's status line shows "Sending" after 300ms; a failure keeps everything typed.
- **No toast, modal or confetti** for a form on a page: the line under the button carries it.

### Microcopy carries the voice

Write each of these the page carries: field labels and errors, the confirmation after sending, empty states, the 404 page, the newsletter confirmation, and a cookie notice where one is needed. Here a dry line is welcome, and a stock error beneath a carefully tuned hero gives the whole page away. The form rules above hold; the register shows in the words around them.

| Where | Form |
|---|---|
| Form error | "The kitchen rests on Mondays. Any day from Tuesday works." |
| Sent message | "Request received. You'll hear from us by 11:00 tomorrow." (the brief sets the time) |
| Empty state | "Nothing here yet. Notes from your first meeting appear once it ends." |
| 404 | "Nothing lives here any more. Menu and opening hours are on the home page." |
| Newsletter confirmation | "You're on the list. The next issue arrives on the first Sunday of each month." (its timing from the brief) |
| Field hint | "Only for this booking." (only what the brief promises) |

**Failure and emptiness are moments for direction, not mood.** An empty screen is an invitation to act: say what is empty, why it matters, and give one action. Never leave a blank, and never a shrug ("No results.").

## Case, punctuation and worn-out words

### Case

- **Sentence case** for headings, buttons, labels, nav items and table heads.
- **One capitalisation policy per element type**, applied to every instance: "Save Changes" beside "Discard changes" reads as sloppiness. Sentence case where a project has no policy; title case stays where it is the customer's house style.
- **No all-capital labels**, and nothing of 15px or under in capitals ([Typography](typography.md)).
- **No greeting headline** ("Welcome back, Sam!" with a waving-hand emoji); a title names its context.

### Punctuation

| Mark | Rule |
|---|---|
| Full stop | None after a heading, a button, a label, a list item, a caption or a table cell. Running sentences keep theirs, the sub-line included. A heading made of two sentences keeps the stop between them. None anywhere in the h1 |
| Exclamation mark | None in interface or page text, and never `!!` |
| Em dash, en dash, `--` | None: a comma, a colon, a full stop or parentheses instead. Write a range as "2 to 8". A brand voice that uses dashes keeps them |
| Hyphen | Compounds keep theirs ("co-op", "pre-order"). A spaced hyphen standing in for a dash, and a `WORD - fragment` label, are out |
| Quotation marks, apostrophe | Curly quotes and a true apostrophe, one style chosen once |
| Ellipsis | The single character `…`, never three full stops |
| Units | A non-breaking space before a unit |
| Middle dot | No meta string joined by dots ("A · B · C"): use line breaks, columns or hairlines. One dot in a byline, a caption or a live state is legal |
| Arrow | None glued to a link's or a button's words |
| Emoji | None as an icon, a bullet or decoration |
| Last line | No single word alone on a last line: `text-wrap: balance` on headings, `pretty` on body ([Typography](typography.md)) |

### The banned list

A banned word always stands where a fact should be: "seamless" where the set-up steps belong, "robust" where the failure case belongs, "powerful" where the figure belongs. Replace it with the fact, never with a synonym.

- **Hype and filler words**, grouped by the claim they fake:
  - novelty and speed: cutting-edge, future-proof, game-changer, game-changing, next-generation, next-level, revolutionary, revolutionize, state-of-the-art, supercharge, transformative, turbocharge;
  - rank: best of breed, best-in-class, enterprise-grade, industry-leading, mission-critical, unparalleled, unrivalled, world-class;
  - ease: all-in-one, effortless, magic, seamless, streamline, superpowers;
  - verbs that promise without saying: boasts (for "has"), delve, elevate, embark, empower, garner, harness, leverage, reimagine, unleash, unlock;
  - weight without content: bespoke, holistic, interplay, intricate, meticulous, multifaceted, myriad, paradigm, plethora, powerful, robust, synergy;
  - ornament: beacon, nestled, realm, tapestry, testament to.
- **Blanket "AI-powered"** on everything. Say what the feature does.
- **Stock lines**, grouped by what they pretend to say:
  - the times we live in: "In today's fast-paced world", "In today's landscape", "Built for the modern team", "The future of X is here", "the future of", "Imagine a world where";
  - power and change: "Unlock the power of", "Unleash the power", "Leverage the power", "Harness the power", "Unlock your potential", "Take it to the next level", "Transform your workflow", "Transform your business", "Ready to transform your X?";
  - the crowd: "Join thousands of", "Trusted by teams worldwide", "Trusted by leading", "Trusted by the world", "quietly trusted by";
  - ease: "X made simple", "at your fingertips", "in just a few clicks", "one-stop shop", "Look no further", "Say goodbye to", "seamless experience", "seamlessly integrate";
  - growth: "drive engagement", "drive growth", "drive results", "boost your productivity";
  - address and filler: "Whether you're A or B", "Meet X", "Here's the thing", "Let that sink in", "Enter your email below".
- **Slogan shapes**: "Not just X. It's Y."; "Not only X but also Y"; "It's not just a X, it's a Y"; the rebuttal cadence ("Not a feature. A platform.", "X. No Y.", "X. Just Y.") three or more times on a page; triplets of one-word sentences ("Faster. Smarter. Yours."); benefit trios; "where X meets Y"; a chain of puns on the name.
- **Sentence shapes**: the "-ing" tail hung on a fact (", making onboarding a breeze"); a question answered straight away ("The outcome? Two days saved."); the colon reveal ("Only one thing changed: X"); "serves as", "stands as" or "plays a key role" in place of a plain "is" or "has".
- **Dead metaphors**: hub, ecosystem, landscape, journey (except for travel), "the world of", "in the X space", "in the heart of". Name the street or the thing.
- **Virtue words about ourselves**: actually, calm, carefully, dependable, genuinely, honest, intentional, quiet, simply, steady, thoughtful, truly. Show the virtue with an admission or a fact; a page never calls itself honest.
- **Hedging**: might, could, consider, perhaps, where the brand is sure.
- **Process talk**: "We've added", "Here are 3 reasons", "Below, you'll find", "This section shows". A page never describes itself or how it was made.
- **In the hero**: metaphors, slogans, greetings, boasts, questions. **Anywhere**: made-up concepts given capital letters ("the Proof Layer"), programme names nobody explains, slang or jokes inside labels, paragraphs of mood, a full-screen band holding a literary quotation, a version string in marketing copy, a disclaimer printed on the page ("illustrative imagery").
- **Residue**, the strongest single tell: "Certainly!", "I hope this helps", "[Company Name]", Markdown asterisks or `##` on the rendered page.

A word used literally in the trade stays: bespoke suits, a seamless stocking, a safety harness, an elevated walkway, the realm in a fantasy game. So does the customer's own name ("Unlock Escape Rooms"). Hype words stay out even as a joke. If a line could be pasted into any launch, rewrite it or delete it. [Tells](tells.md) dates this list and explains each entry; it must be revised as generated copy changes.

### Device budgets, per page

None of these devices is banned; each works once. The fault is reaching for them by default. Going over budget is a finding; twice the budget plus one is a tic, fixed before anything else (three two-fragment headings, five contrast frames, five virtue words).

| Device | Allowed per page | Why |
|---|---|---|
| Two-fragment heading, "X. Y." | 1 | Put it where it hits hardest |
| Number-pair heading, "Four X, one Y" | 0 to 1 | The habit models repeat most |
| Negation run, "No X. No Y." | 1 | Only if every item is a refusal the buyer can verify |
| Contrast frames ("instead of", "rather than", "without the", "isn't", "X, not Y") | 2 combined | Ban one form and the writer moves to the next, so count them as one and state the positive fact |
| Dry last line on a paragraph | 2, not consecutive | Most paragraphs close on information |
| Pun on the name or on its metaphor | 1, never in the h1 | It is the page's single brand line |
| Footer sign-off | 0 | Footers carry facts |
| Figure strip | 0 | A supplied figure belongs in its sentence |
| Virtue words about ourselves | 0 | Literal uses do not count ("a quiet carriage", "calm sea", "genuine leather"), and two slips are tolerated |
| Lists of three | Only when there are three things | Never in back-to-back sentences |
| Step numbers on cards | Only where order is the content (the steps of a booking) | Never on features that can be read in any order |
| Label above a heading | 0 | Small type may sit before a heading only when it carries a fact (one or two such labels a page is the common alternative) |
| Testimonials | Only the brief's | With name and role or town; zero is fine |
| Response-time promise | 1, from the brief | Worded identically each time it appears |
| "Since [year]" | 1, from the brief | |

### What the rules themselves breed

Once a fix is in, look for the habit that took the old one's place. Break any rule that made a sentence worse.

| Rule | What it breeds | Remedy |
|---|---|---|
| No em dashes | Comma splices, or nothing but full stops | Colons, brackets and semicolons where they sit naturally |
| No "not X but Y" | "without the", "instead of", "rather than" | Count all of them together and say the positive |
| No hype words | A soothing vocabulary: quietly, steady, honest, practical | A fact wherever an adjective wanted to go |
| Avoid threes | Pairs everywhere | As many items as truly exist |
| Be specific | Invented anecdotes and figures | Back to the fact sheet, or a plainer line |
| Short, punchy sentences | Fragments drummed one after another | Let one sentence per section run long |
| End strong | A moral or a quip closing every paragraph | Close on information |
| Add personality | A joke in each section | A humour budget, used up in microcopy |
| Vary section length | One giant and one tiny section on every page | Length set by the material |
| The same rule pack on every page | A fresh uniform house style | Compare pages for sameness |

**Leave these alone; they are not tells**: correct grammar; a plain "is" or "has"; "in order to"; a lone transition word; title case where the customer's house style uses it; a single "no card needed" when that is true; a narrow superlative the brief can back up; a refrain repeated deliberately; three items in a list when three exist; anything the customer wrote themselves (a banned word in it is waived, the brief being the reason); selling on a sales page, because persuasion is the genre and the test is whether it rests on facts.

## Word budgets

**Per screen** (a 1440 by 900 window), counting headings, lines, card titles and bodies, buttons and labels, and not the words inside stand-ins, diagrams, code, tables or FAQ answers:

| Density | Tech kinds | Other kinds |
|---|---|---|
| 1 to 3 | 60 | service 34, place 44, product 47 (measured figures) |
| 4 to 7 (the default) | 80 | 50 |
| 8 to 10 | 100 | 65 |

In testing, a fintech page at 117 words a screen read as wordy, so 100 is a ceiling, not a target. The hero is a headline, one sentence and its actions; a short hero gets its height from the visual or the headline, never from extra copy.

**Per page**, counting every visible word outside the footer and stand-ins: landing 700 (450 at density 1 to 3, 900 at most at density 8 to 10), pricing 500, waitlist 150. Longer copy belongs on other pages.

**When over, cut in this order**: the second sentence below a heading; each card body, down to a single sentence of 12 to 18 words; the fourth card; any list a stand-in already shows. On tech the interface says the rest.

**Per element:**

| Element | Length |
|---|---|
| h1 | 2 to 8 words, 20ch, three lines; a place 40 characters; a game 40 characters, 32 over a photograph |
| Sub-line | 20 words; 12 on a type-led hero; 30 at most; a place 80 characters |
| Section heading | 1 to 6 words, two lines, 30ch, one weight and one colour |
| Section intro | One line |
| Text under a heading | 10 to 40 words, one line to two sentences; no paragraph over five lines at 1440 |
| Card title | One line, a verb and an object |
| Card body | One or two sentences, 25 words |
| List | Four items (five for steps): a three-word label and a ten-word line |
| Table | Five rows |
| Button | 1 to 5 words, one line |
| Nav anchor | One word; three to five of them |
| Menu panel link | A name of 1 to 3 words plus 3 to 7 words |
| Tab label | 2 or 3 words |
| Small bento card | 2 to 4 words |
| Stat label | 28 characters |
| FAQ | Four to eight questions (six by default) of 60 characters; answers under 50 words |
| Sentence | Mostly 8 to 16 words; one long one a section |
| Credits line | 110 characters |

## Translation, plurals and right-to-left copy

Layout for long strings and mirrored pages is in [Responsive](responsive.md).

### Strings that survive translation

- **Write whole messages.** Never build a sentence by gluing fragments around a variable (`"Your basket has " + n + " items"`): word order differs between languages. One message with placeholders, with variables and numbers kept structured so a translator can reorder them.
- **Plurals by the locale's rules**, never `n === 1 ? "" : "s"` or a hand-rolled English suffix: many languages have more than two plural forms. Hard-coded plurals show as "1 members" and "0 member". Use an i18n library's plural message, `Intl.PluralRules`, or separate strings per count.

```text
basket.items = {count, plural,
  =0 {Your basket is empty}
  one {# item in your basket}
  other {# items in your basket}
}
file.shared = {person} shared {file} with you
```

`=0` is an exact match for zero, while `one` and `other` are plural categories; translators add `few` or `many` for languages that have them. With no library, get the category from `new Intl.PluralRules(locale).select(count)`.

- **Numbers, dates, currency, units, lists and relative time go through `Intl`** with the user's locale, never a hand-built string. Guard null first: a raw number shows as `1284`, `1,284.000000001`, `NaN` or `undefined`.

| Kind | `en-US` result | Formatter |
|---|---|---|
| Money | `£1,250.50` | `new Intl.NumberFormat(locale, { style: "currency", currency: "GBP" })` |
| Size | `640 kB` | `new Intl.NumberFormat(locale, { style: "unit", unit: "kilobyte" })` |
| Date | `March 3, 2027` | `new Intl.DateTimeFormat(locale, { dateStyle: "long" })` |
| Relative time | `tomorrow` | `new Intl.RelativeTimeFormat(locale, { style: "long", numeric: "auto" }).format(1, "day")` |
| Alternatives | `Kai, Lea, or Mo` | `new Intl.ListFormat(locale, { type: "disjunction" })` |

`Intl.DateTimeFormat('de-DE')` gives 15.1.2024; `Intl.NumberFormat` with `style: 'currency'` and `currency: 'USD'` gives $1,234.56. Never join names with `", "` and `" and "` by hand, and never call `toLocaleDateString()` without a locale.

- **Allow expansion** rather than abbreviating early. **Keep one term per thing**, in a short glossary when inconsistency spans a product; never vary words for literary effect in an interface. Plain language, without flattening terms the audience knows.
- **UTF-8 everywhere**; test CJK, emoji (2 to 4 bytes), Latin, Cyrillic and Arabic scripts.
- **Digits and calendars follow the locale.** Persian (`fa-IR`) and Arabic locales use Eastern Arabic-Indic numerals: format with `Intl.NumberFormat` for the locale (`fa-IR` gives ۱٬۲۳۴, `ar-SA` gives ١٬٢٣٤), never hard-coded Western digits. Persian users expect the Solar Hijri (Jalali) calendar and many Arabic speakers the Hijri calendar: `Intl.DateTimeFormat` with the right locale or calendar (`'fa-IR'`, `'ar-SA-u-ca-islamic'`).
- **Arabic-script letters.** Preserve the Zero-Width Non-Joiner (U+200C) in Arabic, Persian, Urdu, Pashto and Kurdish: Persian and Kurdish use it between the parts of a compound, a sanitiser that strips it changes meaning, and it is never normalised away. Persian uses ی (U+06CC) and ک (U+06A9) where Arabic uses ي (U+064A) and ك (U+0643): keep the original form in storage, and treat the corresponding letters as equivalent in search and validation so either keyboard matches. Rejecting one variant locks users out.

### Arabic copy

- **Punctuation**: the Arabic comma ، (U+060C), semicolon ؛ (U+061B) and question mark ؟ (U+061F). No space before punctuation and one after it. Quotation marks are guillemets «» or curly double quotes, chosen once.
- **The copy rules hold**: no exclamation mark, no greeting headline, no full stop on labels and buttons.
- **Hype counts as hype in Arabic too**: the equivalents of revolutionary, magical, amazing, limitless, the best ever, at the press of a button and AI-powered. Say what the thing does.
- **One register.** Copy that reads translated (English word order, the Arabic definite article stuck onto English words, a different register in every label) is rewritten in a single register: Modern Standard Arabic by default, a dialect only if the brand genuinely uses one.
- **Short labels**: the Arabic word for "Search" alone, not "search for anything...".
- **Mixed text.** Inside an Arabic sentence, wrap Latin words, numbers, code, email addresses and links in `<bdi>` or give them `unicode-bidi: isolate`, so that "Al-Fatiha" or "v2.1" does not pull nearby punctuation to the wrong side. Signed numbers and changes (+12%, -3) go in `<bdi dir="ltr">`, or the sign jumps to the far side and reads "12%+". User-typed content (names, titles, search queries) goes in `<bdi>`, which takes its direction from its first strong letter; `dir="auto"` belongs on an inline element only: on a table cell or a block it flips the whole cell's alignment and spills into the neighbouring column.
- **Scripture and quoted text.** Quranic verses, hadith, poetry and every other quotation are reproduced exactly, diacritics included, from a verified original; never rewritten, cut off mid-verse or invented. Placeholder scripture is replaced with real text from an edition the user names, or the exact slot is left and the report says so.

### Chinese copy

Short sentences of about 50 characters at most; direct verbs (检查, 决定, not "perform a check"); at most two 的 in a sentence; number boundaries stated (超过 3 次, 不超过 1 秒); concrete results in place of set phrases (avoid 赋能, 全方位, 至关重要).

## Explaining instead of selling

For a page or a section in `read` mode (a documentation home, an explainer, a how-it-works block that teaches), these writing rules apply. The reader will act on what the page says and may check it.

- **The conclusion is read first.** Every later block supports, qualifies or applies it; stop once nothing is left to support.
- **Give the reader what acting requires**: why the conclusion holds, how to verify it, and where it stops holding. Whatever a careful reader would ask next earns a block, a table row or a scope line.
- **One question a block, one claim a sentence.** The text does not repeat what a table or diagram already shows; it adds the reason or the exception. Here a specific question is the preferred block title, which the house rule against question headings does not reach.
- **One term per thing** across the title, the blocks, the diagram labels and the table headers, preferring the reader's own term, so that a name in the text can point at the node that carries it.
- **Results come with evidence**: a number and its unit, a file location, a citation. Cite every claim the reader cannot verify alone (protocol details, thresholds, benchmark figures, API behaviour); an uncited rule of thumb is labelled as such or dropped. Recompute derived numbers and show the arithmetic once.
- **State the boundary of the claim in one scope line** ("TLS 1.3, first visit, no proxy"), and put the unknown, estimated or illustrative status of any value there. Keep it to about 50 characters.
- **An instruction puts its condition first, then the imperative**: "If the import stops at row 4,000, split the file and run it again." When the reader must act or verify, end with a checklist, one concrete check per item.
- **English**: short sentences, below about 25 words (28 is the hard warning point), everyday words (because, before, to, use), active voice with a named actor; four sentences per paragraph at most.

## Editing copy that exists

- **Inventory first.** Find where the copy lives (components, locale files, a content store) and read the copy around the change. Note which noun names each object and which verb names each action, the case each element type uses, and any style guide. New copy reuses those terms; a synonym counts as a finding only when it leaves one thing with two names.
- **A deliberate brand voice is not a defect.** Flag a departure from plain language only if it causes inconsistency, ambiguity, a translation risk or a tone wrong for the stakes. A rewrite that only suits your own preference is not a finding.
- **A redesign keeps the words** unless a copy rule names them. Wording that fails one (the banned list, a label above a heading, the screen budget, template punctuation, the echo) is tightened from facts already on the page, and the report lists every changed line, before and after. A label above a heading is never simply dropped: if the heading below it is figurative, the plain label takes its place ("Opening hours" above "When to find us" becomes "Opening hours"). Legal terms, disclaimers and consent wording are never rewritten. If the user asks to keep every word, the copy stays verbatim and those rules only report notes.
- **Ask before changing a factual claim, a legal meaning or a term that may be domain-specific.** Keep terminology, capitalisation, punctuation and factual copy consistent across the change.
- **Proofread every line and every brand name against the customer's material** and correct typos: a misspelling carried over from that material is a copying error, not a style.
- **Audit the whole path, not isolated strings.** Look for nouns, verbs and actions that could mean two things; in-house jargon, or knowledge the reader is assumed to have; labels, outcomes and states left vague; consequences, recovery or timing left unsaid; terms and capitals used inconsistently; headings, intros, helper text and confirmations that repeat each other; text that breaks at real widths or once translated; a tone deaf to stress, risk, success or urgency.

## Check the copy

Before the page is built, and again at review:

1. **Count what can be counted**: the banned list, the device budgets, residue, lengths (see "Checks"). Fix every tic; for each device over budget, either fix it or keep it deliberately and give the reason in the report.
2. **The swap test.** Drop a rival's name, or the same trade in a different town, into the h1, the sub-line and every heading. Any head that would still work on the rival's page is rewritten around a noun only this brief owns: "Tools that work for you" fits anyone; "Quotes that price themselves from the drawing" fits one product.
3. **Three questions for every line**: could the reader picture it; could it be shown to be false; could only this business have said it. Precision beats cleverness: name the place, the time, the material, the outcome ("Bagels out at six, sold out by nine"). A pun is a second-draft move, once a page at most.
4. **Read it aloud, as the customer.** Is it clear what the product does? Strike any sentence the customer would never say about their own business.
5. **Headings alone.** Read only the headings and the hero: do they tell the offer?
6. **Sameness across pages.** Where the same account or session has other pages, set their first headings beside this page's and note any heading phrases they share. A cadence or joke that recurs across pages is a tic: break it.
7. **Over-correction.** Look for the habit that replaced the one removed.
8. **A fresh reader**, where one can be spared: hand it the page's text alone and ask: what is this, who is it for, why choose it over the alternative, what does it cost, what would make you hesitate, and which three lines could sit on any website. Never iterate to beat an AI detector.
9. **The review list**: the voice is the brand's and the tone suits the moment; nothing from the banned terms; the value proposition and the main action are both clear, and the action is worth taking; the key messages hold and no two claims contradict; the differences are stated; benefits lead and features prove them; the audience is spoken to directly, in the product's own language; every control names its action; every error names the problem and the way out; the whole thing is proofread.

**What the report says about the copy**: the voice card in one line; every marked slot; every piece of declared fill and every assumed value; each fact the customer must supply; each unverifiable claim removed or awaiting confirmation; each over-budget device kept on purpose, with its reason; and a coined name's search, or that it was not checked.

## Copy in other outputs, and the skill's own replies

One line each, with the owner. None of these changes a page rule.

**Film** ([Film](video.md)):

- On-screen claims are the hero headline, sub-head and feature titles compressed to phrases of 2 to 6 words, at most two phrases a beat, a verb plus a noun, in sentence case; no on-screen sentence longer than about 7 words (the measured films ran 3, 4 + 2, 5, 3 + 4, 5 + 4 and 4 + 3 words). At headline size (7 to 11% of frame height) a four-word phrase reads in about 1.2s (36 frames).
- To take copy from a site: collect its h1, its h2s, its button labels, input placeholders, figures and meta description; pick one claim for each beat; cut it down to 2 to 6 words; keep the longer original as the voice line.
- Real site numbers are hero figures at 22 to 29% of frame height; a claim ends on a round value and product data on a specific one. Counters skip values (2, 3, 4, 6, 7, 8, 9, 10 percent, omitting 5), hold 1 to 3 frames a value, with step sizes decaying toward about 0.07 (15 to 23 steps in 0.5 to 0.9s); never tween digits.
- A sentence-case line with a full stop sounds like a person ("All set."); Benefit Lists In Title Case look like a template. One sentence across a 16s film is allowed, as is sentence-length type with an aside ("(even yours)").
- A tagline under the logo is a default: none, and the mark begins at 1.5 to 1.9 times its size and settles over 2.5s.
- If the key word is about growth or scale, cut directly from the small line to that word cropped at about 4 times (or leave a visible gap for the term, fill it last, then punch in about 3 times): the size jump performs the meaning. When one word of a finished line must trigger the next scene, erase the other words (a blur-out from the left) instead of enlarging the key word.
- It sounds like the brand at the level of the phrase, with silence before the hit: writing without a skill was often the best part of generated films ("We were done before the logo was."), official launch lines beat stock ones 7 to 4, and music that ignored the edit scored 5 against 7. Deliver at about -14 LUFS integrated, true peak at or under -1 dBTP, with a small loudness range.

**Diagrams** ([Diagrams and charts](diagrams-charts.md)): a label gives a tool its real name (Slack, Stripe), a step its result ("Invoice sent", "Parcel booked"), a place its city, in one to three words; believable numbers in the meta lines (3,917; 22 ms); no jargon nodes ("Intelligence layer", "Core engine"): the core gets the name the product gives it.

**Posters and canvas pieces** ([Brand and collateral](brand-collateral.md)): text is a rare gesture. Never paragraphs; only essential words built into the composition, small labels with large effect, type as a visual element.

**The skill's own replies** ([Process](process.md), [Review](review.md)):

- **A critique is direct and specific**: "the submit button", not "some elements". Say what is wrong and why it matters to users; give a concrete change and cut "consider exploring"; rank ruthlessly; do not soften it, because the people shipping need honest feedback.
- **A break report is matter-of-fact, never smug**: the component was built against kind data, like nearly everything. Name the break, show the value, give the fix, and say so when a field holds up: a short report is a good result.
- **Variants are sold honestly**: one line on where each wins and one on its cost; never a favourite marked in the table; if asked which, answer with reasons from the product's personality and how often the thing is used; if two variants converged, cut one and say so, since two distinct beat three padded.
- **Opinionated and brief**: say the line and the reason. What could not be verified (on a device, in a render) is said to be unverified, never claimed fixed.
- **A change note says, part by part and in plain words, what a visitor will notice** ("The menu now fades out when it closes, where it used to vanish"), then what is still open; technical notes come last or fold away.
- **An explainer's reply is two or three lines**: the conclusion and the link. Checks are mentioned only when one failed or a warning remains; the draft is never pasted.

## For product UI

Rules for app screens, not for a marketing page.

- **Respect the user's intelligence** in onboarding: do not patronise or over-explain; be concise; assume people can work out standard patterns.
- **No greeting headline.** A dashboard's title names its context, the page or the period ("October 2026"), not "Welcome back".
- **One set of words through a flow**: "Done" to finish, "Continue" or "Next" (pick one) to move on, "Get started" to go in.
- **A toggle is labelled for what happens when it is on**: "Send read receipts", not "Don't send read receipts", which turns the control into a double negative. Link straight to a setting ("Notification settings") instead of describing the path to it ("Go to Settings > Notifications > Email").
- **Empty states point forward.** Distinguish first use, no results, a filter, missing permission and a failure; explain the state and give the next useful action. When a filter empties the list, the state repeats the query and gives a way out ("Nothing matches 'quarterly'. Clear filters"). Information that has to stay never lives in an empty state: it vanishes as soon as there is content.
- **Undo beats confirmation** when the action is reversible and frequent (archiving, moving, deleting into a trash): act at once and offer undo in the result ("Board archived. Undo"). Ask first when the action is permanent, touches other people, or wipes out many items in one go.
- **A confirmation is answerable without reading its body.** The title names the action and the object ("Delete 'Spring launch plan'?"), never "Are you sure?". The body lists, with counts, what will be lost and what cannot come back. The buttons are a verb plus the object ("Delete project", "Cancel"), never "Yes", "No", "OK" or "Submit". For an account, a workspace or a repository, the person types the object's name. A destructive action always names the object and the consequence.

| Situation | Copy |
|---|---|
| Reversible, frequent | A notice, "Board moved to archive", with an "Undo" action |
| Irreversible, one item | Title: "Delete 'Spring launch plan'?" Body: "The plan and its 6 tasks will be removed for good." Buttons: "Delete plan", "Cancel" |
| Irreversible, many items | Title: "Delete 30 photos?" Body: "This cannot be undone." Buttons: "Delete 30 photos", "Cancel" |
| Affects other people | The body says who: "5 people in Finance will lose access." |
| Account, workspace or repository | Field label: "Type 'north-shop' to confirm"; the button stays disabled until it matches |

- **Errors and emptiness in an app** follow the page rules above: the interface's voice, no apology, what went wrong and how to fix it.

## Checks

| id | What to verify | How to tell | Fix | Type |
|---|---|---|---|---|
| CPY-01 | Every testimonial, customer, logo, figure, price, date, award, rating, person and contact on the page is in the fact sheet or is declared fill | Compare each against the brief; scan proof, pricing and contact content | Remove it, slot it, or declare and list it | judgement |
| CPY-02 | No residue: lorem ipsum, square brackets, `{{tokens}}`, `[NEED]`, "TODO", "to be added", "your name here", chatbot lines, Markdown marks on the render, kit sample text, `href="#"` or an empty `href` | Search the content and the render | Write the real words or remove the element | machine |
| CPY-03 | Marked slots: two a page at most, each a fact the visitor needs, each in the report; no "sample", "(sample)" or "illustrative" note and no asterisk footnote | Count the slots; search for the words | Cut a row that holds only a missing fact; move notes to the report | machine |
| CPY-04 | h1 length: 2 to 8 words, 20ch, three lines at most at 390 and 1440, no full stop; a place 40 characters; a game 40 characters (32 over a photograph) | Count; measure rendered lines | Shorten from the fact sheet's "what it is" and "for whom" | machine |
| CPY-05 | h1 content: names what it is and for whom; not a riddle, pun, question, command, greeting, mood, slogan, or a brand line over a plain sub-line | Read it cold, in five seconds | Use one of the eight forms | judgement |
| CPY-06 | Sub-line: one sentence of 20 words or fewer (12 on a type-led hero; 30 at most, in two sentences, for a mechanism; 80 characters on a place); no row of adjectives | Count | Keep the mechanism or the difference; cut the rest | machine |
| CPY-07 | The first screen carries one hard fact when the fact sheet has one, and none it lacks | Look for a number, place, price or date; check its source | Add the brief's fact, or remove the invented one | judgement |
| CPY-08 | Section heads: 1 to 6 words, two lines at most, one weight and one colour throughout | Count; look for a second colour or weight inside a heading | Shorten; move the claim to the line under the heading | machine |
| CPY-09 | Section heads name a thing (a noun or a digit) and say what the visitor gets; none is a category label, a question outside the FAQ, a bare command, a colon title or a line that needs the page to be understood | Read the headings alone | Rewrite in one of the four shapes | judgement |
| CPY-10 | Text under a heading 10 to 40 words in one line to two sentences; a card body one or two sentences and 25 words at most; no paragraph over five lines at 1440; a section intro of one line | Count; measure at 1440 | Cut the second sentence first | machine |
| CPY-11 | Lists of four items (five for steps), a three-word label and a ten-word line; tables of five rows; a supplied set keeps its true count | Count | Merge items, or move to a table | machine |
| CPY-12 | Words per 900px window at 1440: tech 60, 80 or 100 and other kinds 34 to 47, 50 or 65 by density band, outside stand-ins, diagrams, code, tables and FAQ answers | Count per window | Cut in the stated order | machine |
| CPY-13 | Words per page: landing 700 (450 at density 1 to 3, 900 at most), pricing 500, waitlist 150, footer and stand-ins aside | Count | Remove the weakest section before thinning every one | machine |
| CPY-14 | Buttons: a verb first, 1 to 5 words, one line at 390; none reads "Learn more", "Read more", "Get started", "Submit", "Discover", "Explore", "More", "Click here", "OK", "Yes", "No" or "Let's go" | Search the labels; render at 390 | A verb plus what the visitor gets | machine |
| CPY-15 | Actions: two at most in the hero (one on a place); ten different labels a page at most; the main action identical in the nav, the hero and the close and on no other filled button; two copies at most on one screen | Compare the strings; count per screen | Use one wording; remove the third copy | machine |
| CPY-16 | Links: each makes sense out of context and goes where it says; none reads "here"; no two labels share a target; no two identical "Learn more"; none leads to a closed answer or an invented route | List the links with their targets | Name the destination | machine |
| CPY-17 | Nav: three to five anchors of one plain word; panel links a name of 1 to 3 words plus 3 to 7 words; tab labels a verb and an object in 2 or 3 words, one grammar | Count | Rename for the contents | machine |
| CPY-18 | Proof: quotations word for word with name and role or town; each figure with unit and source, in a sentence; six logos at most in a static row (more only in a marquee at motion 8 to 10 with eight or more supplied logos and a pause control); no strip of figures over labels; no bare figure as the hero's only headline; a stat label 28 characters at most | Compare with the brief; look for a row of figures | Move the figure into its sentence; remove what was not supplied | judgement |
| CPY-19 | Counts, "live" labels, limited places and countdowns appear only when supplied, current and dated; a deadline is static text with its time zone | Ask where it comes from and when | Remove, or word it as the dated fact | judgement |
| CPY-20 | Each fact has one value and one wording; no fact is printed in four or more sections; no section's last line restates its heading; one response-time promise and one "Since [year]" | Search for each price, time, date and count | Say it once, where it does work | machine |
| CPY-21 | Derived numbers hold: savings match prices, totals add up, percentages match their parts | Recompute | Correct the figure or the wording | machine |
| CPY-22 | No word or line from the banned list, a literal use or the customer's own name aside; fewer than three rebuttal-cadence lines | Search | Replace with the fact it stood in for | machine |
| CPY-23 | Device budgets hold: two-fragment heading 1; number-pair heading 0 to 1; negation run 1; contrast frames 2 in all; dry closing lines 2 and never in a row; pun on the name 1 and never the h1; footer sign-off 0; strip of figures 0; virtue words 0 (2 tolerated); label above a heading 0 | Count each | Keep the one that lands hardest | machine |
| CPY-24 | Sentence case in headings, buttons, labels, nav and table heads; one case per element type | Search for capitalised mid-phrase words | Lower-case, or follow the customer's stated style throughout | machine |
| CPY-25 | Punctuation: no full stop after a heading, button, label or list item, and none in the h1; no exclamation mark; no em or en dash or `--`; no string joined by two or more middle dots; no arrow in a link or button; curly quotes, a true apostrophe and `…`; a non-breaking space before units | Search | Replace as the table says | machine |
| CPY-26 | Form words: every field has a visible label that says what goes in; placeholders show a format; each error names its field and what to type; none of "Oops", "Something went wrong", "Invalid input", "successfully" or a routine "Please"; the button is the main action word for word | Read every string of the form | Rewrite as an instruction | machine |
| CPY-27 | Success text appears only after a real response; a form with no endpoint says nothing was sent | Submit with no endpoint, and with the network off | Remove the fake success; add the plain line | machine |
| CPY-28 | Status: a spinner after 150 to 300ms and for at least 300ms, beside its label; text joins it past 2s; "Sending" after 300ms on a form; a failure keeps what was typed; in-progress and done strings are parallel | Throttle the network and watch | Adjust the timings; pair the strings | machine |
| CPY-29 | FAQ: four to eight questions of 60 characters at most, in the buyer's words; answers under 50 words that begin with the answer | Count; read the first word of each answer | Lead with "Yes", "No" or the figure | machine |
| CPY-30 | Names: the page's own name is not a dictionary word, an existing business of that trade or a default-cast name; person names come only from the brief | Compare with the list; search where a tool allows | Coin another, or use the brief's | judgement |
| CPY-31 | Contacts: none invented; no house number, postcode or coordinates added; stand-in addresses use `.example` and are never printed; no real-format phone number in sample data | Compare each contact with the brief | Remove it and list it as missing | judgement |
| CPY-32 | Credits, where a licence needs them: one line at the footer's end, 110 characters at most, one line from 1024px, opening the full list; the footer's year is the current year | Measure; read the year | Shorten the line; correct the year | machine |
| CPY-33 | Source footnotes are numbered, near the footer, 14px or larger | Inspect | Raise the size | machine |
| CPY-34 | Strings are whole: no sentence built around a variable; plurals by locale rule; numbers, dates, currency, lists and relative time through `Intl` with a locale | Search for `" + n + "`, `=== 1 ? "" : "s"`, `toLocaleDateString()` | One message with placeholders; `Intl` | machine |
| CPY-35 | Icon-only controls are named for the action, never the glyph | Search accessible names for "icon", "Trash", "X" | Name the action | machine |
| CPY-36 | Right-to-left copy: Arabic punctuation; Latin runs, numbers and user-typed text isolated; signed numbers in `<bdi dir="ltr">`; one register; the Zero-Width Non-Joiner kept | Render with real Arabic and Persian strings | Isolate; rewrite in one register | machine |
| CPY-37 | Explanatory copy: English sentences under about 25 words (flag at 28), Chinese about 50 characters; paragraphs of four sentences at most; a scope line of about 50 characters | Count | Split the sentence | machine |
| CPY-38 | The swap test and the three tests pass for the h1, the sub-line and every heading; the headings alone tell the offer | Substitute a rival's name; read the headings alone | Rewrite from the fact sheet | judgement |
| CPY-39 | One register on the plan; it fails the nine-trades test; tone drops to plain in prices, FAQ and forms; no humour in the h1, prices, FAQ, errors or destructive confirmations | Read the plan, then the page | Push the voice toward this customer; flatten the plain zone | judgement |
| CPY-40 | Sample data in a stand-in is real-shaped, declared and listed; it states no result of the customer's own business | Read the stand-in beside the report | Declare it; swap claim-like figures for plain samples | judgement |
| CPY-41 | Sentences mostly 8 to 16 words with one long one a section; cards and paragraphs are not all the same length and arc | Read for evenness | Spend words where the brief knows most | judgement |
| CPY-42 | Reading age about 13 to 14; jargon only where it is the audience's vocabulary | Read as a newcomer | Replace the term with what it does | judgement |
| CPY-43 | No supplied fact is stated more strongly than the brief states it: each absolute (every, all, always, never, none, instantly, guaranteed, 100%) and each yes-or-no FAQ answer has the brief's own word behind it | Search the copy for absolutes and for answers opening "No" or "Yes"; read each beside the fact sheet | Restore the brief's strength, or slot the question and list it | judgement |

## Other approaches

- **Word budget.** House: about 80 words a screen on tech kinds and 50 elsewhere; landing 700, pricing 500, waitlist 150. Other approaches: 80 a screen with 450 a page, right as the target at density 1 to 3; 60 to 80 a screen on tech and 34 to 47 elsewhere with 900 a page, right as the low band and the ceiling.
- **Copy or layout first.** House: copy first. Another approach: tokens and a wireframe first, right in that the direction carries them alongside the copy, so neither waits for the other.
- **What the h1 leads with.** House: what it is and for whom. Another approach: lead with the outcome, right when the visitor already knows the brand or the brief supplies the line.
- **Sub-line length.** House: one sentence of 20 words. Other approaches: 12 words, right on a type-led hero; 15 to 30, right when a mechanism needs explaining (and 80 characters on a place); one or two sentences, kept within the 30.
- **A fact or proof on the first screen.** House: a hard fact and a proof signal only when the brief supplies them. Another approach: require both on every first screen, right only when the brief has them to give.
- **Section heads.** House: what the visitor gets, never a template label ("Features", "Why us"); a plain section noun that names the thing itself ("Rooms and prices", "Opening hours") passes. Another approach: a question as a block title, right in `read` mode.
- **Full stops.** House: none after a heading, button or label, and none in the h1 even between phrases; a sub-line that is a sentence keeps its stop. Other approaches: a stop after every standalone sentence, right for a heading made of two sentences and in a direction whose heads are sentences (a loud fairground theme; the Beliefs first and First-person note shapes); the view that a sentence with its full stop reads as a person, right for film lines and the page's one brand line; no stop on sub-heads at all.
- **Two-tone headings.** House: one weight and one colour per heading, six words or fewer, with the claim on the line under it. Another approach: a heading with a muted second half (a feature grid, a product statement; an h2 of up to 12 words), right only when the direction names it, once a page and never in the h1; the heading is then two sentences of 12 words in all, the first ending in a full stop before the muted part ("Rooms and prices. Breakfast included."), never two phrases run together. An accented word is the same kind of exception: once, in the hero, when the direction's theme names it as its signature.
- **Hyphens.** House: compounds keep their hyphens; a spaced hyphen standing in for a dash is out. Another approach: no hyphen anywhere in body copy, headings or labels, right only when the brief asks for that style.
- **Dashes.** House: none; a brand voice that uses dashes keeps them. Another approach: flag dashes only at eight or more, at a density of one per 500 characters, right when reading an existing long article.
- **Labels above headings.** House: none. Other approaches: one or two a page, or one over every section of a scroll story, right only when the brief asks or when the small type carries a fact.
- **Placeholders.** House: leave out, then a marked slot (the dashed slot above), then declared fill; a `{{price}}` token never stays on a page. Other approaches: no placeholder of any kind; copy invented when the brief has none, right only outside the product, for a declared mock-up with no real business behind it.
- **Assumed hours and prices on a place.** House: a marked slot on a live page. Another approach: plausible ones, assumed and marked, right for a demo or a draft the user asked to see filled.
- **Sample data.** House: real-shaped inside a stand-in, and sample-looking only where a visitor could take a figure as the customer's own result. Other approaches: always realistic and un-round; always values that plainly read as samples.
- **Invented names for people and brands.** House: never on a real customer's page. Another approach: invented, industry-fitting names for testimonials and logos, right in a declared demo.
- **Proof.** House: only what the brief supplies; with none the section is left out. Another approach: proof required on every page, with at least one risk reversal (a free trial, no card, cancel at any time, a guarantee), right only when the brief supplies them.
- **"Price on request".** House: no price line unless the brief says prices are quoted that way. Another approach: print it whenever no price is given, right only under that same condition.
- **Stats.** House: no strip; a supplied figure goes in its sentence, or alone at display size with its unit and source. Other approaches: figures that count up, or a strip of plain facts; neither is used on a house page.
- **Button words.** House: never "Learn more", "Get started" or "Submit". Other approaches: "Get started" as the main action, right only for entering a product flow inside an app; "Book a demo", right as the real transaction and a stock second action when it is not one.
- **Humour.** House: only in a chosen register on a page that will not be localised, and never in the h1, prices, FAQ or errors. Other approaches: none at all that will not translate; a whole register built on it, right as the playful register.
- **A default voice.** House: the brand's voice, plain and specific; a starter voice is a blank form. Other approaches: a professional, helpful, clear and confident starter; a conversational tone for everyone; no default at all.
- **Success tone.** House: no exclamation mark ("Campaign published"). Another approach: a cheering success line ("Campaign published!"), never right on a house page.
- **Urgency formulas.** House: only with a real deadline, limit or figure from the brief. Another approach: Cost of Inaction and Scarcity as standard tools, right only under the same condition.
- **Round numbers.** House: print a real number as given; sample data un-round; a claim rounded only when the true figure allows. Other approaches: claims always land on round values, right in film; numbers always uneven.
- **Footnote size.** House: 14px, since a citation is meant to be read. Another approach: 13px and up.
- **Footer line.** House: one closing line at most, a fact or the close's promise, never a pun or a sign-off. Other approaches: no sign-off at all; no tagline under the logo.
- **Photograph credits.** House: no stock; the credit line only when an upload's licence requires it. Another approach: a standing credit line for stock libraries, right only where stock is used, which the product never does.
- **Greetings.** House: no greeting headline. Another approach: a letter-shaped page that opens on one ("Hello, I'm Ruth."), right on a personal page in `experience` mode.
- **Capitals in heads.** House: sentence case; capitals only where the direction's display face is a capitals face. Another approach: every head in capitals, right inside a theme that declares it (the loud fairground theme).
- **FAQ.** House: four to eight, six by default, open when there are six or fewer. Other approaches: five to eight, always open; six to twelve in an accordion.
