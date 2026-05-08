# SOP: Handling Intake Exceptions on the Receiving Dock

> **Owner:** Receiving Supervisor
> **Last reviewed:** May 2026
> **Status:** Concept-level. Not derived from any Rose City internal source.

---

## When to use this SOP

Use this when you are working the receiving dock and a shipment arrives with something wrong. That can be a count that doesn't match the bill of lading (BOL), a pallet that came off the truck damaged, a box whose label doesn't match what's inside, or a load you have to refuse and send back with the carrier. If you can fix it in your head in three seconds, it isn't an exception. It's a normal receiving call. If you can't, this SOP applies.

The whole point: catch problems on the dock, not on the rack. Once a bad pallet leaves receiving, it costs us ten times more to find and fix.

---

## What counts as an exception

Five types. Use one. Don't try to invent a sixth.

| Type | What it looks like on the dock |
|-|-|
| **Short** | Truck unloads fewer pallets, cartons, or units than the PO calls for. Driver agrees, paperwork is short, or you can count it yourself and the math doesn't tie. |
| **Damaged** | Pallet arrives crushed, leaning, or wet. Shrink wrap is torn. Cartons are dented, soaked, or have a broken seal. Product is leaking or visibly broken inside the box. |
| **Mislabeled** | The label says one SKU, the contents are something else. Or the label is missing, smudged past reading, or peeled off in transit. |
| **Returned to carrier** | You're refusing the load (whole truck or part of it) because it's the wrong order, too damaged to keep, or arrived without a valid BOL. The driver takes it back. |
| **Quantity mismatch** | Carton count is right but the units inside don't tie to the BOL or the PO line. Often shows up on inner-pack counts, not pallet counts. |

---

## What to do at each exception type

### Short shipment

1. Recount before you log. Two people counting beats one person guessing.
2. Note the short on the BOL itself. Get the driver's signature on the noted copy.
3. Open the Intake Exception screen. Pick **Short shipment**. Severity is medium unless the short is more than 20% of the line; then it's high.
4. Photo the BOL with your note on it.
5. Submit. Don't release the driver until you've checked the BOL signature.

### Damaged goods

1. Don't unwrap the pallet to look better. Photo it the way it came off the truck.
2. Note "damage on receipt" on the BOL with a short description (wet, crushed, broken seal). Get the driver's signature.
3. Open the Intake Exception screen. Pick **Damaged goods**. Severity:
   - **Low**: cosmetic damage, product inside is fine.
   - **Medium**: one or two cartons compromised on a pallet of many.
   - **High**: pallet is unrecoverable, or there's wet damage that could spread.
4. Move the damaged pallet to the receiving stage area, not to put-away. Put a hold tag on it.
5. Submit. If high severity, also radio the supervisor before the truck leaves the dock.

### Mislabeled

1. Check at least three cartons before you call it. One bad label is an oddity, three is a pattern.
2. Hold the pallet in the receiving stage area. Don't put it away under either the labeled SKU or the actual SKU.
3. Open the Intake Exception screen. Pick **Mislabeled**. Severity is medium by default, high if the labels are mixed across SKUs (that means we can't trust any of them).
4. Photo the label and the contents in the same shot.
5. Submit. Wait for the supervisor to confirm before relabeling or putting away.

### Returned to carrier

1. Get a supervisor on the dock *before* you tell the driver.
2. Note "refused, returned to carrier" on the BOL with the reason. Both you and the driver sign.
3. Don't sign clean. A clean signature on a refused load is the most expensive mistake on the dock.
4. Open the Intake Exception screen. Pick **Returned to carrier**. Severity is always high.
5. Submit, and keep your copy of the BOL. The supervisor handles the carrier claim.

### Quantity mismatch

1. Recount the inner-pack on at least two cartons. If both are off in the same direction, it's a real mismatch.
2. Open the Intake Exception screen. Pick **Quantity mismatch**. Severity is low if it's a small over-count, medium for under-count, high for under-count over 20%.
3. Photo a single carton with the inner-pack laid out so the count is visible.
4. Submit. Continue receiving the rest of the truck unless the supervisor says otherwise.

---

## Who to escalate to and when

If you're not sure whether to escalate, escalate. Stopping a put-away for two minutes is cheap. Letting bad stock onto the rack is not.

| Severity | Who to tell | When |
|-|-|-|
| **Low** | Shift lead | End of shift, during the receiving review. |
| **Medium** | Shift lead, in person | Before the truck leaves the dock. |
| **High** | Receiving supervisor on radio | Right now. Stop the put-away on the affected pallet first. |

> **One rule that overrides everything:** never sign a clean BOL on a load you have a problem with. Once that paperwork is clean, the carrier walks and the cost is ours.

---

## What good looks like at end of shift

1. Every exception logged the same shift it happened, not the next morning.
2. Every damaged or mislabeled pallet sitting in the receiving stage area with a hold tag, not on a rack.
3. Every BOL with a problem has the note written on it and a driver signature.
4. The receiving stage area is walked with the supervisor before you go home. Every item has a next step written next to it.
5. Nothing carrying over to next shift that you didn't tell the next clerk about face to face.

A good receiving shift isn't one with no exceptions. It's one where every exception is visible, every pallet with a problem is held, and the next shift walks in and knows exactly what they're looking at.

---

*Concept-level mock built solo as a Riipen application artifact. Workflow, screens, and SOP are educated guesses about a generic small-distribution-business operation, not derived from Rose City Distribution Group's internal processes. Not affiliated with Rose City.*
