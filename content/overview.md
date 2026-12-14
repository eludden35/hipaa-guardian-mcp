# What is HIPAA?

The **Health Insurance Portability and Accountability Act of 1996 (HIPAA)** is a U.S. federal law. Its Administrative Simplification provisions, and the regulations HHS issued under them, set national standards for protecting health information. Those regulations are at 45 CFR Parts 160 and 164.

HIPAA binds covered entities and business associates. The `applicability` topic explains who those are.

## The rules

* **The Privacy Rule** (45 CFR Part 164, Subpart E) limits how protected health information (PHI) may be used and disclosed, and gives individuals rights over their own information. It covers PHI in any form: electronic, paper or spoken.
* **The Security Rule** (Subpart C) requires covered entities and business associates to protect the confidentiality, integrity and availability of electronic PHI (ePHI) with administrative, physical and technical safeguards.
* **The Breach Notification Rule** (Subpart D) requires notice to affected individuals, to HHS and sometimes to the media after a breach of unsecured PHI. A business associate must notify the covered entity.
* **The Enforcement Rule** (45 CFR Part 160, Subparts C to E) covers investigations and civil money penalties.

## The main amendments

* **The HITECH Act of 2009** created the breach notification requirement, raised penalties and made business associates directly liable.
* **The Omnibus Rule of 2013** (78 FR 5566) implemented most of HITECH. It extended business associate status to subcontractors and set the current breach standard.
* **The 2026 Privacy Rule final rule** (91 FR 74848, published 19 November 2026) changes the right of access and the Notice of Privacy Practices, among other things. It takes effect on 19 January 2027 and compliance is required by 19 July 2027. Until then the existing requirements apply. The `regulatory-watch` topic summarizes it.

A proposal to overhaul the Security Rule (90 FR 898, January 2025) has not been finalized. See the `security-rule` topic.

## Rights individuals have

The Privacy Rule gives individuals these rights. A covered entity owes them directly. A business associate usually supports them under its BAA, so software that holds PHI needs to make each one possible.

* **Access** (45 CFR 164.524). An individual can inspect and get a copy of their PHI in a designated record set, in the form and format they ask for if it is readily producible. The covered entity must act within 30 days, with one 30-day extension. From 19 July 2027 the deadline is 15 calendar days, with one 30-day extension. See the `patient-access` topic.
* **Amendment** (164.526). An individual can ask for their records to be corrected.
* **Accounting of disclosures** (164.528). An individual can get a list of certain disclosures made in the previous six years.
* **Restrictions** (164.522(a)). An individual can ask for limits on uses and disclosures. The covered entity may refuse most such requests. It must agree not to tell a health plan about an item or service the individual paid for in full.
* **Confidential communications** (164.522(b)). An individual can ask to be contacted in a particular way or at a particular place.
* **Notice** (164.520). An individual is entitled to a Notice of Privacy Practices from a covered entity.
* **Complaint.** An individual can complain to the covered entity and to HHS (164.530(d), 160.306).

## What developers usually need from here

* Whether HIPAA applies: `applicability`.
* What counts as PHI and how to de-identify it: `definitions`.
* The safeguards to build: `security-rule` and `secure-coding`.
* What to do when something goes wrong: `breach-response`.
