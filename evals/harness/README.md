# Empirical harness contract experiments

These are synthetic, domain-neutral regression cases for the existing SWARM,
truth-boundary, risk-kernel, reachability-proof, completion-contract,
merge-authority and money-trail patterns. No private project evidence, account
data, credentials or competition strategy is part of this corpus.

Run `node evals/harness/contract.test.mjs`. The functions in contract.mjs are
offline experimental evaluators, not operational skills or action gates.
They cannot grant permission, fetch or authenticate receipts, hash artifacts,
inspect model context, prove a theorem or establish real-world correctness.

| Failure class | Experiment | What it does not establish |
|---|---|---|
| Anchored review | Bind claim/scope/payload/dependencies, separate receipt identities, ordered lock and reveal | Actual blindness or trusted transport |
| Moving rulebook | Compare complete dependency set against current subject | Authenticity or freshness of input |
| Silent worker | Exact event/actor/revision receipt; overdue, ambiguous, blocked and abstained states | Correctness of artifact or completeness of inventory |
| Shared confident error | Prospective predictions, agreement, shared errors, settled accuracy and Brier score | Calibration on an unbiased population |
| Misleading metric | Reconcile explicit earned, penalty, repricing, correction, reversal and unknown events | Economic meaning or source authenticity |
| Wasted reasoning | Wait on missing prerequisites, prune refuted premises, flag duplicate propositions | Semantic equivalence or actual authorization |

## Trust boundary

All input records and observations remain untrusted until the consumer
retrieves them from its own authoritative systems. The evaluator checks
consistency, not authority. A caller must compute digests from actual bytes,
derive actor/channel identity from the host, independently verify the real
pre-reveal commitment against a cryptographic opening with a secret random
salt, verify the timestamps, and assess the model's actual context exposure.
An editable flag saying a review was blind is insufficient. Distinct vendors
can share the same mistaken premise; distinct actor IDs alone do not prove
non-impersonability. Corrected propositions require a fresh subject.
Inconclusive results withhold consequential use but are not refutations.

A consistent result is never permission to merge, submit, spend, deploy,
publish or mutate data. The established action gate remains separate, uses
protected rules, and must be tested through its real entrypoint. A receipt
is a claim of handling, not proof the required postconditions hold. The
independent completion judge still checks artifacts and obligations.
Invocation counts and an empty observed inventory are not evidence of health.
Recovery scans must deduplicate event/revision and acquire ownership
atomically; they must not create a competing writer.

## Empirical promotion

Preregister the task cohort, outcome vocabulary, false-positive/false-negative
criteria, cost/time budget and what would change the decision. Lock predictions
before independent adjudication. Keep unresolved and abstained outcomes
separate; retain blocked candidates without inventing counterfactual outcomes.
Agreement is not accuracy. A passing synthetic regression catches only the
named case. For compensation changes use [Harness Retest](../../docs/HARNESS_RETEST.md):
hold evidence and grading rules fixed across arms, keep safety boundaries in
place, and measure correctness and cost. A new rule needs a verified mechanism,
narrow regression, legitimate-work counterexamples, independent review and
a demonstrated consumer.

## Reading the experiments

- Both verdicts and receipts carry a role, either `producer` or `reviewer`.
  Array order is immaterial. The producer locks by the seal time and the
  reviewer locks strictly after sealing and before reveal.
- Liveness requires a valid event inventory. Receipt issues identify the
  zero-based input index and reason. A malformed receipt tied to a known
  event leaves that event unresolved. Wrong actors, revisions and timestamps
  outside the window cannot satisfy an event. Inspect issues even when
  unresolved is zero. A blocked or abstained reply resolves the question
  of whether a worker answered, while leaving the work incomplete.
- Probability means P(outcome is true). A value at or above 0.5 maps to true.
  Abstentions have null decision and probability. Pending and settled
  agreements have separate counts. Only settled non-abstentions contribute
  to accuracy and Brier score.
- Earned amounts are nonnegative and penalties nonpositive. Correct invalid
  classifications at the source before reversing an unknown event. Reversals
  reference a prior classified, unreversed original and offset it exactly.
- Deduplication compares a proposition and sorted prerequisites only among
  eligible candidates. Waiting, pruned and parked entries retain their reason
  and cannot suppress a later relevant candidate. Repeated inactive entries
  are outside this experiment.

The test command above reports the current assertion count. Repository
checks and independent review apply to the specific revision they covered.
No production permissions or receipt/v1 schema changes are included.
