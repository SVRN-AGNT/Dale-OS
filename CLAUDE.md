# CLAUDE.md

Claude Code reads this file instead of `AGENTS.md` when both exist, so it imports the agent entry point first:

@AGENTS.md

> **Gate status (2026-12-29):** the independent Agent Review workflow is disabled in this repository pending a reviewer-token refresh. Deterministic CI and `scripts/verify.py` are the merge gate until it is restored; references below to a green Agent Review apply only when the workflow is re-enabled.

## Second-vendor review (the PM)

This repository runs the shared PM caller (`.github/workflows/pm-review.yml`, from SVRN-AGNT/Dale-OS `ci/README.md#the-pm-caller`) with `provider: chatgpt`: the PM rules from Codex's own GitHub review, which runs on the owner's ChatGPT plan with no API key. Codex is OpenAI, a different vendor from Claude, and it reviews a PR only when a Claude session asks for it.

- On every high-stakes PR (money, sync, schema, access) and every PR that touches held paths (here `.github/workflows/` and `ci/`), post a PR comment of exactly two lines. The first starts with `HANDOFF:` at byte zero and names the PR's current head as the full 40-character sha; the second asks Codex:

  ```text
  HANDOFF: <full 40-character head sha>
  @codex review
  ```

- Post it with the GitHub tools, so it comes through the `claude` app. Write `@codex` nowhere else (PR bodies, other comments): any mention starts a Codex review and spends the plan's limited review quota.
- Codex draws on Dale's limited ChatGPT usage, so ask it once per finished change: post the HANDOFF only when CI is green (and Agent Review too, when re-enabled) on that exact head, the PR is not a draft, and no further push is planned. After a CORRECT, fix every finding in one push, wait for CI to go green, then post one new HANDOFF. To re-confirm a standing CLEAR before merging, use the PM's dispatch re-run, not a new `@codex review`.
- Keep each PR to one purpose, and before every HANDOFF sweep the whole PR for every instance of each class of problem a reviewer could flag, not only a flagged line (owner, 2026-10-25). The plan's 5-hour window is shared by every repository's PM and the owner's own Codex use; a review stuck at "Running" may be a spent window, so check before re-asking.
- The PM replies `PM REVIEW — CLEAR | CORRECT | HOLD` and sets a `PM Review` check on that head. Any Codex finding, of any priority, or any failed check on the head is CORRECT; a PR that edits an `AGENTS.md` is HOLD. A push revokes the ruling, so post a new HANDOFF for the new head.
- Such a PR merges only after a CLEAR on its current head; outside held scope it may also merge after 2 hours with no ruling. Held scope never merges on the timeout. Either way, first re-run the PM for that HANDOFF by dispatch (`workflow_dispatch` from the default branch with its `comment_id` and `pr`) and wait for the run to finish. That run reads every Codex finding and failed check on the head, including an inline finding posted after the CLEAR, which wakes nothing on its own, and turns it into CORRECT. Only a run that concluded `success` and whose "Resolve the HANDOFF and its PR" step logged a notice naming that head (its first 8 characters) counts: `the CLEAR on <head> still stands` before merging on a CLEAR, or `Waiting on Codex's review of <head>` (or `Waiting on Codex's receipt for <head>`) before counting the timeout. A failed, cancelled or skipped run, or one that logged any other notice (a refused dispatch, a stale head), does not count; fix the cause and dispatch again. Any new ruling the run posts replaces the old one. CORRECT or HOLD blocks it until resolved. The PM never approves or merges anything.
- **Round budget (owner ruling 2026-10-19).** Every Codex ruling on a PR is a round, including rounds already spent, and each ruling states its round. After round 3, stop before the next HANDOFF for a full Claude review of the whole PR and a check on whether to split it. Rounds 4 and 5 then go ahead. Round 6 and every later round need the owner's word, one round at a time. CI cannot refuse a round (the HANDOFF starts Codex by itself), so this holds by convention.
- The merge itself is not a session's job. `.github/workflows/merge-lane.yml` (shared from Dale-OS `ci/merge_gate.py`) merges a PR whose current head has a HANDOFF, a passing Agent Review and a PM CLEAR that it re-derives from Codex's own comments and the head's checks at the moment of merge (owner ruling 2026-10-16: no person types "merge"). A held PR never merges on the 2-hour timeout.
