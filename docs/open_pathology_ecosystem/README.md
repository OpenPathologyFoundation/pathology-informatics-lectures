# Building as We Speak: An Open Pathology Ecosystem — status

**Talk:** 13th Digital Pathology & AI Congress: Europe, Novotel London West, Wednesday 9 December 2026, 2:50 pm, Track 1 (*Challenges with Implementation, Workflow, and Standardisation*); a 25-minute slot.
**Route:** `/lecture/open_pathology_ecosystem` · **Deck:** `pathology-node-presentation/data/lectures/open_pathology_ecosystem.json` · **Built:** 29 October 2026.

## Revised 5 December 2026

Thirty-three slides, seventeen shown by default. Two new core slides (`slide-life`, `open-market`), `city`, `publish-or-perish` and `sprawl` made optional, and the core notes cut from about 4,050 to 3,191 spoken words. The thesis, the running order, the timing table and the open items are in `PLAN.md` under *Revision of 5 December 2026*, which supersedes the description below. Gates on that date: static analysis 579 passed, 0 failed; both screenshot harnesses clean (overflow only on the scrolling `sources` slide), no console errors.

## What it is

Twenty-four slides, sixteen shown by default and eight optional (title-slide toggle), in five sections that follow the congress abstract: the reality before the metaphor (a ledger of six things delivered in weeks); the limits of sprawling standards (the fur coat with clocks, the standard measured in pages, a fair hearing of the 2025–26 exchange, the levels of interoperability); composability, not just orchestration (the same parts in four arrangements, Baldwin and Clark's six operators, the ecosystem as built); the construction method under IEC 62304 (the counter's green build that executed nothing); and the six-line contract — *ask for the interface, not the container*.

Nine new config-driven visualizations (`delivery-ledger`, `coupled-clocks`, `standard-sprawl`, `debate-ledger`, `interop-levels`, `compose-vs-orchestrate` (since replaced on the slide by `tuned-orchestra`), `modular-operators`, `ecosystem-map`, `interop-contract`) and nine reused ones. Every number is in `REFERENCES.md` with a status; the slide plan and timing are in `PLAN.md`; one specification per figure is in `VIZ_SPECS.md`.

## Gates run on 29 October 2026

- `node tests/viz-static-analysis.js open_pathology_ecosystem`: 522 passed, 0 failed, 14 warnings (all pre-existing drop-shadow warnings in older decks' functions, plus two data-ink and one hierarchy warning on the new figures that are advisory).
- `LECTURE=open_pathology_ecosystem PORT=8123 node tests/screenshot-ai-os.js`: 24 slides, no console errors, overflow 0 on every slide except the scrolling `sources` slide (the same scroll-box overflow the other decks report).
- The same deck with `?build=all` (every build at its last step), screenshotted for the thirteen stepped and reused slides: overflow 0, no console errors.
- Link check: every URL in the deck fetched on 29 October 2026. All answer 200 except Healthcare IT News (403 to scripted fetches; the page opens in a browser) and Tempus's press release (429, rate-limited). Journal articles are linked through PubMed and doi.org, which answer 200; Europe PMC article pages answer 403 to scripts and are not used.
- `LECTURE=open_pathology_ecosystem PORT=8123 node tests/screenshot-build-all.js` — a new harness that renders every build at its last step (`?build=all`); added with this deck because label collisions in a stepped figure only show in its finished state.

## How to present

- `npm start` in `pathology-node-presentation`, then `/lecture/open_pathology_ecosystem`; or the public site once deployed. Arrow keys and a clicker advance both slides and builds; `S` opens the speaker view with the notes; `G` the glossary; `?build=all` opens every build at its last step for reading through.
- The optional slides are hidden by default; the toggle on the title slide shows them. Levers and timings are in `PLAN.md` §9.
- The `qa` slide carries the QR code for `lectures.openpathology.org`.

## Open items for the presenter

See `PLAN.md` §10: the room's setup and any slide-template requirement; whether to give the first three ledger rows a number; whether to show the market slide at a vendor congress; how much of Yale New Haven Hospital's consortium position to state; whether to sharpen "more than forty" to the counted 44.

## What is deliberately not in the deck

No internal documents, no department counts beyond those already published in the grand-rounds deck, no private repository names, no licensing strategy, and no dollar figure for Michigan Medicine's deployment. The Starling market landscape prepared for Yale Ventures was read for context and is not cited.
