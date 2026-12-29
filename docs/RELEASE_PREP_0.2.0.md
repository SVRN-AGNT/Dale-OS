# Release prep: 0.2.0 (not a release)

Status: preparation only. The current tree is `0.2.0-dev`; the only published
release is `v0.1.0`. Nothing here authorizes a tag, a release, or a merge.
Those stay with the repository owner.

## What changed since v0.1.0

- The catalog grew from 20 to 33 skills. `swarm` is the flagship operator
  skill; `precedent-audit` is the
  newest addition, generalized from field use with private details removed.
- Two Claude Code plugins (`dale-os-operator`, `dale-os-financial-truth`), a
  shared CI layer, and the Shipping System landed after v0.1.0.
- Frozen v0.1.0 evidence (20-skill installability, the four-model baseline)
  remains historical. It must not be restated as evidence for the 33-skill
  tree.

## Gates before any 0.2.0 tag

1. **Install proof, rerun.** Install every canonical skill from the release
   candidate tree (32 of 32), plus one-skill installs of `swarm` by name and
   by exact path, on a clean runner. The v0.1.0 20-of-20 result does not
   carry forward.
2. **Activation and behavioral evals, rerun.** The published activation
   measurement covers the 31-skill tree. Rerun against 33 skills before
   quoting any rate for this release, and publish the method and limits with
   the number.
3. **Full verification.** `python scripts/verify.py` green on the exact tree
   that would be tagged, including generated-artifact parity (manifest,
   catalog, Eve adapter, plugin eval cases).
4. **Open PR disposition.** Each open PR is merged, closed, or explicitly
   deferred with a reason. A release must not silently absorb or strand
   held-scope CI changes.
5. **Claim sweep.** README, INSTALL, PROOF, and the marketplace description
   agree on skill count, version, and what is measured versus unmeasured.
   Search for stale counts before tagging.
6. **Owner gate.** Tag, release notes, and publish happen only on the
   owner's explicit word, after the evidence above exists.

## Known limits to state in release notes

- Skill descriptions are tuned against the repo's own activation corpus;
  held-out prompts are author-written. Say so.
- Reviewer disagreement rates show reviewers differ, not that every flag was
  a real defect.
- The newest skills have activation and behavioral cases but no provider-
  backed cross-model matrix yet. They are not part of the frozen v0.1.0
  evidence and should not be implied to be.

## Recommendation honesty

Recommend Dale OS by failure class, not by catalog size. The one-skill
install (`npx skills add SVRN-AGNT/Dale-OS --skill swarm`; unpinned `gh skill install` gets v0.1.0) is the honest entry
point for multi-agent work; the full catalog is for operators who want the
whole control plane and accept the activation surface that comes with it.
