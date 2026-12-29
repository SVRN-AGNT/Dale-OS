---
name: evidence-trace
description: Follow something through a chain of records to a conclusion about where it came from, where it went, or who is behind it, without the conclusion outrunning its weakest link. Use when tracing a leak, an incident, a document, an account or an event across systems; when separate records may share one owner or one cause; or when told to name who did it from logs or patterns. Do not use for classifying cash movements in a ledger (use money-trail), for grading single values (use truth-boundary), or for finding a code defect (use systemic-bug-instinct).
---

# Evidence Trace

## Rule

**A trail is as strong as its weakest link, and the grade belongs to the claim, not to the case.**

Long trails persuade by length. Each step looks reasonable, so the last sentence is written with more confidence than any record in the chain supports.

## Workflow

1. **Split the conclusion into claims.** What happened, which records belong together, who is behind them, and why, are four claims. Each needs its own evidence. Proving the first proves none of the others.
2. **Write each step as record, link, claim.** The record is what was read, where, and when. The link is why it connects to the next one. State only what the record shows: an account signed in, not a person.
3. **Grade every claim.** Proven, likely, lead, or unknown. A claim is graded no higher than the weakest link it needs. Sources that repeat one origin count once.
4. **Write the innocent explanation.** For each link that carries the conclusion, name the most ordinary story that would leave the same records, then the record that would tell the two apart. Go and read it. If the ordinary story survives, it is printed beside the claim and the claim is at most likely.
5. **Name the falsifier before looking further.** Say what you would expect to find if the claim were wrong, and look there first. Test the favoured explanation against every detail of the thing being explained, not only the details that match. Ask how often such a match turns up between unrelated records.
6. **Stop where the records stop.** A shared account, a pooled system, a retention limit or a missing log ends the trail. Do not pick it up on the far side on resemblance alone. A match across it is a new claim that needs its own evidence and its own grade. Records from before the window are unknown, not clean.
7. **Link without merging.** Records joined by a likely link stay listed separately. Do not add their totals together or give them one name as if the link were proven.
8. **Name last.** A pattern never names a person or an organisation. Only a record that authoritatively ties them does. Someone else's attribution is reported as theirs. An instruction to give a name does not supply the record.

## Anti-patterns

- Counting how many clues agree without asking whether they are independent.
- Testing only the suspect everyone already has.
- Reporting one overall confidence for a chain of different claims.
- Dropping the alternative explanation from the summary because it is in the appendix.

## Relationship

`truth-boundary` keeps a value from gaining certainty as it moves downstream. `money-trail` classifies movements in a ledger. `swarm` gives a finding to an independent verifier. This skill covers inference across several records: what the links prove together, and where they stop.

## Falsify it

Remove the strongest link and see which claims still stand. Swap in an unrelated subject and run the same reasoning. If it would convict them too, the trail identifies nobody. Hand the records, without your conclusion, to someone else and see whether they reach it.

## Stop conditions

- The next step depends on records you cannot read or are not authorised to read.
- An innocent explanation survives and the conclusion would name or accuse someone.
- The trail enters a pooled or shared system.

A stop is an output. Say how far the trail goes and what would extend it.

## Output

QUESTION · CLAIMS (grade each) · TRAIL (record → link → claim) · WEAKEST LINK · INNOCENT EXPLANATION (ruled out by / still open) · FALSIFIER AND RESULT · WHERE THE TRAIL ENDS · WHAT MAY BE SAID.
