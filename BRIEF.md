# Concept Brief: Receiving & Intake Exception Workflow

> Concept-level mock built solo as a Riipen application artifact. Workflow, screens, and SOP are educated guesses about a generic small-distribution-business operation, not derived from Rose City Distribution Group's internal processes. Not affiliated with Rose City.

## The problem

Receiving exceptions (short shipments, damaged pallets, mislabeled boxes, refused loads, quantity mismatches) are the most common, and most under-handled, sources of pain in a small distribution warehouse. They happen on every truck, get logged inconsistently across staff, and quietly drift into downstream cost: inventory accuracy slips, ship-out targets slip, and Friday afternoon ends up rebuilding what Monday's intake should have caught.

The work is rarely a software problem. It's a procedure problem with a thin software surface. The clerk on the dock needs three things, in order: a clear sense of what counts as an exception, a fast way to log it without leaving the truck, and a written rule for who to tell and when.

## The artifact bundle

Three pieces, scoped tightly so a warehouse manager can evaluate the whole thing in five minutes:

1. **A workflow flowchart.** The receiving flow from truck arrival to put-away, with timing markers at each stage and color-coded exception branches for the three most common types (short, damaged, mislabeled). Mermaid for clean rendering, document-feel styling, not a tech demo.
2. **A single intake-exception entry screen.** Tablet-friendly form with shipment autocomplete, exception-type dropdown, severity radio, free-text note with character counter, and photo capture. Big tap targets, high-contrast type, designed for someone wearing work gloves on a 9am dock.
3. **A one-to-two page SOP.** Plain warehouse-floor English, written like a foreman explaining the procedure to a new clerk. When to use the screen, what each exception type looks like on the dock, what to do for each, who to escalate to, and what good looks like at end of shift.

Each piece points at the others. The SOP names the screen by the action it triggers. The screen mirrors the exception types defined in the SOP. The flow shows where on the dock each exception comes from.

## Why this artifact shape, not a flashy dashboard

Three reasons:

1. **The audience is operational, not technical.** A warehouse supervisor evaluating this should see workflow respect first, software polish second. A flashy dashboard signals "I want to redesign your operation"; this signals "I read the brief and built one piece of staff training."
2. **The cohort deliverable list calls for staff training.** "User manuals for warehouse staff" is in the brief explicitly. Most candidates will treat that as documentation tail-end. Leading with it shows where the real adoption risk sits.
3. **Scope honesty matters more than scope ambition.** A full backend rebuild is months of work and a sales pitch. One narrow workflow slice, done with care, is what a small distribution business can actually evaluate against their real Tuesday-morning problem.

## What's deliberately not in the bundle

- No barcode scanning, no real backend, no auth, no real photo upload, no claim-routing automation.
- No KPI dashboard, no AI suggestions, no predictive analytics.
- No claim that any part of this reflects Rose City's actual workflow.
- No suggestion that the warehouse needs to be modernized. The framing is to support the way staff already work, not to redesign it.

## How this would extend if the engagement started

The first conversation would be a half-day walking the receiving dock, watching how clerks already log problems (paper, spreadsheet, off-the-shelf WMS, all three), and rewriting the SOP against what's there instead of against a generic best-practice. The screen and flowchart get rebuilt against that observation, not against this concept. The 390-hour commitment is the right size to get the staff-facing artifacts right and connected to whatever backend already exists, in that order.

---

*Submitted as part of a Riipen application for the Backend Operations System Development project. Bundle: workflow, intake screen, SOP. Not affiliated with Rose City.*
