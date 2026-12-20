# OutRN website design

Written November 2026 for the landing page redesign. It records what the page is for and why it looks the way it does, so later changes can be judged against the same reasons.

## What the page has to do

All beta entry points lead to the same area and email form. A successful signup shows the chosen area’s link and home-screen steps, or a waitlist confirmation for other areas. The phone is an interactive example with Idea, Save, Maps, Next and Go Now.

The difference is feasibility. Plenty of products list what exists nearby. OutRN works out whether you can arrive, get in and have enough time, and shows where each detail came from. The page demonstrates that instead of describing it: the demo under the hero does the arithmetic on the visitor's own clock.

## Decisions

| Area | Decision | Reason |
| --- | --- | --- |
| Signature element | A live demo that reads the visitor's clock and how long they are free, and plans that time from 31 example places: one stop for an hour, two or three chained stops for longer | "Right now" is the product's name and its promise, so the page should know what time it is |
| Demo band | Always dark, with the visitor's time and free hours as the heading and the picks as tickets in seven flat colors, one per kind of outing, each set slightly off square | The first version was a tidy table and read like office software. Tickets, stamps and a wall of color are what a night out looks like |
| Demo band layout | Three things, top to bottom, each with room around it: the situation and its two controls, the three tickets, and the chosen plan as one sentence and a timeline. The line-by-line checks, and the places that are out, open on request. Where tickets stack, only the chosen one is laid out in full | The first layout showed everything at once and said each plan three times (ticket, summary, table). It read as crowded, most of all on a phone, where it ran to nearly four screens |
| Hand-placed details | The street photo, the step numbers and the "Before you go" sheet are tilted a degree or two | The same off-square placement as the tickets, so the page reads as one hand |
| Hero | One band of brand color, the headline at poster size, and the app on a phone | The app exists now; showing its own layout says more than an illustration of a card |
| Color | White page, ink text, and the app's coral as a full band at the top and bottom | The coral was a small accent on an off-white page. Used at full strength it is recognizably OutRN from across a room |
| Dark theme | Ink page with forest green bands and coral buttons | Keeps a committed color in the dark theme instead of black with one accent |
| Display type | Archivo, width 74–76, weight 800, sentence case | Narrow heavy grotesques are the letterforms of gig posters and venue marquees, which is the world the app sends people into |
| Text type | DM Sans | It is the app's typeface, so the site and the app read as one product |
| Numbers | Tabular figures in aligned columns | Walk, arrival and time on site are meant to be compared down the column |
| Motion | One scroll scene, in the three-taps section. Each other section has one move of its own that says what the section says | Motion shows what changed or acts out what the page describes. Nothing fades in on scroll. See Motion below |
| Buttons | Ink on light bands, coral on dark bands, one primary action per view | The primary action is always the highest-contrast element on its band |

## Tokens

All tokens live at the top of `app/globals.css`.

| Role | Light | Dark |
| --- | --- | --- |
| Page | `#ffffff` | `#1a1f1a` |
| Text | `#20251f` | `#f4f5f0` |
| Secondary text | `#5b6359` | `#b5bdb1` |
| Band (hero, waitlist) | `#f36b3f` coral | `#1f3b2c` forest |
| Text on band | `#20251f` | `#ffffff` |
| Primary button | `#20251f` with white text | `#f36b3f` with ink text |
| Tone (section and row tint) | `#eef2ea`, `#dbe5d4` | `#242b24`, `#384839` |
| Status and link accent | `#ad361a` | `#ff9a78` |

Type scale: hero headline sized to its column (up to 164px), section headings 38–72px, row titles 20–26px, body 17px at 1.6, small print 13–15px. Radii: 14px on controls, 22px on panels, 48px on the phone.

Ticket colors, each with its own text color: coral `#f36b3f`, violet `#5b3fd0` (white text), yellow `#f6c945`, white, mint `#8fd9a8`, sky `#cfe7ee`, pink `#ff8fb8`. They appear only on tickets and on the timeline bar of the selected pick.

Coral never carries white text and is never used for small text on white: both fail contrast. Ink on coral is about 5:1.

## Copy

Added November 2026, after the fourth section's headline told visitors the app was "guessing".

- **Lead with what OutRN does for the visitor.** Every headline is a benefit or the visitor's own situation. A limitation is never a headline, and never the subject of a section.
- **Say what was checked, not what might be wrong.** "Go now" is the promise. Sources appear as proof ("From the venue's website"), not as confidence ratings. Words the page does not use about itself: guess, estimate, unconfirmed, not reported, invented.
- **Examples show the product at its best.** An example sheet or ticket has every row filled. Gaps and edge cases belong in the app, not in the pitch.
- **Label examples plainly and once per section.** "Example" is enough. This stays: the places and photos are not live listings, and the page never implies they are.
- **Distinguish sample plans from local results.** The demo shows up to three examples at a time. The beta’s local selection depends on availability.
- **Stay true.** Reframing is not inventing. No claim goes on the page that the app does not do, and no testimonial, count or rating until there are true ones.

A test (`tests/github-pages.test.mjs`) fails the build if the banned wording returns.

## Motion

Level 2 of 3: a marketing page with one signature moment. Added November 2026. Every section has motion of its own kind, tied to what that section says; none of it is a fade-in.

- **Signature moment, three taps:** a phone in front of the street photo acts out the list beside it: the pick, its details, the hand-off to maps. Then the phone drops out of the frame and the street is what is left. It is the product's promise in miniature: three taps, then the phone goes away.
  - *Wide windows* (921px by 600px or more): the section pins for about a screen and a half and scrolling scrubs through the taps. Scrolling back reverses it.
  - *Phones and narrow windows* (at least 560px tall): nothing is pinned. The photo and phone stick to the top of the window, the steps scroll up underneath with room between them, and each step plays its beat as it arrives and rewinds on the way back.
- **Demo band, your clock:** the band shows its Saturday example until the visitor reaches it. Then the time in the heading rolls over to their own clock, one character at a time, and their picks are dealt. After that only the characters that change roll: the last digit each minute, the count of places in reach. A newly chosen plan lays its timeline out left to right, in the order it would happen.
- **Go now, sources then verdict:** as the "Before you go" sheet scrolls in, each detail gets its source attached in turn, and the Go now stamp lands last: the checks, then the result.
- **Waitlist, the closing headline:** it rises line by line as it arrives, the way the opening headline does on load, so the page opens and closes on the same band of color and the same move. The confirmation replaces the form and takes keyboard focus.
- **Everywhere:** buttons and tickets give under a press, the phone photo settles as it swaps, form errors ease in, and the two themes cross-fade (View Transitions API, where supported).
- **Engine:** GSAP (ScrollTrigger, SplitText) for the scroll-linked parts, in `app/page-motion.tsx`. It is one chunk, fetched after the page is interactive and only when motion is allowed. The clock, the dealt tickets and every state change are React and CSS.
- **Where things run:** `app/motion-queries.ts` holds the media queries. The scene's two layouts in `app/globals.css` use the same queries written out, and a test keeps them identical.
- **Tokens:** `--ease-out` for things arriving, `--ease-stamp` for stamps, `--dur-press` 150ms, `--dur-state` 250ms, `--dur-layout` 450ms.
- **Background:** none. The hero is a flat band of brand color with the app on it, and the app is the better visual.
- **Without it:** with reduced motion or without JavaScript, GSAP is never downloaded, every animation and transition is off, and each section is complete as it stands: the photo and the list, the sheet with its sources and stamp, the headline.
- **Not used, on purpose:** smooth scrolling (the page is read and used, not toured), WebGL or shader backgrounds, animated component kits, and one reveal repeated on every section.

## Rules the page keeps

- Every place, price and time on the page is an example and is labeled as one. No testimonials, counts or ratings appear until there are true ones to show.
- Content is present when the page loads. The prerendered HTML includes the demo in a fixed Saturday-evening state, and the demo switches to the visitor's clock when they reach it.
- The phone shows the app's own layout and keeps the app's colors in both themes.
- Grouping comes from spacing and rules. The only boxed elements are the phones and the "Before you go" sheet, which depict app surfaces, and the tickets, which are three separate things to choose between.
- The phone in the three-taps scene repeats the list beside it, so it is hidden from assistive technology and holds nothing that can take focus. Its map stands for the visitor's own maps app and is labeled that way.
- No section labels above headings, no decorative numbering (the three steps are numbered because they are a sequence), no icons standing in for explanations.

## Identity

Added November 2026, from PR #3.

- **The lockup** is the Scout: the bird and the lowercase lettering as one drawing (`app/brand-wordmark.tsx`). It replaces the earlier "out" with a coral RN badge, in the header, the footer and the sharing image.
- **Color:** the lockup takes the color of the text around it. That is ink on the coral band, white on the forest band in the dark theme, and the text color in the footer. It is never set in an accent color of its own, so it holds contrast on every band.
- **Size:** 40px tall in the header (34px on narrow screens) and 34px in the footer.
- **Favicon:** the bird alone, petrol teal on pale sky, as approved.
- **Name in text:** running copy still writes OutRN. Only the drawn lockup is lowercase.
- **The phone:** both examples use the app’s bird lockup. The hero uses the bird alone for the Idea button.

## Not decided here

PR #3 was drawn for an earlier page and also moved the accent colors to petrol teal (light) and pale sky (dark). This page is built on coral bands, so those colors were not carried over: only the lockup and the favicon were. Whether the page should move toward the Scout palette is open.
