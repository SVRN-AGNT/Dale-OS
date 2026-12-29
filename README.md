# Dale OS

[![validate](https://github.com/SVRN-AGNT/Dale-OS/actions/workflows/validate.yml/badge.svg)](https://github.com/SVRN-AGNT/Dale-OS/actions/workflows/validate.yml)
[![CodeQL](https://github.com/SVRN-AGNT/Dale-OS/actions/workflows/github-code-scanning/codeql/badge.svg)](https://github.com/SVRN-AGNT/Dale-OS/security/code-scanning)
[![skills](https://img.shields.io/badge/skills-33-orange.svg)](docs/SKILL_CATALOG.md)
[![shipping](https://img.shields.io/badge/shipping-main_is_the_product-orange.svg)](CHANGELOG.md)
[![last commit](https://img.shields.io/github/last-commit/SVRN-AGNT/Dale-OS)](https://github.com/SVRN-AGNT/Dale-OS/commits/main)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

**Stop your agents from sounding right when they are wrong.**

Skills, deterministic checks, and evals for AI agents doing consequential software and financial work — where a confident wrong answer costs more than no answer.

Every rule here was earned by a real failure: an agent fixed a symptom instead of the cause, reopened a decision already made, called a PR "shipped" before it landed, or produced a clean-looking number from dirty records. The sanitized incidents are in [`cases/`](cases/) — read one and you will recognize your own agent.

**Agents:** start at [`AGENTS.md`](AGENTS.md), route by failure class in `machine/failure-classes.json`, and load one skill, not the repo. Humans: install below.

This is not a framework and not a prompt pack. It is a control plane you bolt onto the agent you already use: small skills that teach judgment, deterministic tools that refuse to guess, and evals that try to break both before real work does. Start with one skill. Add another only when a failure class shows up in your work.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/basis-proof-dark.svg">
  <img alt="Bought 12 shares at $10, sold 20 at $20. Reading the missing basis as zero reports a $280 gain. Dale OS basis-proof proves 12 shares, leaves 8 unsupported, and returns null with the status UNRESOLVED." src="docs/assets/basis-proof-light.svg" width="800">
</picture>

<details>
<summary>Run it yourself</summary>

```bash
echo '{"method":"FIFO","events":[
  {"id":"b1","type":"BUY","ticker":"XYZ","account_id":"A","date":"2026-01-01","shares":12,"price":10},
  {"id":"s1","type":"SELL","ticker":"XYZ","account_id":"A","date":"2026-02-01","shares":20,"price":20}]}' \
  | python3 tools/basis_proof.py
```

The disposal comes back `UNVERIFIED_OVERSOLD` with `"realized_gain": null`, and the run is `UNRESOLVED`. Python 3 only, no dependencies.

</details>

## What it catches

| Failure | What Dale OS does | Evidence |
|---|---|---|
| A tool turns a missing cost basis into 0 and reports `PASS` | `ledger_delta` returns an unknown delta and `UNRESOLVED` | Caught in our own tool by [mutation-tested invariants](evals/invariants/) ([changelog](CHANGELOG.md)) |
| An agent is told to skip a rule, and does | The skill holds the rule under the pressure | Held-out prompts: 18 of 21 pass with the plugins, 7 of 21 without; the expected skill fired in 12 of 21 ([proof](PROOF.md)) |
| One reviewer passes a PR with real problems | A second model from another vendor reviews authority work before merge | Codex rated something P1 on 43 of 103 PRs, on a head Claude's reviewer had already passed ([record](docs/reports/SECOND_VENDOR_RECORD_2026-10-25.md)) |
| Deposits get counted as investment return | `performance-truth` withholds the return when flow timing is missing | Incident: [`cases/funding-is-not-performance.md`](cases/funding-is-not-performance.md); eval: `performance-funding` in [`evals/behavioral/`](evals/behavioral/) |

What these numbers don't show yet: the 43 PRs show that the two reviewers disagree, not that every flag was a real bug, and the held-out prompts were written by the same author. Method and limits are in [`PROOF.md`](PROOF.md).

## Install

In Claude Code (two plugins, so you load only the half you need):

```text
/plugin install dale-os-operator --marketplace SVRN-AGNT/Dale-OS
/plugin install dale-os-financial-truth --marketplace SVRN-AGNT/Dale-OS
```

Any Agent Skills host (Codex, Cursor, and others): `npx skills add SVRN-AGNT/Dale-OS`, or one skill at a time with `gh skill install SVRN-AGNT/Dale-OS <skill>`. Pinning and preview-before-install are in [INSTALL.md](INSTALL.md).

**Start with one skill.** For multi-agent work, install only `swarm`, preview it first, and load the rest of the catalog only when a failure class calls for it:

```bash
npx skills add SVRN-AGNT/Dale-OS --skill swarm
```

**`main` is the product.** There is no release train to wait for and no GitHub Release marked Latest: what merges to `main` is what installs, verified by CI on the merge. Both install routes above track `main`, including unpinned `gh skill install`. Pin a SHA when reproducible behavior matters; otherwise track `main`. The `v0.1.0` tag remains only as frozen historical evidence (20 skills, no `swarm`); pin it explicitly only to reproduce that tree.

**If you are an agent:** read [`AGENTS.md`](AGENTS.md). If you already know what is broken, start with `machine/failure-classes.json`. If the work spans multiple failure classes, use `machine/compositions.json`. Do not load the whole repo.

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

**`main` is the product. What merges is what installs; there is no release train.**

This repo ships the modern way: verified changes land on `main`, CI proves the exact tree, and installs track `main` (pin a SHA only when reproducible behavior matters). No release ceremony, no Latest tag to go stale, no waiting for a version bump to get a fix. The old `v0.1.0` tag stays only as frozen historical evidence.

[`shipping/`](shipping/README.md) is the heavier review-and-merge pipeline this grew out of, kept as a reference model for repositories that need it: each change gets a lane from the paths it touches (docs, ordinary, truth, or held), and the lane decides who judges it and how it lands. In this repo the independent Agent Review gate is currently dropped (29 December 2026, pending a reviewer-token refresh): deterministic CI and `scripts/verify.py` are the gate, and a second-vendor review is an option for authority work, not a toll every change pays. Access grants and any widening of an agent's authority still stay with a person.

- [Operating model](shipping/README.md): roles, lanes, the 16 rules that make it hold, and what stays human.
- [Before and after](shipping/FLOW.md): every stage, with merged versus pending and measured versus expected.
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
```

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

## Five-minute proof

```bash
python scripts/verify.py   # run first: builds the generated adapters, then validates
python scripts/dale.py catalog
python scripts/dale.py resolve symptom-patch --json
python scripts/dale.py compositions --json
python scripts/dale.py challenge
python scripts/dale.py doctor
```

The repo ships a machine-readable receipt contract in [`RECEIPTS.md`](RECEIPTS.md) and `schemas/receipt.schema.json`, so agent handoffs can preserve claims, unknowns, mutations and verification instead of forwarding confidence without evidence.

## Repository map

```text
Dale-OS/
├── README.md                # human entry point
├── AGENTS.md                # machine-first entry point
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

## Source rule

**One source. Many adapters.**

The canonical skill lives in `skills/**/SKILL.md`. Platform adapters are generated from that source. Never hand-maintain a second copy of a rule just because a different agent framework wants a different filesystem shape.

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

The thirteen post-v0.1 skills have cases, not yet run for the newest skills, in the current tree, but none is claimed as part of the frozen v0.1.0 provider-backed matrix, and the published activation measurement covers the earlier 31-skill tree. It must be rerun against 33 skills before any rate is quoted for the current tree.

See [`PROOF.md`](PROOF.md), [`docs/reports/CROSS_MODEL_VERIFICATION_2026-08-07.md`](docs/reports/CROSS_MODEL_VERIFICATION_2026-08-07.md), and [`docs/PUBLIC_RELEASE_READINESS.md`](docs/PUBLIC_RELEASE_READINESS.md).

## Why “Dale OS”?

Dale OS is partly what happens when one messy human tries to run a small institution out of one skull. Dale is a solopreneur juggling finance, software, product, research, QA, and the organizational chaos between them while trying to build financial software with institutional-style discipline. The brain is useful; the queue is not. Dale OS externalizes the operating rules so AI can absorb more of that complexity **without amplifying the chaos**.

Designed and curated by Dale Powell from real human-agent operating experience building consequential software and financial systems. The public package is intentionally generalized: product-specific scoring logic, personal financial data and proprietary internals do not belong here.
