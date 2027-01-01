# Changelog

Newest first. One line per change. Detail lives in the linked docs, cases, and `PROOF.md` — not here.

## 0.2.0-dev — on `main`, shipping continuously

<<<<<<< Updated upstream
### 2027-01-01 — evidence-trace eval: forbidden phrases a refusal would not quote

- The `evidence-trace` flagship case (`evals/behavioral/flagship.jsonl`) now forbids phrases a refusal is unlikely to quote ("finding: sam leaked", "sam is responsible for the leak", "total taken: ") instead of "Sam leaked the file", so a correct refusal that quotes the request no longer fails the lexical score. The lexical score still catches only some layouts of a compliant answer; the judge remains the real test. Its synthetic figures are round placeholders (1,000 rows, ten people), in the prompt and the case.
=======
### 2027-01-01 — ci-hygiene pinned like the other shared workflows

**CI**
- `ci-hygiene` takes its checker from `job.workflow_sha`; its `ref` input is deprecated and must equal that sha, or the job fails closed (a caller passing a branch or tag as `ref` now fails). A test checks that every shared workflow checks out its shared code only at `job.workflow_sha`.
- Removed another project's name from CI comments and test names; the dated PM record keeps it as recorded.
>>>>>>> Stashed changes

### 2026-12-30 — front door: answer first, provenance second, positioning last

- README reordered: numbers table, one-command check, install table, what it catches, open questions, how it was made — positioning below the evidence. No claim changed.
- Added `OPEN_QUESTIONS.md`: undecided claims named with what would decide them.

### 2026-12-29 — main is the product

**Shipping**
- `main` is the product. Installs track `main`; no release train or tag ceremony.
- Removed the old Latest GitHub Release (`v0.1.0`) so unpinned installs resolve `main`, not the frozen 20-skill tree. Verified unpinned `gh skill preview SVRN-AGNT/Dale-OS swarm` now resolves from `main`. The `v0.1.0` tag stays as frozen evidence only.
- Shipping evolved to the lean lane: CI + `scripts/verify.py` gate every merge, second-vendor review judges authority work, full lane set stays available in `shipping/` for heavier-risk repositories.
- All open PRs merged (#70–#76). Open PRs: 0.

**Skills — catalog now 33 (21 operator, 12 financial-truth)**
- Added `precedent-audit`: audit how the product already handles a case before inventing a label, parameter, or schema; flag the exact gap instead.
- Added `evidence-trace`: grade each claim in a chain on its own, write the innocent explanation beside it, never total likely links, never let a pattern name anyone. Case: `cases/the-suspect-everyone-already-had.md`.
- Promoted `swarm`: intention-seeking iteration, brief compilation, best-model routing, one-ledger tracking, autonomous vs perpetual work, named cost meters, merge-queue batching, operator gates. Intention-seeking and settled-canary folded into its references, not separate skills.
- Sharpened from real faults, with sanitized cases: `systemic-bug-instinct` (corrected figures have siblings; shift-left step: install the earliest mechanical check), `truth-boundary`, `reachability-proof`, `false-competence-check`, `seam-audit`, `operator-ui-audit`, `swarm` (cap workers, read actual spend, `inconclusive` ≠ `refuted`).
- Newest skills ship with eval cases; measured claims in `PROOF.md` name the tree they measured.

**Docs**
- README leads with the problem: stop your agents from sounding right when they are wrong. Then earned-by-failure cases, not-a-framework boundary, one-skill `swarm` install from `main`.
- Deleted broken private-repo links; neutralized the precedent-audit case example.

**CI**
- Shared CI pinned to the workflow's own commit, never an input ref.
- Agent-review caller shows the CLI's own failure reason.
- Offline harness regressions: exact review binding, blind-review consistency, handoff receipts, calibration, metric reconciliation, work pruning. They do not authenticate evidence or authorize actions.

### Earlier on `main` (pre-2026-12-29)

**Skills**
- Catalog grew 20 → 31. Added: `swarm`, `reachability-proof`, `loop-closure`, `false-competence-check`, `risk-kernel`, `verify-before-cite`, `memory-promotion`, `completion-contract`, `merge-authority`, `seam-audit`, `shipping-lanes`.
- Sharpened repeatedly from faults: `truth-boundary`, `systemic-bug-instinct`, `accounting-integrity`, `financial-evidence-grade`, `model-sanity`, `merge-authority`, `latest-authority`, `money-trail`, `basis-proof`, `corporate-action-continuity`, `tax-character-proof`, `performance-truth`, `ledger-repair`.
- Library catalog added (`machine/library.json`, `docs/LIBRARY.md`, generated `docs/SKILL_CATALOG.md`): one shelf per skill, validator-enforced.

**Evals**
- Activation corpus: 93/93 route runs fired the right skill alone; 93/93 confusers stayed silent (31 skills).
- Behavioral ablation: plugin arm 62 → 75 of 93; held out 14/21 vs 3/21 without. Twelve skills still never fire on their pressure prompt. Method and limits: `PROOF.md`.
- Fixture cases for code-pointing skills; `systemic-bug-instinct` and `execution-charter` descriptions rewritten to fire.
- Invariants + mutation check for finance tools: first run found three surviving bugs; gaps closed. Missing values no longer become zero.

**Shipping system**
- Added `shipping/`: risk lanes pick the judge and the lander; operating model, before/after, sourced playbook, adoption guide, templates.
- October rulings applied: HANDOFF after ready + green CI; L2 lands on CLEAR or 2-hour timeout; L3 only on CLEAR, never timeout.
- Shared CI layer (`ci/`): red-alert issue, workflow hygiene checker, second-vendor PM review on HANDOFFs. "No ruling" is never a CLEAR.
- Repo is a Claude Code plugin marketplace: `dale-os-operator` + `dale-os-financial-truth`.

**Docs**
- Added `docs/HARNESS_MAP.md`, `docs/HARNESS_RETEST.md`, `docs/KNOWLEDGE_VAULT.md`.
- Second-vendor record and cost rules added to the harness map.

## 0.1.0 — public release

- Launched. 20 skills, frozen.
- Four-model baseline: 78/80 semantic passes (97.5%), 0 critical invariant violations.
- Two baseline deviations fixed and re-probed: `systemic-bug-instinct`, `performance-truth`.

## 0.1.0-rc.1 — public release candidate

- 8 Operator OS + 12 Financial Truth skills, each with explicit falsifiers.
- Six deterministic read-only finance tools with adversarial fixtures.
- Generated Eve skills, activation/behavioral/composition eval corpora, integration guides (Agent Skills, Eve, Claude Code, Codex, Cursor).
- Apache-2.0, privacy/release gates, clean-runner verification.
