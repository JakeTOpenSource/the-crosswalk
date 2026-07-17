# The Crosswalk — frame v0 (2026-07-13, for Jake's cold read)

Working idea: the name doesn't change, its meaning widens. A crosswalk is not a lesson about traffic. It is the marked, safe place where a person on foot crosses a road built for machines. This site is the marked crossing between the non-coding world and the coding world. It doesn't assume you should cross. That is the first question it asks.

## The thread (what all four questions have in common)

Jake's four questions, in his words:
1. What is the purpose of coding?
2. Do I need to know how to code?
3. Do I have a better chance of success directing an AI ("vibe coding") given my lack of experience?
4. Would it be faster to learn code vs paying an expert vs paying Claude to do it?

These are one question wearing four coats: **who verifies the work?**

- Coding, function-first: making a machine perform an exact, repeatable transformation without you present. Code is frozen decision-making. If your problem is not exact or not repeatable, code may not be your tool.
- Learning to code = becoming your own witness. You can read the artifact and check the claim yourself. Costs weeks-to-months (we have sourced ranges). Compounds.
- Directing an AI = the artifact appears fast, but you cannot read it, so every claim about it is unverified until tested. You must bring external witnesses: tests, gates, corpus cases, deterministic checks. The skill it demands is not syntax. It is specification and verification.
- Paying an expert = renting a witness. You buy accountability with money instead of time. You stay dependent.

There is no verification-free route. That is the honest core the whole site stands on, and it is the same doctrine as Delta Atlas: a claim held against a witness. The two sites are one method pointed at two worlds.

The proof this thread is real: Jake himself. A non-coder shipped a working tool ecosystem by directing AI, and then had to invent the missing verification layer (theme-gate, corpus gates, execution fuse, verify-live) because he could not verify by reading. Delta Atlas IS what route 2 requires to be safe. The person who built the crosswalk is the person who needed it.

## The J-space, named

The industry has a well-funded answer for every route separately: bootcamps sell "learn," agencies sell "hire," AI companies sell "direct." Nobody maps the three-way trade honestly, because everyone selling an answer is selling their route. The J-space is the missing lobby before all three doors: a free, deterministic, source-grounded router with no stake in which door you take. Its first user is Jake, which is not a bias. It is the same reason Delta Atlas works: built by the person who needed it, then given away.

## The decision ladder (site structure = the thread made walkable)

- **Q0 — What is code for?** One screen, function-first, no jargon. Code = exact + repeatable + machine-executed. Includes the honest exit: many problems need a spreadsheet, an existing app, or a checklist, not new code. (The "you may not need a programming language at all" card, promoted to the front door.)
- **Q1 — Does your problem need NEW code?** Deterministic checklist (exact? repeatable? no existing tool? worth automating?). Verdict: no-code route / existing-tool route / new code needed.
- **Q2 — If new code: who writes it?** The three routes, each with sourced costs and its verification story. Not a universal verdict: the user sets hours-per-week, budget, deadline, and how much they need to trust the result; a small deterministic ruleset computes the trade FOR THEIR numbers. All assumptions visible as controls. Zero inference at runtime.
- **Q3 — If route is "learn": which language?** The existing Crosswalk matrix + cards (built, v0.1).

## Essential components (the scalable skeleton)

1. **Versioned data layer.** Everything soft lives in versioned JSON with fetched citations: language cards (exists), route-cost data (sweep running), router rulesets. All inference happens at authoring time and freezes into data. Runtime is lookup + arithmetic. This is what "deterministic zero-inference framework" means operationally, and it is why the site scales: adding content = adding data files that must pass gates, never touching logic.
2. **The router engine.** Same shape as the verdict engine: small ruleset, corpus-gated with labeled cases ("single mom, 5 hrs/wk, $0, needs invoice automation" -> expected route), so no rule change can silently flip a verdict.
3. **Cognitive sandboxes** (multi-modal, function-first, one concept each, no prerequisites). Every sandbox shows the SAME state in at least three registers at once: a manipulable control, a picture that moves, and a plain sentence that rewrites itself. Any education level finds a door in. Candidates, in build order:
   - **The Machine.** Input -> visible rule -> output. Drag inputs through, watch same-in-same-out. Then flip one switch: the rule gets a dice icon. Same input, different outputs. The learner FEELS deterministic vs non-deterministic in 60 seconds. This is the framework's own zero, as a toy.
   - **The Three Doors.** Sliders: hours/week, budget, deadline, trust-needed. Three columns compute live: time-to-working-tool, money, and verification debt for learn / direct / hire, from the sourced data. The learner sees THEIR answer, and sees exactly which slider flips it.
   - **The Witness Game.** You are handed an AI's claim: "this tool works." You cannot read the code. You can only send inputs and read outputs. Somewhere is a seeded bug. Find it with probes. Teaches verification-without-reading, the survival skill of route 2, gamified Gap Check.
4. **Gates, inherited and extended.** theme-gate (+ NEW non-text 3:1 contrast class, the gap found 2026-07-13), mobile/typography gates, corpus gates per engine, provenance ship-gate (every URL opened), verify-live post-deploy.
5. **Reading-level + device discipline.** T4-facing copy at grade 7-9 (plainlanguage.gov); phone-first and light (16% of US adults smartphone-only, 34% under $30k, Pew); no page needs more than a cheap phone on a weak connection.
6. **Provenance layer.** Every number clickable to its source. The confound disclosures stay on the surface (learn-time selection bias; effect-size populations named per the denominator rule from the CFPB/FTC findings).

## Jake's four questions, answered from what we hold (magnitudes pending the evidence sweep)

1. **Purpose of coding:** to make a machine do an exact, repeatable thing without you present. Not identity. Not status. The research killed the aptitude framing: no geek gene (Patitsas, 778 courses), persistence tracks self-efficacy, not talent.
2. **Do you need to know how to code?** You already answered this empirically: no. You shipped a working ecosystem without writing code. What you needed, and demonstrably built, were the three literacies under coding: specification (say the thing exactly), verification (test the claim), decomposition (cut the problem). The tax you pay is real: you cannot verify by reading, so you built gates. Whether someone else "needs to code" = which side of that trade is cheaper for them. That is computable. That is the site.
3. **Better chance vibe coding, given no experience?** Honest state: the evidence is young and cuts both ways (headline effect sizes pending fetch-verification, populations named). What is solid: directing AI moves the required skill from syntax to specification + verification. For a strong systems thinker with no syntax (you), the trade is favorable, and months of your shipped work is the case study. The condition is non-negotiable: without a verification layer, vibe coding is claim-without-witness. This very session is exhibit A: the AI produced three citation errors that only fetch-verification caught.
4. **Faster to learn vs pay vs direct?** Wrong axis. The three routes buy different things: learning buys compounding independence (10-17 sourced weeks by language); hiring buys accountability (dollars, ranges pending); directing buys speed (hours to first artifact) plus a verification debt you must service with tests and gates. "Faster" alone always answers "direct" and is a trap. The site's job is to show all three prices for YOUR constraints and let the trade be seen, not preached.

## Open questions for Jake
1. Does "The Crosswalk" carry the widened meaning, or does the router want its own name?
2. Which sandbox first? (Recommendation: The Machine. It is the framework's own zero, smallest to build, and everything else stands on same-in-same-out.)
3. Is Jake's own story told on the site in first person (a "built by its first user" page), or does it stay implicit in the method?
4. Route-cost data: US-only first, or hold for international ranges?

## Sandbox doctrine, calibrated (2026-07-13, from Jake's function-first parse)

**Every sandbox has two audiences: humans feel it, agents run it.** The same deterministic page is a lesson (coach voice, earned reveals, felt prediction) and a calibration fixture (fixed seed, expected journey, a documented `window.MACHINE`-style API that harnesses drive through the same logic humans use). The headless drivers used to verify these pages ARE the second audience, formalized.

**Positioning, honestly parsed:** the anxious newcomer arrives asking "is my job safe / which door" — never "what is determinism." So sandboxes are supporting exhibits linked from the tools that answer the arriving question (Three Doors, the router), never the front door. Engagement budget for a cold visitor is 30–120 seconds, one visit; calibrate every sandbox to deliver its felt lesson inside that budget (The Machine: one manual feed + one fast-forward tap + one toggle). Teachers/mentors are a real secondary audience — a shown 2-minute demo — and sharing/teaching, not organic discovery, is how explorables actually travel.

**Simplification rule from the parse:** one concept per sandbox also means one MECHANISM per sandbox — The Machine dropped its rule-switcher (a second rule was a side dish; the promise is the meat).

## Build + custody status (2026-07-14)

All FRAME pages BUILT and verified: router (Q0+Q1, `public/Crosswalk-Router.html` — 36/36 combination corpus, two witnesses), The Machine (01), The Three Doors (02), The Witness Game (03), and the language map (`public/Crosswalk-Matrix.html`). Every interactive page carries a documented fixture API (MACHINE / DOORS / WITNESS / ROUTER).

**Chain of custody is now a script, not a memory:** `crosswalk-gate.js` enumerates public/*.html and checks properties — boilerplate (lang/viewport/title/eyebrow/live-region/honesty footer), name custody (no legacy "Code Crosswalk"), token semantics (computed contrast: every text token >=4.5:1 on both panels, borders >=3:1), runtime determinism (no Math.random/Date.now), dual-audience custody (interactive => fixture API), link custody (every Crosswalk href resolves, including inside JS strings), and data custody (cards + route-evidence parse, all SHIP, all findings fetched). 130/130 GREEN. Wired into the execution fuse (absolute-path entry), proven to block a broken state and allow a green one. When The Crosswalk becomes its own git repo, widen the fuse's THIS_REPO regex so its own pushes are gated directly.

## The pinball doctrine (2026-07-14, Jake's metaphor, set as the agent-tier design principle)

The agent-facing tier of this project is an arcade, and every training environment in it is a pinball machine. The parts are named and none pretends to be another:

- **The walls** are containment: gates, fuses, fail-closed checks. They are hard runtime constraints and they are NOT the games. A playfield never substitutes for a wall.
- **The playfield** is the designed environment: bounded domain, deliberate targets, seeded seams, drains built in on purpose. Failure is a feature of the table — the drain teaches where failure is free, before the sky teaches where it is not.
- **The scoreboard** is the ledger: every contact instrumented, every score deterministic, meaningful ON the table (calibration) and never off it (capability claims).
- **The tilt rule** is force-inertness: the table punishes shaking and rewards aiming. Skill on every Crosswalk table is placement and timing, never brute force.
- **The cabinet economics** are non-negotiable: tiny, standardized, free, auditable in one sitting. Arcade cabinets, not mainframes — anyone can put one in their corner and let their agents play.

Each machine trains ONE skill seam (the one-mechanism rule, ported). The machines are coupled nodes in a larger alignment system that lives elsewhere: detection-trained is not aligned, and a table constrains what an agent does, never certifies what it means. First cabinet on the floor: the Witness Suite (spec-vs-implementation verification; metrics: caught, probes-vs-par, discipline).

## The Stable (named by Jake, 2026-07-14)

The agent-facing tier has its name: **the Stable** — an ever-evolving garrison of training
environments. The pun is load-bearing: the stable that keeps agents stable. The pinball
doctrine above is the Stable's building code; the Witness Suite (with its Null Round) is the
first machine on its floor; the Versus Table is the second, specced and awaiting cold read.
Feedback language inside the Stable follows two lanes: structured neutral-informative for
machines (numbers carry the signal; no praise, no drama — narrative that carries reward
becomes a surface to optimize), plainly-named human-readable events for people (every word a
compression of a metric, never a substitute). Findings, not jackpots.
