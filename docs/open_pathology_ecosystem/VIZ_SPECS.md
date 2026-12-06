# Visualization Specifications

**Lecture:** *Building as We Speak: An Open Pathology Ecosystem* (`/lecture/open_pathology_ecosystem`)
**Engine facts these rely on** (`pathology-node-presentation/docs/ENGINE.md`): `VizLibrary.render(name, container, config)`; canvas 1200×700 scaled by CSS transform (px only); every SVG via `aiosStage()` (viewBox + `preserveAspectRatio="xMidYMid meet"`, cream background); fonts ≥ 10 px for anything carrying meaning; WCAG-AA against `#faf7f1`; staggered reveals via `aiosReveal()`; builds are Reveal fragments via `infraStepper()`, so `apply(step)` is idempotent in both directions and `?build=all` renders every build at its last step; the lazy renderer keys by slide, but every slide here still has a distinct vizType; a takeaway bar covers the bottom ~9%, so content stays above `0.89 × H` and source lines sit at `0.885 × H`; the "click to continue" hint is drawn right-aligned on the same line, so source lines are kept under about 130 characters; no emoji in SVG text.

**House style:** the cream Tufte palette (`TUFTE`): bg `#faf7f1` · ink `#1f1a14` · muted `#6b5c48` · rule `#bcb1a0` · fine `#d8d2c5` · slate `#3d5b73` · copper `#a36015` · crimson `#7a1f1a` · green `#0e3f2c` · amber `#8a5a0c`; `SERIF` for display, `SANS` for labels and chips; `tufteTitleBlock`, `tufteSmallCaps`, `tufteRule`, `wsiWrap`, `infraPara`, `infraCard`, `infraBox`, `infraShow`, `aiosNote`, `aiosSource`, `aiosArrowDef`, `textInk`. Three small helpers are new in this block: `ecoLock` (a padlock drawn from a path, a rect and a dot), `ecoPiece` (a part with a tab on the right and a notch on the left) and `ecoOperatorGlyph` (geometric glyphs for the six operators), plus `ecoShowAll` for staggered show/hide of a list of groups.

**Config contract:** every word and number arrives through `vizConfig`. Each viz accepts `title`, `subtitle`, `source` and a `hint`, and renders a visible "no … supplied" note if its data array is missing. Stepped vizzes accept `config.step` (render at that step, no animation) and otherwise advance as fragments.

---

## Reused (no new code)

| Slide | vizType | Config |
|---|---|---|
| 4 objectives | `learning-objectives-config` | `objectives[] = {verb, text}` (four), `margin` 150, `textWidth` 230, `footnote` |
| 8a (optional) | `exchange-vs-coordinate` | the grand-rounds config, verbatim |
| 11a (optional) | `paige-architecture` | the public grand-rounds config, verbatim (`omit` stevedore, archive, directory) |
| 12 construction method | `green-build` | the grand-rounds config with a new `title`/`subtitle`; `rebuilt.total` and `rebuilt.source` shortened to fit the right column |
| 12a (optional) | `effort-shift` | the grand-rounds config with "Amplified for the laboratory" and one item changed to "what the interface must promise" |
| 12b (optional) | `evidence-ladder` | `rungs[]` re-worded for the ecosystem's parts; `verbs[]`, `caption`, `evidenceSize` 14 |
| 13b (optional) | `orch-three-paths` | `{}` (hard-coded, from the 2025 orchestration deck) |
| 14 takeaways | `takeaways-board` | `items[] = {claim, gloss}` (five), `challenge = {label, text}`, `hint` |
| 14a (optional) | `lecture-provenance` | `stages[]`, `build{}`, `loopLabel`, `caption` |

## E1 · `delivery-ledger` — built as we spoke

**Argument.** The reality the title promises: six things one department put into clinical use, how long each took, and the narrow, old standards each stood on. Nothing in the ledger waited for a new standard.

**Data.** `rows[] = { what, result, weeks, more, approx, weeksLabel, moreLabel, noBar, stoodOn[] }`; `columns = { what, how, stood }`; `pxPerWeek` (5); `rowH` (62); `closing`; `source`.

**Encoding.** A three-column ledger under small-caps headers. Left: the thing (serif 15 bold) and its result (italic 12). Middle: a copper bar scaled at `pxPerWeek` px per week; `approx` rows draw a short dashed outline labelled "weeks" (the letter says "within weeks" and gives no number); `more` draws a second, lighter segment (Dialogue's six further months); `noBar` prints a sentence instead (frozen-section QA is a workflow result, not a build time). A weeks label that would run into the third column moves under the bar; `moreLabel` wraps under it. Right: what it stood on, as outlined chips that wrap to a second line. Rows stagger in. Step 1: the closing sentence in italic serif under the last rule.

**Accept.** Dashed bars only on `approx` rows; no numeric label on them; the closing line appears only on the click; nothing below `0.885 × H` but the source.

## E2 · `coupled-clocks` — the fur coat, drawn

**Argument.** One envelope binds five things that change on five clocks and belong to five owners; separated, each has a standard and an owner that already exist.

**Data.** `envelope`, `envelopeAfter`, `layers[] = { name, inside, clock, rate (0–1), standard, owner }`, `decoupled`, `interface`, `caption`, `source`.

**Encoding.** Left: a rounded envelope with a flap, labelled in small caps, holding five bands (name in small caps, contents in italic). At each band's right a clock face whose copper sector is proportional to `rate` — never, on correction, daily, on rotation, per edition — with the cadence written under it. Step 1: the envelope's stroke goes dashed, its label changes to `envelopeAfter`, and five copper-outlined module cards appear on the right at the same heights (standard in serif bold, owner and clock in sans), each joined to its band by a dotted line ending in a dot: the interface. Caption in italic serif under both.

**Accept.** Five clocks with five visibly different sectors; the modules appear only on the click; every string from JSON.

## E3 · `standard-sprawl` — the standard measured in pages

**Argument.** Pages measure scope: what two vendors must read before their products agree, and how much a conformance statement can leave out. Most of the pages serve other modalities; a laboratory needs a profile.

**Data.** `stacks[] = { name, sub, pages, parts[] = { name, pages } }` (the first stack carries parts); `pagesPerLine` (40); `factsLabel`; `facts[] = { lead, text }`; `caption`; `source`.

**Encoding.** Stacks of paper drawn to one vertical scale from a shared baseline: the DICOM stack (150 px wide) segmented by part, alternating fine and cream fills, with a grain line every `pagesPerLine` pages and part labels to the right for any segment at least 20 px tall; four narrow stacks (70 px) for TIFF 6.0, the DPIA profile, GeoJSON and JSON, which render as slivers. The page count in serif above each with a small-caps PAGES label; the name and a sub-line below. Step 1: three facts on the right (248 supplements; a subset, declared; 13 of 32), each a copper lead and a short paragraph. Caption in italic under the baseline.

**Accept.** Page totals equal the measured counts in REFERENCES.md (STD-1…STD-5); the DICOM part segments sum to the total; the facts appear only on the click.

## E4 · `debate-ledger` — a fair hearing

**Argument.** Both sides of the 2025–26 exchange on their own terms; what each concedes moves a concern out of the envelope.

**Data.** `timeline[] = { date, t (0–1, not to scale), what, above, ours }`; `left`, `right`; `rows[] = { theirs, ours }`; `agree = { label, text }`; `source`.

**Encoding.** A timeline rule with seven dots (copper for the author's pieces, ink for the others), labels alternating above and below; the positions are spaced for legibility and the subtitle says "not to scale". Step 1: two small-caps headers and five rows, left the editors' claim, right the critique's question, each at most two lines, a hairline between rows, staggered in. Step 2: a copper-outlined band, *where both sides already agree*.

**Accept.** Every left-hand sentence traceable to EX-2 or EX-4 in REFERENCES.md; every right-hand figure to CON-1 or CON-2; rows never exceed two lines at 12.5 px over 520 px.

## E5 · `interop-levels` — the levels, and the line

**Argument.** Interoperability has levels; a container standard can certify the lower ones; the laboratory lives on the behavioral ones.

**Data.** `ladders[] = { name, source, certify (rungs below the line), partial (the rung the line crosses is dashed), rungs[] = { label, gloss } }`; `line`; `above = { label, text, items[] = { lead, text } }`; `quote = { text, who }`; `source`.

**Encoding.** Two ladders of outlined rungs from a shared baseline (HIMSS four, LCIM six), rungs numbered from the bottom, rungs above `certify` outlined in copper and the `partial` rung dashed. Step 1: a crimson dashed line across both ladders and the right-hand panel at the certify height, labelled; a copper-outlined panel at top right, *above the line: behavior*, with three leads (what to do with it · what changed since · the same model of the work). Step 2: the Tolk and Muguira sentence in italic serif across the foot, attributed.

**Accept.** Rung labels and glosses match THEO-1/THEO-2 and THEO-3; the line crosses both ladders at the same level; the quote is verbatim from the 2003 paper's annex.

## E6 · `compose-vs-orchestrate` — the same parts, four arrangements

**Argument.** Orchestration decides the order of today's steps; composability decides whether tomorrow's step can be made from today's parts, and only the second is a property of the parts.

**Data.** `modes[] = { kind (exchange | orchestrate | compose), name, text, conductor, services[], pieces[] }`; `shelfLabel`; `parts[]`; `arrangements[] = { name, chain[] (indices into parts), tag, unplanned }`; `source`.

**Encoding.** Three columns: exchange as a hub with five arrowed spokes to empty circles; orchestrate as a conductor box over three service boxes with numbered arrows; compose as five jigsaw-like parts (`ecoPiece`) scattered, tabs matching notches. A caption under each. Below, the shelf: eight copper-outlined chips. Steps 1–4: one arrangement per click, name at left, the chain as chips joined by arrows, a tag at right; the last arrangement is drawn in copper and tagged *nobody planned this in 2022*. The subtitle is McIlroy's maxim.

**Accept.** Chain labels come only from `parts[]`; the unplanned arrangement is the only copper one; four steps register as fragments.

## E7 · `modular-operators` — six moves a laboratory makes

**Argument.** Baldwin and Clark's six operators are moves a laboratory makes every year; each is a procurement in a bundle and a week in a composable stack.

**Data.** `operators[] = { name, glyph (split | substitute | augment | exclude | invert | port), example, bundle, composable }`; `bundleLabel`; `composableLabel`; `caption`; `source`.

**Encoding.** A 3 × 2 grid of cards. Each: a geometric glyph at top left (ink for what stays, copper for what moves, dashed for what is removed or where something arrives), the operator in copper small caps, the pathology example in serif, then two labelled lines — *in a bundle* (crimson label, muted text) and *in a composable stack* (green label, ink text). Cards stagger in; no stepper. Caption under the grid.

**Accept.** Six glyphs visibly different; both cost lines on every card; no text under `0.885 × H` but the source.

## E8 · `ecosystem-map` — as built

**Argument.** An ecosystem is modules with a contract: one sign-on, one audit trail, narrow interfaces, a system of record that stays where it is, and a lock on every boundary.

**Data.** `frame = { label, sub }`; `core = { name, holds[] }`; `modules[] = { name, role, iface, hover }`; `lis = { name, role, link, both }`; `vendor = { name, role, link, both }`; `locks = { label, text }`; `adopt`; `source`.

**Encoding.** A frame (one browser origin) holding a copper-outlined core band at its foot with the four things it holds. Step 1: six module cards in a row — name, role, and the interface in copper small caps at the foot — each with a vertical line down to the core; hover shows a tooltip from `hover` (the shared `_createTooltip` helpers, positioned with `_vizPointer`). Step 2: a padlock (`ecoLock`) on every line and on the two boundary links, with the locks label and its list under the frame. Step 3: the two outsiders as dashed slate cards left (the LIS) and right (a bought model), joined to the frame by double-headed arrows labelled with the link, and the sentence *a department can adopt one piece without adopting the platform* across the foot.

**Accept.** Only public repositories or published systems are named; locks appear only on the second click; the outsiders on the third.

## E9 · `interop-contract` — six lines

**Argument.** What true interoperability requires of a modern system, as six clauses a laboratory can hold a vendor, a consortium or a standard to.

**Data.** `lines[] = { name, container, require, check }`; `columns = { name, container, require }`; `checkLabel` ("Monday: "); `rowH` (66); `caption`; `source`.

**Encoding.** Three columns under small-caps headers. Step 0: numerals and clause names. Step 1: *what a container standard gives you*, italic muted, staggered. Step 2: *what to require*, ink serif at most two lines, with the Monday check in copper sans beneath, staggered. Hairlines between rows; caption under the last.

**Accept.** Each `require` at most two lines at 12.5 px over 510 px and each `check` one line at 10.5 px; the verification clause quotes the Connectathon report's own scope (CON-1).

## E10 · `publish-meanings` — publish or perish, three times (added 2026-11-26)

**Argument.** The phrase began as a duty to share work (Davis, 1904), became a count read by promotion committees (1927–1942) — Goodhart's law in its purest form — and can regain its first meaning when what is published is code others can run, check and attribute; provided the counts on code do not become the new target.

**Data.** `eras[] = { years, name, quote, who, rows[] = { text }, tone (good | bad | new) }`, `rowLabels[]`, `law = { label, text, who }`, `caveat = { label, text }`, `source`.

**Encoding.** Three columns with a colored rule (green, crimson, copper), years in small caps, a serif heading, the quote in italic with its attribution, then three shared rows (what is published · who reads it · what it must survive). Step 1: the second column and the Goodhart band; step 2: the third column; step 3: the condition band.

**Accept.** Quotes verbatim from POP-1/POP-2; no pre-1900 date on the slide.

## E11 · `tuned-orchestra` — orchestration needs instruments sharing a common reference pitch

Replaced E6 on the `compose` slide (26 Nov 2026) at the presenter's request. The argument: orchestration is only possible when the parts are sharing a common reference pitch; behavioral interoperability makes parts composable, and composability makes orchestration possible. Modern systems tune their parts by exposing one set of functions through a UI, an OpenAPI contract and a CLI, so every function a user can do, a program can do. A good standard is whatever helps parts reach that level. E6 stays registered but is unused.

Config: `untuned {label, conductor, parts[3], text}`, `tuned {label, conductor, parts[], text}`, `stack {label, levels[{name, text, tone ink|copper|green}]}` (top first), `parity {label, doors[{name, who}], core, line}`, `verdict {label, text}`, `source`.

Five steps: 0 untuned panel · 1 composable panel · 2 the enabling stack · 3 the three doors · 4 the verdict band.

## E12 · `krylov-quartet` — however you sit, you are still not musicians

Added 26 Nov 2026 before `compose`. The presenter's SVG illustration of Krylov's «Квартет» (1811) at `assets/krylov-quartet.svg` (14 MB, 4.4 MB gzipped), drawn as an `<image>` inside a nested `<svg>` whose viewBox is animated to zoom. The hotspot polygons and detail views are copied from the file's own `<a>` and `<view>` elements into the config. A click on an animal zooms to it and plays the first two bars of Mozart's Eine kleine Nachtmusik (K. 525) synthesized with Web Audio: four sawtooth voices an octave apart, each on a different historical A (monkey 442 Bernstein's New York, donkey 430 classical, goat 466 Chorton, bear 415 baroque), slightly out of time; the clicked animal leads and its tag turns crimson. The nightingale plays four bars with all four voices on 440, and the tags turn green. While zoomed in, any click zooms back out. Sound starts only from a click and stops on `slidechanged`. No stepper, so clicks never advance the deck. Keyboard: hotspots are focusable buttons (Enter or Space).

Config: `image {href, width, height, alt}`, `players[{id, name, view[4], hotspot, pitch, pitchLabel, nightingale}]`, `shared {pitch, label}`, `melody[[semitones from A4 | null, eighths]]`, `eighth`, `untunedBars`, `fable[{kind label|text|quote|ru, text, color}]`, `source`.

E11 gained `aside {label, text}`: the verdict band splits in two, with "It need not be global" (Bernstein's 442, baroque 415, the walkie-talkie channel) on the right.

## E13 · `trajectory-ledger`, E14 · `city-of-systems`, E15 · `pixels-not-pictures` (27 Nov 2026)

- **E13** `events[{year, name, text, tone new, step 0..2}]`, `changed {label, rows[]}`, `unchanged {label, rows[]}`, `band {label, text}`. Five steps: three groups of events, the two lists, the band. Dates equally spaced, not to scale.
- **E14** `city {label, systems[8], text}`, `hospital {label, systems[] (string or {name, isNew, note}), text}`, `evidence {label, text, from, to, measure, caveat}`, `band`. Four steps: city, hospital, the new part with its numbers, the band.
- **E15** `today {label, steps[6], text}`, `served {label, server, clients[{name, who}], text}`, `needs {label, rows[{name, text}], note}`, `cost {label, bars[{name, value, unit}], text, note}`. Four steps: today, the tile server, the needs, the cost.
- `small-standards` and `foundation` reuse E10 `publish-meanings` with `lawStep: 2`, `law.plain` and `eras[].plain` (no quotation marks for the presenter's own lines).

## E16 · `slide-life`, E17 · `open-market` (5 Dec 2026)

- **E16** `stations[]` (string or `{name, image}`), `lifeLabel`, `imageLabel`, `opsLabel`, `loop {from, to, label}` (station indexes), `unknown {label, lead, rows[]}`, `evidence {label, figure, text, note}`, `fable {label, text, point}`. Four steps: the strip with its loop; the image stations bracketed in copper; what the file cannot know beside the evidence; the fable. The argument: an imaging standard speaks to a few stations in the life of a slide, and the operations around them are where the work is.
- **E17** `fees {label, payment, paid, cases[{name, slides}] (two, compared side by side) or slides, fee, currency, shareLabel, text, note}` (one small rectangle per slide; the fee and its share of `payment` are computed), `mesh {label, vendors, labs, vendorLabel, labLabel, contract, before, after, text}` (n × m lines, then n + m through one bar), `base {label, shared {label, items[]}, sold {label, items[]}, text}` (chips), `ask {label, lines[{who, text}]}`. Four steps, one per panel and the ask.
- `ecosystem-map` gained `slots {label, items[{name, role, filled}]}`, drawn instead of `vendor`; its link labels now sit inside the outsider boxes. `interop-contract` gained `compact` (two columns, two steps, larger type).
