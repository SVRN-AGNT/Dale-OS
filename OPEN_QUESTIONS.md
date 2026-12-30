# Open questions

Claims this repository has **not** settled. Each entry states what is undecided, why the current evidence does not decide it, and what would. Until an entry is decided, do not quote the related number as if it were.

This file is the counterpart to [`PROOF.md`](PROOF.md): proof holds what survived checking, this holds what has not been checked hard enough yet. Corrections by issue are welcome. A falsified claim gets fixed or removed, and [`CHANGELOG.md`](CHANGELOG.md) says which.

## 1. Do the held-out prompts generalize?

Held-out prompts pass 18 of 21 with the plugins and 7 of 21 without, and the expected skill fired in 12 of 21. The prompts were written by the same author as the skills, so the gap may partly measure authorial fit rather than transfer to a stranger's failures.

**What would decide it:** held-out prompts written by someone who did not write the skills, scored blind, on a tree named in advance.

## 2. Was every second-vendor P1 a real bug?

A second model rated something P1 on 43 of 103 PRs a first reviewer had already passed. That proves the reviewers disagree at a high rate. It does not prove every flag was correct, and disagreement alone does not price the review lane.

**What would decide it:** adjudication of the 43 flags — real defect, false alarm, or style — recorded per PR, with the cost of the second review beside it.

## 3. What do the 13 post-v0.1 skills score?

The frozen four-model baseline (78/80 semantic passes, 0 critical invariant violations) measured the `v0.1.0` tree. Thirteen skills added since ship with eval cases, but no equivalent cross-model matrix covers the current 33-skill tree.

**What would decide it:** the same matrix re-run on a named current SHA, reported beside the frozen baseline, never merged into it.

## 4. Does activation hold outside the author's hosts?

Skill activation is measured where the author works. Whether the same skills fire, and fire only when they should, on hosts and harnesses the author does not use daily is unmeasured.

**What would decide it:** activation results from at least one host outside the author's daily set, with false-fire rate reported next to hit rate.

## 5. Which rules earn their keep?

Every rule traces to a failure that paid for it. That is provenance, not proof the rule still pays: a rule can outlive the failure class that created it and become pure context cost.

**What would decide it:** per-skill evidence of a catch in the wild, or a retirement. Rules with neither stay listed here until one appears.
