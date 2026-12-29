# Operator gates

Generic gate patterns for agent work that leaves the machine or spends a meter.
These are reference patterns for `swarm`, not separate skills. Promote one to a
skill only after repeated evidence that it owns a distinct failure class.

## Pre-send recipient check

Before any outward message, verify the exact recipient, channel, subject,
body, attachments, and links against the latest inbound message from that
person. Check what they last said before replying to what they said earlier.
If a wrong link or wrong recipient went out, unsend where the channel allows,
fix, and resend once. Never fall back to an unapproved channel because the
approved one is inconvenient.

## Cost-meter caps

Name every meter a run draws from before it starts: subscription pool, paid
balance, per-service usage, reviewer quota. Never assume one meter is inside
another. State what happens at exhaustion (stop, degrade, or owner decision)
and never fall back silently from a capped pool to paid spend. Batch and
gate expensive steps, show per-lane cost, and treat a separate meter
discovered mid-run as an incident to report, not a detail.

## Merge-queue batching

Batch changes into one reviewed release instead of many small landings when
the surface is shared. Run the full test suite before anything goes live,
not only the tests near the change. One gate that every author must pass
beats two gates that each author maintains. Pull the current trunk before
touching a shared surface, and keep generated or run-log commits from
triggering releases. Evidence authorizes only the tree it judged, so a
rebased or amended head needs its evidence re-derived, not inherited.
