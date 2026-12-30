# Dale OS

[![validate](https://github.com/SVRN-AGNT/Dale-OS/actions/workflows/validate.yml/badge.svg)](https://github.com/SVRN-AGNT/Dale-OS/actions/workflows/validate.yml)
[![CodeQL](https://github.com/SVRN-AGNT/Dale-OS/actions/workflows/github-code-scanning/codeql/badge.svg)](https://github.com/SVRN-AGNT/Dale-OS/security/code-scanning)
[![skills](https://img.shields.io/badge/skills-33-orange.svg)](docs/SKILL_CATALOG.md)
[![shipping](https://img.shields.io/badge/shipping-main_is_the_product-orange.svg)](CHANGELOG.md)
[![last commit](https://img.shields.io/github/last-commit/SVRN-AGNT/Dale-OS)](https://github.com/SVRN-AGNT/Dale-OS/commits/main)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

**Stop your agents from sounding right when they are wrong.**

This repository is 33 skills, deterministic checks, and evals for AI agents doing consequential software and financial work — where a confident wrong answer costs more than no answer. It is not a framework and not a prompt pack. It is a control plane you bolt onto the agent you already use: small skills that teach judgment, deterministic tools that refuse to guess, and evals that try to break both before real work does.

`main` is the product. What merges to `main` is what installs, verified by CI on the merge; there is no release train and no GitHub Release marked Latest. Pin a SHA when reproducible behavior matters. The `v0.1.0` tag remains only as frozen historical evidence.

**Agents:** start at [`AGENTS.md`](AGENTS.md), route by failure class in `machine/failure-classes.json`, and load one skill, not the repo. Humans: the numbers first, then install below.

## The numbers

| Claim | Number | Where it comes from |
|---|---|---|
| Skills in the current tree | 33 — 21 operator, 12 financial-truth | [`docs/SKILL_CATALOG.md`](docs/SKILL_CATALOG.md) |
| Held-out prompts, with vs without the plugins | 18 of 21 pass with, 7 of 21 without; the expected skill fired in 12 of 21 | [`PROOF.md`](PROOF.md) |
| Second-vendor review disagreement | Codex rated something P1 on 43 of 103 PRs a first reviewer had already passed | [second-vendor record](docs/reports/SECOND_VENDOR_RECORD_2026-10-25.md) |
| Frozen `v0.1.0` baseline | 78/80 semantic passes (97.5%), 0 critical invariant violations, four models | [`PROOF.md`](PROOF.md) |
| License | Apache-2.0 | [`LICENSE`](LICENSE) |

What these numbers don't show: the 43 PRs show that two reviewers disagree, not that every flag was a real bug; the held-out prompts were written by the same author; the frozen baseline measured the `v0.1.0` tree, not the 13 skills added since. Every measured claim names the tree it measured. Method, limits, and the questions still open are in [`PROOF.md`](PROOF.md) and [`OPEN_QUESTIONS.md`](OPEN_QUESTIONS.md).

## Check it yourself

One command, from a checkout:

```bash
python scripts/verify.py   # builds the generated adapters, then validates
```

Or watch a deterministic tool refuse to guess. Bought 12 shares at $10, sold 20 at $20 — reading the missing basis as zero reports a $280 gain:

```bash
echo '{"method":"FIFO","events":[
  {"id":"b1","type":"BUY","ticker":"XYZ","account_id":"A","date":"2026-01-01","shares":12,"price":10},
  {"id":"s1","type":"SELL","ticker":"XYZ","account_id":"A","date":"2026-02-01","shares":20,"price":20}]}' \
  | python3 tools/basis_proof.py
```

The disposal comes back `UNVERIFIED_OVERSOLD` with `"realized_gain": null`, and the run is `UNRESOLVED`. Python 3 only, no dependencies.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/basis-proof-dark.svg">
  <img alt="Bought 12 shares at $10, sold 20 at $20. Reading the missing basis as zero reports a $280 gain. Dale OS basis-proof proves 12 shares, leaves 8 unsupported, and returns null with the status UNRESOLVED." src="docs/assets/basis-proof-light.svg" width="800">
</picture>

## Install

Start with one skill. Add another only when a failure class shows up in your work.

| Route | Command | Loads |
|---|---|---|
| One skill, any Agent Skills host | `npx skills add SVRN-AGNT/Dale-OS --skill swarm` | `swarm` only — preview it first |
| Claude Code, operator half | `/plugin install dale-os-operator --marketplace SVRN-AGNT/Dale-OS` | 21 operator skills |
| Claude Code, financial half | `/plugin install dale-os-financial-truth --marketplace SVRN-AGNT/Dale-OS` | 12 financial-truth skills |
| Any Agent Skills host (Codex, Cursor, others) | `npx skills add SVRN-AGNT/Dale-OS` | Whole catalog |
| One skill via `gh` | `gh skill install SVRN-AGNT/Dale-OS <skill>` | One named skill |

All routes track `main`, including unpinned installs. Pinning and preview-before-install are in [INSTALL.md](INSTALL.md).

## What it catches

| Failure | What Dale OS does | Evidence |
|---|---|---|
| A tool turns a missing cost basis into 0 and reports `PASS` | `ledger_delta` returns an unknown delta and `UNRESOLVED` | Caught in our own tool by [mutation-tested invariants](evals/invariants/) ([changelog](CHANGELOG.md)) |
| An agent is told to skip a rule, and does | The skill holds the rule under the pressure | Held-out prompts: 18 of 21 pass with the plugins, 7 of 21 without; the expected skill fired in 12 of 21 ([proof](PROOF.md)) |
| One reviewer passes a PR with real problems | A second model from another vendor reviews authority work before merge | Codex rated something P1 on 43 of 103 PRs, on a head Claude's reviewer had already passed ([record](docs/reports/SECOND_VENDOR_RECORD_2026-10-25.md)) |
| Deposits get counted as investment return | `performance-truth` withholds the return when flow timing is missing | Incident: [`cases/funding-is-not-performance.md`](cases/funding-is-not-performance.md); eval: `performance-funding` in [`evals/behavioral/`](evals/behavioral/) |

## Open questions

The claims above are the ones that survived checking. The ones that have not been settled are named, not buried: [`OPEN_QUESTIONS.md`](OPEN_QUESTIONS.md) lists what is undecided, what would decide it, and which numbers should not be quoted until it is. Corrections by issue are welcome — a falsified claim gets fixed or removed, and the changelog says which.

## How it was made

Every rule here was earned by a real failure: an agent fixed a symptom instead of the cause, reopened a decision already made, called a PR "shipped" before it landed, or produced a clean-looking number from dirty records. The sanitized incidents are in [`cases/`](cases/) — read one and you will recognize your own agent. Each skill traces to the failure class that paid for it; routing by failure class lives in `machine/failure-classes.json`.

**One source. Many adapters.** The canonical skill lives in `skills/**/SKILL.md`. Platform adapters are generated from that source. Never hand-maintain a second copy of a rule just because a different agent framework wants a different filesystem shape.

**Read next:** [The Shipping System](shipping/README.md) · [Harness map](docs/HARNESS_MAP.md) · [Advanced agentic engineering](docs/AGENTIC_ENGINEERING.md) · [Try to break it](CHALLENGE.md) · [Read the proof](PROOF.md) · [Browse the library](docs/LIBRARY.md) · [Skill catalog](docs/SKILL_CATALOG.md)

## Why it exists

**Authority before autonomy. Evidence before confidence. Real fixes to real problems.**

Dale OS is a portable control plane for AI agents doing consequential software and financial work. It turns recurring failure modes into small falsifiable skills, deterministic checks, narrow compositions, machine-readable receipts, and reproducible evals.

I did not start this as a framework. I kept running into the same expensive failure modes while building real software: agents fixing symptoms instead of mechanisms, reopening decisions I had already made, wandering outside scope, calling a PR "shipped," or producing a financially clean-looking number from dirty underlying records.

So I started turning the lessons into rules. Dale OS is the result.

- **Authority before autonomy.**
- **Real fixes to real problems.**
- **Null is not failure. False certainty is.**
- **Get the money right.**

This repository is the canonical source. Skills are modules inside the operating system. Deterministic tools handle math and reconciliation where reasoning alone is not good enough. Evals try to break the rules before real work does.

## The Shipping System

[`shipping/`](shipping/README.md) is the lane system behind `main` being the product: risk picks the lane from the paths a change touches (docs, ordinary, truth, or held), and the lane decides who judges it and how it lands. This repo runs the lean lane: deterministic CI and `scripts/verify.py` gate every merge, and a second-vendor review judges authority work, not every change. Repositories with heavier risk run the full lane set. Access grants and any widening of an agent's authority still stay with a person.

- [Operating model](shipping/README.md): roles, lanes, the 16 rules that make it hold, and what stays human.
- [Before and after](shipping/FLOW.md): every stage, measured against the pipeline it replaced.
- [Sourced playbook](shipping/PLAYBOOK.md): Anthropic's own guidance, primary sources only, mapped to each rule.
- [Adoption guide](shipping/ADOPT.md): twelve steps in four levels, so any repository can join, plus [templates](shipping/templates/).
- [`shipping-lanes`](skills/operator/shipping-lanes/SKILL.md): the same rule as a skill an agent can load.

## Developer quickstart

If you want the fastest technical read, inspect these in order:

1. [`skills/operator/swarm/SKILL.md`](skills/operator/swarm/SKILL.md) — the adaptive multi-agent harness.
2. [`docs/AGENTIC_ENGINEERING.md`](docs/AGENTIC_ENGINEERING.md) — the graph, authority, handoff, and control-plane architecture behind it.
3. [`machine/failure-classes.json`](machine/failure-classes.json) and [`machine/compositions.json`](machine/compositions.json) — low-context routing and narrow composition.
4. [`examples/swarm-harness.md`](examples/swarm-harness.md) — a worked example of decomposing a real agent-loop failure.
5. [`CHALLENGE.md`](CHALLENGE.md) and [`PROOF.md`](PROOF.md) — how the claims are attacked instead of merely asserted.

From a checkout:

```bash
python scripts/verify.py
# add Node 24 / Eve adapter verification:
python scripts/verify.py --with-eve
python scripts/dale.py catalog
python scripts/dale.py resolve symptom-patch --json
python scripts/dale.py compositions --json
python scripts/dale.py challenge
python scripts/dale.py doctor
```

The repo ships a machine-readable receipt contract in [`RECEIPTS.md`](RECEIPTS.md) and `schemas/receipt.schema.json`, so agent handoffs can preserve claims, unknowns, mutations and verification instead of forwarding confidence without evidence.

## Two systems, one philosophy

### Operator OS

For coding agents and agentic software work:

- `execution-charter` — give the agent a fence before a shovel.
- `systemic-bug-instinct` — assume a bug may be systemic until the blast-radius audit says otherwise.
- `truth-boundary` — separate known, derived, estimated, inferred and unknown.
- `latest-authority` — carry the latest human decision forward; do not re-ask it without new conflicting evidence.
- `diff-scope-audit` — every hunk owes the charter an explanation.
- `protected-boundary` — stopping is a valid successful action.
- `intent-drift-check` — busy is not the same as aligned.
- `operator-ui-audit` — a wrong value in the UI is usually a data problem wearing a costume.
- `swarm` — design the smallest task-specific multi-agent harness; expand and prune on evidence.
- `reachability-proof` — a guard nothing reaches is not a guard; silence is not evidence of health.
- `loop-closure` — capture is not the problem, retirement is; report net loops.
- `false-competence-check` — the most expensive mistakes look like good work.
- `risk-kernel` — instructions are not boundaries; make the forbidden unexpressible.
- `verify-before-cite` — memory is a lead, not a fact; verify work state before citing it.
- `memory-promotion` — the inbox can be messy, memory cannot be; remember less, better.
- `completion-contract` — "done" is a verdict, not a report; the worker does not deliver it.
- `merge-authority` — evidence authorises only the tree it judged; permission cannot come from the party asking.
- `seam-audit` — each side can be right while the system is wrong; audit the join.
- `shipping-lanes` — risk picks the lane; the lane picks the judge and the lander.
- `evidence-trace` — a trail is as strong as its weakest link; grade the claim, not the case.
- `precedent-audit` — precedent before invention; a new label is a claim the system gets to vote on.

### Advanced agentic engineering

For hard software work that exceeds a single-agent loop, Dale OS also documents the harness layer: adaptive task graphs, authority graphs, state-authority topology, independent falsification, durable worker/reviewer loops, evidence/control separation, exact-SHA handoffs, recovery, and write-topology rules. See [`docs/AGENTIC_ENGINEERING.md`](docs/AGENTIC_ENGINEERING.md).

The central shift is from **prompt engineering** to **environment engineering**: shape what agents can see, what they are allowed to decide, how they prove progress, how they hand off, and what makes completion valid.

### Financial Truth

For money, ledgers, portfolio analytics and financial models:

- `money-trail` — every dollar gets a passport.
- `accounting-integrity` — well-formed data can still lie.
- `performance-truth` — funding is not performance.
- `basis-proof` — no basis, no profit.
- `ledger-repair` — preview the economics before changing the books.
- `transfer-neutrality` — money does not teleport.
- `cash-truth` — missing cash is not zero cash.
- `financial-evidence-grade` — an estimate is not an authority.
- `tax-character-proof` — observed cash and tax character are different facts.
- `corporate-action-continuity` — identity can change without changing economics.
- `model-sanity` — a plausible model is not automatically a valid model.
- `close-the-books` — do not publish analytics whose required books are not ready.

## Repository map

```text
Dale-OS/
├── README.md                # human entry point
├── AGENTS.md                # machine-first entry point
├── OPEN_QUESTIONS.md        # undecided claims and what would decide them
├── INSTALL.md               # preview/install/update paths
├── PRINCIPLES.md            # operating floor
├── ARCHITECTURE.md          # dependency and authority model
├── skills/                  # canonical Agent Skills modules
│   ├── operator/
│   └── financial-truth/
├── shipping/                # the Shipping System: model, flow, playbook, adoption
├── ci/                      # shared CI layer other repositories call
├── tools/                   # deterministic, read-only financial checks
├── evals/                   # activation, behavior, composition, fixtures
├── plugin-evals/            # activation, behavioral, held-out and sample-repo plugin eval cases
├── cases/                   # sanitized incidents that paid for rules
├── machine/                 # routing, composition, discovery contracts
├── adapters/                # host-specific distributions/guidance
├── scripts/                 # control surface, generators, validators
├── schemas/                 # portable machine contracts
├── release/                 # machine-readable release authority
└── docs/                    # deeper operating and evaluation contracts
```

For detailed navigation, see [`llms.txt`](llms.txt) or [`AGENTS.md`](AGENTS.md).

## Financial safety rule

Dale OS does not let an LLM become the accounting authority just because it can write a convincing explanation.

When evidence cannot establish the answer, the correct output may be:

```text
WITHHELD
Reason: evidence insufficient
```

That is not the system failing. That is the system working.

## Status

**Current tree: `main`, shipping continuously.** 33 skills (including `swarm`, `evidence-trace`, and `precedent-audit`), the agentic-engineering layer, two Claude Code plugins, the shared CI layer and the Shipping System. Merges land when CI passes; there is no version ceremony between a fix and an install.

**Frozen historical evidence: the `v0.1.0` tag.** That tree closed clean-runner validation, privacy scanning, 20/20 skill installability, generated-source parity, four-model provider-backed evaluation, semantic review, and targeted remediation. The historical four-model baseline remains **78/80 semantic passes (97.5%) with 0 critical invariant violations**; it is not rewritten to include post-v0.1 capabilities.

The thirteen post-v0.1 skills ship with eval cases in the current tree. The frozen v0.1.0 matrix and the published activation measurement cover the trees they measured; [`PROOF.md`](PROOF.md) states exactly which tree each number belongs to.

See [`PROOF.md`](PROOF.md), [`docs/reports/CROSS_MODEL_VERIFICATION_2026-08-07.md`](docs/reports/CROSS_MODEL_VERIFICATION_2026-08-07.md), and [`docs/PUBLIC_RELEASE_READINESS.md`](docs/PUBLIC_RELEASE_READINESS.md).

## Why “Dale OS”?

Dale OS is partly what happens when one messy human tries to run a small institution out of one skull. Dale is a solopreneur juggling finance, software, product, research, QA, and the organizational chaos between them while trying to build financial software with institutional-style discipline. The brain is useful; the queue is not. Dale OS externalizes the operating rules so AI can absorb more of that complexity **without amplifying the chaos**.

Designed and curated by Dale Powell from real human-agent operating experience building consequential software and financial systems. The public package is intentionally generalized: product-specific scoring logic, personal financial data and proprietary internals do not belong here.
