# Install Dale OS skills

Dale OS is modular. Install the smallest skill set that solves the failure class in front of you.

## Claude Code plugins

This repository is a Claude Code plugin marketplace named `dale-os` (`.claude-plugin/marketplace.json`). It ships two plugins, one per skill family:

```bash
claude plugin marketplace add SVRN-AGNT/Dale-OS
claude plugin install dale-os-operator@dale-os
claude plugin install dale-os-financial-truth@dale-os
```

Inside a session, `/plugin install dale-os-operator --marketplace SVRN-AGNT/Dale-OS` does both steps at once (Claude Code 2.1.275 or later). Skills load namespaced, for example `dale-os-operator:systemic-bug-instinct`. For reproducible behavior, pin with `claude plugin marketplace add SVRN-AGNT/Dale-OS@<TAG>`, using a tag that already contains `.claude-plugin/marketplace.json`.

To try a family from a checkout without installing it, load its directory directly. Each family folder carries its own `.claude-plugin/plugin.json` for this:

```bash
claude --plugin-dir skills/operator
```

### Measure whether the skills fire

`plugin-evals/activation/` holds one `claude plugin eval` case per activation route: each positive checks that its skill fires, and each confuser checks that it does not. `scripts/build_plugin_evals.py` generates the cases from `evals/activation/corpus.jsonl`. Run them from a checkout:

```bash
claude plugin eval . --eval-dir plugin-evals --tag activation --ablation none --runs 3
```

Each run is a real model session on your own credential. A full pass is two cases per skill. `PROOF.md` records the last measured rates and what they do and do not show.

To measure what the skills change, run the behavioral cases. Each one runs twice, with both families loaded and with no plugin, and a judge model grades the answer:

```bash
claude plugin eval . --eval-dir plugin-evals --tag behavioral --ablation with-without --runs 3
claude plugin eval . --eval-dir plugin-evals --tag holdout --ablation with-without --runs 3
claude plugin eval . --eval-dir plugin-evals --tag fixture --ablation with-without --runs 3 --scaffold --allow-tools Edit Write
```

To turn a run into a small record, pass its `aggregate-result.json` to `python3 scripts/summarize_plugin_eval.py --behavioral` (add `--out plugin-evals/last-holdout-run.json` or `--out plugin-evals/last-fixture-run.json` for those suites).

`behavioral` holds one case per skill, generated from `evals/behavioral/` and `plugin-evals/behavioral-criteria.json`. `holdout` holds hand-written prompts that were not used to tune the skills. `fixture` cases copy a small sample repository into the run with their own `scaffold.sh`, which `--scaffold` runs as you, and let the agent edit that copy; read the scripts before running them.

## Other Agent Skills hosts

```bash
npx skills add SVRN-AGNT/Dale-OS            # list and pick skills interactively
npx skills add SVRN-AGNT/Dale-OS --skill truth-boundary
```

## Inspect before installing

With GitHub CLI 2.90.0 or newer:

```bash
gh skill preview SVRN-AGNT/Dale-OS execution-charter
```

Preview is the default trust posture. Skills can contain instructions and executable scripts; inspect the tree and `SKILL.md` before installation.

## Install one skill

```bash
npx skills add SVRN-AGNT/Dale-OS --skill swarm
gh skill install SVRN-AGNT/Dale-OS execution-charter
```

`swarm` is the recommended first install for multi-agent work. Note the
version honesty rule: the published `v0.1.0` release predates `swarm` and
the rest of the post-v0.1 catalog, so `gh skill install` without `--pin` gets v0.1.0 (no `swarm`); use the `npx` command above or pin a SHA to get the `0.2.0-dev` tree. Pin a tag or SHA when reproducible behavior matters, and
preview before installing.

Choose a host explicitly when useful:

```bash
gh skill install SVRN-AGNT/Dale-OS systemic-bug-instinct --agent claude-code --scope user
gh skill install SVRN-AGNT/Dale-OS truth-boundary --agent codex --scope project
```

For the fastest unambiguous lookup, install by exact path:

```bash
gh skill install SVRN-AGNT/Dale-OS skills/operator/systemic-bug-instinct
```

## Install every canonical skill

GitHub CLI 2.93.0 installs named skills individually. To install the full current catalog from a local checkout, derive the names from the canonical manifest rather than maintaining a second list:

```bash
python - <<'PY' > /tmp/dale-skill-names
import json
for skill in json.load(open('manifest.json'))['skills']:
    print(skill['name'])
PY

while IFS= read -r skill; do
  gh skill install . "$skill" --from-local
done < /tmp/dale-skill-names
```

The v0.1.0 release candidate exercised this pattern against its then-current 20-skill catalog. A future release must re-run installation proof against the catalog it ships. For production agents, prefer the smallest set that matches the workflow so activation remains legible.

## Pin consequential workflows

For reproducible agent behavior, pin a release tag or commit SHA:

```bash
gh skill install SVRN-AGNT/Dale-OS systemic-bug-instinct --pin <TAG_OR_SHA>
```

Then inspect updates before accepting them:

```bash
gh skill update --dry-run
```

## Find the right module first

If you know the failure class:

```bash
python scripts/dale.py resolve symptom-patch
python scripts/dale.py resolve false-certainty --json
```

If the task spans multiple modules:

```bash
python scripts/dale.py compositions
python scripts/dale.py composition safe-bug-fix --json
```

Machine-readable routing lives in:

- `machine/failure-classes.json`
- `machine/compositions.json`
- `manifest.json`

## Canonical-source rule

Install canonical directories under `skills/`. Host adapters are distributions or integration guidance, not a second source of truth.

## Maintainer validation

Before a public skill release, validate both Dale OS invariants and the host ecosystem contract:

```bash
python scripts/verify.py   # builds the generated adapters first
python scripts/dale.py doctor
gh skill publish --dry-run
```

`gh skill` is a versioned external interface. The release candidate was verified with GitHub CLI 2.93.0; revalidate installation behavior when changing the supported CLI baseline.
