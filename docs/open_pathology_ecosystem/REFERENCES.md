# Verified Reference Registry

**Lecture:** *Building as We Speak: An Open Pathology Ecosystem* (13th Digital Pathology & AI Congress: Europe, London, 9 December 2026)
**Route:** `/lecture/open_pathology_ecosystem` · **Compiled:** 2026-10-29

**Status legend.** `YES` — primary page, PDF, repository file or full text fetched and read on 2026-10-29. `MEASURED` — a number produced by the author's own count on that date, with the method stated. `PARTIAL` — bibliographic record confirmed but the quoted wording or a value was taken from a secondary description. `PARAPHRASE` — the idea is attributable but no verbatim sentence was verified; the deck attributes without quotation marks. `DO NOT CITE` — searched, not found or not usable.

Every number the deck renders resolves to an id below. Visualizations receive those numbers through `vizConfig`; nothing numeric is hard-coded in `viz-library.js`.

---

## 1. The exchange in the Journal of Pathology Informatics

| id | Reference | Status |
|---|---|---|
| **EX-1** | Gershkovich P. *Wearing a fur coat in the summertime: should digital pathology redefine medical imaging?* J Pathol Inform 2025;18:100450. doi:10.1016/j.jpi.2025.100450 · PMID 40979690. Local PDF read in full. | YES |
| **EX-2** | Clunie DA. *Raining on the WSI interoperability parade – incorrect assertions with respect to DICOM and fur coats in the summertime.* J Pathol Inform 2025;19:100511. doi:10.1016/j.jpi.2025.100511 · PMID 40933626 · PMC12419099. Full text via Europe PMC. | YES |
| **EX-3** | Gershkovich P. *Digital pathology standards: a response to WG-26.* J Pathol Inform 2025;19:100510. doi:10.1016/j.jpi.2025.100510. Local PDF read in full. | YES |
| **EX-4** | Yousif M, Napora B, Groth J, Philbrick K, Zerbe N, Clunie D, Balis UGJ, for DICOM Working Group 26. *Maintaining and broadening DICOM adoption in digital pathology: a response to "wearing a fur coat in the summertime".* J Pathol Inform 2025;19:100517. doi:10.1016/j.jpi.2025.100517 · PMID 41244596 · PMC12616093. Full text via Europe PMC. | YES |
| **EX-5** | Pantanowitz L, Parwani A. *The path forward: evolving standards for a smarter digital pathology ecosystem.* J Pathol Inform 2025;19:100516. doi:10.1016/j.jpi.2025.100516 · PMC12546968. Local PDF read in full. | YES |

**What EX-2 establishes (verbatim).** "thoughtful and well-researched, but fundamentally flawed"; "I completely reject the assertion that by 'embedding metadata, annotations, and communication protocols into a unified container, DICOM limits interoperability and exposes architectural vulnerabilities'"; "No alternative standard, or composition of multiple unrelated standards, is necessary"; scanners, archives, viewers and analysis tools "are effectively 'plug-and-play' for most routine practical clinical purposes" in radiology; "DICOM only defines interchange across specific interoperability boundaries. It does not mandate the internal architecture of an implementation"; "DICOM Conformance Statements … allow customers to make well-informed decisions to mix-and-match appropriate devices"; security measures "are not 'embedded within the DICOM standard itself'"; "Modularity of images and annotations is indeed vital. It is for this reason that DICOM emphasizes that these be kept separate"; the annotation design "reflects a desire to be compatible with simple data structures like those in GeoJSON"; "we don't need a 'paradigm shift', we need … an evolutionary, not revolutionary manner". Competing interests: editor of the standard under a NEMA contract; project manager of the 2025 Connectathon under a DPA contract.

**What EX-4 establishes (verbatim).** "over 30 digital pathology vendors and healthcare providers … registered" for the Connectathon; Michigan Medicine's radiology and pathology "share a common PACS using DICOM"; Endeavor Health's "DICOMweb and IHE-based digital pathology deployment"; "the standard explicitly mandates only the fields essential for storing and decoding medical images, this incremental capacity allows for the inclusion of supplemental metadata, creating self-contained datasets … enabling, for example, an intact diagnostic pathology workflow even when other supporting systems might be unavailable, such as in the case of a natural disaster"; "HL7 FHIR and other standards … are vital for truly interoperable clinical workflows". The letter lists its endorsing members; the deck says "more than forty" (44 by the author's count of that list).

**What EX-3 establishes.** "side-by-side display of batch positive controls with corresponding immunostains, implementation of a scalable deidentification pipeline, and streamlined slide collection workflows for validation studies and tumor boards. These solutions were delivered within weeks and they run on existing modular technologies"; the quotation from the Connectathon technical requirements, "Connectathon is about interoperability, not performance or quality; evaluating those is outside our mandate"; the phrase "elusive interoperability".

## 2. The standard, measured

| id | Reference | Status |
|---|---|---|
| **STD-1** | DICOM PS3 2026d, the current edition, downloaded from `https://dicom.nema.org/medical/dicom/current/output/pdf/partNN.pdf` for NN = 01…22 on 2026-10-29 and counted with `pdfinfo`. Parts 9 and 13 return 404 (retired), leaving **20 parts** and **7,944 pages**: PS3.1 34 · PS3.2 314 · PS3.3 1,998 · PS3.4 488 · PS3.5 164 · PS3.6 284 · PS3.7 132 · PS3.8 74 · PS3.10 50 · PS3.11 96 · PS3.12 92 · PS3.14 66 · PS3.15 194 · PS3.16 2,090 · PS3.17 1,208 · PS3.18 274 · PS3.19 98 · PS3.20 152 · PS3.21 104 · PS3.22 32. The "twelve other parts" segment on the slide is 7,944 − (1,998 + 2,090 + 1,208 + 488 + 314 + 284 + 274 + 194) = 1,094. PS3.1's text header reads "DICOM PS3.1 2026d". | MEASURED |
| **STD-2** | DICOM final-text supplements list, https://www.dicomstandard.org/News-dir/ftsup/index.html, fetched 2026-10-29: **248 distinct supplement numbers**, lowest 10, highest 258; Sup145 and Sup222 present. Supplement 145 (Whole Slide Microscopy Image, 2010) and 222 (Microscopy Bulk Simple Annotations, 2021) dated per CON-2 and EX-2. | MEASURED |
| **STD-3** | TIFF Revision 6.0, Adobe, 1992. PDF at https://download.osgeo.org/libtiff/doc/TIFF6.pdf (created 1995): **121 pages** by `pdfinfo`. | MEASURED |
| **STD-4** | Bray T (ed.). *The JavaScript Object Notation (JSON) Data Interchange Format.* RFC 8259, December 2017. https://www.rfc-editor.org/rfc/rfc8259.txt: **16 pages** (page markers counted). | MEASURED |
| **STD-5** | Butler H, Daly M, Doyle A, Gillies S, Hagen S, Schaub T. *The GeoJSON Format.* RFC 7946, August 2016. https://www.rfc-editor.org/rfc/rfc7946.txt: **28 pages**. | MEASURED |
| **STD-6** | IHE PaLM Technical Committee in collaboration with DICOM WG26. *Digital Pathology Workflow – Image Acquisition (DPIA), Revision 1.4 – Trial Implementation*, 6 March 2026. https://www.ihe.net/uploadedFiles/Documents/PaLM/IHE_PaLM_Suppl_DPIA_Rev1-4_TI_2026-03-06.pdf: **78 pages**; transactions OML^O33 / ORL^O34 (HL7 v2); actors Acquisition Manager, Acquisition Modality, Image Manager/Image Archive, Image Display; security via IHE CT, ATNA and XUA. | MEASURED / YES |
| STD-7 | DICOMweb services, https://www.dicomstandard.org/using/dicomweb: QIDO-RS, WADO-RS, WADO-URI, STOW-RS, UPS-RS. | YES |
| STD-8 | The 1993 third version of ACR-NEMA, designated DICOM, and editions named by year and letter: CON-2 ("The third version of the ACR-NEMA standard, released in 1993 and formally designated DICOM") and STD-1 (edition 2026d). The Microsoft Azure sentence quoted in EX-1 ("DICOM has remained at version 3.0 since 1993…") was **not found** on the current Azure page (updated August 2026) and is not rendered. | YES (not the Azure quote) |

## 3. What the standard tested, and how far it has been adopted

| id | Reference | Status |
|---|---|---|
| **CON-1** | Clunie DA, Napora B, Groth J, Zerbe N, Yousif M, et al. *Report on the 2025 DICOM WSI Connectathon.* J Pathol Inform 2026;21:100657. doi:10.1016/j.jpi.2026.100657 · PMID 42183391 · PMC13194539. Full text via Europe PMC. | YES |
| **CON-2** | Cornish TC, Dayal S, Ferber D, Chiweshe J, Monroe R. *The evolving role of DICOM in digital pathology.* J Pathol Inform 2026;21:100658. doi:10.1016/j.jpi.2026.100658 · PMC13142108. Local PDF read in full. Four of five authors are Leica Biosystems employees; "The article processing charge for this publication was paid by Leica Biosystems." | YES |
| **CON-3** | HIT Consultant, *KLAS report: digital pathology 2026*, 27 Feb 2026, https://hitconsultant.net/2026/02/27/klas-report-digital-pathology-2026-ims-scanners-ai-adoption/ — "fewer than 15% of US healthcare organizations have selected a digital pathology vendor". The KLAS report itself is paywalled and was not read. | PARTIAL (trade-press report) |

**What CON-1 establishes (verbatim).** "Thirty-two (32) implementers in the role of Acquisition Manager (AP-LIS) (2), Acquisition Modality (scanner) (9), Image Manager/Archive (PACS, IMS, or VNA) (7), Image Display (viewer) (15), and Evidence Creator (annotation source) (8) participated"; "conducted virtually (over the Internet …) and over a long period of time (4 months)"; "all connections were expected to be unencrypted (plain text) and without authentication mechanisms"; "the goal of the methodology was to establish, for each set of transactions between actors, does it work, and is it compliant?"; "no exhaustive programmatic testing of compliance with all the required supported features was planned"; "No formal review of Conformance Statement completeness and veracity … was planned"; "only ultimate success or failure was recorded for each type of transaction between two actors"; "DIMSE query and retrieval support was not required or tested"; "It was not the intent of the Connectathon to explore the quality of the user experience"; "the participants had to self-certify their success and were requested to provide evidence in the form of screenshots"; "Five (56%) [of nine scanners] were able to send completely compliant DICOM instances"; "the most challenging aspect of compliance … was the communication and use of metadata between the Acquisition Manager and the Acquisition Modality"; "security requirements … were not specifically tested in this event"; "there was no mechanical validation of the correctness of that ICC Profile"; "Only 13 of the 32 participants provided Conformance Statements as requested … An informal review of their contents revealed that many failed to partially or fully comply with the DICOM standard requirements for these documents."

**What CON-2 establishes.** Table 2: "Vendor support: Limited; one FDA-cleared DICOM-native scanner to date (Leica GT450 with Sectra)"; "Worklist implementation: Inconsistent and partial"; "DICOM maturity: ∼15 years, emerging". Text: "populating these attributes completely and consistently requires tight integration between the LIS and the scanning system … This integration remains inconsistently implemented across vendor platforms"; "Discrepancies in supported optional attributes or private extensions between systems are a common source of interoperability failures"; a 2024 survey of predominantly European pathologists: SVS 58.5%, MRXS 40%, "Only 11% of participants reported routine use of DICOM-format images"; Table 5, "Almost all FDA-cleared or approved systems still produce a proprietary image file format"; Supplement 145 "ratified in 2010"; Supplement 222 for bulk annotations; the 1993 third version.

## 4. Interoperability and composability, from outside pathology

| id | Reference | Status |
|---|---|---|
| **THEO-1** | Tolk A, Muguira JA. *The Levels of Conceptual Interoperability Model.* 2003 Fall Simulation Interoperability Workshop, Orlando, September 2003, paper 03F-SIW-007, with the annex "Levels of Conceptual Interoperability" (2004). PDF at https://www.mscoe.org/content/uploads/2017/12/Tolk-Muguira-The-Levels-of-Conceptual-Interoperability-Models.pdf, read in full. Verbatim: "meaningful interoperability on the implementation level requires composability on the conceptual level" (annex); "We cannot fix conceptual problems with implementation-driven solutions" (summary); the enhanced levels: "level 1, the technical level … level two, the syntactical level … level 3, the semantic level … level 4, the pragmatic/dynamical level … level 5, the conceptual level"; Hofmann's pragmatic level, "the receiver of the information not only understand its meaning (semantic level), but also knows what to do with it". | YES |
| **THEO-2** | Tolk A, Diallo SY, Turnitsa CD. *Applying the Levels of Conceptual Interoperability Model in support of integratability, interoperability, and composability for system-of-systems engineering.* J Systemics, Cybernetics and Informatics 2007;5(5):65–74. https://digitalcommons.odu.edu/msve_fac_pubs/27 (abstract read): "technical, syntactic, semantic, pragmatic, dynamic, and conceptual layers of interoperation". | YES (abstract) |
| **THEO-3** | HIMSS, *Interoperability in Healthcare* — the 2019 definition ("the ability of different information systems, devices and applications to access, exchange, integrate and cooperatively use data in a coordinated manner") and the four levels: foundational, structural, semantic, organizational. The HIMSS page returned 403 on 2026-10-29; the definition and levels are as reported by Healthcare IT News and TechTarget and as cited in EX-1. | PARTIAL |
| **THEO-4** | McIlroy MD, Pinson EN, Tague BA. *UNIX Time-Sharing System: Foreword.* Bell System Technical Journal 1978;57(6):1899–1904: "Expect the output of every program to become the input to another, as yet unknown, program." Wording confirmed across several secondary sources (Wikipedia, The New Stack); the original issue was not fetched. | PARTIAL |
| **THEO-5** | Baldwin CY, Clark KB. *Design Rules, Volume 1: The Power of Modularity.* MIT Press, 2000. The six modular operators — splitting, substituting, augmenting, excluding, inverting, porting — confirmed from secondary sources (course material, a real-options paper); the book was not re-read. The definition of modularization quoted in EX-1 is from the book. | PARTIAL |
| THEO-6 | Rose S, Borchert O, Mitchell S, Connelly S. *Zero Trust Architecture.* NIST SP 800-207, 2020. https://csrc.nist.gov/pubs/sp/800/207/final | YES (link) |
| THEO-7 | Joint Task Force. *Security and Privacy Controls for Information Systems and Organizations.* NIST SP 800-53 rev. 5 (overlays). https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final | YES (link) |

## 4a. Publish or perish, and Goodhart's law (added 2026-11-26)

| id | Reference | Status |
|---|---|---|
| **POP-1** | Moskovkin VM. *Origin and evolution of the "publish or perish" phenomenon.* Leiden Madtrics (CWTS), 4 June 2024. https://www.leidenmadtrics.nl/articles/origin-and-evolution-of-the-publish-or-perish-phenomenon — read 2026-11-26. Davis 1904, positive: he "immediately urged that the Association 'publish or perish'" (Bowman, Geographical Review 1934); "If it's worth doing it's worth printing"; Speight 1934, positive; Case 1927–28, negative; *Fortnightly Review* 1939, Conant "has introduced the principle of 'publish or perish' with a vengeance into America's oldest university"; Wilson 1942. Burckhardt (d. 1897): attributed by his biographer Kaegi (1973), negative, original not located; no German or Latin form found. | YES (secondary history; Bowman and the Fortnightly Review not read directly) |
| **POP-2** | Strathern M. *'Improving ratings': audit in the British University system.* European Review 1997;5(3):305–321. doi:10.1017/S1062798700002660 — "When a measure becomes a target, it ceases to be a good measure." | PARTIAL (wording confirmed from secondary sources) |
| POP-3 | Goodhart CAE. *Problems of monetary management: the U.K. experience.* Papers in Monetary Economics, Reserve Bank of Australia, 1975. | PARTIAL |

**Guardrail.** No 18th- or 19th-century use of the phrase is documented; the only pre-1900 item (Burckhardt) is negative and second-hand, and is said in the notes, not shown.

## 4b. The reference pitch and Krylov's quartet (added 2026-11-26)

| ID | Claim in the deck | Source | Status |
|---|---|---|---|
| PIT-1 | ISO 16 fixes the A in the treble stave at 440 Hz | ISO 16:1975, Acoustics — Standard tuning frequency (iso.org/standard/3601; confirmed 2022) | YES (abstract via search; iso.org blocks scripts) |
| PIT-2 | Bernstein often tuned the New York Philharmonic to 442; baroque pitch 415; classical 427–430; Chorton 466 | Wikipedia, A440 (pitch standard) | YES secondary |
| KRY-1 | «Квартет», 1811: "И ноты есть у нас, и инструменты есть, скажи лишь, как нам сесть!" and "А вы, друзья, как ни садитесь, всё в музыканты не годитесь" | ru.wikisource.org, Квартет (Крылов) | YES; English translation in the deck is ours |
| KRY-2 | Melody: opening of Mozart, Eine kleine Nachtmusik, K. 525 (1787) | Public-domain composition, synthesized in the browser | YES |
| KRY-3 | The illustration | Supplied by the presenter (`~/Downloads/Krylov_Quartet.svg`) | Credit line to confirm with the presenter |

## 4c. Trajectory, city, pixels, small standards, governance (added 2026-11-27)

| ID | Claim | Source | Status |
|---|---|---|---|
| TRJ-1 | Bush 1945; Brooks 1986/1987 accidental vs essential; Martin RAD 1991; Agile Manifesto 2001 | primary works | YES (well known; Atlantic page blocks scripts) |
| TRJ-2 | Stack Overflow new questions −75% from 2017 peak, −60% YoY, Dec 2024 | DevClass, 8 Jan 2025 (from the Data Explorer) | YES secondary, sentence read 2026-11-27 |
| TRJ-3 | MCP: Anthropic 25 Nov 2024; OpenAI 26 Mar 2025; Agentic AI Foundation 9 Dec 2025, >10,000 servers | Anthropic; TechCrunch; Linux Foundation | YES |
| CTY-1 | Ambient scribe: 263 clinicians, 6 systems, burnout 51.9% → 38.8% at 30 days, OR 0.26; pre/post, voluntary; author from Abridge | Olson KD et al., JAMA Netw Open 2025;8(10):e2534976, PMID 41037268 | YES (abstract read) |
| PIX-1 | S3 Standard US East: PUT $0.005/1,000, GET $0.0004/1,000 | aws.amazon.com/s3/pricing | YES (page read 2026-11-27) |
| PIX-2 | 100,000 × 100,000 px at 254-px DZI tiles ≈ 207,000 tiles; $1.04 to write, $0.08 to read | computed | YES arithmetic |
| PIX-3 | WSI is "of a specimen rather than the patient"; identifiers in filenames, labels, pen marks | Clunie DA, Flanders A, Taylor A, et al. MIDI Task Group report, arXiv 2303.10473 (2023) | YES secondary summary; quote to check against the PDF |
| PIX-4 | HIPAA Safe Harbor: dates related to an individual are identifiers; morphology not among the 18 | HHS de-identification guidance | YES (well known; page blocks scripts) |
| STD-1 | LoC lists TIFF among recommended still-image formats | LoC Recommended Formats Statement 2025–26 | YES. Note: TIFF is an Adobe specification, **not a national standard** — do not say so |
| STD-2 | W3C develops CSS as separate modules | w3.org/Style/CSS/current-work | YES |
| GOV-1 | ASF 1999; Linux Foundation 2007; OHDSI 2014, network studies on OMOP | apache.org, linuxfoundation.org, ohdsi.org | YES |
| DO NOT SAY | DICOM slowness is "a physical limitation of the format" | — | Unsupported: tiles are stored as frames; give a measured number on our stack instead |

## 5. The ecosystem, as built

| id | Reference | Status |
|---|---|---|
| **ECO-1** | Open Pathology Foundation, GitHub organization https://github.com/OpenPathologyFoundation. Public repositories on 2026-10-29: `.github`, `lis-atlas`, `pathology-informatics-lectures`, `pelican`, `starling`, `synoptic`, `synthea-path`, `tessera`, `willet`; private: `ibis`, `xenonym`. Profile README: "The boundary we want: tiles, not files." | YES |
| **ECO-2** | `OpenPathologyFoundation/starling` README (read 2026-10-29): "a cloud-native open pathology platform designed to modernize Anatomic Pathology workflows by bridging the gap between hospital Laboratory Information Systems (LIS) and advanced AI decision support tools"; two-window orchestrator + viewer architecture behind one nginx origin; the orchestrator "manages login, worklist, and case navigation"; an authentication and audit service (OIDC/SAML, RBAC, viewer event auditing, annotation API); a tile server; a session-awareness service; a QMS/DHF directory. Renamed from Okapi on 2026-04-08. | YES |
| **ECO-3** | `OpenPathologyFoundation/pelican` README: "a digital pathology platform for whole slide image (WSI) viewing, collaboration, and annotation"; a fork of Kitware's Large Image under Apache-2.0; "a modern FastAPI-based tile server architecture"; "Focus on clinical WSI formats (SVS, NDPI, DICOM, OME-TIFF)". | YES |
| **ECO-4** | `OpenPathologyFoundation/willet` README: "a case-scoped diagnostic report authoring workspace … keyboard, voice dictation, and LLM-assisted tools"; "integrates into the Starling orchestration platform through a defined three-point contract (mount props, event bus, postMessage bridge). It can be developed and tested" standalone. | YES |
| **ECO-5** | `OpenPathologyFoundation/tessera` README (generated facts, v2.24.0): 1,172 tests (722 Node + 450 browser), 7 documented skips, 71 user requirements, 207 system requirements, 56 hazards, 803 verification cases, 100% traceability; DHF "per 21 CFR Part 820 and IEC 62304". Live: https://mdc.openpathology.org. | YES |
| **ECO-6** | `tessera/QMS/DHF/DCR/DCR-004-Verification-Integrity-Remediation.md` (4 Aug 2026): 379 passing tests at the v2.0 baseline, none executing the application; fourteen defects. TR-001 v4.2 records 191 at the same baseline; the deck uses 379 and says so. DRIFT-LOG: 52 incidents, 42 prevented. As verified for the grand-rounds deck (`docs/ai_infrastructure/REFERENCES.md`, WBC-3…WBC-5). | YES (via the earlier registry) |
| **ECO-6a** | Correction (2026-11-27): the v2.0 baseline runs **156** tests at commit `52e2a4c`; DCR-004's 379 and TR-001's former 191 had no commit under them | tessera `QMS/DHF/DRIFT-LOG.md` incident 53; `TR-001` §1.1; DCR-043 | YES — the deck now says 156; current totals 1,176 (726 Node + 450 browser) at v2.24.1 |
| **ECO-7** | Corcoran TP. *Yale Pathology develops AI tool that checks records to ensure accuracy.* Yale School of Medicine news, 23 Oct 2025. https://medicine.yale.edu/news-article/yale-pathology-develops-ai-tool-that-checks-records-to-ensure-accuracy/ — about three months to create, about six more to make usable; in pilot use. | YES (via the earlier registry, DLG-1) |
| **ECO-8** | Yale Cancer Center, *Yale Pathology using AI platform to support prostate cancer diagnoses*, 14 Aug 2026. https://medicine.yale.edu/cancer/news-article/yale-pathology-using-ai-platform-to-support-prostate-cancer-diagnoses/ — the Paige integration as a quality check; a bridge built by the informatics team. The "ten weeks, one new service" is from the published grand-rounds deck (`ai_infrastructure.json`, slide `paige-prostate`). | YES (public deck) |
| **ECO-9** | Gibson JA, Mutnick N, Gershkovich P, Sinard J. *Software solution for integration of frozen section quality assurance into daily practice.* Am J Clin Pathol 2025;163(5):794–802. PMID 39838842: 70 → 8 days; 35% → 75%; live October 2022; FSLink's acknowledgment step. | YES (via the earlier registry, FSQA-1) |
| ECO-10 | Gershkovich P, Sinard JH. *Customizing laboratory information systems: closing the functionality gap.* Adv Anat Pathol 2015;22(5):323–330. PMID 26262515. | YES |

## 6. The market

| id | Reference | Status |
|---|---|---|
| **MKT-1** | Tempus AI. *Tempus launches open-source digital pathology consortium, names Yale New Haven Health and leading cancer center as founding members.* Press release, 3 June 2026. https://investors.tempus.com/news-releases/news-release-details/tempus-launches-open-source-digital-pathology-consortium-names — the FullFocus viewer, FullFolio case management and AI orchestration/integration modules to be open-sourced; YNHH and MSK founding academic members; operates independently of Tempus's commercial offering. License, repository and governance terms not public as of 2026-10-29. | YES (search summary of the release) |
| **MKT-2** | Roche. *Roche enters into a definitive merger agreement to acquire PathAI to transform AI-driven diagnostics.* Media release, 7 May 2026. https://www.roche.com/media/releases/med-cor-2026-05-07 — up to $1.05B: $750M upfront, up to $300M in milestones; closing expected in the second half of 2026 (terms also reported by MedTech Dive, whose page answers 403 to scripted fetches). | YES |
| **MKT-3** | Tempus. *Tempus announces the acquisition of Paige.* 22 Aug 2025. https://www.tempus.com/news/pr/tempus-announces-the-acquisition-of-paige/ — $81.25 million, "paid predominantly in Tempus common stock", plus assumption of Paige's Azure commitment. | YES |

## 7. The congress

| id | Reference | Status |
|---|---|---|
| **CONG-1** | Global Engage. *13th Digital Pathology & AI Congress: Europe — agenda*, London, 9–10 December 2026 (local PDF `DP and AI Congress London 2026 Agenda.pdf`, also at https://global-engage.com/wp-content/uploads/2026/06/DP-and-AI-Congress-London-2026-Agenda.pdf). Day 1, 2:50 pm, Track 1: *Building as We Speak: An Open Pathology Ecosystem — From metaphor to reality: AI-assisted engineering and the limits of sprawling standards*, with the abstract quoted in PLAN.md. Neighbouring talks: MHRA AI Airlock (2:25), NPIC *Beyond Implementation* (3:15). | YES |

---

## DO NOT CITE (searched 2026-10-29)

- "Publish or perish" in the 18th or 19th century in a positive sense — not documented; the earliest positive use is Davis, 1904 (POP-1).

- A dollar figure for Michigan Medicine's shared-PACS deployment — the 2025 orchestration deck said "roughly ten million dollars" from a conference presentation; not re-verified, not rendered here.
- The Microsoft Azure sentence "DICOM has remained at version 3.0 since 1993 …" — quoted in EX-1 from a 2024 page; not present on the page as updated in August 2026.
- An exact count of WG-26 endorsing members as a rendered figure — the deck says "more than forty".
- Any content of the Starling market landscape prepared for Yale Ventures (September 2026) — an internal strategy document; nothing from it is rendered.
- The private repositories `ibis` and `xenonym` as links — the deck links the organization page and the live Xenonym site only.
- KLAS's per-vendor rankings — paywalled; only the "<15%" estimate as reported by HIT Consultant is used.
- Bio-Formats' current format count — EX-1 says "approximately 160"; not re-counted, not rendered.
- The 2024 European survey behind CON-2's 11% figure — cited only as "reported by Cornish et al."; the survey itself was not read.

## 4d. The image in the life of a slide, and the market (added 2026-12-05)

| ID | Claim | Source | Status |
|---|---|---|---|
| LIF-1 | 32 Connectathon implementers, 2 of them AP-LIS; performance, display quality and security out of scope | Clunie et al., J Pathol Inform 2026;21:100657 | YES (as in §3) |
| LIF-2 | Worklist support "inconsistent and partial"; one FDA-cleared DICOM-native scanner | Cornish et al., J Pathol Inform 2026;21:100658 | YES (as in §3) |
| LIF-3 | The Tula gunsmiths shod the English steel flea; shod, it could no longer dance | Leskov NS. «Левша», 1881 (ru.wikisource.org, link answered 200 on 2026-12-05) | PARAPHRASE: no line is quoted |
| LIF-4 | Open libraries read DICOM whole-slide images (OpenSlide 4.0; dual-personality DICOM-TIFF, Clunie, JPI 2019) | from the working-discussion synopsis | PARTIAL: said in the ⓘ comment as "open libraries read them"; versions not re-checked |
| LIF-5 | IHE PaLM *Digital Pathology Workflow – Image Acquisition (DPIA)*, rev. 1.5, trial implementation, 19 Nov 2026, with DICOM WG-26, 105 pages. Scope: "the steps involved up to the acquisition of an image, its permanent storage into an archive, and its access for visualization"; "The full clinical Digital Pathology workflow will include other profiles"; frame retrieval incl. rendered frames (LAB-84); multiple scans per order each get a new identifier (closed Issue 13); QC modelling "outside the scope of the current profile" (open Issue 11) | ihe.net/uploadedFiles/Documents/PaLM/IHE_PaLM_Suppl_DPIA.pdf, PDF read 2026-12-05 | YES. The text has no term for rescan, sign-out or the reason for a scan. USED ONLY in the `qa` notes, with the caveat stated: closed Issue 9, Option 1, says a new order for the same slide "should replace the original acquisition order" and that there are "no known use cases" for an intentional second scan; it is one option in an issue discussion, not a rule, so do not present it as the profile's position |
| STD-3 | DICOM's own text on archive migration: many repositories offer non-DICOM direct file access, and "by bypassing the DICOM protocol processing" significantly higher transfer rates can often be achieved; steps include reconciliation with RIS, EMR, HIS and MPI; order information is commonly needed first | DICOM PS3.17 §YYYY.5.1 *Migration and Consolidation* (dicom.nema.org, HTML read 2026-12-06) | YES. It bypasses the protocol, not the file format: say so. Used in the `qa` notes only |
| STD-4 | The presenter's definition: a successful standard is a nimble, testable generalization of a pattern that already works; DICOM met it in 1990s radiology | presenter, 2026-12-06 | OPINION, stated as his own in the `small-standards` notes. The LIS migration ("about a year" over the standard interface) is his experience, in the `qa` notes |
| MKT-1 | Medicare requires all prostate needle biopsy specimens from one patient to be reported as one unit of G0416, not 88305 per specimen | CMS NCCI Policy Manual for Medicare Services 2026, ch. 10 (PDF read 2026-12-05; sentence quoted in the ⓘ comment in paraphrase) | YES |
| MKT-1a | G0416 national non-facility amounts 2026: professional $167.34; technical $190.72 and global $358.06 in CAP's table of Oct 2025; technical $189.38 and global $356.72 in later figures | CAP, *Comparison of 2025 RVUs and Final 2026 RVUs* (Updated Oct 2025), PDF read 2026-12-05 (cap.org/wp-content/uploads/documents/2026-physician-fee-impact-table.pdf); conversion factor $33.4009 on the same table. The later figures are the presenter's, matched by a search summary of CAP's revised table and by one third-party look-up, not read in a primary file | YES for $167.34 and for "about $190"; the two technical figures differ by $1.34, so the slide says **about $190** and rounds the shares to 4% and 7% |
| MKT-1b | 21 cores = 63 slides at Yale; 12-core template often exceeded with MRI targets | presenter, 2026-12-05 | YES: 63 for 21 cores and 36 for 12 (three slides per core), confirmed by the presenter 2026-12-05 |
| MKT-1c | 36 × $0.20 = $7.20 (about 4% of about $190); 63 × $0.20 = $12.60 (about 7%); +75% | arithmetic on an illustrative price | ILLUSTRATIVE price, labelled so on the slide; no vendor price is quoted |
| MKT-2 | n × m integrations against n + m | arithmetic | YES |
| DO NOT SAY | Moving a container costs a million dollars in requests; a WSI is thousands of DICOM files; any egress or storage tier price | — | The S3 pricing tables could not be read by script on 2026-12-05; request cost is about one per tile in either model. Needs a measured comparison |
| DO NOT CITE | "85% of new implementations choose DICOM", "90% of new US installations are cloud", "10–15% lower TCO", "2–3× maintenance", "no lab uses DICOM end to end", vendor revenue figures, "Microsoft archived its DICOM server", "13,000 pages" | synopsis §7 | Unverified; the measured page count is 7,944 |
