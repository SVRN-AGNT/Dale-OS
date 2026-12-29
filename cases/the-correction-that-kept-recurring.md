# The Correction That Kept Recurring

## Failure
A reviewer caught a new endpoint missing its permission check. The agent
fixed that endpoint and added a written rule telling future agents to
remember the check. The same miss recurred on the next endpoint, because
a rule an agent must remember is the latest, weakest place to catch it.

## Root mechanism
The correction stayed in prose. Nothing mechanical failed when the class
returned, so recurrence depended on memory, not on the system.

## Rule paid for
Shift left: catch the class at the earliest point that can judge the
whole class. A test that fails any endpoint lacking a permission check,
shown failing on the old code, replaces the written rule. Remove the
rule the check now covers, unless it sets authority.

## Skills
`systemic-bug-instinct` · `reachability-proof`
