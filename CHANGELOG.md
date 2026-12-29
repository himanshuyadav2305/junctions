# Junctions changelog

## v1.3.0 — 1 Jan 2027
- **Link previews:** sharing junctions.co.in on WhatsApp, LinkedIn or X now shows a title, a short description and a picture.
- **Share invitation:** shared results end with "Can you beat my run?" (Hindi too) and a link to the game.
- **Channel counts:** visits from shared links are counted anonymously by where they came from (WhatsApp or copied result), once a day, with new players counted separately. The analytics opt-out still applies.
- **Search engines:** added sitemap.xml and robots.txt.

## v1.2.7 — 1 Jan 2027
- **New Year fireworks:** finishing the 1 January puzzle, won or lost, sets off a short burst of fireworks. It doesn't block any buttons and is skipped when the device asks for reduced motion.

## v1.2.6 — 28 Dec 2026
- **Long station names wrap** onto two lines instead of overlapping the next station (for example "Chennai Central").

## v1.2.5 — 23 Dec 2026
- **Hidden parts highlighted on reveal:** when a hidden-word or "starts with" group is solved or revealed, the hidden part of each word is marked in yellow, so players see the trick at a glance.

## v1.2.4 — 23 Dec 2026
- **Puzzle ready well before midnight:** GitHub started the nightly release runs 5 to 6 hours late on 21 and 22 Dec, so the new puzzle only appeared around 2:30 to 4:30 am. The release now includes the next day's puzzle from noon IST (players still see it only at midnight) and runs every hour from 12:07 IST to 01:07 IST.

## v1.2.2 — 21 Dec 2026
- **Fairer puzzles from 22 Dec:** 15 words in upcoming puzzles replaced so that no word genuinely fits two groups. Only `tools/bank.enc.json` changed.

## v1.2.1 — 20 Dec 2026
- **More reliable nightly release:** the release now runs every 30 minutes from 21:07 to 00:37 IST instead of three times, because GitHub often starts timed runs hours late.

## v1.2.0 — 20 Dec 2026
- **Hindi version:** a small EN / हिंदी switch on the signboard changes every button, message, result card, share text and footer into Hindi. The choice is remembered on the device, and phones set to Hindi start in Hindi. Train names, stations and group names also appear in Hindi; the 16 tile words stay as written so the wordplay works. Distances stay in km.
- New anonymous counts: `lang/<en|hi>` once a day and `lang-switch/<en|hi>` when someone changes language.

## v1.1.5 — 20 Dec 2026
- **No repeated answers within a week:** today's puzzle and several upcoming ones were adjusted so no answer word appears again within 7 days. The puzzle checker now enforces this. Only `tools/bank.enc.json` changed.

## v1.1.4 — 19 Dec 2026
- **Renamed to Junctions everywhere players see it:** signboard, page title, About, footer, share text, ticket card and results line. README and the deploy workflow name too. Saved progress is kept (browser storage keys unchanged).

## v1.1.3 — 19 Dec 2026
- **New puzzle for 20 Dec**, replacing the earlier one. Only `tools/bank.enc.json` changed.

## v1.1.2 — 19 Dec 2026
- **Route fix for 28 Dec:** that day's route had a station that was also one of the answers. The route now uses different stations. Only `tools/bank.enc.json` changed.

## v1.1.1 — 19 Dec 2026
- **Harder, more playful puzzles for 20–27 Dec:** more wordplay and decoys, each still with exactly one solution. Puzzles after 27 Dec stay as a backup and will be revised from player feedback.
- **Routes match the puzzles:** every day's train and route now fit the puzzle's theme, and no station on the route gives away an answer.
- **Difficulty vote:** after finishing today's puzzle players can tap "Too easy", "Just right" or "Too hard" (anonymous event `vote/<day>/<choice>`).
- **More anonymous signals, sent once a day:** hour and weekday of play, opened inside Instagram, LinkedIn, Facebook or WhatsApp vs a normal browser, mobile vs desktop, home-screen app vs browser.
- Only `tools/bank.enc.json` changes when puzzles change; the game code is untouched by puzzle edits.

## v1.1.0 — 19 Dec 2026
- **Daily release:** puzzles are stored encrypted in `tools/bank.enc.json`. A GitHub Actions job (`.github/workflows/deploy.yml`) runs at 22:30, 23:30 and 00:30 IST and on every push, unlocks only the days that have arrived, and publishes them as `days.json`. Future puzzles are never on the site.
- If today's puzzle is missing, players see "Today's train is running a little late" and the page retries every minute.
- Tomorrow's teaser shows only the train name and route.
- **Analytics:** anonymous GoatCounter counting on junctions.co.in (no cookies, no personal data): page views plus game events (start, coaches solved in order, finish, km, minutes late, Golden Ticket, time to finish, quits, shares, past days opened, return rate, dark or light mode).
- **Footer:** About, Contact and Privacy, with a "Don't count my plays" opt-out.
- History reset: earlier commits contained readable puzzles, so the repository now starts from this version. Earlier versions are described below.

## v1.0.3 — 19 Dec 2026
Compared with v1.0.2:

### Puzzles: every day now has exactly one correct grouping
- Three puzzles (19 Dec, 26 Dec, 1 Jan) had words that fitted two groups, so more than one answer worked. Fixed.
- All 32 puzzles were checked: decoys are allowed only when one complete answer exists.

### Story: mistakes now cost time, not distance
- **km = distance travelled.** Only solved groups add km (General 150, Sleeper 200, AC 3 Tier 250, First Class 400; perfect day 1,000 km). Wrong guesses no longer subtract km.
- **Each wrong guess = red signal = 15 minutes late.** 4 red signals stop the train.
- New results: "Right on time to …", "Reached …, 30 min late", "Train stopped at …", and "Didn't leave …" for 0 km.
- Instructions updated to explain red signals and delays.

### Rewards
- **🎫 Golden Ticket** for a perfect run (no wrong guesses). Players collect them; the count shows in the result and the journey log.
- Streak titles were tried and removed for now. Days in a row still show quietly in the signboard badge and the "come back tomorrow" box.
- Km-based traveller titles removed (one reward system only). Total km stays as "km travelled".

### Shareable ticket card (new)
- A ticket card at the top of the result screen, made for screenshots: edition number and date, title (Golden Ticket / Journey complete / Journey ticket / Platform ticket), route, the coaches you coupled (GS, S1, B1, H1) with empty outlines for missed ones, km and status, signal lamps, and junctions.co.in.
- Shows no words or group names, so screenshots never spoil the puzzle.
- Golden Ticket cards are gold.

### WhatsApp share: shorter and classier
- Three lines, Wordle-style: "Junction #N" (plus "· 🎫 Golden Ticket" when perfect), the journey row (coach colours in solving order, ✖️ for wrong guesses), and "km · On time / N min late / Stopped", then the site link.
- Train name, route and stations removed from the share; they stay in the game.

### Messages during play
- The floating pop-up is gone. Messages now appear inside the big button for about 1.5 seconds, then it returns to normal:
  - "GS coupled ● ○ ○ ○" (dots fill as coaches are coupled; no station names)
  - "Red signal · +15 min" and "So close, 3 of 4 · +15 min"
- Tapping a ticket clears the message straight away.

### Phone layout
- Fixed missing side margins in the route section ("Mumbai" and "0 km" were cut off at the screen edges).
- Station names no longer overlap the coaches after a game.
- Long group names wrap instead of colliding with the coach badge.
- Instructions show only on a player's first visit.
- Brighter tickets with cream lettering in dark mode.

### Data
- Saved progress resets once (storage key v5), because today's puzzle changed.

## v1.0.2 — 19 Dec 2026
- New railway-style controls: one big yellow "Couple this coach" button that counts picked tickets ("Pick 3 more tickets")
- Small Shuffle and Clear buttons sit beside the signal lamps

## v1.0.1 — 19 Dec 2026
- Day 1 is now today, Sat 19 Dec 2026, so the date shown follows the real calendar (no "launch preview")
- Two new puzzles: Sat 19 Dec (Golden Temple Mail, hard) and Sun 20 Dec (Kathgodam Shatabdi, toughest)
- All 30 earlier puzzles keep their dates; 32 days now run to Tue 19 Jan 2027
- Saved progress starts fresh for launch

## v1.0.0 — 19 Dec 2026 (launch build)
- Daily puzzle with ticket tiles, coaches (General, Sleeper, AC 3 Tier, First Class) and a named train per day
- Score in km; train moves one station per solved group
- Streak counts days played (win or lose); lifetime km with traveller titles
- Journey log of past days by date; tomorrow's train teaser
- 30 puzzles: Mon 21 Dec 2026 to Tue 19 Jan 2027; difficulty rises Monday to Sunday
- Guest progress saved in the browser; share to WhatsApp with site link
