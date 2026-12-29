---
name: systemic-bug-instinct
description: Use first, before reading, searching or editing code, whenever a defect, wrong value or balance, stale state, edge-case failure, broken workflow, or misleading UI is reported and a fix is requested, even when the request names the one file to patch. Diagnoses the bug as a possibly systemic failure to find the root mechanism, failure class, blast radius across sibling consumers, fix location, and regression guard. Do not use for a one-line typo or syntax fix, for two components that disagree about one concept (use seam-audit), for a dense screen whose value may be a presentation problem (use operator-ui-audit), or for financial records that contradict each other (use accounting-integrity).
---

# Systemic Bug Instinct

## Rule

**The visible bug is a witness, not the crime scene.**

## Workflow

1. Verify the symptom on the current system or trace a causal path that proves it.
2. State the root mechanism as a falsifiable chain, not a vague category. Arithmetic that reconciles is not proof: a correct formula fed a wrong input also reconciles.
3. Before declaring a capability missing, search for it under several names, including routers and orchestrators above the failing code. A capability that exists but is not reached is a different bug from one that was never built. Also check any record the codebase keeps of unused or unwired code, such as a dead-code report or a deprecated-module list: the capability may already exist there, unreached. Before wiring it up, find out why it was left unused. Code retired on purpose stays retired, and code you wire in needs the same proof that it is reached and correct as new code (`reachability-proof`).
4. Name the failure class: what more general mistake allowed this defect?
5. Search sibling consumers of the same mechanism. Classify each affected, protected, or unrelated. A narrow mutation request does not waive this read-only diagnostic audit: scope can limit what you change, but it must not prevent you from checking whether the same mechanism exists elsewhere. When the defect is a wrong figure in writing, a chart or a summary, its siblings are the other copies of it (text, charts, data files, generated summaries, rounded and spelled-out forms) and everything derived from it: totals, shares, ranks, and sentences that were true only at the old value. Recount each one. The correction is not done while any of them is stale.
6. Fix at the shared baseline when possible. If fixing one instance only, explain why the mechanism is not systemic. If authority restricts writes to one surface while the mechanism is broader, report the additional affected surfaces instead of silently treating them as out of scope. If review finds a second instance of a mechanism you already fixed once, the sibling search in step 5 missed it: stop patching instances one at a time, repeat step 5, and fix at the shared baseline. If that baseline is outside the change's scope or authority, report it rather than widening the change.
7. Shift left: add a guardrail that would fail if the mechanism returns, at the earliest point that can catch the whole class: make the bad state impossible, then a static check, then a test. Use a written rule only when no check can judge it. Show the check failing on the old code, and make its message say what to do instead. When a check fully covers a written rule, remove the rule, unless it sets authority. Do the same when a person corrects you or the same mistake appears twice.

## Falsify it

Try to disprove the systemic hypothesis. Search sibling consumers and show why they are clean. If you cannot explain why the defect stops at one surface, the blast radius is still open. Two tripwires mean the diagnosis is not finished: a count that does not match its population, and two paths that should agree but do not.

## Stop conditions

- The proposed fix is based only on the reporter's theory and the mechanism is not verified.
- The blast radius reaches a protected system whose authority is not granted.

A stop is an output, not an excuse. State what evidence or authority would unblock the work.

## Output

ROOT MECHANISM · FAILURE CLASS · BLAST-RADIUS AUDIT · FIX LOCUS · OTHER CONSUMERS CHECKED · REGRESSION/GUARDRAIL.

Keep the report short enough to act on. Preserve hard facts, unknowns, and blockers.
