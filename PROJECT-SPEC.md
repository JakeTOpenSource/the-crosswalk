# The Crosswalk — project spec (v0.1 draft)

Name CONFIRMED by Jake 2026-07-13: **The Crosswalk**, carrying the widened meaning (see FRAME-v0.md — the marked safe crossing between the non-coding and coding worlds; the router before the three doors). A separate site from Delta Atlas, built on the same method.

Build status 2026-07-13: sandbox 01 "The Machine" BUILT + verified (`public/Crosswalk-TheMachine.html`); route evidence frozen (`route-evidence-v0.json`, 17 fetched findings); cards v0.1 (5 languages) and the matrix graphic done earlier.

## The decision: separate site, shared spine

This is its own repo, its own URL, its own single thesis. It inherits Delta Atlas's *method* (function-first, deterministic, client-side, versioned data, provenance rule, the green/bronze design system, the theme/mobile/typography gates) but not its *site*. Reason: Delta Atlas's strength is one thesis — claim held against witness. A coding-language guide is a different thesis; two on one site is coherence drift. Keeping them separate protects each project's traceability to its own zero.

## Thesis (one line)

Tells you, deterministically, whether a given programming language **helps you or is a distraction right now**, based on your experience level and what you are trying to build — with a 3-line example, a sourced learn-time, and the honest consequences of committing to it.

## Architecture: a two-axis matrix + a card per language

Two separate axes (per the design decision), never conflated:

- **User tier (the input you give):** T1 frontier researcher (DeepMind / Anthropic / LeCun-level) · T2 professional engineer · T3 intermediate / hobbyist · T4 beginner.
- **Language difficulty (a property of each language):** D1 gentle (Python, JS) → D4 steep (C++, Rust, assembly).

The **verdict** is the interaction of the two, plus the user's criteria: `helps you` / `neutral` / `a distraction right now`. Computed by a small deterministic ruleset (no model at runtime), with optional per-language overrides for universal cases (e.g. SQL helps every tier).

Example verdicts the engine should produce:
- T4 beginner + D4 Rust → "A distraction right now. The borrow checker will fight you before you have learned to think in code. Come back around T2."
- T1 researcher + D1 Python → "Helps. The field's lingua franca; you are almost certainly already here."
- Any tier + SQL → "Helps. Universal; the cost of not knowing it rises with every tier."

## Per-language card (the data schema)

```
{
  id: "rust",
  name: "Rust",
  function_statement: "Systems programming with memory safety guaranteed at compile time, no garbage collector.",   // what it is FOR, not what it is
  difficulty: { level: "D4", why: "ownership/borrow model is a new mental model, not just new syntax" },
  learn_time: { to_basic_competence_weeks: [8, 16], source: "SO-DEV-SURVEY-2025" },   // a RANGE, with a source
  example: {
    code: "let mut total = 0;\nfor n in [1, 2, 3] { total += n; }\nprintln!(\"{total}\");",
    variation_note: "a closure form: [1,2,3].iter().sum::<i32>()",
    source: "RUST-BOOK"     // adapted from official docs
  },
  pairs_with: ["systems programming", "WebAssembly", "CLI tools", "game engines", "high-assurance code"],
  friction_with: ["rapid prototyping", "data-science notebooks", "throwaway scripts"],
  consequences: ["steep upfront time", "smaller hiring pool than Python/JS", "very long-lived skill", "compiler is strict but catches bugs early"],
  tier_override: null     // null = engine computes verdict from difficulty x user-tier x criteria
}
```

Every soft number (`learn_time`, `difficulty`) carries a `source` id resolving to a real, opened citation. Every `example` is adapted from the language's **official documentation** and cites it. This is the traceable-to-zero rule from Delta Atlas, applied here: no guesswork ships.

## Scope — v1 general-purpose core (~15)

Python, JavaScript, TypeScript, Rust, Go, C, C++, Java, C#, Ruby, Swift, Kotlin, SQL, Bash, HTML/CSS (flagged honestly as markup/style, not general-purpose). Enough to be genuinely useful; small enough that every learn-time and example can be sourced honestly. AI/ML frameworks (PyTorch, JAX, CUDA) are a candidate v2 expansion, not v1.

## Provenance rule (inherited, non-negotiable)

- Learn-time and difficulty: 2 sources, at least one non-government (Stack Overflow Developer Survey, academic studies, language foundations). Shown as ranges, never single confident figures.
- Code examples: adapted from the language's official docs/spec, cited.
- A ship gate: every source URL opened and confirmed before a card goes live. A citation you have not opened is a guess.

## Physics / math grounding (sorted from the Gemini session)

Keep the project traceable to zero by folding only what survives grounding:

- **FOLD (real, citable):** the "intrinsic clock from simulated physics on a fixed grid" is **deterministic fixed-timestep simulation** — an established technique (lockstep simulation, used in RTS games for determinism and replay). Legitimate; grounds cleanly to a real concept.
- **ADJUST (physics correction):** the "ice ramp / frictionless = graceful return" idea is backwards. A frictionless basin has no energy dissipation, so it oscillates forever and never settles. Settling to zero requires dissipation. The honest target is **critical damping**: just enough dissipation to return fast without overshoot — not zero friction, not maximal friction. Fold the instinct ("let the basin's geometry return it gently, do not slam the brakes"); correct the mechanism to critical damping.
- **CUT (overclaim, same class already cut in Sovereign Zero):** "indestructible infrastructure that protects IP from quiet distillation." A deterministic geometric layer does not prevent model distillation (querying a model to copy its behavior); "indestructible" is elimination-language. "Cognitive red-lining" is undefined — define or drop.

## Phased build plan (with model tiering)

- **Phase 0 — Spec sign-off (this doc).** Confirm name, scope, tier ruleset.
- **Phase 1 — Data first (Opus 4.8 for scaffolding).** Author the ~15 language cards as versioned JSON with sourced learn-times and official-docs examples. This is the floor; build nothing on unsourced data.
- **Phase 2 — The verdict engine (deterministic).** The small ruleset that maps (user-tier × difficulty × criteria) → helps/neutral/distraction. Corpus-gated like the Delta Atlas detectors: labeled cases the engine must pass.
- **Phase 3 — The site (shared design system).** One page: tier selector + criteria filters + the card grid, each card showing example, learn-time range, pairs/friction, consequences, and the personalized verdict. Client-side, zero-dependency, gated by the same theme/mobile/typography checks.
- **Phase 4 — Provenance pass.** Open and confirm every source URL before ship.

## Open questions for Jake (next session)

1. Final name.
2. The exact tier ruleset (what makes a Dn language a "distraction" for a Tn user) — I will draft a first table for your cold read.
3. Whether a physics/determinism angle appears as its own explainer (like a Delta Atlas lesson) or stays behind the scenes as the engine's design principle.

## Learn-time is a confounded signal (2026-07-11, Jake's refinement)

"Time to learn from scratch" is NOT a clean property of a language. It is confounded by: (1) the language's intrinsic difficulty, (2) who self-selects to learn it (Rust learners skew already-technical and fast; Python learners include total beginners and the merely curious), (3) dropout and motivation, (4) course scope. This is selection bias — a real, citable statistical concept.

Governing rule: do NOT force learn-time to line up with the difficulty axis, and do NOT present it as a cross-language ranking of hardness. Difficulty (D1-D4) stays the clean, expert-judged, comparable axis. Learn-time is presented as "typical time for the population that actually learns this, via [named course]," with the confound disclosed. Python D1 appearing to take longer than Rust D4 is the two axes correctly disagreeing (one measures the language, one measures the crowd), not an error to erase. This also serves the reader better: a T4 beginner wants "how long for someone like me," not a decontextualized language stat.

## Full-board research findings (2026-07-13, academia + government, all primary-source fetched)

Four sweeps (CS-education research, government consumer protection, government plain-language/digital-divide, W3C/508 accessibility), 25 findings, every citation opened. What the niche view was missing, ranked by suffering addressed:

1. **Verdicts must never read as aptitude sorts.** No "geek gene": of 778 CS course grade distributions over 18 years, only ~5.8% were bimodal (Patitsas et al., ICER 2016 / CACM 2020). Self-efficacy, not raw ability, best predicts whether beginners persist (Lishinski et al., ICER 2016). Rule: every verdict is about time budget and timing, never ability. Line now on the graphic.
2. **The anti-hype stance has an enforcement record behind it.** BloomTech advertised 71-86% placement while internal figures ran ~50% and as low as 30% (CFPB consent order, 2024); FTC put 70 schools on notice over unsourced "in demand"/earnings claims (Oct 2021). Rule: any placement/salary/demand number gets its denominator named or gets cut. ISAs are legally loans (CFPB).
3. **The cards assume English.** Official docs are a compounding barrier for non-native English speakers (Guo, CHI 2018, n=840, 86 countries). Candidate difficulty sub-factor: translated-docs availability. At minimum: disclose the comfortable-English assumption.
4. **Literacy and device constraints stack in T4.** 56% of US adults read below PIAAC Level 3 (NCES 2023); 16% of adults are smartphone-only, 34% under $30k income (Pew). Rule: T4-facing copy targets ~grade 7-9 reading level; page stays lightweight and mobile-first. Plain language + light pages are ONE requirement, not two.
5. **WCAG gaps found and fixed in the graphic (2026-07-13):** row headers td -> th scope="row" (SC 1.3.1/F91); neutral chip token brightened #9fb3a4 -> #a8bcae (>=4.5:1 on both panels); border token brightened #4a6b56 -> #739e82 (>=3:1 non-text, SC 1.4.11). NOTE FOR DELTA ATLAS: theme-gate checks text contrast 4.5:1 but has NO non-text (3:1) class — the live site's #4a6b56 borders run 1.65-2.39:1. Candidate new gate class, Jake's call.

Validated by the research: the "answers only the sub-question" disclosure (CS1 base rate ~28% struggle across all languages/pedagogies — Bennedsen & Caspersen, ACM Inroads 2019; present as base rate, not controlled result); the tier axis itself (federal plain-language guidance rejects one universal reading level — digital.gov); word+color verdict chips (WCAG 1.4.1 compliance, the word is load-bearing).

Engine/spec rules adopted: every "distraction" verdict ships with a concrete next step (a no with an expiration date, never a bare no); anchor questions are task checks ("what does this loop print?"), not prior-experience counts (those re-measure unequal access); never user-scalable=no; test 200% zoom; BLS categories named precisely ("computer programmers" projected -6% vs "software developers" +15%, 2024-34 — never "coding jobs" generically).

Discarded after skepticism: Margolis & Fisher specifics (fetched via a blog summary of a 2003 book about one 1990s program — keep the design lesson, cite the book if used); single-study gender sub-claims (abstract-only, replicate poorly); n=74 momentary-self-efficacy study (too thin to cite); older-adults finding (kept only as a tone check on T4 copy).
