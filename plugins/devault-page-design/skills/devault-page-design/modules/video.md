# Video: motion-graphics film

> Decides how to make a short motion-graphics film (a launch video, promo, feature reveal, brand sting, kinetic-type piece, social ad, or a short film that shows a page being redesigned): the idea, the world, the beats, the type and layout in frame, the measured motion vocabulary, transitions, the close, sound, UI demonstrations and the honest review. Read it only when the output is film. It is out of the product's scope (the product makes one page) and is kept for the skill used directly. Page motion lives in [Motion](motion.md), type in [Typography](typography.md), layout in [Layout](layout.md), AI tells in [Tells](tells.md); slides in [Slides](slides.md).

## Contents

Essentials; What reached the page modules; Working order; Brief and idea; Beats and energy curve; Direction; Never-ship list; Type and layout; Words; Motion vocabulary; Transitions; UI demonstrations; The close; Sound; Review; Judgement calls; Story video; Checks; Other approaches; Catalogues.

Conventions used throughout: times are seconds with frames at 30 fps in brackets (1 f = 0.033 s, 3 f = 0.10 s, 6 f = 0.20 s, 10 f = 0.33 s, 15 f = 0.50 s, 30 f = 1.0 s); sizes are a percentage of frame height H or width W; positions are fractions of the frame with the origin top-left; pixel figures are on a 1280 by 720 reference stage (multiply by 1.5 at 1920 by 1080). The studied clips ran at 24, 25, 29.97, 30 and 60 fps and were converted to 30.

## Essentials

1. **Each beat earns one belief.** Each beat gets a sentence, "Earns: the viewer ...", naming a change in the viewer, not an effect. Delete a beat whose loss costs no belief; split one whose sentence needs "and".
2. **The idea belongs to the brand.** Inventory what it owns (mark shape, core control, material, verb, success moment, voice) and turn that into the product's action. Cover the logo, swap in a competitor; if it still works it is the category's film.
3. **Show what happens, not a caption.** One concrete case with stakes, proof before claim; whatever the film starts (a prompt, a claim, a toggle) is resolved on screen.
4. **Never ship page chrome:** corner labels, tracked-caps kickers, counters ("02 / SPEAK"), timecodes, progress bars, header or footer bars, a left headline block beside media. Delete it; only a stated brand idea overrides this default. The only text is the claim, the product's own UI words and the logo once.
5. **Cut on motion.** A cut lands mid-move, the next scene already moves (at least 0.02 W), and one object, pose, string, ground or caret is carried across. No scene crossfade, no flash, no default fade to black.
6. **One system per film.** One frame clock, one blur grammar (smear, crisp or shutter), the brand's own face, one accent with one meaning, at most one visible spring. Mixed clocks or grammars read as different authors.
7. **Type is the hierarchy.** Headline 7 to 11 % H, supporting 5 to 7 %, hero figure 22 to 29 % spent once, wordmark 9 to 14 %. Text to be read is at least 4 % H; below 2 % it is texture. Sentence case, weight 400 to 550. Headlines are whole words on speech rhythm, never letter-typed with a caret.
8. **UI proof is a magnified fragment.** One readable object per frame, at least 0.55 W wide (or cropped by the edge), text at least 0.04 H, magnified by the camera (1.4 to 2 x a panel, 2.3 to 4.4 x a card or button), never by enlarging the type. No browser chrome, no generic card.
9. **A ground is a surface:** a capture plate, material or lit gradient with one light source; flat only for a flood under 1 s or a flat brand. Light is as premium as dark. Change it only at a hard cut, with a growing object, or by one colour track of 0.5 to 0.7 s.
10. **Time breathes and ends once.** Hooks 3 to 6 s, proofs 3 to 7 s of changing picture, beats 90 to 210 f. Resolved end hold 0.6 to 1.4 s with something alive; the CTA beat is at most 25 % of the film. Strongest frame at 60 to 75 % of the film; beats shorten toward it and the last lingers. For more length add a proof, not logo time.
11. **Motion has roles.** Entries decelerate (landing 12 f, soft-out 10 f), hero and CTA entries snap (snap-in), exits accelerate (speed-off 13 f) and end at peak speed. Identity objects arrive from 1.4 to 5 x and scale down, never from zero or by fade. Reveal with a one-frame snap (ratio 0.56 to 0.77) plus a 9 to 18 f tail, never one global ease-out zoom.
12. **No dead frame.** No run of more than 3 flat frames; no still over 0.6 s except a payoff hold (at most 1.0 s) or a designed breath of 0.6 to 1.5 s; held things drift 1 to 2 px per frame. Spend emphasis once.
13. **Sound is decided, not laid.** Script and voice first, then word timings, then picture. One to three hand-placed hits, 3 to 5 sound kinds, music down 6 to 10 dB while the viewer reads and cleared 8 to 15 dB before the biggest move, fitted to the final length, about minus 14 LUFS.
14. **Look at the render; never certify it.** Compute gates on the render, describe every contact-sheet frame in one sentence, fix in order (broken, idea, connections, hierarchy, timing, finish, sound) in two passes, and write a note quoting the numbers and what you would still improve.

## What reached the page modules, and what is film only

The measured study behind this module (about 53 frame-accurate professional moments decoded into about 150 rules, 4,288 distinct moves, and a ranked autopsy of 25 default patterns in rejected AI films) is of short SaaS launch clips and was judged by one rater. It is a calibration, not a universal law.

Carried into the page modules as page rules, translated from frames to milliseconds (1 f = 33 ms), from named eases to cubic-bezier curves (written as GSAP eases on a GSAP page, the default) or `motion` springs, and from time to scroll where the page needs it:

- [Tells](tells.md): the method of writing each AI default beside the professional decision with a test; the flat swatch with one small element as "minimalism as a hiding place"; copy tells and writing in the brand's voice; one hero per frame; no tagline under every logo; spending each effect once.
- [Motion](motion.md): one accent with one meaning and an accent flash on arrival that decays to ink; blur-resolve for text that must not move; counters that step with decaying jumps rather than ease; arrive from oversize rather than from zero; parallax at 2 to 2.4 x between layers; the rules for loading, spinner and placeholder states; a held thing keeps drifting.
- [Typography](typography.md): the brand's own face or one neo-grotesk, weight 400 to 550, sentence case, tight display tracking, size as the hierarchy, whole-word cadence, no letter-typed headline.
- [Layout](layout.md): the inventory-to-idea method and the cover-the-logo test as a brief check; every section earns one belief; an importance budget; edge-cropped real UI fragments instead of a whole screenshot in a browser frame; the layer order; the readable-size rule for UI proof; no page chrome as decoration.

Film only, and stated here because it does not apply to a page: frame clocks and shutter blur, the camera model, cut mechanics and handoff tables, film shapes and closes, the energy curve across time, sound and voice, hero 3D, phone furniture, render gates, the story video. The rules about tracked-caps labels, counters and corner text are film rules; on a web page a section label or eyebrow is judged by [Tells](tells.md), not by this module.

Eases are written as numbers so any renderer can reproduce them. GSAP on a web page is [Motion with GSAP](motion-gsap.md).
## Working order and deliverables

The agent acts as motion director, designer and critic at once: before animating it settles the idea no other brand could film, the world it takes place in, the belief each beat leaves the viewer with, and how one shot turns into the next. Every run follows the same order, showing the idea and the storyboard to the user before building:

0. **Toolbox and taste.** Check what can render (a headless browser for frame-by-frame capture, an encoder, optional voice and sound generation); with no voice service continue with the fallbacks under Sound. Read the user's stored verdicts if the project keeps them.
1. **Know the brand.** Capture its fonts, colours, official logo, real screens and media into an inventory (logo shape, core control, signature material, key verb, success moment, voice, colour logic, type, never-do). Real screens and the official key visual beat anything drawn: a type-only film with no proof beat lost 41 to 56 to one that used the brand's launch photograph.
2. **The four-line brief** (problem, audience, goal, emotion) and the one true thing only this product can show.
3. **Find the idea:** a first idea, then two of different kinds, the swap tests, a pick with a reason about this brand.
4. **World and time:** the storyboard header and beat table below, before any picture.
5. **Script and voice** (optional); the voice sets beat lengths.
6. **Hardest beat first:** build the hero moment and its hardest handoff, render stills, look; if it does not read at speed fix the idea or staging first.
7. **Look honestly:** render a draft at half scale, compute the gates, view the contact sheet and the frames around cuts, fix, once more.
8. **Sound to picture** (optional). 9. **Deliver** the film, the editable source, the storyboard and a note.

Render determinism (a check): before a frame's state is computed, every element, light and camera returns to its base state, so frame N looks the same whether it was played to or jumped to. Verify by playing frames 0 to N, then jumping to about two dozen random frames (backwards as well) and comparing attributes, style, transforms, text and canvas pixels: there must be no mismatch. Frame state never reads the wall clock, unseeded random numbers or animation-frame callbacks; a WebGL page renders in one mode only (GPU or software).

Deliverables per film: the final render with audio, the editable source, the storyboard and a note containing the idea and why, each beat and what it earns, what is real versus illustrative, every gate number quoted from the measuring step, a one-sentence description of each contact-sheet frame, and what you would still improve, never a verdict that the film is good. Gates G1 and G4 have no measuring step and are judged by eye; the note says so.

Beat table columns: number, role, importance 1 to 3, Earns, picture with the text covered, on-screen copy, voice line, what moves, how it enters, how it exits, transition to the next. The storyboard header carries: the four-line brief; the one true thing; film shape and two rejected shapes with reasons; length; clock; motion grammar; type family, weights and role scale; world per act; importance budget; accent colour and its one meaning; the second signal colour and its meaning; carrier object; cursor art; the hero moment (frame, beat, how it is made); where overshoot is spent. Put the brief, script cues and the importance budget (about fifteen lines) at the top before any beat.

World per act, five words each: Ground (surface and source), Light (one source, direction, falloff), Depth (near, far, defocused), Texture (grain, paper, glass, or none on purpose), Sound (bed, silence, first big hit).

Borrowing and ethics: other companies' films are studied for mechanics and timing, never reproduced; generated images only for a missing surface, and declared in the note.

## The brief and the idea

**Eight kinds of film** (pick the kind before the beats; each has a works-when and a failure):

| Kind | Works when | Fails as |
|---|---|---|
| Claim, cut, proof, cta (the default skeleton) | the product has one operable action | a template applied to every film |
| UI documentary of one real task | an operable product with stakes and real UI with identity | a feature tour |
| Single held shot that slowly changes | the product is a place or object and the world is worth 15 s | empty |
| Joke with a character | dry or playful voice; product stays literal; drawn in the brand's grammar, no category mascots | a mascot with no point |
| Typographic essay in the brand voice | the writing is good and the words do something | a centred title page |
| Montage of real output | the output is beautiful, real and varied | static thumbnails |
| Stillness that breaks | calm promise; the break has a visible cause | a held part that is only empty |
| Transformation chain | rarely true; most over-used | "X becomes Y becomes the logo" |

The beat table, the handoffs, the importance budget and the honest look apply to every kind; a single-shot film still has handoffs, inside the shot, each change caused by the one before. Between two kinds that tie, take the one where the viewer watches something happen.

**The idea belongs to the brand.** Before inventing anything, list what the brand already owns: the shape of its logo, its core control, its signature material, its key verb, its moment of success, its voice. The strongest ideas are moments where that owned shape turns into what the product does (a pill-shaped icon that matched the product's currency toggle became the switch; a receipt became the fifth stroke of a tally mark). Weak ideas take the first association of the name (a name that hints at stars, so stars); a pun on the name is the weakest kind of ownership, and the strongest come from material, behaviour and voice. Make up the surroundings (the stage, camera, light and metaphor); keep the product literal (its real UI, logo, typeface and copy). With no brand to draw on, decide one deliberately and write down why (a hue family for the audience, a type family for the voice, one material, one behaviour), rather than dressing it in the category's costume.

Tests: cover the logo; swap in a competitor; and one sentence for each of shape, ground, type, ending, sound and transitions saying whether it was decided or reached for.

**Show the consequence.** If the copy names a capability, the picture shows it paying off: a price line crosses a threshold and a real notification arrives; a toggle stands in for the word "complete" and flips to done; a build fails at 03:12 and passes at 03:14. Made-up specifics are fine when plausible, and are declared in the note, never as a disclaimer on screen. A typed request is a real sentence the product would receive, taken from its site (an example prompt, a placeholder, a use case), 20 to 70 characters, in the user's own words; the input's placeholder is the best place to find one. Proofread typed copy: a typo carried over from a capture is not a style.

**Script cues.** Mark up every line of the script before designing anything. A number gets a picture made from that number; an abstract noun gets a concrete metaphor; a name (product, brand, person) gets its own beat with its own hold; a word of contrast ("but", "not any more", "instead") gets a turn: a new ground, colour, scale or camera. The screen does not repeat the voice: the voice speaks the sentence and the screen carries the one or two words that matter (a long sentence about half a million apps built in a weekend becomes "557,000 apps, built by AI"). Play it muted, then listen with the picture off, to find gaps the picture should fill. Protect the writing: in an AI film the copy is often the strongest part, so the picture gets a job of its own rather than illustrating each noun.

**Importance budget.** Score each beat 1, 2 or 3. At most about a quarter score 3 (the point), and the hero beat is one of them. Emphasis is used up once spent: two sizes carry it (very large for the single word that matters, small for asides), one thing is lit per frame, and endings shrink.

**Hero moment.** Name the single frame a viewer would screenshot and send to a friend, and the beat that holds it. It has a focal point, a light source, a surface you could touch and something in motion; if it cannot be said in one sentence, the idea is still only a topic. Build it first.

**Beliefs a beat commonly earns**, a starting list for the Earns sentence: (1) a claim heard as it is spoken, each word landing as a stated fact (hook); (2) effort the viewer can watch, named and checkable steps that make an instant result feel earned (proof); (3) a breath for the thesis, a graphics-only pause that restates what was shown and sets up the next block (between proofs); (4) a second, closer look at evidence already accepted, proving it is live with no new copy (proof); (5) authority shown as a cascade, one action reaching every item below it (hook); (6) scale as a quantity the viewer has counted, a lattice or ring rather than a figure to trust (turn or proof); (7) safety as a log, every change listed with its undo (proof); (8) a choice the eye can follow, one object carrying the pick from where it was browsed into the form (proof); (9) an arrival instead of a cut, the product coming in with an object keeping its identity through black (proof); (10) a sentence that ends as a symbol the viewer carries away (proof or turn); (11) the action handed to the viewer: the button lit, the cursor arriving, the cut before release (CTA); (12) craft as a receipt, a two-frame drafting flash that says engineered before any word (hook). Two beats that earn the same belief are merged, or one of them escalates (a URL becomes a full brief); repeating without escalating reads as padding.

## Beats, length and the energy curve

**Roles.** Hook (3.1 to 6.3 s, median 5.0): the viewer believes capable people have made a specific, concrete promise. Turn (3.5 to 5.6 s, median 4.6): the problem has an answer, and this is its name. Proof (3.2 to 7.5 s, median 5.0, about half the runtime): the claim works when operated. CTA (2.2 to 6.4 s, median 4.9, though the end gate caps it): the next move is the viewer's, and the film ends on the brand. Type making a claim is a hook; an operation making a claim is a proof; hooks spend their energy on type rhythm, proofs on cause and effect. Of the 53 studied moments, 13 were hooks, 9 turns, 25 proofs and 6 CTAs.

**Lengths.** Every beat 3 to 7 s (90 to 210 f); add beats rather than stretching (the corpus never held a beat past 7.5 s). A type-only hook runs 2 to 3 s (60 to 90 f): the voice finishes in about 1.6 s. Defaults: 1920 by 1080, 30 fps, with sound; most launch films 15 to 30 s, a single moment 3 to 7 s; cuts every 0.3 to 2.3 s inside a beat. No 0.2 s "tension beat" as its own scene: the minimum visual beat is 0.5 s and anticipation belongs to sound.

**Skeletons (30 fps)** by length:

| Length | Structure |
|---|---|
| 10 s | hook 3.0, proof 4.5, cta 2.5 (25 %); one proof |
| 15 s | hook 4.0, proof 4.5, proof 3.5, cta 3.0; two proofs (three only with a carried data thread) |
| 16 to 18 s | hook 3.0, proof 4.5 to 5.0 twice, cta 2.5 to 3.5 (at most 25 %), for example 0 to 90, 90 to 240, 240 to 390, 390 to 480 f |
| 20 to 30 s | hook 4.5, turn 4.5, proof 5.0 two or three times, cta 4.5 to 5 |
| 45 to 60 s | two or three chapters, each hook or turn 4 s plus two 5 s proofs, one cta 5 s, 10 to 12 beats (extrapolated; the longest source film was about 31 to 35 s) |

**Proofs per length:** roughly one proof for every 8 to 10 s, never none, and never more than three in a row unless a single object (a trade, a prompt, a card) runs through all of them; unconnected demos read as a list of features. Use up the problem in the hook, or in a short hook and turn, and bring the brand in at the turn, around the middle of the energy curve, so its name lands as the answer to the problem. Frame 0 is already moving (a card half open, a word half risen, a log scrolling), never a logo and never an empty frame.

**Energy curve.** Plan the energy as a line and put the single strongest frame at 60 to 75 % of the film (the brand slam or the biggest push). Everything before it rises: beats shorten, entrances travel less, cadences tighten (beats of 1.3, 1.07, 0.70, 0.43 s; scenes of 1.7, 1.5, 0.8, 1.44 s; word gaps of 5, 5, 3, 3 f). Acceleration reads as arrival. The final beat is the shortest transition and the longest lingering object; scenes shorten then the closing lockup lingers (about 4.0 s of scenes then a 1.4 s wordmark). Strongest-frame position inside a beat: hook at the first fully assembled line or the cut into the product (about 71 %); turn at the brand pop (about 30 %) or the mosaic; proof at the cause-and-effect frame (42 to 85 % of the beat, mostly about 57 %); cta at the sign-off slam (68 to 74 %) or the cut before release (about 34 % of the beat, then a lingering icon of about 3 s).

**Hold lengths** (holds come only after the payoff and last as long as the read): a list 0.8 s, a number 0.47 s, a lockup 0.67 s, a pile of shapes 0.8 to 1.0 s, a reading hold 0.5 to 1.2 s, a designed breath 0.6 to 1.5 s before a payoff; nothing else holds. The outlier 3.7 s living-mark hold is not licence to pass the 1.4 s end gate. Where something must hold, drift it (1 to 2 px per frame, 0.4 % shrink steps, counters ticking).

**Energy to match the brand.** On the contact-sheet motion scale, human-made films have a median of 6.8 (interquartile range 4.4 to 9.8); films made by an AI agent averaged 11.7, above the human 75th percentile, and in one round the user chose the calm, legible film. Pick the energy the brand already has. Motion on about 99 % of frames was measured on prompt-card moments of 3 to 7 s; it is not a target for a whole film, though the no-dead-frame rule still holds.

**Observed patterns.** Other structures that work: problem, turn, proof, close; a noun, its proof, then the viewer's action; one data thread (the same trade followed through four clips); an ident followed by a system; acts inside a single clip (act one in smaller type, a hard cut, act two larger and in the accent). A chapter opens with a claim in type for 1.5 to 3.0 s, then a product phase at least as long, joined by a hard cut; the break between chapters is a change of ground plus a carried object, never a title, number or label. Give every chapter header in a film the same treatment and position so the viewer has learned the structure by the second one; a logo-mark stamp of under a second may separate the feature act from the closing act.

## Direction: one system per film, and the world

**One system.** One frame clock, one blur grammar, the brand's own typeface (a serif when the brand has one), a single accent that means one thing, and if wanted a carrier that never stays pinned. Two habits that can pass for a house style, alternating flat grounds and a carrier that recurs in every shot, are options, not defaults.

**Clock** (one per moment; mixed step rates read as a bug):

| Clock | For |
|---|---|
| Smooth 30 or 60 fps | brand morphs, UI dives (60 for liquid transforms, no holds) |
| Smooth 24 to 30 camera and type with stepped reveals | product explainers, UI-heavy premium feel |
| On twos (15 fps look, every pose holds 2 f, onsets on even frames) | indie, technical, hand-posed type |
| Split: drawn items at 12 fps under a 24 fps world, camera, type and cursor smooth | mixing mechanical and hand-drawn |
| 30 fps hard cuts on a constant interval (10 f = 0.333 s) | music-led idents |

Stepped typing, glitch rectangles, radius steps and dial states are discrete and never tweened; a stepped thing meeting smooth motion keeps its own clock.

**Blur grammar** (one per film, never mixed):

| Grammar | What it is | For |
|---|---|---|
| Smear | directional blur along the travel vector on the first 1 to 6 frames of every fast move, 3 to 65 px | fast, energetic; consumer, AI-agent, premium |
| Crisp | flat vector, hard steps and cuts even at 165 px per frame; camera snaps in one frame then a 0.3 to 0.6 s tail; change content during a move instead of blurring | dense legible UI; technical, developer, indie |
| Shutter | each frame averages 8 sub-frames over a 180-degree shutter (4 leaves double outlines), optional grain 0.03 | smooth continuous films only; never with smear, on twos or stepped |

Smear: apply the peak on the first frame along the travel axis only and roughly halve it each frame over 2 to 4 f; lengths about 0.5 to 1 x that frame's displacement and under 0.15 W (word arrival 8 to 30 px, card or panel 15 to 35, cursor 8 to 25, whip growing 3 to 65 px over its last 3 to 5 f). Implementation: an SVG `feGaussianBlur` with `stdDeviation="sx sy"` tweened per frame; for diagonal travel blur in a wrapper rotated to the travel angle. An RGB split (cyan and yellow fringes of about 10 px, gone by 9 f) is spent on the first word only.

**Accent.** One accent colour per film with one meaning, written in the storyboard header: "the AI is acting" (typing, caret, shimmer, halo; never a click ring), "this is arriving" (a new word tints for 0.04 to 0.33 s, sweet spot 0.13 to 0.28 s, then decays to ink), "on", "the argument noun", "event marker", or "brand only". A second signal colour (green) only for "done", never on the same object as the acting hue; one hue never carries two meanings, and no scene puts the accent on more than one element. Permanently coloured words are a default.

**Ground.** A surface, never a swatch: a captured plate, a product screen, a material, or the brand's gradient lit from one source, with light and texture unless the brand itself is flat; flat colour only for a flood or a dive lasting under about 1 s. Vary the ground by act (light, dark, light; dark at both ends around a light middle; a claim on the brand colour; a near-black sign-off), and change it only at a hard cut, behind a growing object, or with one colour track of 0.5 to 0.7 s. Light grounds are as premium as dark ones (six of ten unassisted AI films sat on near-black; fewer than a third of human films did). Layer order from the back: ground, texture, depth, hero, supporting text, cursor on top.

**Light, depth, texture.** Camera field of view about 25 to 35 degrees, depth of field spent on one rack focus; grain 0.03 kills banding (skip it on a deliberately flat brand); defocus by depth when something recedes (top row about 0.9 px, bars 3.2, labels 4, secondary panels 7 to 15 px) and keep the hero sharp. Code is perfectly sharp between frames and reads as "computer", which is why one blur grammar is needed.

**Plates and 3D.** Generate an image only for a missing surface (never text, logos, UI or people shown as real; inspect at full size, compare hashes with the previous take; the plate must perform and is declared illustrative in the note; see [Imagery](imagery.md)). Use 3D only when the idea is physical: the environment map is the lighting, one key light plus a rim, material chosen from the brand (not chrome on black with bloom), neutral tone mapping when a brand colour must be exact, bloom only on true lights at 0.03 to 0.08, one hero object spent on one event; faked depth uses stepped 2D camera jumps plus a parallax layer.

**Carrier and cursor.** A carrier (a dot, caret, disc, card, mascot or bead) comes from what the brand's mark is made of: a mark of repeated simple parts (dots, bars, stems) lends its parts; a mark built around one distinctive feature (a chevron, a flame, an underscore) lends that feature; a bare wordmark gets a dot or a caret in the accent; a product with one hero control (a slider, toggle, prompt bar or card) lends that control; an existing mascot appears as a single instance; a product visual shaped as a disc, orb or swatch lends the disc. It stays small (a dot 0.02 to 0.03 H, a caret 0.008 W), and at every seam it moves, scales or changes role; it never holds the same coordinates for more than two shots. A held shot, a typographic essay or a one-task documentary needs no carrier. One designed vector cursor per film, never the operating system's arrow: white with a 3 to 4 px dark outline on dark grounds, black with a 1 px white edge on pale ones, or a custom arrowhead in the accent; 0.04 to 0.06 W at rest; arrow-only for product demos, or swapping poses for playful hand-posed films, never both.

## The never-ship list

Fixed, written as defaults that lose to a stated brand idea only where Judgement calls says so:

1. **Page chrome or HUD.** Tracked-caps labels; counters such as "02 / SPEAK" or "01 - THE WAIT"; a brand or film name parked in a corner; timecodes; readouts of BPM, frame rate or resolution, progress bars, corner brackets, scene titles laid over a shot, chips naming the scene ("Messages", "Editor"). Delete it. Removing it moved user preference more than any other single change (9 of 10 picks), and it drew the sharpest dislike ("this looks like a PPT": a header, a footer, a left headline over a grey subtitle, a kicker, a hairline, a footer CTA with an arrow in a circle).
2. **Deck layouts.** A left-aligned headline block with media on the right, a held left block with anything under it, centred lines held on a flat ground, five equal beats.
3. **Generic web-component UI.** A white rounded card topped by three circles and a send arrow; a dark "Good morning" card with a status dot and "label - value" rows; placeholder text or "Project Alpha". Use a real icon, sender, time and a sentence a person would write, or show nothing.
4. **Stat slides.** A big number on a flat field as the proof.
5. **Slogan copy.** "Not just X", triplets, "Meet X", "seamless". Write in the brand's voice, then cut half.
6. **The over-designed house style** used by default: a giant cropped word, letters filled with texture or video, a colour flood or circle wipe between beats, a dot that turns into the logo's dot, a lockup assembled from the film's motif, a transformation chain, a headline typed behind a caret. Across 21 directions made for different brands, the giant cropped word turned up in 20, the motif lockup in 21, the flood or circle wipe in 19, material inside letters in 17 and dot-to-logo in 11, so eight brands looked like one reel in eight colourways. Any one of them is right only when it is this brand's idea.
7. **Pinned objects.** A pill or a dock that stays at the same coordinates for three shots or more.
8. **Web-footer endings.** A logo plus a "Download" pill plus a cursor pressing it; a held end card; a tagline under every logo.
9. **Self-certification** (see Review).
10. **Letter-typed headlines** (see Words).
11. **Fades and crossfades** as the default way to enter, leave or change ground.
12. **The hollow chrome-free film:** scene chips, five flat swatches, one generic card held for 7 s, a web-footer ending. Build from what was captured (media plates, product screens), cap how long any one object holds, and end on the name.

**How each tell is caught** (about a hundred defaults each have a decision to replace them and a test; these are the common tests): corner chrome is text under 0.04 H in the outer 14 % band repeating on 3 or more frames, or class names such as hud, kicker, eyebrow, header, footer, counter, bracket; a chapter counter is digits, a slash or dash and a word, or "chapter / scene / act / step N" (use a ground change plus a carried object); a pinned element is the same small object at the same x, y in 3 or more consecutive frames with no tween; label chips are small text at x under 0.2, y under 0.14 on a UI shot (let the UI show what it is); a letter-typed headline has a caret in frames 0 to 2; metronome sound and self-certification is a printed BPM, no note, a "clean" lint on a film with under 5 % pixel change.

The lint that catches chrome reads the document and cannot see text baked into an image or canvas, so also look at the outer 12 % band of every sheet frame by eye. The lint is a lead, not a verdict.

## Type and layout in frame

One family for everything: the brand's own face if its site loads one, else a neutral neo-grotesk; the film's role scale in em as a percentage of frame height:

| Role | Em % H | Notes |
|---|---|---|
| Annotation, texture, unreadable UI text | 1.3 to 1.9 | only inside a UI fragment, never a pinned label |
| Menu item, UI card text, UI prompt | 2.2 to 5 | prompt 4 to 5 |
| Supporting phrase | 5 to 7 | |
| Headline | 7 to 11 | 9 typical |
| Act-two or emphasis word | 16 | after 11 in act one |
| Hero figure | 22 to 29 | spent once; opening thesis word 33 |
| Wordmark | 9 to 14 | ink width 0.22 to 0.38 W |

Weight 400 default (350 to 450 on pale grounds), 450 to 550 for headlines and names, 600 only on a wordmark, 650 only on one word, pill or UI label. Scale, not bold, is the hierarchy. Sentence case or lowercase; no tracked-caps labels, kickers or taglines. Tracking at display sizes minus 1.5 to minus 5.5 % em. Ink is charcoal, pure black only for the hero figure or wordmark; connective words stay dim grey. If the brand heading face is a serif it is the headline voice everywhere in that role; for a sans brand a serif is a deliberate second voice for one emotional line per film. Square (720 by 720): the same em in % H. Vertical 9:16: size by W; never reuse 16:9 numbers unchanged.

**Placement.** The centre band y 0.43 to 0.55 holds statements, headlines, counters and lockups; a one-line centred statement puts its baseline at y 0.52 to 0.54 (40 to 57 % of the frame empty above and below); a final title sits off-centre at x 0.46 to 0.47 (exact centre reads as a template). Ink width of tight Inter-class type at 16:9 is about 0.45 to 0.5 x em (% H) x characters / 1.78; cap a held statement near 0.8 W and break wider ones to two lines (pitch 1.15 to 1.35 x em). A left-aligned split phrase anchors at x 0.10 to 0.14, one line, no sub-line, moved within 1.2 s. A comparison gives the two things equal height and a shared baseline. Never title, sub-line and kicker; a centred line keeps its place while a second visual voice moves.

**Density.** Ink and objects 5 to 44 % of frame area; statement frames 85 to 95 % free of ink, but free is not flat: one focal point in a built world, with empty allowed only when it does a job, under about 1.5 s. One hero plus at most two supporting elements (a fourth must replace one).

**Showing a screen.** No browser chrome (frame, URL bar, bezel, OS menu): a floating card, rail, modal or dashboard in a built world, with real icon, sender, time and a sentence. When UI is proof crop to one fragment and magnify with the camera: modal, dashboard or rail 1.4 to 2 x, one card or button 2.3 to 4.4 x, then pull back. Make exactly one object readable at 0.04 to 0.12 H and set the rest at 1.3 to 1.9 % H as texture (texture-size text is for volume claims only, with distinct silhouettes); keep 28 % empty above and below a magnified card. The window is the camera: one transform on one group, ground screen-fixed, text never zoomed separately. A device hero crops its top corners off-frame, bottom at y 0.97, screen about 0.39 W, one perspective plane (a full flat bezel reads as a mock-up). Text, labels and logos stay out of the outer 12 % W and 10 % H unless the crop is the point. Stack cards with the centre on top, sides angled minus 18 and plus 8 degrees (symmetric fans read as clip art); rings sit on an ellipse, items entering at their own slots; orbits use irregular upright items. Carry geometry across a cut (same right edge, rows, lattice columns): a pixel-matched cut disappears.

**Lockup.** Wordmark ink 0.22 to 0.38 W, icon 0.05 to 0.14 W, gap 0.02 to 0.06 W, the combined box centred at (0.50, 0.50) (0.50 to 0.54 with a CTA line above); about 95 % of the frame empty; at most one tagline (one line, 0.05 H, light grey, at y 0.57 to 0.61), usually none. After a contracting UI match sizes at the cut.

## Words: builds, cadence, typing, counters, emphasis

### Choosing the mechanic

| If the line is | Use (timing) |
|---|---|
| First word or thesis noun | start oversized and shrink (33 % H, 0.91 W, 0.30 s, then slow shrink) |
| Spoken hook of 3 to 6 words | pop each whole word, x-decay, re-centred; gaps 0.07 to 0.20 s accelerating |
| Calm 3 to 5 word headline | rise; gaps 0.12 to 0.27 s, offsets shrinking |
| Technical or fintech statement | hard step with a drifting phrase and a busy background; 0.10 to 0.12 s |
| Agent status or log line | blur-resolve per word plus shimmer (4 f per word) |
| CTA words | blur-resolve in place (0.17 s per word) |
| Second phrase as a reply | change axis: the first rises, the second slides from the right with a 3 f anticipation |
| Claim with one key noun | accent colour, or a loop or box |
| Prompt in UI | typing (content 14 to 30 chars/s, long or result text 70 to 85, caret 0.04 s early) |
| Very long prompt | wave typing plus a pan (about 45 chars/s) |
| Hero number | per-frame decaying steps with growth and sharpening (0.5 to 0.9 s, hold up to 1.24 s) |
| Huge number | pixel or ASCII resolve (0.70 s, hold 0.47) |
| A name that changes | per-glyph flip (0.033 to 0.04 s per glyph) |
| One word differing inside a line | per-glyph or scattered fragments |
| Two-act headline | squeeze the old act (scale 0.98, 0.91, 0.74, 0.30 over four steps), hard cut, bigger new words from 0.73 scale in accent (gaps 4 then 6 f) |
| A line that must leave | exits faster than entries, overlap 2 f (3 to 4 f per word) |
| List tied to voice | whole word plus icon, 3 f slide of 12 px, onset on the spoken word (0.7 to 1.0 s apart) |

### Entrances and cadence

- Words arrive offset and decelerate (landing; the hero first word snap-in), no overshoot, no opacity ramp: rise 0.03 to 0.07 H or slide 0.03 W; 59 % of travel in 5 f, 80 % by 10 f, a 0.4 to 1.2 s tail. Blur-resolve (opacity 0.12 to 1 with blur 8 to 0 px, 4 f per word, back to back) for text that must not move. Plain opacity 0 to 1 reads as slideware; fades are allowed only inside a blur-resolve, paired with outward motion, or the last phrase to black (10 f linear).
- Onsets sit on the spoken syllable and speed up toward the end (5, 5, 3, 3 f). Whole words 2 to 12 f apart: 2 to 4 fast hook, 4 to 6 headline, 8 to 12 voice-led; with no voice 0.07 to 0.12 s for a hook and 0.12 to 0.20 s for a headline, plus or minus 40 % jitter, never constant (a constant 10 f gap is right only on a music grid). An emphasis word gets a longer gap before it (3 to 4 f more) and the last word may slow to a glyph every 3 f.
- Reading time after a line completes: floor 0.45 s (voice carrying it), 0.2 s per word for 2 to 5 words, 1.7 to 2.0 s for 6 to 8 words on two lines, a single number 0.5 to 1.2 s; total life 0.25 to 0.35 s per word. A phrase of about 20 characters is on screen at least 1.2 s in total. UI texture text gets no reading time.
- A held line keeps moving: drift about 0.01 W per 0.44 s (6.9 % W over 1.1 s), shrink 5 to 10 % per second, accelerating 2 to 5 x in the last frames before a cut; a locked line reads as a slide. A static hold is only after a payoff lands.
- Replacement: exits faster than entries and overlapping about 2 f; survivors never re-centre (drop leading words on single frames, add new words at the right); a name changing flips per glyph at 0.033 to 0.04 s with a fixed left anchor; a question becoming a name uses two soft masks, never a crossfade.
- One emphasis device per claim word, chosen by metaphor: selection boxes (4 to 5 f each, hard cut, fired when the line is readable) for a product mechanic, a hand-drawn loop for editorial, a reticle for technical, accent colour or size for the rest; never two, never an underline or glow. Set a setup small and brief and exit it before the payoff so the payoff lands on an empty stage.
- Every mechanic in the table above (whole-word pop with x-decay, rise with smear, hard step, wave typing, oversized shrink, per-glyph variety) takes its timing from the cadence rules in this section.

### Typing

Headlines, claims and openings arrive as whole words in the rhythm of speech. Typing letter by letter with a caret belongs only to the product's own input field; a story reason ("the film is about typing") does not change that. Typing rates, by what the viewer has to do:

| The viewer must | Rate | Condition |
|---|---|---|
| Read the content | 21 to 24 chars/s, bursty (22 characters in 0.93 s), pausing while something else moves; the class range is 14 to 30 chars/s, 1 char per frame with 1-frame holds, irregular; a headline-length ident 1 char per 2 to 4 f | the text is the point |
| Recognise "a person typed a command" | 2.8 to 3.4 chars per frame at 24 to 25 fps (about 82 to 85 chars/s; 68 characters in about 0.8 s, bursts of 3, 3, 4, 3) | reading is not the point |
| See a short result land | a burst of about 84 chars/s (21 characters in 0.25 s), a 0.5 s stall, then a second burst | agent results |
| Watch a person write a line | roughly one character a frame (30 chars/s), with uneven one-frame pauses; or 40 characters in about 1 s (40 to 45 chars/s) | authored typing |
| See a field fill fast | 2 to 3 chars per frame (about 70 chars/s); long prompt, result or status 70 to 85 chars/s in bursts of 3 to 6 chars per frame (UI about 37/s) | long text |
| Follow a very long prompt | wave typing about 45 chars/s, slowing at the end, with the container panning | text wider than the frame |

Typing that is too slow bores, and typing that is too even looks scripted. Write the cadence by hand: bursts of one-frame letters; a pause of 6 to 10 f after a space (the first word is followed by 10 f, the second by 6 f); intermediate states skipped (a two-letter prefix never appears); 0.02 to 0.07 s between letters inside a word; about 0.10 s before a word's last letter and 0.20 s before a space; a slower final word (one glyph every 3 f). Exactly one character per frame, every frame, is the plainest tell of automation. The caret shows 0.04 s (1 f) before the first character, sits on the last glyph and stays solid while typing (it blinks only while idle, in phases of about 0.25 s); the placeholder disappears in a single frame just before, and is never itself typed. A prompt has no full stop and rests 0.5 to 0.6 s before the cursor moves. The camera steps during typing (drifting from 1.6 to 1.5 x, one one-frame contraction of about 0.77, then growing back to 1.13 x for the click). Proofread typed copy: a typo carried over from a capture is not a style.

### Counters

A hero number arrives by rolling one value per frame with step sizes decaying to the end (15 to 23 steps in 0.5 to 0.9 s, never an eased tween), grows and sharpens while it counts, and holds solid 0.5 to 1.24 s; the last three frames barely move so it lands. A claim number is round and data is un-round. A number that is proof texture (view counts) appears complete with no count-up. A finale decelerates (3 points per frame at 60 fps to 0.5), parks on 99 for about 5 f, lands 100 with no flash. Several numbers driven by one control all move every frame on in-out with no overshoot (about 50 f at 60 fps): causality without text. A number too large to count resolves left to right through 12 to 15 px squares in 0.70 s. When a number is spoken show it before the voice finishes it.

## Motion vocabulary: eases, durations, camera, blur

Statistics measured across the studied moments win over anecdotes from single films; an anecdote is a signature move, used once in a film.

### The measured eases

Twelve curves fit the median shapes of real moves (89 % of moves come within 0.12 RMSE of one of them, 53 % within 0.06). They are anchors on a continuum, not a closed set. The names are Devault's.

| Name | Use | Frames at 30 fps (p25 / median / p75) | Shape: share done at 10 / 25 / 50 / 75 % of the time |
|---|---|---|---|
| steady | fades (32 % of opacity moves), drift, slow camera creep, counters, ambient motion; every drift is steady | 6 / 9 / 16 | 10 / 25 / 50 / 75, linear |
| soft-out | the general-purpose medium move, and some fades | 7 / 10 / 18 | 16 / 39 / 69 / 91, power 1.7, close to a sine out |
| in-out | opacity (27 %), blur (21 %), counters driven by a handle, ground and colour ramps | 6 / 9 / 16 | 4 / 17 / 50 / 83, an S-curve |
| landing | rising text, sliding panels, scale-ins; 85 % of its uses are entries; the workhorse of hooks and proofs | 6 / 12 / 21 | 30 / 59 / 85 / 95, power about 3 |
| slow-start | exits (44 %), the start of a blur-out or fade-out, slow push-ins that end on a cut | 6 / 9 / 17 | 1 / 6 / 24 / 55, power 2.07 |
| snap-in | hero entries; 23 % of CTA moves | 6 / 11 / 29 | 54 / 84 / 96 / 98, a fast snap with a soft tail |
| whip | large fast moves (a true whip has a median of 7 to 8 f) | 8 / 13 / 21 | 23 / 52 / 83 / 97, power 2.5 |
| speed-off | the curve for leaving: scale exits (44 %), pans off the frame; fastest near t 0.9 | 9 / 13 / 19 | 0 / 3 / 16 / 47, power 2.6 |
| hard-off | camera pull-offs, and exits that end on a hard cut at full speed | 11 / 17 / 31 | 0 / 0 / 6 / 32, power 4 |
| late-lean | leaning past the mark late; 88 % of all overshoots | 11 / 15 / 27 | 10 / 46 / 96 / 108, peaking at 1.08 when t is 0.72 |
| punch-in | touches the mark almost at once, passes it, relaxes by t 0.9 | 9 / 10 / 27 | 91 / 118 / 110 / 103, peaking at 1.18 when t is 0.27 |
| big-bounce | the large overshoot; 1.5 % of moves, use rarely | 11 / 22 / 28 | 13 / 62 / 138 / 139, peaking at 1.48 when t is 0.62 |

Share of moves by name: steady 18 %, soft-out 14 %, in-out 14 %, landing 9 %, slow-start 9 %, snap-in 6 %, whip 6 %, speed-off 5 %, hard-off 4 %, late-lean 2 %, punch-in 1 %. To reproduce these without a runtime, write each as a function of normalised time with the percentages above as the check: landing is roughly `1 - (1 - t)^3`, soft-out `1 - (1 - t)^1.7`, whip `1 - (1 - t)^2.5`, speed-off `t^2.6`, slow-start `t^2.07`, hard-off `t^4`, snap-in a fast exponential approach (about `1 - e^(-7t)`), in-out a smoothstep. In CSS these are approximations as `cubic-bezier`, and in the `motion` library as `ease` arrays or springs; check against the table, not by eye.

Use by role. Entries: landing 12 f or soft-out 10 f; snap-in 11 f for a hero or CTA. Exits: speed-off 13 f, hard-off 17 f or slow-start 9 f, ending at peak speed (23 to 29 % of exits still ease out or run linear). A logo crash-in snap-in 18 to 30 f then a steady creep 1.0 to 0.93; a camera punch a one-frame step then landing 9 to 18 f; entry whip 7 to 8 f; release late-lean or landing 6 to 10 f. By role: CTA snap-in 23 %, landing 25 %; hook soft-out 16 %, steady 17 %; turn steady 22 %, in-out 16 %; proof steady 20 %, in-out 16 %, soft-out 15 %.

Durations: moves last 2 to 3 f 13 %, 4 to 8 f 31 %, 9 to 18 f 29 %, 19 to 30 f 15 %, 31 f or more 12 %. Translate or scale entry then exit: hook 12 to 14 then 10 to 12 f; turn 12 to 15 then 14 to 16; proof 12 to 14 then 12 to 16; cta 6 then 9 to 13 (no overshoot; a hero mark or button 18 to 30 f on snap-in; stagger slows to about 8 f). A turn gets the longest exits (14 to 16 f).

### The measured defaults versus signatures

| Default (most common) | Signature (rarer, one per scene) |
|---|---|
| entry landing 15 %, soft-out 14 % | 54 to 72 % of travel in the first 4 f plus a 0.4 to 0.6 s tail (a hero or first beat) |
| exits: 37 % accelerate | every exit that crosses the frame or ends on a cut accelerates |
| overshoot 8.8 % as a late lean | none (technical films) or one spring (consumer films) or plus 4 to 5 % pops |
| word stagger 1 to 3 f | 3 to 4 f inside a phrase and 10 f at 60 before a stinger |
| camera 18 f push or pull, median 1.46 x | one-frame snap 0.56 to 0.77 x plus a 0.3 to 0.6 s tail |
| stills | 0.67 to 1.0 s payoff holds, a 0.6 to 1.5 s designed breath before a payoff, never in hooks, always one living thing |

Entrances do 60 to 72 % of their travel in the first 4 to 5 f; exits speed up over 6 to 10 f; use at least four distinct curve roles in a film; at most one visible spring (plus 4 to 6 %) per film. Slow colour or opacity ramps exist as a minority: ground tint 0.5 to 0.7 s, grey to black word 0.33 to 0.67 s, a last-phrase fade 10 f linear. Arrive by moving: in the study 3,392 transform entries against 584 opacity fades; exits were 60 % moves, 15 % fades and 25 % hard steps; where an element simply appears the entry was 57 % a hard 1-frame cut and 43 % a fade.

### Arrive from oversize

An object with identity (a logo, a word, the cursor, a card, a mark) arrives larger than its rest size, 1.4 to 5 x, and shrinks into place; it never grows from nothing or fades up. Arriving big reads as authority and lands the hit without a bounce. Spend scale once in a film and let the ending get smaller; a calm brand's mark may arrive at just 1.1 x on a long curve. Measured values: a sign-off wordmark from 3.5 to 3.75 x down to 1.0 (39 % of the drop in the first frame, 86 % within 6 f, at rest by about 20 f); a calm mark from 1.86 x (48 % of the way in 0.13 s, the last 0.5 % spread over 2 s); an emblem from 0.28 W with an 18 px blur down to 0.10 W, the excess halving every 2 f; an opening word from 0.39 H to 0.09 H in 0.30 s; a camera on a card at 3.3 x, on a modal at 1.4 to 1.6 x, on a button at 4.39 x. Growing from small is allowed only when the growth is itself the content (a cascade in place, a bead that becomes the next ground).

### Camera

- To reveal or reframe, snap the camera in one frame (to a ratio of 0.56 to 0.77), then let it decelerate over a 0.3 to 0.6 s tail (landing, 9 to 18 f); never a single ease-out zoom over the whole move. The snap can wait for a trigger (the last tick of a checklist releases the pull-back about 0.40 s later). Scale by duration: 1.25 x for a 6 f punch, 1.4 x over 12 to 18 f, 1.5 x over 20 to 45 f, 2.4 x only for slow drifts, 1.8 x with a slow start for a reveal pull; the hero scale move in a moment is about 4 x. Measured: pushes have a median of 1.46 x over 10 f, pulls 1.32 x over 13 f; 84 % of moments contain a scale move of 1.5 x or more.
- A pan is two pushes with different accelerations (fast at frame 0, a slow drift, a second push accelerating to a peak), never one ease; a whip gets 3 to 5 f of travel around its peak with the cut at peak speed and an anchor (cursor, bead, card) riding the pan at constant size. Whips: median 8 f, 68 % decelerate.
- The camera never settles: where it seems to hold keep it moving at about 1 px per frame (grid drift 0.02 W per 2.9 s). Zoom is one camera group, never text on its own track; a zoom tween says "camera" and a one-frame scale cut with a content change says "editing". Prove a reframe's scale with a fixed texture (dot-grid pitch doubling).
- Dive zoom (from brand into product): scale from 1 to 21.9 x in 0.533 s at a constant rate per octave by interpolating the logarithm of scale (`scale(e) = exp(e × ln 21.9)` for eased progress e), then 3 blank frames, then a container zooms back out over 0.62 s. It needs vector sources.
- Defocus a UI backdrop by blur, not opacity: 4 px keeps copy readable, 7 to 15 px for non-hero panels, capped near 11 px under a headline; never blur the whole frame to mush.
- Devices: one held duplicate frame inside a fast move (1 to 2 per film); stepped keyframes for hand-posed motion (reach each pose in 1 f, hold 1 to 2); a settled pile of physical shapes held 0.8 to 1.0 s as the weight beat; a hard switch into about 90 % of a state then a 3 to 10 % settle over 7 to 14 f. Items appearing as a set scale in place (0 to 1.12 to 1.0, one frame apart) rather than flying in.

## Transitions and handoffs

Nearly every join in the study is a hard cut hidden by motion, a carried object, a wipe crossing the cut, matched blur, or an effect that becomes the next scene; scene crossfades do not occur in the corpus (a default, not a law: see Judgement calls). 96 % of moments use hard visibility switches, about 20 cut-frames per moment.

**Anatomy of a cut.** (1) Shot A speeds up over its last 3 to 8 f. (2) The cut itself is a single frame with no fade. (3) Shot B's first frame is already built or already moving. (4) Optionally 0 to 3 empty frames carry the motion vector on. (5) B's entrance continues A's vector. Design cuts in pairs: write A's last 6 frames and B's first 6 together (object, position within about 0.02, scale, colour, blur, ground, velocity), then draw both. Cut at peak velocity or just before a hold, never after things settle. Keep a handoff table with one carried object per boundary (a caret, a dot, a card, a headline, the cursor position, the ground colour, a string of text). Ways to keep continuity, strongest first: a carried object; the same pose and speed; the same layout geometry; a transition that starts in A and ends in B; a cut matched in blur (the exit ends at 18 px, the entrance starts at 80 px and clears over about 8 f); a voice-over running across; an effect that becomes the next environment.

**Twenty transitions by name** (the numbers that matter are in brackets):

| Id | Name | Use when |
|---|---|---|
| T1 | hard cut on motion | the default scene boundary |
| T2 | carried-object match cut | most boundaries |
| T3 | effect becomes the next scene (a bead grows about 17 x into the next ground) | a ground change with a cause |
| T4 | container replacement (old contracts about 9 %, new lands full size, or a one-frame placeholder) | A ends on an input or list |
| T5 | grey dip hiding a theme flip (4 frames, one flat #7D7D7D frame) | light to dark plus magnification |
| T6 | blur-matched cut | smear films only |
| T7 | wipe finishing in the next scene (feather 0.31 to 0.42 of the axis, 0.56 to 0.6 s, painted in B's ground, starting 0.1 to 0.2 s before the voice line ends) | two content-heavy scenes; a hard cut if B is empty |
| T8 | clip-edge wipe through glyphs (5 f, accelerating) | text line to line |
| T9 | stair block wipe (80 px jumps) | a tile-grid or stepped brand |
| T10 | pixel mosaic dissolve (coverage 90, 60, 35, 10, 0 % over 0.33 s) | pixel, dot or ASCII brands |
| T11 | zoom-through into logo detail (the dive above) | brand to product |
| T12 | pull-back reveal with snap | revealing the product |
| T13 | whip pan with content changing | joining scenes in a crisp or smear film |
| T14 | scale cut with a content jump in the same frame | same subject, different distance |
| T15 | ground flip by act, caused by an object or hidden in motion | act boundaries |
| T16 | localized glitch rectangles (6 frames, never full-frame) | only a glitchy brand |
| T17 | occlusion by a rising card (62 % of travel in 0.13 s) | replacing content without a fade |
| T18 | one-frame 50 % double exposure | making a cut felt |
| T19 | hard replacement of text | text replaced in place |
| T20 | strobe reel flip (4 f per plate) | showing range |

**Choosing.** State only: T1 plus T2. Ground dark to light: T3 (T15, T5). Same subject, new distance: T14 (T12). Text to UI or UI to UI: T7 (T4, T17). Text to text: T19 (T8). Act or chapter: T1 plus T2 with one carried object, never a number or label. Brand to product: T11. Product to sign-off: T4 plus T1, the name slamming from 3.5 x. Field to logo or number: T10. List or form to result: T4.

**Rules.** End a clip at a peak (maximum velocity or compression) so the next inherits momentum. Change ground only by a growing object, a band crossing the frame, a cut hidden in fast motion, or a 0.5 to 0.7 s colour ramp timed to what leaves (plateaus of 0.3 to 0.4 s with a 1 f gap are an option); never a white or black flash, never a crossfade. Fade only a single object or a shared-centre identity swap (the only whole-scene overlap in the corpus is one 50 % frame). Build a transition from a shape already in the film, not a generic wipe. Cut cadence 0.3 to 2.3 s inside a beat (0.33 s on a beat grid, 0.7 to 1.3 s stingers, 1.5 to 2.5 s claim and product phases); cut on a beat or on peak velocity, not a random frame. After a click or send leave 3 empty frames then sweep the next element in along the same vector.

## UI demonstrations in film

A UI demo is a magnified fragment of a product, one pointer that stays, and a chain of cause and effect where each link reads in under a second; it is not an animated screenshot. Layout rules (one object a frame, at least 0.55 W, text at least 0.04 H, no chrome) are in Type and layout and gates G1 and G4. Anything the film sets going (a prompt, a claim, a toggle) is resolved on screen. A UI scene opens already built and moving (a card mid-slide, 105 px of its travel done by frame 1). Output cards keep their live content playing; still thumbnails read as slides. Defaults and their replacements: three features in three cards become one concrete case with something at stake; a "thinking" orb, sparkles or a neural net become an object from the customer's world or a real log; a spinner becomes a status line that blurs in word by word with two shimmer passes (a brighter masked copy in a band about 0.23 W wide, 13 f a pass); a ripple ring becomes the target squashing.

**Cursor and press.** The cursor enters oversized (1.5 to 5 x, scaled about its tip, about 60 % of the travel in frame 1, 0.5 to 0.9 s in all), travels a curve with heading rotating with travel (a straight constant-speed path is the macro tell), parks 2 f at an obvious button, 3 to 5 f at a switch, 5 to 15 f when the camera must zoom onto the target (finish any zoom before the press), and presses down 2 f to 0.71 to 0.90, back in 3 f. The target reacts 0 to 1 frame after the cursor's minimum, to 0.63 to 0.81, and the page responds on the same frame. The cursor lives on its own top layer outside the camera group with its own scale (1.5 x when the UI zooms 2.33 x). Show the response in the UI (a hard colour step, a tint plate at about 0.25 opacity, a sheen band 25 to 45 px), not as a ring on the cursor. A toggle flips in 2 frames with one pale in-between frame, no glow or bounce. A cascade to a list starts about 5 f after the master and runs 2 to 3 f per item, uneven, 5 to 7 items, at most 0.6 s. A checklist is a three-state machine (dashed ring and white text; spinner and grey text; check and white text) at about 0.9 s per row, the next row's spinner starting 2 to 3 f before the previous check. A proof of volume (a long log) starts populated and moving, accelerates from about 6 to about 250 px per frame over about 1.84 s with no blur, runs empty at the end and decelerates onto a short readable list held 0.8 s.

**Recipes.** Prompt, send and agent result; a toggle that cascades; drag and drop; a checklist reveal; a carousel that becomes a form: these are frame-timed recipes for products that really are typed into, dragged into or toggled, built from the cursor, press, cascade and checklist numbers above. A prompt box with a send arrow and a clicking cursor became the cliche of AI films in 2025 and 2026; as the frame for every film it is a genre, not an idea, so choose the film's kind first. A phone UI needs an icon, a sender, a time and a sentence a person would write (no "label . value" cards), a real status bar and tab bar, and readability through the camera rather than bigger type; a real screenshot beats a rebuilt one.

## The close

Pick the close from the idea first and the brand's personality second; the job the mark does in the film (the button, the toggle, the result) is often the close itself. The table lists closes that recur in studied films, and a close taken from a list is a default. Use one close, not two.

| Id | Close | Brand it suits |
|---|---|---|
| C1 | wordmark crash-in then perpetual contraction, hard cut to an inverted ground | premium or tech, high energy (only if dark and weighty and scale not yet spent) |
| C2 | logo built from parts | marks that really are made of repeated parts |
| C3 | emblem enters oversized and blurred, then down | quiet, editorial, consumer-premium |
| C4 | icon on white settling from 1.86 x | a pure-shape mark, minimal |
| C5 | mosaic or pixel dissolve into the mark (0.33 s) | technical, digital, data |
| C6 | logo morph from a previous identity (1.05 s) | rebrand |
| C7 | dive into the logo to enter the product | developer or tool brands with a container-shaped logo feature |
| C8 | button click, cut before release | the button is the product's own control |
| C9 | typed CTA prompt, cut before send | developer or AI-tool brands |
| C10 | CTA words focusing in place with a character lockup | consumer, playful, with a mascot |

By personality: technical C5 or C7; developer or AI tool C9 or C7; playful C10 or C8; premium or dark C1 with radial streaks; quiet, editorial or enterprise C3 or C2; rebrand C6; minimalist consumer C4.

**Rules for every close.** Resolved end hold (lockup landed to last frame) 0.6 to 1.4 s and the CTA beat at most 25 % of the film (4 s of 16, 3.75 s of 15); a slow contraction does not excuse a 4 to 5 s hold (a 6 s hold read as "the film gave up"); to run longer add a proof beat or a second CTA action, never logo time; a mark registers in about 0.5 s and a name in about 1 s. Keep something alive for the hold (creeping scale 1.008 to 1.001 over 2 s, an accelerating contraction in the last 0.2 s, a sway of plus or minus 1 % W, a sweep with a fixed period such as 0.708 s); the one allowed static hold is 0.5 to 0.67 s after a settle. End in motion, on a one-frame placeholder or a hard cut; do not fade the lockup by default (a calm brand after sustained motion may settle calmly; if black is needed fade only the last phrase, 10 f linear, hold one black frame, then build the lockup). The final mark enters large (1.5 to 3.75 x; a calm brand's 1.1 x on a long ease) and decelerates in, never up from zero or faded up. Scenes shorten then the last lingers (1.7, 1.5, 0.8, 1.44 s), linked by hard cuts. When audio carries the name finish the wordmark reveal 0.16 s before it is spoken. Ground inversion (light to a #0F1013 sign-off, or a dark scene to flat white) is an option; never a gradient crossfade. CTA copy sits in the centre band at x 0.40 to 0.66, top y 0.41 (7 % H); or the action object at (0.50, 0.50) (button 0.46 W by 0.19 H). CTA words focus in place (opacity 0.12 to 1, blur 8 to 0, 4 f each). A logo plus a "Download" pill plus a cursor is a web footer with a cursor; a button close works only when it is the product's own control and the film cuts before the release (the last 7 f accelerate, 0.947 to 0.74, cut at maximum velocity, or end 0.11 s after the pointer arrives).

## Sound and sync

**Mode.** Voice-led (picture timing from the voice's word timings), music-led kinetic (under about 15 s, a sting; a beat grid in frames) or hybrid (one voice line over music); decide in the film header, because a film trying to do both cuts to nothing. Skip voice when the words on screen are the whole message at 15 s or less; for muted social put the claim on screen as type. **Picture follows voice:** script, voice, word timings, beat frames, picture, effects, music, mix. Write the voice the way the brand speaks, one idea per line, no more than 14 words, the brand name once near the turn, and let it run ahead of the type; spoken and on-screen words differ. Content lines run 2.2 to 3.4 words per second (working 2.5 to 3), sign-offs 1.2 to 1.7; per beat the usable time is length minus 0.5 s lead-in minus 0.3 s tail: hook 4 to 10 words, turn 6 to 12 (name spoken on the reveal), proof 0 to 14, cta 3 to 8; about 28 to 38 words at 15 s and 60 to 80 at 30 s.

**Lock text to speech.** A word lands 0 to 2 f before its spoken start (up to 5 f for a name or wipe); a transition starts 3 to 6 f before the voice line ends; when voice and picture disagree the spoken word wins. The first big sound is tied to a visible cause (a click, a lift) or the silence is.

**Music and effects.** Fit the score to the final length and re-fit after any trim (no silent tail); no vocals unless a sting. Pull music down 6 to 10 dB while the viewer reads and clear 8 to 15 dB for 0.2 to 0.5 s before the biggest move; change the arrangement at the cuts that change the film. One to three hand-placed hits (the click, the name, the turn); a hit per cut on a printed BPM is the tell. Three to five sound kinds per film, named by the event they serve; typing gets a quiet texture or a tick per word, never per character. For a beat grid choose g in whole frames (10 f at 30 fps) and put cuts on multiples; a tempo whose beat is a whole number of frames (30 fps: 90 BPM = 20 f, 120 = 15, 150 = 12, 180 = 10). No swell over a real result.

**Mix targets** (practice): about minus 14 LUFS integrated, minus 1 dBTP, 48 kHz stereo; voice the loudest sustained layer (peaks minus 16 to minus 12 dBFS); music under voice ducked 9 dB (80 ms in, 300 ms out); no effect louder than the voice except the strongest hit; music fades out over the last 1.0 s.

**Without a voice service** do not stall: render silent with estimated word timings (0.36 to 0.40 s per word at 2.5 to 2.8 w/s, plus 0.2 s after commas and 0.4 s after full stops), or a local text-to-speech voice with timings flagged as estimates (plus or minus 100 to 200 ms), or text-only rhythm (3 to 4 f per word for kinetic builds, 6 to 9 f for read-speed pops, a 15 to 30 f hold after the last word); lead text 2 to 3 f and re-sync when real timings arrive, moving only the picture.

## Review: gates and checklists

The agent that made the film looks at it honestly. A 15 s render that was entirely black was once passed as "verified, clean" by the agent that made it, because its lint read only the code. A film that does not exist can still tick every box of a checklist (a banned stat card renamed a "slot-swap move" is still a stat card). So gates are computed on the render, by a measuring step the maker does not edit; the numbers are quoted in the note; everything else is answered in plain words. A passed gate is a floor, not a verdict; only the user judges taste.

**The six gates.** A failure is fixed, never argued.

| Gate | Rule | Fix |
|---|---|---|
| G0 show up | the render exists, decodes, is not blank, moves, its length matches the target, and audio is present if planned; one frame is worth a screenshot | build the film |
| G1 proof readable | when UI is the proof, the readable object's text is at least 0.04 H and the fragment fills at least 0.55 W (or is deliberately cropped by the edge), lit, in a world, magnified by the camera. A card of about 0.3 W with about 0.03 H text floating in empty ground fails (exception: a deliberate wide establishing shot under 1 s directly before a push-in). Measure the card width and the smallest line's height. "It is brand-true to the capture" is never an answer | push in, crop to the edge, or cut the text |
| G2 no empty frame | never more than 3 flat frames in a row; the only blank allowed is up to 3 frames inside a dive or zoom-through, and about 0.2 s of bare ground between a dive and the next scene fails | show the next scene's first object before the dive finishes; let exit and entrance overlap by about 2 f |
| G3 end card short | the resolved end hold is at most 1.4 s (0.6 to 1.4 s); the CTA beat (final shot, last cut to end) at most 25 % of the film | cut the hold, add a proof beat if the film is short, never logo time |
| G4 one hero per frame | two panels share a frame only if one has at least twice the other's area, or the camera travels between them. A test film with two panels each 0.43 W failed: each was half the size it needed to be read | cut, move the camera from one to the other, or shrink the second into supporting texture |
| G5 no page chrome | corner or edge labels, tracked caps, "0N /" counters, timecodes or metadata, header or footer bars, a kicker above a headline, a left-aligned headline block at x under 0.2 with right-side media, progress bars, letter-typed headlines, vibe-coded UI cards; text inside UI surfaces is exempt | delete the element |

Computation: G0, G2 and G3 come from frame differences and G5 from a document lint; G1 and G4 have no script and are judged by eye, and the note says so. Limits of the measuring: the lint cannot see text in a canvas, image or video; shutter blur and grain shift frame-difference gates; a caret can read as moving; software and GPU renders differ by about 38 dB PSNR (never mix in one film); WebGL renders at 7 to 11 fps at 1080p, so render only the hardest beat while iterating.

**Rating scale.** Slideware: a deck that moves (a counter, labels in the corners, a headline on the left with a card beside it, fades on everything). Competent: clean and tidy, but nothing was decided (default curves, flat grounds, a held end card). Decided: a single idea, a lit and textured world, motion with measured numbers, cuts that land on movement, and every gate passed with its numbers shown. Say plainly which level the film is at and what would move it one level up.

**Honest seeing, in order.** (1) Does a film exist (G0), and is one frame worth a screenshot? (2) Describe every contact-sheet frame in one sentence: what is on screen, what the hero is, whether it could pass for a slide. (3) Run the thumbnail test, the cover test (hide the text: flat colour, a card on colour or a block of text means redesign), the frames mid-change, and a read at real speed. (4) Fix in this order: what is broken or untrue; the idea; how one beat leads to the next; scale and hierarchy; timing; the finish of surfaces; sound last. (5) Quote the numbers, say what you would improve, and never certify.

**Review loop and budget.** Draft; measuring step; look at the sheet; mark every check PASS, FAIL or JUSTIFIED (a justified failure names the film-level decision allowing it; gates are never justified); fix the three highest-impact FAILs in the order below; re-render and re-check once. Two passes is the budget; do not polish past that.

**Fix order after the gates** (six steps): (0) take the page out: no chrome, counters, left headline block, kicker, flat-swatch picture, pinned dock, stat slide or footer ending; run the lint, then check the outer 12 % by eye. (1) Turn every fade and crossfade into a hard cut, made while things move and with an object carried across, unless a condition in Judgement calls applies. (2) Give each role its own curve and stop overshooting; the camera moves as a one-frame snap plus a tail. (3) Remove every dead frame, and end either in motion or on a stillness that was designed. (4) Make the type behave: whole words in speech rhythm with a longer gap before the stinger, offset and blur rather than opacity, the brand's face at 400 to 550, hierarchy by scale, the key word acting, words that stay never re-centring, selection boxes cut in hard. (5) Use each colour and effect once, and show the UI as a fragment that has an identity, under a believable pointer. Removing page chrome moved the user's choices more than any other fix.

**Storyboard audits** before building: list every on-screen text that is not the claim, product UI words or the logo and delete it; check what each beat shows with the text covered (flat colour, a card on colour or a block of text means redesign); check position, scale and role of the carrier differ at every seam; answer decided-or-reached-for and the swap test; keep the hero among the 3s. **Storyboard checks:** beats sum to the target at 90 to 210 f each (type-only hook 60 to 90, cta 2 to 3 s) with the cta at most 25 % and the end hold 0.6 to 1.4 s; every row has an Earns sentence without "and"; every seam names a carried object and its state at both ends; each beat introduces one new thing; the strongest frame is at 60 to 75 % and the last beat lingers.

**Checklist groups.** The Checks table below carries six groups with their thresholds: cuts (VID-10 to VID-14), motion (VID-15 to VID-18), the cursor (VID-19), the logo ending (VID-20), rhythm (VID-21) and sound (VID-22).

## Judgement calls: when the "tell" is right

None of this is a rule to pass. A better reason makes a better film, provided the reason fits in one sentence about this brand. In the study every film used the same tools (push-ins, cursors, typed text, gradients, 3D); what separated good from bad was a decision about meaning.

| The "default" | It is right when |
|---|---|
| Fade to black, a calm still ending, a centred end card | the brand is calm and the film breathes all the way through (about 22 of 51 human films end calmly); it comes after sustained motion and echoes the opening; the logo arrived for a reason; it stays short (0.6 to 1.4 s) |
| Ending in motion | the default for energetic brands |
| Crossfade between scenes | the dissolve is the meaning (privacy), a real focus pull, or a calm brand voice; also a single object fade where its motion continues |
| A hard colour flip | the change of colour is itself the beat, and an object is carried over the cut |
| Slide grammar (a centred line, a flat field, cuts) | it is timed to a voice at speaking pace, the type never moves, and a second visual voice adds wit; never on a page |
| Typewriter text with a caret | the product is something people type into, or the caret turns into something (the UI itself, a divider, one letter of the logo); it fails as the reveal for every line, or for a headline |
| A giant first word, or one cropped by the frame | the idea needs that word huge, it arrives once and for a reason (the camera pans across it, or it is a surface), and no other moment uses scale |
| A dot that turns into the logo, a lockup built from the motif, a chain of transformations | this brand's idea really is that (its mark is that shape) and every link in the chain is true |
| A carrier object | the film shape is a chain of handoffs and it moves, scales or changes role at every seam |
| 3D, or a flat UI tilted in space | the idea is physical, or it is a cropped device held in one pose; a tilted card never stands in for depth |
| Texture-size UI text | the claim is volume and nothing in it must be read |
| Breath (a stillness on purpose) | 0.6 to 1.5 s before a payoff, for a reason you can state; it fails when it is a polite word for empty (a film still for 67 % of its length, a small UI on black for 4 s, a logo held 3.8 s, judged as restraint pushed into emptiness) |

The eight judgements in brief: (1) the idea belongs to the brand; (2) the viewer watches something happen; (3) each beat causes the next, through the interface's own gestures (a click that floods the frame, a caret that turns into a number, a dock icon that becomes the next ground), while resets read as a slideshow; (4) emphasis is spent, not spread (giant type in 18 of 21 direction files and energy at 7 or 8 in all 21 is the failure); (5) time breathes; (6) it sounds like the brand (the brand's own launch lines beat stock lines 7 to 4); (7) one world (assets in four styles read as stock; blur, grain and bloom belong to the camera and apply to everything); (8) restraint is not emptiness: one focal point in a built world.

Carry one real material through the beats (a film that took the brand's real cover art all the way from the prompt through the feed to the logo won against the same brief built from a headline and a phone). Prefer physical causes to repeated cards (the camera diving through a decimal point, a click flooding the frame, a caret turning into a number). A film that was correct but hollow lost 41 to 56 to one that simply used the brand's own launch picture: removing tells without adding material leaves a clean, empty film. Anything the film sets going is resolved on screen (a typed "Fill out my tax return." whose film cut away before the task was done drew the verdict that the task it starts never gets done). Record reactions narrowly: when the user responds to a film, note the date, the film, their words, what they reacted to and the narrowest lesson, and never stretch the lesson past that film's context.

Caveats of the evidence: short SaaS launch clips, rules decoded by a model, one rater (9 of 10 picks went to the film made with these rules, "a signal, not a benchmark"); the fast snap with a tail is only about 8 % of moves, and overshoot is rare and late.
## Story video: a page fixing itself

A related short (about 10 s, square, framed tight around whatever changes most so it is legible on a phone) shows a screen repairing itself step by step, with red markup on what was wrong. Make it only when the user wants it; it adds a few minutes. The finished page still ships as ordinary code in the project's stack, with no step classes or story attributes.

- One page; each step changes only CSS so padding, gaps, sizes, colours, radii and shadows tween in place (nothing swapped, everything morphs). Build a standalone copy with inline styles; the original rules are step 0. Three to five steps, merged so each shows a visible change (Spacing, Colour and icons, Type and copy, Details), a new chart or visual in the last; each step is CSS under an accumulating class (`.s1 .card { padding: 24px }`), values changed and never structure. Steps are listed in `<meta name="story-steps">`; the framed region in `<meta name="story-frame" content="x y width">` (page pixels, x and y at the screen's own top-left, cropped close on where the most visible change happens).
- Redlines: each fault gets a red selection box with tags (at most five, optional); a spacing step shows red measurements on the blocks of a vertical stack (four to six per stack) turning white once fixed; a details step outlines corners with their radius (two to four buttons and cards).
- Copy changes blur out and the new words rise in letter by letter (a copy morph inside the UI, not a typed headline). At most eight swaps per story (twenty blurring swaps read as a cut); weight, size, tracking and colour tween without a swap; a new icon sits beside the emoji in the same box and the two crossfade (not a swap). Elements start a few dozen milliseconds apart from top left downward so a change runs across the screen.
- Pill radius is half the height (23 px for 46), not 9999 px, or the corner only changes in the last frame. Gradients, glows and washes sit on their own layer fading to 0 while the solid colour beneath changes; gradient text goes on the old span only.
- Show the story page as is: no extra window, border or shadow, its own background filling the frame, rendered 1440 wide and at least 900 tall (not sized from 100vh), fixed positioning for background layers only; a window growing to desktop width anchors left.
## Checks

| id | What to verify | How to tell | Fix | Type |
|---|---|---|---|---|
| VID-01 | The render exists and plays (G0) | it decodes, is not blank, moves, length matches the target, audio present if planned; under 5 % pixel change means a failed film | build the film; look at it | machine |
| VID-02 | UI proof is readable (G1) | readable object text at least 0.04 H, fragment at least 0.55 W or cropped by the edge, in a lit world | magnify with the camera, crop, or cut the text | judgement |
| VID-03 | No empty frames (G2) | no run of more than 3 flat frames; a blank of at most 3 frames only inside a dive | overlap entrance and exit by about 2 f | machine |
| VID-04 | No still stretch | no frame unchanged longer than 0.6 s (18 f) outside a payoff hold (at most 1.0 s, hero 1.2 s) or a designed breath of 0.6 to 1.5 s | add drift (1.1 to 1.5 px per frame, slow shrink 0.82 per 0.6 s, scrubber, caret) | machine |
| VID-05 | End hold and CTA length (G3) | resolved hold 0.6 to 1.4 s; CTA beat at most 25 % of film | cut the hold; add a proof beat | machine |
| VID-06 | One hero per frame (G4) | two panels only if one is at least 2 x the other's area or the camera moves between them | one object per frame; cut or move the camera | judgement |
| VID-07 | No page chrome (G5) | corner or edge text in the outer 12 to 14 % band repeating on 3 or more frames; counters; kickers; left headline at x under 0.2 with right media; progress bars | delete the element | machine |
| VID-08 | Beat lengths | each beat 3 to 7 s (90 to 210 f); type-only hook 60 to 90 f; cta 2 to 3.5 s | split, merge or add a proof | machine |
| VID-09 | Text sizes | text to be read at least 4 % H; texture 1.3 to 1.9 % H; headline 7 to 11 % H | magnify by camera; resize by role | machine |
| VID-10 | No blended scenes | no frame blends two scenes; the exceptions are a single 1-frame double exposure at 50 % per film, a 4-frame dip to flat grey that carries an action, and a feathered wipe covering at least 0.3 of the axis | hard cut or wipe in the next ground | machine |
| VID-11 | Cuts on motion | at cut minus 2 versus minus 1 a major object moves at least 0.01 W, scales at least 3 % or is blurred; the first frame after a cut already moves (at least 0.02 W or blurred) | accelerate A into the cut; open B moving | machine |
| VID-12 | A carried element | beat N's last frame shares an object (within 0.03), ground colour, text string or cursor with beat N plus 1's first | write the handoff pair | judgement |
| VID-13 | Flashes and dead air | no white or black flash except the CTA slam or a deliberate 1-frame black before a build; dead air at a cut at most 3 empty frames (0 when matched) | growing object or wipe; fill with the next vector | machine |
| VID-14 | Ground changes | one continuous colour track of 0.5 to 0.7 s timed to a leaving object, or hard plateaus of 0.3 to 0.4 s | replace flashes and crossfades | machine |
| VID-15 | Overshoot | at most one visible spring (plus 4 to 6 %) per film (search the code for back, elastic, spring, overshoot) | remove | machine |
| VID-16 | Curves | entrances do 60 to 72 % of travel in the first 4 to 5 f; exits speed up over 6 to 10 f; at least four distinct curve roles | assign curves per role | judgement |
| VID-17 | Stagger | stagger gaps vary and the largest precedes the key word (add 3 to 4 f) | vary the gaps | judgement |
| VID-18 | One grammar | one blur or smear grammar; one step rate per moment | pick one | judgement |
| VID-19 | Cursor | no ripple ring (one declared ring grammar of at most 14 f is the exception); target squashes 0.63 to 0.81 one frame after the cursor minimum; cursor enters 1.5 to 5 x about the tip, about 60 % of travel in frame 1, over 0.5 to 0.9 s; curved varying-speed path; park of 2 to 15 f, zoom finished, before the press; one cursor family on its own top layer; typing pauses after spaces, solid caret, content rate 21 to 24 chars/s bursty (class 14 to 30; see Typing for the other rates) | fix per item | judgement |
| VID-20 | Logo ending | first visible logo frame at full opacity, either shrinking from at least 1.5 x its rest size or assembled from parts (never scaled up from 0, never faded in); last frame has content and is moving, the last 6 f accelerate; anything held over 0.6 s has a living element; ends at maximum compression or before the release; no tagline unless it is the sentence the film is about | fix per item | judgement |
| VID-21 | Rhythm | beat lengths differ and the last one lingers; a phrase of about 20 characters is on screen for 1.2 s or more in all (its build plus a hold of 0.45 s or more), a two-word phrase for 0.5 s or more; new elements arrive no faster than one per 0.3 s on average, major events no more often than about one per 0.8 s | retime | machine |
| VID-22 | Sound | the score runs to the end of the cut and resolves on its last grid unit, with no silent tail; the first big sound, or the silence, belongs to one named visible event; one to three hits chosen by hand; music drops while the viewer reads and clears before the biggest move | re-fit the music; cut hits | judgement |
| VID-23 | Loudness | about minus 14 LUFS integrated, true peak at or under minus 1 dBTP, 48 kHz stereo; no silent tail | re-mix | machine |
| VID-24 | Strongest frame | named hero frame at 60 to 75 % of the film; beats shorten toward it; last beat lingers | re-time the curve | judgement |
| VID-25 | Earns sentence | every beat has "Earns: the viewer ..." with no "and"; deleting any beat loses a belief | rewrite, split or cut | judgement |
| VID-26 | Proof count | about one proof per 8 to 10 s, never zero, no more than three in a row unless one object runs through them | add or merge | judgement |
| VID-27 | Density | ink and objects 5 to 44 % of frame area; one hero plus at most two supporting elements; statement frames 85 to 95 % free of ink | remove elements | judgement |
| VID-28 | Pinned element | no small object at the same x, y in 3 or more consecutive shots | make it move, scale or change role per seam | machine |
| VID-29 | Headline typing | no caret in frames 0 to 2 on a headline; no typing call on a non-input | whole words on speech rhythm | machine |
| VID-30 | Pure function of time | play frames 0 to N in order, then jump to about 24 random frames (backwards too); attributes, style, transform, text and canvas pixels match | remove clocks, randomness and frame callbacks from frame state | machine |
| VID-31 | Note, not verdict | a note with the idea, beats and what each earns, real versus illustrative content, gate numbers quoted from the measuring step, a one-sentence description of each sheet frame, and what to improve; no certification | write it | judgement |
| VID-32 | Setup answered | whatever the film sets up (a question, a claim, a switch) gets its answer on screen | add the payoff beat | judgement |
| VID-33 | Copy proofed | no typos carried over from a capture; typed copy 20 to 70 characters, a real product sentence | proof | judgement |
| VID-34 | Voice budget | voice 2.2 to 3.4 w/s on content lines (1.2 to 1.7 sign-off); words per beat within the budget; text lands 0 to 2 f before the spoken word (up to 5 f for a name or wipe) | trim or re-time | judgement |
| VID-35 | Story video limits | 3 to 5 steps; at most 8 swaps; pill radius written as half the height; gradients on their own fading layer | fix per item | judgement |

## Other approaches

HOUSE.md section 8 governs web pages (type, colour, effects, surfaces, layout) and changes nothing here; these are the positions specific to film.

- **Page chrome and tracked-caps labels.** House: a film rule, never a page rule; a frame carries no corner labels, counters, kickers or tracked-caps text. Another approach: an eyebrow or section label, right on a web page, where [Tells](tells.md) and [Typography](typography.md) judge it; never inside a film.
- **Fade to black, crossfade, calm static ending.** House: a hard cut on motion, and the film ends in motion. Another approach: a fade or a calm hold, right for a calm brand after sustained motion when the mark arrived for a reason and the hold stays inside the 1.4 s gate, or when a dissolve is itself the meaning (see Judgement calls).
- **Motion on nearly every frame.** House: the 99 % figure describes moments of 3 to 7 s, not a whole film; the no-dead-frame rule still applies, and the energy follows the brand (human films have a median motion of 6.8). Another approach: motion on almost every frame from start to end, right only for a brand whose energy really is that high.
- **Letter-by-letter text.** House: only in the product's own input field, and in the story video's copy morph, where old text is replaced inside the UI being fixed; never for a headline. Another approach: letter-by-letter as a general reveal style; not right in a film.
- **Crossfades.** House: a single object or an identity swap may fade; a change of scene may not. Another approach: crossfades and tweens inside one morphing scene (an emoji crossfading to an icon in the story video), right because the story video is one scene changing in place, not a cut.
- **Longest hold.** House: the 1.4 s gate wins. Another approach: a living mark held for about 3.7 s, as one brand did; a signature of that film, not a licence.
- **Ease names against a runtime.** House: curves are given as numbers so any renderer can reproduce them; GSAP itself is taught in [Motion with GSAP](motion-gsap.md), cleared for use. Another approach: curves named after one runtime's presets, right only inside that runtime.
- **Evidence strength.** House: measured statistics win over single-film anecdotes. Another approach: an anecdote as a default; right only once in a film, as its signature move.

## Catalogues

| File | What it holds |
|---|---|
| [film-moments.jsonl](../data/catalogues/film-moments.jsonl) | Devault's 716 motion-graphics film moments, one per line: what happens, its duration, its easing, where to use it and what to avoid. They show how something is timed and sized; they are never a picture to copy. Filter by the beat's role, then by the kind of content; read the moment and check it against the numbers in this module, which a moment never outranks |
