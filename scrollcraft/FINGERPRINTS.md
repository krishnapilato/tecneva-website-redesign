# Fingerprints

Every site you build with **scroll-craft** gets one row here, appended after it
ships. The registry exists so your next build can prove it is a different page
rather than a re-skin of one you already made.

This file is **yours**. It starts empty on purpose: the gate is about not
repeating *yourself*, so it has nothing to say until you have built something.

The rules and the gate live in the skill's
`references/uniqueness.md`. Short version:

**A new build must differ from EVERY row below on at least 4 of the 6
dimensions.** Four against each row individually, not four on average across the
table. If a planned build fails, change the plan. Never edit a row to make room
for it.

The six dimensions are: **grammar**, **nav treatment**, **hero device**,
**act-sequence shape**, **close pattern**, **signature move**.

Dimension 6 is free, because a signature move is unique by definition. So the
gate really asks for three more out of the remaining five, and a build that
changes only grammar and world will fail it.

---

## The registry

| Build | Grammar | Nav treatment | Hero device | Act-sequence shape | Close pattern | Signature move | World | Port |
|---|---|---|---|---|---|---|---|---|
| tecneva (2026-12-16) | Rete a stazioni: persistent fixed world + editorial paper spreads scrolling over it | Fixed vertical station rail (8 stops, filled up to current) + header pill with lang switch and one CTA | 5-plane depth: grid, far constellation canvas, haze, headline, near-points canvas above the headline; camera dolly | world, world, paper, portal, silence, world-peak (330vh), paper, orange, world-close; 9 acts, ~17.4vh desktop | Camera settles on the lit hub city (Novara) beside the contact card and holds | Constellation reassembles into a dot map of Italy, hub ignites with routes to cities and an off-map origin | Technical drawing: graphite + paper, brand orange, 2D canvas points | Astro dev :4321 |
| tecneva-v2 (2026-12-16) | Mappa viva a fianco: a living world that is never covered; every act is a column of solid panels, the world keeps the other half and changes state per act | Same station rail idea, now in a liquid-glass capsule with glass tags; liquid-glass header (light glass logo capsule, round glass lang button, orange-tinted glass CTA, soft scroll-edge fade) | Wordmark (brand orange, then grey) breaks into points that fly into the dot map of Italy, which then lies back in perspective with traffic running; pointer turns the map | hero, zoom-to-hub, quiet (dimmed), pinned peak (420vh), draw + heavy traffic, routes to job cities, rest; 7 acts, ~15.6vh desktop | The whole lit network comes to rest (traffic stops), every route out of the hub stays drawn beside the contact panel | Each service read lights its own web of points across the whole map in orange, earlier webs stay white, the full network flashes once at the end | Technical drawing: graphite, paper and orange panels, brand orange, 2D canvas points in perspective | Astro dev :4321 |


---

## What is taken

Add a bullet here whenever a build claims something a later build should avoid
reusing: a grammar, a nav treatment, a close pattern, a signature move, an
act-count-and-length band. The shared columns are what the next build inherits
as a constraint, so writing them down is the whole point.

- Grammar **Rete a stazioni** (persistent world under paper spreads), with the **station rail** nav (tecneva).
- Close pattern **camera settles on the hub city and holds** (tecneva).
- Signature **point cloud morphs into a country dot map, hub ignites** (tecneva).
- Band **9 acts at ~17.4vh** (tecneva).
- Grammar **Mappa viva a fianco** (world never covered, panels in a column) (tecneva-v2). Shares the station rail with tecneva.
- Hero **wordmark breaks into points that become the country map** (tecneva-v2).
- Close **the lit network comes to rest, all routes drawn** (tecneva-v2).
- Signature **services light their own webs across the map until it is complete** (tecneva-v2).
- Band **7 acts at ~15.6vh** (tecneva-v2).

---

## Appending a row

After shipping, add one line to the table and one bullet to **What is taken** if
the build claimed something new. Fill every column. Say what the build shares
with existing rows.

Rows are append-only. A build that has been superseded stays in the table,
because the space it occupies is still occupied.

---

## Worked example

The skill's author kept a registry of twelve builds across eight page grammars.
If you want to see what a filled-in table looks like, and which shapes tend to
collide, read `EXAMPLES.md` in the scroll-craft repository. Treat it as
illustration only: those rows are somebody else's builds and they do **not**
constrain yours.
