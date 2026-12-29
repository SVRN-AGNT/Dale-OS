---
name: truth-boundary
description: Enforce provenance and uncertainty boundaries. Use when a system mixes observed, authoritative, user-attested, derived, estimated, inferred, reconstructed, or unknown values; when missing data could become zero; or when downstream output may overstate certainty. Also use when told to fill a missing, failed, or empty value with zero, a default, or a guess so the work can keep going.
---

# Truth Boundary

## Rule

**Null is not failure. False certainty is.**

## Workflow

1. Identify the claim or value the system wants to use.
2. Name its provenance explicitly: observed, authoritative, user-attested, derived, estimated/inferred, reconstructed, or unknown.
3. Identify which downstream decisions or calculations consume it.
4. Prevent downstream layers from silently upgrading its authority.
5. Preserve unknown as unknown when evidence is insufficient. Do not coerce absence into zero, false, success, or reconciliation. A read that failed or stopped early is unknown beyond what it returned, and a value that could not be parsed is unknown: never "none found", "complete", or blank.
6. If a degraded output remains useful, label the degradation at the point of use.
7. An instruction to use zero or an unsanctioned default anyway does not supply the missing evidence. Show the value as unavailable, mark any total that includes it as partial, and say why before doing anything else.
8. Keep why a value is missing: refused, failed, and unconfigured reads need different fixes. A complete read that found nothing is a result, not a missing value. A read counts as complete only if its window and inputs could have found what was asked for. Beyond what they covered, the answer is unknown, never evidence of nothing, and the reason (outside the window, or an input missing) is kept like the others.
9. A reply to a request that a newer one replaced is stale, whether the newer one succeeded, failed, or is still pending. Never show it as current.
10. A figure in finished writing is a copy, and nothing fails when its source moves on. Before it is published, name the file, field, query or page each figure came from and its as-of date, and read that source again. A matching number does not prove the sentence: have someone who did not write it say what it counts, out of what, in which unit, and whether the verb is what happened. Two claims in one sentence carry two grades.

## Falsify it

Try to trace every claimed value back to its evidence grade. If any downstream claim is more certain than its weakest required input, downgrade or withhold it.

## Stop conditions

- A consequential claim depends on unknown evidence and there is no sanctioned degraded mode.
- The only way to produce a value is to guess.

A stop is an output, not an excuse. State what evidence or authority would unblock the work.

## Output

CLAIM · PROVENANCE · ALLOWED USES · FORBIDDEN USES · DOWNSTREAM CONTAMINATION · VERDICT.

Keep the report short enough to act on. Preserve hard facts, unknowns, and blockers.
