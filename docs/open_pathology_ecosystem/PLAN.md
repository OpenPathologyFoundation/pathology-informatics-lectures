# Lecture Plan — *Building as We Speak: An Open Pathology Ecosystem*

**Subtitle (as in the congress programme):** *From metaphor to reality: AI-assisted engineering and the limits of sprawling standards.*
**Format:** JSON-driven interactive lecture on the existing engine, route `/lecture/open_pathology_ecosystem` (`data/lectures/open_pathology_ecosystem.json`).
**Venue / slot:** 13th Digital Pathology & AI Congress: Europe (Global Engage), Novotel London West, **Wednesday 9 December 2026, 2:50 pm**, Track 1 *Challenges with Implementation, Workflow, and Standardisation*. The slot is 25 minutes: the MHRA AI Airlock talk precedes it at 2:25 and NPIC's *Beyond Implementation* follows at 3:15. The core deck is planned for about 20 minutes with the rest for questions. 24 slides, 8 of them optional and hidden by default (16 shown; the title-slide toggle shows the rest).
**Presenter:** Peter Gershkovich, MD, MHA — Yale University School of Medicine.
**Companion files:** `REFERENCES.md` (verified registry), `VIZ_SPECS.md` (9 new visualizations + 9 reused), `README.md` (status and open items).

The abstract on the programme, which the deck is built to honour word for word: *Clinical-grade pathology infrastructure has long been treated as something that requires slow standards negotiation, vendor-mediated implementation, and monolithic containers that bind images, metadata, and protected health information into a single brittle unit. This talk presents a different model: a functional open pathology ecosystem, built from modular services, narrow interface-level standards, embedded security at each boundary, lightweight tile delivery, and workflow-aware operator interfaces. It also examines the construction method itself: AI-assisted engineering under IEC 62304, where documentation, traceability, and verification are produced as part of disciplined development. The result is an open, federated architecture that shows how rigor, speed, and adaptability can coexist.*

---

## 1. What this talk is about — and what it is not

The earlier decks in this repository argued *Build as You Speak* for research infrastructure (DoM grand rounds), for the field's epistemics (AI-OS), for a counter and a dashboard (residents), and for the clinical case (October 2026 grand rounds). The orchestration talks (`wsi_orchestration`, `wsi_state_machine`) argued that pathology's problem is workflow orchestration, not image management, and that DICOM standardizes the wrong layer.

This talk is for a different room — a European congress whose other sessions are about scaling, interoperability, validation and governance — and it moves the argument one step further than orchestration. Its thesis:

> **Interoperability is a property of behavior, not of a container.** A sprawling standard that bundles format, protocol, metadata, security and annotations buys breadth and pays with coupling; a composable ecosystem of narrow, versioned interfaces buys the levels of interoperability a laboratory actually lives on. The cost of building such an ecosystem, which used to be the reason to accept the monolith, has collapsed — provided the construction method keeps its discipline.

The **sentence the room should leave with:** *Ask for the interface, not the container.*

The **closing challenge:** *Take one workflow you will buy or build in 2027. Write the six lines — identity, interface, behavior, security at each boundary, executable verification, governance — before you read a conformance statement or a brochure. Then ask for the interface, and ask who can fork it.*

What it is not: it is not a call to retire DICOM (the appendix slide places it at the institution's boundary), and it is not a relitigation of the 2025 exchange. The exchange is given a fair hearing precisely so that the talk can move past it to the two things the brief asked for: the behavioral sense of interoperability, and composability.

## 2. The three requests in the brief, and where each lands

1. **Room for the critique of sprawling formats like DICOM, unable to create true interoperability in the behavioral sense** → section 2 (four slides, about seven minutes): the fur coat drawn with clocks (`coupled-clocks`), the standard measured in pages (`standard-sprawl`), the 2025–26 exchange on both sides' own terms (`debate-ledger`), and the levels of interoperability with the line a container can certify up to (`interop-levels`). "Behavioral" is anchored outside pathology: the pragmatic and dynamic levels of the LCIM, and Tolk and Muguira's sentence that meaningful interoperability at the implementation level requires composability at the conceptual level.
2. **Time on composability, not just orchestration** → section 3 (three core slides plus two optional, about six minutes): orchestration needs parts sharing a common reference pitch, composability as its precondition, UI/OpenAPI/CLI parity (`tuned-orchestra`, which replaced `compose-vs-orchestrate` on 26 Nov), Baldwin and Clark's six modular operators as six moves a laboratory makes every year (`modular-operators`), and the ecosystem as built (`ecosystem-map`). The distinction the room should keep: orchestration decides the order of today's steps; composability decides whether tomorrow's step can be made from today's parts, and only the second is a property of the parts.
3. **What true interoperability requires in modern systems** → section 5, the six-line contract (`interop-contract`): identity, interface, behavior, security at each boundary, executable verification, governance — each with what a container gives, what to require, and a check a laboratory can run on a Monday.

## 3. Learning objectives (`learning-objectives-config`)

Four, because the slot is twenty-five minutes; the fourth is the assignment.

1. **Measure** what a sprawling standard buys and what it costs: pages, parts, conformance statements, and the level of interoperability it can actually certify.
2. **Distinguish** exchange from orchestration from composition, and say which one a laboratory needs on Monday morning.
3. **Read** a construction method: what AI-assisted engineering under IEC 62304 produces, and the failure it makes cheap.
4. **Ask** for the interface, not the container: six lines any vendor, consortium or standard can be held to.

## 4. Design principles carried over

- **Start with the reality, not the metaphor.** Slide 3 is a ledger of six things delivered in weeks on standards the department already had; the fur coat comes after the room has seen what it was wearing instead.
- **Measure, do not estimate.** The standard's size was measured by downloading the current PDFs and counting pages on 29 October 2026; the supplements were counted from the published list; every Connectathon figure is from the report.
- **Fair hearing.** Every quotation attributed to the standard's editors is from their letters; the critique's answers cite the Connectathon report and the pro-DICOM review, not the author's article.
- **The medium demonstrates the argument.** Cream Tufte palette, config-driven visualizations, builds as fragments, a provenance slide.
- **Takeaway + comment for the room; speakerNotes for the presenter.** Every content slide has both; the comment extends the point or gives the source and never carries stage directions.
- **Eleven styled badges only; a signpost on every slide** so the chip at the top left shows the section.

## 5. Narrative arc and slide-by-slide plan

Cumulative times for a 20-minute core delivery; optional slides are marked and add their own time.

| # | t | id | type / vizType | badge | Purpose · key line |
|---|---|---|---|---|---|
| 1 | 0:00 | `title` | title | — | Title, subtitle, congress and date. |
| 2 | 0:20 | `coi` | content | — | COI, plus one sentence: the author of the article the talk criticizes a standard with. |
| 3 | 0:30 | `built-as-we-spoke` | viz **E1** `delivery-ledger` | evidence | The reality first. Six things into clinical use: three "within weeks" (positive controls beside immunostains, de-identification pipeline, slide sets), frozen-section QA (70 → 8 days), Dialogue (≈3 months, 6 more to usable), Paige (10 weeks, one new service). Click: every one stood on HTTP, JSON, HL7 v2, TIFF, SSO; none waited for a new standard. |
| 4 | 2:00 | `objectives` | viz `learning-objectives-config` | framework | §3, forty seconds. |
| 5 | 2:40 | `fur-coat` | viz **E2** `coupled-clocks` | framework | One envelope, five clocks: pixels (never), identifiers (on correction), annotations (daily), security (on rotation), protocol (per edition). Click: the five as modules with their own standard and owner, joined by narrow interfaces. |
| 6 | 4:40 | `sprawl` | viz **E3** `standard-sprawl` | evidence | The standard measured: 7,944 pages in 20 parts (2026d) beside TIFF 6.0 (121), DPIA (78), GeoJSON (28), JSON (16). Click: 248 supplements; a subset, declared; 13 of 32 conformance statements at the Connectathon. Fairness line in the caption: most pages serve other modalities; a laboratory needs a profile. |
| 7 | 6:10 | `fair-hearing` | viz **E4** `debate-ledger` | debate | Timeline of the exchange (not to scale). Click: five claims from the editors against five questions from the critique. Click: where both sides already agree. |
| 8 | 8:10 | `levels` | viz **E5** `interop-levels` | framework | HIMSS's four levels beside the LCIM's six; the line a container can certify up to; above it, behavior. Click: the Tolk and Muguira sentence. The hinge of the talk. |
| 8a | — | `exchange-vs-coordinate` | viz `exchange-vs-coordinate` (reused) | ecosystem | **Optional.** The behavioral levels made concrete with FSLink, POinT, Hedgehog, RTSE. |
| 8b | 9:40 | `quartet` | viz **E12** `krylov-quartet` (added 26 Nov) | metaphor | Krylov's «Квартет» (1811), the presenter's clickable illustration: the animals have the notes and the instruments and ask only how to sit. A click on an animal plays the opening of Eine kleine Nachtmusik with four voices on four historical A's (442, 430, 466, 415 Hz); the nightingale plays it on one shared 440. Check the room's audio. |
| 9 | 11:10 | `compose` | viz **E11** `tuned-orchestra` (replaces E6, 26 Nov) | framework | Orchestration needs instruments sharing a common reference pitch: a conductor over untuned parts, then over composable ones; behavioral interoperability enables composability, which enables orchestration; UI, OpenAPI and CLI over one set of functions, which makes parts reachable (syntactic) while the shared pitch makes them composable; a good standard is a reference pitch: one small, exact agreement implemented completely (ISO 16, A = 440 Hz). |
| 10 | 12:10 | `operators` | viz **E7** `modular-operators` | framework | Split, substitute, augment, exclude, invert, port — six moves a year, each a procurement in a bundle and a week in a composable stack. |
| 11 | 13:40 | `ecosystem` | viz **E8** `ecosystem-map` | ecosystem | One browser origin; the core service; six modules with their interfaces (hover for a sentence each); a lock on every boundary; the LIS and a bought model outside. The test of the word *ecosystem*: adopt one piece without the platform. |
| 11a | — | `paige-prostate` | viz `paige-architecture` (reused) | workflow | **Optional.** The composition slide made concrete: ten weeks, one new service. |
| 11b | — | `market-turn` | infographic (light) | ecosystem | **Optional.** KLAS <15%; Roche–PathAI up to $1.05B; Tempus–Paige $81.25M; the Tempus open-source consortium with YNHH and MSK. Two shapes; the interface decides whether you can leave. |
| 11c | 15:40 | `publish-or-perish` | viz **E10** `publish-meanings` | framework | Added 2026-11-26. Publish or perish three times: Davis 1904 (share the work), 1927–1942 (a count; Goodhart’s law), 2026 (publish code others can run, check and attribute). Last click: code obeys the same law — 156 passing tests that executed nothing. |
| 12 | 17:10 | `construction-method` | viz `green-build` (reused, reframed) | evidence | AI-assisted engineering under 21 CFR 820 and IEC 62304 on the counter: 156 passing tests (measured at commit 52e2a4c; DCR-004 said 379), none executing the application, fourteen defects; the rebuilt suite and two rules. |
| 12a | — | `effort-shift` | viz `effort-shift` (reused) | framework | **Optional.** What AI took over and what it did not; the measured 10–100×. |
| 12b | — | `claims-ladder` | viz `evidence-ladder` (reused) | evidence | **Optional.** Five claims, five kinds of evidence; a Connectathon transaction is a rung-two claim. |
| 13 | 17:40 | `contract` | viz **E9** `interop-contract` | framework | Six lines, three clicks: the clauses; what a container gives; what to require, with a Monday check. |
| 13a | — | `dicom-gateway` | two-column (reused from `wsi_state_machine`) | ecosystem | **Optional, appendix.** DICOM at the boundary, not the core. |
| 13b | — | `three-paths` | viz `orch-three-paths` (reused) | ecosystem | **Optional, appendix.** MSK, Michigan, the third path. |
| 14 | 19:40 | `takeaways` | viz `takeaways-board` (reused) | framework | §6. Stays up for the questions. |
| 14a | — | `how-this-deck-was-made` | viz `lecture-provenance` (reused) | meta | **Optional, appendix.** |
| 15 | — | `sources` | content (scrolling bibliography) | — | REFERENCES.md, YES/PARTIAL only. |
| 16 | 20:30 | `qa` | qa (QR) | — | The opening question: what would it take to adopt one module without the platform it came from? |

## 6. Takeaways and CTA

1. **Interoperability is behavior, not a container.** The levels a laboratory lives on are not certified by any file format; they are contracts between systems, tested by running them.
2. **A sprawling standard buys breadth and pays with coupling.** 7,944 pages, 20 parts, 248 supplements: a product implements a subset and declares it. The narrow standards are the ones everybody implements completely.
3. **Orchestration is not enough; composability is a property of the parts.** Six moves a year, each a procurement or a week.
4. **Building as we speak is a method, not a slogan.** AI-assisted engineering under IEC 62304 produced the counter's requirements, hazards, tests and traceability — and a green build that executed nothing. The discipline is the part that did not change.
5. **Ask for the interface, not the container.** Six lines; any vendor, consortium or standard can be held to them.

CTA: one workflow you will buy or build in 2027; six lines before the brochure; ask who can fork it.

## 7. Guardrails (enforced in the copy)

- The standard's editors are quoted from their own letters and the Connectathon report on its own scope; nothing attributed to them is paraphrased from the author's article.
- Page counts are dated (29 Oct 2026, edition 2026d) and the caption says pages measure scope, not quality, and that most pages serve other modalities.
- The working group's endorsers are "more than forty"; the count from the letter's list is 44 but is not rendered as an exact figure.
- Michigan Medicine's shared PACS is cited as the working group cites it, without a dollar figure.
- Module names are limited to public repositories (starling, pelican, willet, tessera) and systems described in Yale's published news (Dialogue, IBIS, Xenonym, Paige integration); no private repository is named by its name.
- "Delivered within weeks" is quoted from the author's letter; the ledger draws those bars dashed and labels them "weeks", not a number.
- Dialogue's timeline is Yale news; its effect is not quantified. Paige's ten weeks is from the public grand-rounds deck and Yale Cancer Center news; no evaluation result is claimed.
- The frozen-section numbers are a workflow result, never attributed to AI.
- The baseline count is 156, measured at commit 52e2a4c (tessera DRIFT-LOG incident 53, DCR-043); DCR-004's 379 and TR-001's former 191 were never tied to a commit. Corrected in this deck 2026-11-27. **The grand-rounds deck still says 379**, and its public JSON is generated on the other machine — fix it there.
- McIlroy and Baldwin & Clark are quoted from secondary sources and marked PARTIAL in the registry.
- The Tempus consortium's license, repository and governance terms were not public when the deck was built, and the market slide says so.
- No PHI, no internal documents, no department counts beyond those already published in the grand-rounds deck.

## 8. Visualization strategy

| Need | Choice | Why this, given what the audience may have seen |
|---|---|---|
| The reality before the metaphor | **New E1 `delivery-ledger`** | No earlier deck opened on a ledger of delivered things with their build times and the standards they stood on. The dashed "weeks" bars keep the unquantified rows honest. |
| The fur coat, arguable | **New E2 `coupled-clocks`** | `modular-stack-pathology` (2025) redrew the paper's Figure 2 statically. This one adds the argument that decides the matter — how often each layer changes — as a clock on each band, and takes the envelope apart on click. |
| Sprawl, measured | **New E3 `standard-sprawl`** | A stack of paper to scale is the only honest way to show 7,944 against 16; the DICOM stack is segmented by part so the two 2,000-page parts are visible. |
| The exchange | **New E4 `debate-ledger`** | A conference room that has read the letters needs both sides on one slide; a timeline plus a two-column ledger plus the agreement band. |
| Behavioral interoperability, anchored | **New E5 `interop-levels`** | `exchange-vs-coordinate` asked the question practically; this gives it a source outside pathology (HIMSS, LCIM) and draws the line a container can certify up to. |
| Composability | **New E6 `compose-vs-orchestrate`** | The central figure: three pictures for three words, then the same parts rearranged — the only way to show that composability is a property of the parts. |
| What composability buys | **New E7 `modular-operators`** | Baldwin and Clark's operators have never been drawn for a laboratory; six cards with geometric glyphs and a bundle/composable cost pair each. |
| The ecosystem as built | **New E8 `ecosystem-map`** | `orch-starling-architecture` (2025) was hard-coded and predates the public repositories; this one is config-driven, names only public modules, and makes the locks and the two outsiders the point. |
| The contract | **New E9 `interop-contract`** | The closing framework the brief asked for, as a three-column ledger revealed in three clicks. |
| Objectives, Paige, method, effort, claims, takeaways, provenance, three paths | Reused | Config-driven or already public; the `green-build` config is reused verbatim with a new title and subtitle. |

## 9. Timing budget and levers

Core as shown: title and COI (0:30) · ledger (1:30) · objectives (0:40) · fur coat (2:00) · sprawl (1:30) · fair hearing (2:00) · levels (1:30) · quartet (1:30) · compose (2:30) · operators (1:30) · ecosystem (2:00) · method (2:00) · contract (2:00) · takeaways (1:00) ≈ **23:40** with `publish-or-perish` and `quartet` (both added 2026-11-26; about 1:30 each), leaving under two minutes for questions in a 25-minute slot: hide at least one lever below. Levers, each hidden with the title-slide toggle or skipped live: `objectives` (0:40), `operators` (1:30; its point survives in takeaway 3), the Russian lines and the bear on `quartet` (play the nightingale only, 0:40). Restoring any optional slide costs: `exchange-vs-coordinate` 1:30, `paige-prostate` 1:30, `market-turn` 1:00, `effort-shift` 1:30, `claims-ladder` 1:30, `dicom-gateway` 0:45, `three-paths` 1:00. One timed run-through is the real check.

## 10. Open questions for the presenter

1. The congress may require its own slide template or a PDF; the deck runs from the browser at `lectures.openpathology.org/lecture/open_pathology_ecosystem` and from a laptop with `npm start`. Confirm the room's setup (own laptop, HDMI, internet) before 9 December.
2. The ledger's first three rows say "weeks" because the letter says "delivered within weeks". If you can give each a number, replace `approx: true` with `weeks: n` and a `weeksLabel`.
3. The ecosystem map names six modules. If the stain-QA or autopsy modules have become public by December, add them; if Dialogue should not be named at a vendor congress, drop that card.
4. Whether to show `market-turn`: it names Roche, PathAI, Tempus and Paige with public figures. At a congress with those vendors in the room it may be better said than shown.
5. The Tempus consortium: the deck says only what the press release says.
6. The working-group letter lists 44 endorsing members by this count; the deck says "more than forty". Keep or sharpen.


## Restructure of 27 November 2026 (supersedes the order and timing above)

The presenter judged the deck too narrow and the JPI dispute irrelevant to a new conversation ("it's all written there"). DICOM is now evidence, not the subject. Five new slides; the fur coat, fair hearing, levels, operators and objectives became optional.

| # | Time | Slide | Viz | What it carries |
|---|---|---|---|---|
| 1–2 | 0:00 | `title`, `coi` | | |
| 3 | 0:30 | `built-as-we-spoke` | E1 | the ledger |
| 4 | 1:45 | `trajectory` (new) | **E13** `trajectory-ledger` | Bush 1945 → McIlroy 1978 → Brooks 1986 → Martin 1991 → Baldwin & Clark 2000 → Agile 2001 → GitHub/Stack Overflow 2008 → MCP 2024 → AI coding 2025; what changed (cost of code, who builds, how fast small standards spread) and what did not (essential complexity, verification, many systems) |
| 5 | 3:45 | `city` (new) | **E14** `city-of-systems` | nobody runs a city on one program; the ambient scribe composed into the record; Olson et al. JAMA Netw Open 2025: burnout 51.9% → 38.8% (263 clinicians, 6 systems, pre/post, vendor author) |
| 6 | 5:00 | `quartet` | E12 | Krylov, four historical A's |
| 7 | 6:15 | `compose` | E11 | the reference pitch; 442 and the walkie-talkie |
| 8 | 8:15 | `pixels` (new) | **E15** `pixels-not-pictures` | research moves the slide today; tiles read in place; tiles carry no label, barcode or date (HIPAA; MIDI report "of a specimen rather than the patient"); region-level access needs tissue map, identity, audit, authenticity, quality; S3 PUT 12.5× GET, 207,000 DZI tiles per 100k-px slide |
| 9 | 10:15 | `sprawl` | E3 | the pages, measured |
| 10 | 11:30 | `small-standards` (new) | E10 layout | file system as the only vendor-neutral archive; TIFF 121 pp; tile server reads many formats, serves one contract; MCP months vs DICOM WSI since 2010; declarative agreement; split it as the W3C split CSS |
| 11 | 13:00 | `ecosystem` | E8 | as built |
| 12 | 14:30 | `foundation` (new) | E10 layout | Apache, Linux Foundation, OHDSI; an independent not-for-profit; open code is not open governance |
| 13 | 15:45 | `construction-method` | | the green build that executed nothing |
| 14 | 17:15 | `publish-or-perish` | E10 | now with the thinning commons (Stack Overflow −75% from 2017 peak, Dec 2024) |
| 15 | 18:30 | `contract` | E9 | six lines |
| 16 | 19:45 | `takeaways` | | five claims rewritten to the five sections |
| | ≈ 20:45 | | | about four minutes for questions |

Open items for the presenter:
- `small-standards` notes ask for **the measured DICOM-vs-TIFF number** on our tile server (time to first tile, tiles per second, same slide). Without it, say "in our hands" and do not call it a physical limit of the format: DICOM WSI stores tiles as frames much as TIFF does, and dual-personality TIFF/DICOM files exist.
- Confirm the tile server's lineage as said in the notes ("built on Kitware's work and modified by us").
- `foundation` notes say "circling this idea since 2015"; have a dated artifact ready if asked.
- The illustration credit on `quartet`.
- ~~Make tessera citable~~ Done 2026-11-27: concept DOI 10.5281/zenodo.24606768 (v2.24.1: 10.5281/zenodo.24606769), tessera DCR-044/045; shown on `publish-or-perish`.

## Revision of 5 December 2026 (supersedes the order and timing above)

Made after an attendee's-eye review and the presenter's note on what the room must take away: digital pathology does not succeed or fail on an imaging standard but on the ecosystem that puts the image to work inside the laboratory's operations, and industry should support an open base on which it can sell. Source material for the DICOM argument: a synopsis of the presenter's working discussion, kept outside this repository.

What changed:

- **Two new core slides.** `slide-life` (E16): the life of one slide, the three stations an imaging standard speaks to, what a file written at scan time cannot know, 2 of 32 Connectathon implementers being laboratory systems, and Leskov's steel flea (feasibility is not benefit). `open-market` (E17): a laboratory is paid by the case and sold to by the slide (one Medicare payment for a prostate biopsy session, 12 cores or 21; at three slides per core a 20-cent per-slide fee is $7.20 or $12.60 of the same payment of about $190), every sale is an integration project (4 × 4 against 4 + 4), a shared base with products sold on it, and the ask to industry, laboratories and both.
- **Two core slides made optional**: `city` (its one sentence now opens `quartet`) and `publish-or-perish`. On 6 December `sprawl` was made optional as well, to fit the slot; its page count is said in the `small-standards` notes and on the closing board.
- **`ecosystem`** now shows a column of places where products plug in (two filled: the bought model, a scanner; two open: quality control, histology) in place of the single vendor box; the link labels moved inside their boxes, where they no longer cross the frame.
- **`contract`** runs in `compact` mode: the clause, what to require and the Monday check, in larger type and two steps. The "what a container gives you" column is still in the config; remove `compact` to restore it.
- **`pixels`** cost panel reworded: the arithmetic compares reading a pyramid in place with writing it out as loose tiles, and no longer claims that moving a container costs a million dollars in requests. Egress and second-copy storage are named, not priced.
- **`small-standards`**: TIFF's vendor dialects conceded; "no agent can implement it from the documentation" became "nobody, person or AI agent, can run it as a test"; the Connectathon row moved to `slide-life` and was replaced by the one FDA-cleared DICOM-native scanner (Cornish et al.).
- **`quartet`**: "Krylov blamed the players. I do not": each animal is in tune with something.
- **Takeaways** rewritten to five claims ending on the market, with an ask for each half of the room; **`qa`** notes carry prepared answers to the four likeliest objections.
- **Corrections**: 1,172 → 1,176 tests on `ecosystem` and `claims-ladder`; the drift log is 53 incidents long; the page count was six weeks before the talk, not two; 1978 is McIlroy's Unix philosophy, not the pipe (1973); every NEXT pointer follows the new order; `how-this-deck-was-made` says 33 slides and 17 new figures.

| # | Slide | Spoken words | Minutes at 140 wpm |
|---|---|---|---|
| 1–2 | `title`, `coi` | 144 | 1.0 |
| 3 | `built-as-we-spoke` | 154 | 1.1 |
| 4 | `trajectory` | 180 | 1.3 |
| 5 | `quartet` | 191 | 1.4 (plus the audio) |
| 6 | `compose` | 279 | 2.0 |
| 7 | `slide-life` (new) | 342 | 2.4 |
| 8 | `pixels` | 298 | 2.1 |
| – | `sprawl` | optional since 6 Dec | – |
| 10 | `small-standards` | 279 | 2.0 |
| 11 | `ecosystem` | 213 | 1.5 |
| 12 | `open-market` (new) | 323 | 2.3 |
| 11b | `paige-prostate` (core since 6 Dec) | 144 | 1.0 |
| – | `foundation` | optional since 6 Dec | – |
| 14 | `construction-method` | 230 | 1.6 |
| 15 | `contract` | 251 | 1.8 |
| 16 | `takeaways` | 163 | 1.2 |
| | | 3,184 | 22.7, before clicks and the quartet's audio |

That leaves two to three minutes in a 25-minute slot once the clicks and the audio are counted, so one lever should be pulled before the day. Levers, in the order to pull them: play the nightingale only on `quartet` (0:30); hide `sprawl` (1:05; its fact survives in takeaway 4); hide `foundation` (1:00; `open-market` already carries the ask); skip the three-doors panel on `compose` (0:20).

- **IHE's acquisition profile** (DPIA rev. 1.5, 19 Nov 2026) is granted on `slide-life` (a line under the evidence, the tissue-fold rescan in the notes and the ⓘ comment), turned into the demonstration on `contract` (caption and notes), and given a prepared answer on `qa`. The framing is the presenter's: the objection is to DICOM as a condition of entry; the profile solves acquisition, and what a rescan means at sign-out is outside it.

- **Tone, set by the presenter on 5 December**: honest about what one department has built, no utopia, the close posed as a question. The opening now names hybrid mode as the most expensive state and "DICOM" as the answer offered for years; `slide-life` distinguishes tools that drive the work from screens that show status; `open-market` says the complaint is about the unit, not anyone's price, and addresses the buyer; `takeaways` ends on "The question"; `qa` has answers on clearance and liability, adoption, the platform vendor, and "why buy what you built in weeks". At 23.5 minutes of words, one lever must be pulled.

- **Swap of 6 December**: `paige-prostate` joined the main flow between `ecosystem` and `open-market`, retitled *What a bought model needs from the laboratory*, as the concrete case for the marketplace argument: the vendor brings the model, the laboratory must already have the worklist, scheduler, identity check and sign-on. `foundation` became optional in exchange; the closing question keeps the governance ask.

Open items for the presenter:

- **The disclosure slide is drawn from the presenter profile in the browser, not from the deck.** To show the Open Pathology Foundation line, add it as a second line of the COI field in the presenter form on the laptop used on the day.
- **The prostate example on `open-market`.** The rule (one unit of G0416 for all specimens) was read in the CMS manual. The technical fee is given as about $190 because CAP's October 2025 table lists $190.72 and later figures $189.38; the professional fee, $167.34, is the same in both. The slide counts (36 and 63, three per core) are confirmed by the presenter. The twenty cents is illustrative and the slide says so. Hospital laboratories are paid through a different schedule than the one quoted; if asked, the point is the unit of payment, not the amount.
- **Module maturity on `ecosystem`**: the ledger is one department's clinical systems and the map is the public repositories. If asked whether Starling is in clinical use anywhere, the answer should be ready; a per-module status mark was not added because the statuses were not verified.
- **The measured DICOM-against-TIFF number** is still missing; the `small-standards` notes say to give it or to say nothing about speed. The synopsis asks for the same measurement before any cloud-cost claim.
- **MCP as the small-standard example** is kept with a caveat (an unregulated field, cited for its size). IIIF would be the closer precedent for a tile interface; its dates and adoption were not verified for this revision.
- Type on the new figures is no smaller than elsewhere in the deck, which is small for a hotel ballroom: check captions and chips on the room's projector.
