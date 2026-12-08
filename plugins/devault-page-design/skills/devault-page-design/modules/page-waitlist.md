# Waitlist page

> Decides what a waitlist page is for, its outline, what its first screen must show, how the one-field form behaves on the page, what may be said about a product that does not exist yet, how counts and countdowns are handled, and what happens after someone joins. Read it when the page type is `waitlist`, and for any page whose one action is leaving an email address. It carries only what differs from [Landing page](page-landing.md), whose general rules hold here too. The form as a component is [Components](components.md); its words are [Copy](copy.md); the look at the thing is [Imagery](imagery.md); the moment is [Motion](motion.md).

## Contents

- [Essentials](#essentials)
- [What a waitlist page is for](#what-a-waitlist-page-is-for)
- [The outline](#the-outline)
- [The first screen](#the-first-screen)
- [The form on the page](#the-form-on-the-page)
- [One look at the thing](#one-look-at-the-thing)
- [What joining gets, and when](#what-joining-gets-and-when)
- [Counts, countdowns and pressure](#counts-countdowns-and-pressure)
- [After the visitor joins](#after-the-visitor-joins)
- [The close and the footer](#the-close-and-the-footer)
- [Relatives of the waitlist](#relatives-of-the-waitlist)
- [Motion and the phone](#motion-and-the-phone)
- [Mistakes](#mistakes)
- [Checks](#checks) · [Other approaches](#other-approaches)

## Essentials

1. **One job: collect an address for something that is not available yet.** The one action is the email field, and nothing on the page competes with it.
2. **Order: a hero holding the form, a bento holding one look at the thing and what joining gets and when (D4), an optional short FAQ, the footer.** Three or four sections counting hero and footer; dials `variance` 6, `motion` 9, `density` 2; 150 words.
3. **The form is on the first screen** at the browser folds (H1). It is the hero's visual as much as its action: the name, one line, the field and its button.
4. **Ask for the email only.** One field 48px tall with 16px text, a visible label above it that never moves, a placeholder that shows a format, and a 48px button beside it as a separate element.
5. **Say what it is, even though it does not exist yet.** The h1 names the thing and who it is for. "Coming soon" is a status, not a headline.
6. **Say what joining gets and when,** in the brief's facts: the launch date or the status, early access, a held price, the first issue. With no date, the status. Never an invented date.
7. **Show one true look at the thing:** a real capture, a supplied photograph or render, or a declared stand-in. Never a blurred or locked mock-up, and never a made-up interface passed off as the product.
8. **No invented pressure.** A count of people waiting, "limited places", a countdown or "launching soon" appears only when the brief supplies it, current and dated.
9. **A launch date is written as text.** A ticking countdown is built only when the brief asks for one; it sits beside the written date and shows that date without script and under reduced motion.
10. **Check on submit, and never disable the button at rest.** The error sits by the field and says what to type.
11. **Success is inline and real.** It is printed only after the endpoint answers, in the button's own words, with what happens next. With no endpoint the form says that nothing was sent. No toast, modal, confetti or redirect.
12. **The nav is the wordmark and the action.** Anchors only when there is something to reach. Nothing else floats or sticks: the nav's button returns to the field.
13. **An email field may close the page,** once, in the hero's words, on a page of four sections. On a shorter page the hero's form is enough.
14. **Motion is 9, and the form never waits.** It is usable from the first paint, and no entrance, pin, scrub or loop touches it. The hero's words enter once, the look at the thing is the one moment (it may scrub or pin), and wheel and trackpad scroll smoothly. Nothing loops on or near the form.
15. **On a phone the field and the button stack at full width,** the text stays 16px so nothing zooms, and the order is words, form, picture.

## What a waitlist page is for

- The page type is `waitlist` and the visitor's job is subscribe. It is the minimal conversion page: right for high-intent traffic and for a short offer.
- The visitor has heard a name. They want to know what it is, whether it is for them and when it arrives. They will leave an address if those three are answered plainly and the ask is small.
- It is not a landing page with its button swapped. A product nobody has used has no feature tour to prove, no testimonials and usually no prices; a page that invents them breaks the floor. Proof appears only when the brief supplies it, and none is normal.
- **Indexing.** Index it when it is where people searching for the name should land. A variant made for one advertisement, or tied to an offer with an end date, is not indexed ([Performance](performance.md)).

## The outline

| # | Section | Holds | Leave out when |
|---|---|---|---|
| | `nav` | The wordmark and the action. Fewer anchors than the house's three to five (O5), because the page has three or four sections: one-word anchors only to sections that exist | Never |
| 1 | `hero` | The h1, one sentence, the form with its line of terms; the look at the thing as its visual when it fits the screen | Never |
| 2 | `showcase` | One look at the thing | The hero carries the look, or there is nothing true to show |
| 3 | `features` or `custom` | What joining gets and when, as two to four plain facts; a short FAQ merged beneath | The hero's sentence and terms already say it |
| 4 | `footer` | The legal lines and contact; on a four-section page, the closing field above them | Never |

Three sizes, all complete:

| Sections | When | Shape |
|---|---|---|
| Two | Only when the brief turns the bento off (D4) | A hero that is the form, and the footer. The minimal single column: large type, much white space, one action, no nav clutter |
| Three | The usual case | Hero with the form; the bento (the look as its lead tile, what joining gets in the small ones, Devault's assets where there is nothing else to show); footer |
| Four | There is a look and there are real terms to state | Hero with the form; the look; what joining gets, with a short FAQ; footer with the closing field |

- **A short FAQ is four questions,** answered only from the brief (when it opens, what it costs, who it is for, what the address is used for). Under 360px it merges into the section above. A question the brief cannot answer is left out and listed in the report.
- **The form is never third.** The usual waitlist pattern runs a hero with a countdown, a teaser, the email form and then a count of people waiting. The house puts the form in the hero and treats the countdown and the count as supplied facts or nothing.
- **The subscribe job's anatomy** is the same page for something that already exists: the action in the hero (frequently the hero itself, holding the name, a line and the email field), then the latest issue or a sample set the way it arrives, who writes it, and past issues as a dated index, ending on another field under the archive or on the archive alone.

## The first screen

- **The action is the visual.** This is the Action first posture: the field set large beside or under a shorter heading ([Layout](layout.md#hero-postures)).
- **The h1** says what the thing is and for whom, in two to eight words. The status ("Coming in spring", "In private beta") belongs in the sentence, not the headline.
- **One sentence** of 20 words or fewer: what joining gets, and the date or the status. It holds the first screen's one hard fact.
- **The form** sits directly under the sentence, with one line of terms beneath it only as the brief gives them ("One email, when it opens.").
- **The look** sits beside the words when there is a picture strong enough to earn the split; otherwise it is the next section. With no picture the hero is a single column, centred or left, with the heading larger than usual.
- **Nothing else on the first screen:** no second action, no docked proof unless supplied, no countdown unless asked for.
- **On a phone** the h1 is 36 to 48px, then the sentence, the label, the field and the button, each full width, all inside the first screen. Any picture follows.

## The form on the page

The recipe is in [Components](components.md#forms-and-fields) and the words in [Copy](copy.md#forms-errors-and-system-messages). On this page:

- **One field: the email.** Name, company, role or telephone are not asked "to qualify". A second field needs a reason from the brief, and then it has its own label.
- **Field and button.** The field is 48px tall with 16px text and a visible label above it; the placeholder shows a format (`name@example.com`), never the label. The button is 48px tall and stands beside the field as a separate element 8px away: never an input and a button sharing one border. The pair is 24rem wide at most (20rem is a common tighter width for a one-field form).
- **The button's words** are a verb and what the visitor gets, one to five words, the same in the nav, the hero and the close: "Join the waitlist", "Send me the date". Never "Submit".
- **Validation on submit,** then the field re-checks as the visitor types. The button is never disabled at rest; the error replaces the helper line under the field and says what to type ("Write an email address with an @"); the field takes focus; nothing typed is lost.
- **States:** at rest, focused, invalid, sending (the word "Sending" after 300ms), sent, failed, and not connected. Each has its line in one status region that is present from the first render.
- **The endpoint is the customer's.** With none, the form validates, posts nowhere and says so ("Nothing was sent: this form is not connected yet."), and the endpoint is listed as missing. Inside the product the kit owns the request.
- **Markup:** `type="email"`, `autocomplete="email"`, a real `label`, `aria-invalid` and `aria-describedby` on error, `role="status"` on the line under the button ([Accessibility](accessibility.md)).

## One look at the thing

The visitor is asked to wait for something, so show it once, truthfully.

| Kind | The look | Never |
|---|---|---|
| `software` | A real capture of the product as it stands; if it cannot be captured, a coded stand-in with real-shaped data in a plain frame, declared as a placeholder | A blurred screen, a locked panel, a generic dashboard, copy that says "see it in action" over a stand-in |
| `gaming` | Key art or the trailer's poster, as supplied; the game's name in the h1 | An abstract effect in place of the world |
| `hardware`, `product` | A photograph, or the customer's own render | A drawing; a render nobody asked for; a teaser that hides the product |
| `service`, `place` | A photograph of the room, the people or the work; the opening date and the street | Mood stock; a map of a street the brief does not give |

- **One visual.** A second view belongs only on a four-section page.
- **With nothing true to show,** the page is led by type: the name and the claim set large, and the bento carries Devault's assets and what joining gets (D3, D4). Never a grey box, a wash, an icon as the picture, or a gradient standing for the product.
- **It is the page's signature moment** (expected from `motion` 4, so by default): a photograph that develops or a stand-in that assembles, once or scrubbed by the scroll, with a still for phones and reduced motion ([Motion](motion.md#the-signature-moment)). At the default 9 it may also be the page's one pinned chapter, three screens of scroll at most; the form is never inside it.
- A stand-in is listed in the report with what should replace it, and nothing on the page calls it a sample.

## What joining gets, and when

- **Two to four plain facts from the brief:** when it opens (the date, or the status), what someone on the list gets (early access, a founding price, the first issue), what it will cost if that is known, who it is for.
- **Set in the bento's small tiles (D4),** a three-word label and a ten-word line each, beside the look at the thing as the lead tile. Not icons in tiles.
- **Explain the benefit of joining early without scarcity the brief does not state.**
- **A missing date** that the visitor needs is a marked slot ("Date to be announced"), within the page's allowance of two. With no date and no status in the brief, ask; unattended, leave the line out and list it.
- **With none of this in the brief,** the bento holds the look and Devault's assets alone, no fact is invented, and the report lists "what joining gets" as missing.

## Counts, countdowns and pressure

- **A count of people waiting** is shown only when it is current, verified and dated, in a sentence of the form "N people have joined, as of [date]", where both N and the date are figures the customer supplied; with none, the page says nothing about how many have joined. No strip of big figures, and no count-up below `motion` 6.
- **A launch date is text first:** "Opens on 12 March". The page is true with that alone.
- **A ticking countdown** is built only when the brief asks for one and gives the date. It sits beside the written date and time zone; its figures change in place in tabular numerals with no flip or roll below `motion` 8; it stops updating when off screen or in a hidden tab; it shows the written date without script and under reduced motion. The report says that the page carries a date that will pass.
- **Scarcity** ("limited places", "the first 500") only as the brief states it.
- **Sharing and referral buttons** only for destinations or a scheme the brief supplies, operable by keyboard. Never a row of social icons by reflex.
- **No urgency styling.** The palette comes from the brand, the chosen style or asset, and the use scene, not from "anticipation": a dark page only for a tech kind when nothing else decides ([Colour](color.md)).

## After the visitor joins

- **The confirmation is one line in the status region under the button,** in the button's own words: "You are on the waitlist." It appears only after the endpoint answers.
- **Then what happens next, from the brief:** "We write once, when it opens." With nothing supplied, the confirmation stands alone.
- **A failure** says what to do and keeps the address in the field: "That did not go through. Try again in a minute."
- **Nothing else happens:** no redirect to a thank-you page, no modal, no confetti, no sound, no automatic prompt to share.

## The close and the footer

- **The waitlist is the one page type whose close is an email field.** On a four-section page a second field sits above the footer with the same label and the same button words, and its own ids.
- **On a page of two or three sections** there is no second field: the hero's form is within reach, and the nav's button returns to it and focuses the field.
- **The footer** is short: the wordmark or one closing line, the contact and legal lines. Columns and social icons only for supplied destinations. Privacy and terms links point to the customer's own pages or are declared placeholders.
- **Nothing floats or sticks** but the nav: no sticky form, no bar at the foot of the screen, no pop-up asking for the same address.

## Relatives of the waitlist

The same skeleton serves several pages whose action is a short form. Their outlines are in the pattern table of [Landing page](page-landing.md#thirty-four-landing-patterns).

| Page | How it differs |
|---|---|
| Coming soon, with no list | No form: the status or date, and one contact. Two sections |
| Newsletter | The thing exists: show a sample issue as it arrives, who writes it and the archive as a dated index; a link to a sample issue beside the form; a subscriber count only when current, verified and dated |
| Lead magnet (a guide, a checklist) | Something is given now: preview it, ask only for what delivery needs, show that the form is sending |
| Webinar or other dated session | The time and the time zone in text; what will be learned; who speaks; a form of six fields at most, beside the hero and again at the foot; limited seats or live status only when verified and timestamped |
| An event between editions | The page shrinks to the date, the place and the list |
| A game's wishlist | The action is a store link, not an email: it is a `gaming` landing page |

## Motion and the phone

- **`motion` 9, with the form usable at once.** The page carries what [Motion](motion.md) allows at 9, in GSAP ([GSAP](motion-gsap.md)), inside this page's limits. The hero enters once on load as one timeline (h1, sentence, visual; 500ms each, 80ms apart, 1.1s in all) with nothing hidden before its script runs; the form takes no part in it and is visible, focusable and submittable from the first paint. The look at the thing is the one moment; the one reveal family, the scrubbed effect and the pinned chapter, if the page has room for them, belong to it and to what joining gets, never to the form. A page of two sections may carry only the entrance and the moment; that is the page's size, not a lowered dial.
- **Scrolling.** Smooth on a wheel or trackpad by ScrollSmoother, native on touch, below 768 and under reduced motion (X3). The nav's button still lands on the field and puts focus in it; the keyboard and the browser's find still move the page; nothing traps the scroll.
- **Nothing loops on or near the form:** no pulsing dot beside the status, no shimmer across the field or the button, no moving gradient behind the hero, no animated placeholder text. The one ambient loop a tech kind may carry at 9 (M12) lives in the look at the thing, paused off screen, never behind the hero's words.
- **The Three.js scene** (D6) sits in the hero's visual column when made from the hero's Devault asset (D3), beside the words and away from the form, or in the section that shows the thing; never behind the form or the field.
- **The form's feedback** is state feedback: press in 100ms, a focus ring with no transition, the status line changing with a fade of 150ms at most.
- **`density` 2** means few words and one step more space between sections; it does not change the type scale.
- **Phone.** Words, then the form, then the picture. The field and the button stack at one width when they no longer fit on a line, the button 48px tall. Text in the field is 16px so that no phone zooms on focus. The nav keeps the action; there is no bar at the foot.

## Mistakes

| Mistake | Fix |
|---|---|
| A landing page with its button swapped: features, plans and testimonials for a product nobody has used | Three or four sections; only what the brief can state |
| "Coming soon" or "Something big is coming" as the headline; a teaser that hides what the thing is | Name it and say who it is for |
| The form below the first screen, in a modal or in a pop-up | In the hero |
| Name, company, role or telephone asked for | The email only |
| A placeholder as the only label; the field and the button fused in one border; a button disabled until the address is valid | A visible label; two elements; a live button |
| A success message with no request behind it; confetti; a redirect | One true line in the status region |
| An invented count, "limited places" or launch date; a countdown left at zero | Supplied facts only; the date as text |
| A blurred, locked or made-up product picture; an icon as the visual; a gradient as the product | A true look, a declared stand-in, or type |
| A row of social icons with nowhere to go; a referral scheme nobody supplied | Remove |
| A sticky form or a bar at the foot of the screen | The nav's button returns to the field |
| A second, different action ("Read the blog", "Follow us") beside the form | One action |

## Checks

| id | What to verify | How to tell | Fix | Type |
|---|---|---|---|---|
| WTL-01 | The form is on the first screen | At the browser folds (1512 by 800, 1440 by 760, 1280 by 680; 390 by 664) the field and its button are inside the viewport | Shorten the hero; move the picture below | machine |
| WTL-02 | Size of the page | Three or four sections with hero and footer (two only when the brief turns the bento off); 150 words at most outside FAQ answers and stand-ins | Cut | machine |
| WTL-03 | One field | Exactly one input, `type="email"` with `autocomplete="email"`; any other field has a reason on the fact sheet | Remove the extra fields | machine |
| WTL-04 | Field and button | Field 48px tall, 16px text, a visible label above, a placeholder that is a format; the button a separate element 48px tall | Rebuild from the form recipe | machine |
| WTL-05 | Validation | Checked on submit; the button is not disabled at rest; the error is beside the field and says what to type; the field takes focus | Rebuild from the form recipe | machine |
| WTL-06 | No fake send | The success line prints only after a response; with no endpoint the "nothing was sent" line shows; no toast, modal, confetti or redirect | Remove the fake state; list the endpoint as missing | machine |
| WTL-07 | The h1 names the thing | It contains the brief's noun for what is coming and is not "Coming soon" alone | Rewrite | judgement |
| WTL-08 | Dates and status | Every date is on the fact sheet; with none, a status; two marked slots at most | Remove; use the status | machine |
| WTL-09 | Pressure | Every count, "limited", "soon" or deadline is on the fact sheet; a count carries its date | Remove | machine |
| WTL-10 | Countdown | Present only when asked for; the date and time zone are also written as text; the date shows without script and under reduced motion; digits do not animate below `motion` 8 | Replace with the written date | machine |
| WTL-11 | The look is true | A capture, a supplied picture or a declared stand-in; not blurred, locked or abstract | Replace, or lead with type | judgement |
| WTL-12 | One action, one wording | The nav's, the hero's and the closing button share one label, and no other filled button exists | Reword or remove | machine |
| WTL-13 | Nothing floats | No fixed or sticky element but the nav; no pop-up | Remove | machine |
| WTL-14 | The closing field | A second form only on a four-section page, with the same label and words and its own ids | Remove, or fix the ids | machine |
| WTL-15 | Motion | The entrance runs once in 1.1s at most and the form is usable from the first paint, outside it; one moment at most; the pinned chapter, if any, runs three screens at most and never holds the form; smoother and pin come from the page's one engine, are off under reduced motion, on touch and below 768, keep the nav's button landing on the field and keep the keyboard and find working; nothing loops on or near the form, and one ambient loop at most, on a tech kind, in the look at the thing | Take the form out of the motion; remove the extra loop; restore native scrolling where it must be | machine |
| WTL-16 | Phone | Words, form, picture in that order; the field and button fill the width when stacked; no zoom on focus; no sideways scroll | Re-plan the stack | machine |
| WTL-17 | The status region | One line with `role="status"` exists from the first render | Add it | machine |
| WTL-18 | Proof | No testimonial, logo, rating or figure that is not on the fact sheet | Remove | machine |
| WTL-19 | Footer links | Legal links are supplied or declared placeholders; social icons only for supplied destinations | Remove or declare | machine |

## Other approaches

- **Countdown, urgency and a count of people waiting.** House: none by default; each appears only when the brief supplies the fact, and a ticking countdown only when the brief asks for it. Another approach: all three in every waitlist, on condition that a count is current, verified and dated and that the deadline also stands as static text.
- **Where the form sits.** House: in the hero, and often it is the hero; nothing sticks but the nav. Another approach: third in the outline, plus a sticky form on scroll.
- **Success.** House: one inline line, only after a real response. Another approach: confetti, a toast or a tick, and share buttons.
- **Palette.** House: the palette comes from the brand, the style or asset and the use scene. Another approach: dark with accent highlights "for anticipation", the countdown in the brand colour.
- **When to validate.** House: on submit for a one-field form; on blur is right for forms of four fields or more. Another approach: on blur once the field has been touched, for every form.
- **Field height.** House: 48px, equal to the button beside it. Another approach: 40px.
- **The width of a one-field form.** House: 24rem at most, as in [Components](components.md). Another approach: 20rem. Either reads as one control with its button; the house takes the wider limit.
- **How long the page is.** House: three or four sections since every new page carries a bento (D4), and 150 words. Other approaches: two to four sections (the earlier house default); the full twelve-part order for every landing page (which itself gives a waitlist the minimal layout); a four-block pattern.
- **Proof.** House: only supplied proof; an unreleased product usually has none. Another approach: end the page on social proof.
- **Motion on a waitlist page.** House: `motion` 9, in GSAP, with smooth scrolling, the form usable from the first paint and kept out of every entrance, pin and loop. Another approach: the earlier `motion` 4, the hero's CSS entrance and the moment only, with native scrolling, right when the brief asks for a plain page or the direction lowers the dial and says why.
