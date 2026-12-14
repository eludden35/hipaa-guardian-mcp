# The Right of Access

Individuals have a right to see and get copies of their health information (45 CFR 164.524). If you build patient portals, record exports, health apps or APIs, you are building the machinery for this right. The rules change on 19 July 2027, so this topic gives both versions.

## Who must comply

* **Covered entities** owe the right of access to individuals.
* **Business associates** support it as their BAA provides. A business associate is required to disclose PHI as needed for the covered entity to meet its access obligations (164.502(a)(4)(ii)).
* **Apps the individual chooses** are usually neither. See "Third-party apps" below.

## What the individual can get

PHI in a **designated record set**: medical and billing records, a health plan's enrollment, payment and claims records, and any other records used to make decisions about individuals (164.501). The right lasts as long as the records are kept.

Two categories are excluded: psychotherapy notes, and information compiled for legal proceedings. A few further grounds for denial exist, some of which the individual can have reviewed. A denial must be in writing and in plain language.

A personal representative, such as a parent of a minor or a holder of a health care power of attorney, generally exercises the right on the individual's behalf (164.502(g)).

## The rule until 19 July 2027

* **Deadline.** Act on a request within 30 days. One 30-day extension is allowed, with a written explanation given within the first 30 days.
* **Form and format.** Provide the copy in the form and format requested if it is readily producible. If the PHI is kept electronically and the individual asks for an electronic copy, provide one.
* **Sending to someone else.** On a signed written request that identifies the recipient, send the copy to the person the individual designates.
* **Fees.** Only a reasonable, cost-based fee for the labor of copying, supplies, postage and any summary the individual agreed to.
* **Requests.** A covered entity may require requests in writing if it tells individuals so.

## The rule from 19 July 2027

A final rule published on 19 November 2026 (91 FR 74848) revises 164.524. It takes effect on 19 January 2027, and compliance is required by 19 July 2027.

* **Deadline.** Act as soon as practicable, and no later than 15 calendar days after receiving the request. One extension of up to 30 calendar days is allowed, with a written explanation given within the first 15 days. If another federal or state law sets a shorter deadline, that shorter period counts as practicable.
* **No needless obstacles.** A covered entity may not impose measures that impede a request when a less burdensome way is practicable (164.524(b)(1)(iii)). It may not impose unreasonable identity verification (164.514(h)(2)(v)).
* **Form and format.** As before, with one addition: if another federal or state law requires the entity to provide access in a particular electronic form and format, the PHI is deemed readily producible in it.
* **Delivery to apps.** On request, send the copy by email, or to or through the individual's personal health application if it is readily producible that way. A personal health application is one the individual uses to access their own health information, managed and controlled by or for the individual and not for a covered entity (164.501).
* **Fees.** No fee for inspecting PHI, and no fee when the individual gets their electronic PHI through an internet-based method such as a personal health application. Otherwise the cost-based fee remains. A covered entity that charges fees must post a fee schedule on its website and make it available at the point of service (164.525).
* **Directing a copy to someone else.** The individual may direct a covered entity to send an electronic copy of PHI in an electronic health record to a person they designate (164.524(d)). The request must be clear, conspicuous and specific. The same 15-day deadline applies.
* **Documentation.** Record the designated record sets and electronic health records subject to access, and who handles requests.

## Third-party apps

HHS guidance on apps and APIs says:

* A covered entity may not refuse to send PHI to an app because it has concerns about how the app will use the data. The choice belongs to the individual.
* Once the PHI reaches an app that the individual chose and that is not acting for the covered entity, HIPAA no longer protects it, and the covered entity is not liable for what the app does with it.
* If the app is provided by or for the covered entity, its developer is a business associate, and HIPAA applies.
* The covered entity is responsible for securing the transmission, unless the individual asked for an unsecured method after being warned of the risk.

An app in the second position is outside HIPAA but not outside the law. See the `non-hipaa-health-data` topic.

## Building for access

* **Prefer self-service.** A portal or API that lets individuals view and download their records at once meets the deadline by design.
* **Track every request.** Record when it arrived, who it came from, what was asked, and when and how you responded. Start the clock on receipt and warn before day 15.
* **Offer real formats.** Support machine-readable export as well as PDF.
* **Verify identity in proportion.** Use the verification you already apply at sign-in. Do not demand in-person visits or notarized forms where an electronic check is practicable.
* **Handle representatives and minors.** Model proxy access explicitly, including the cases where state law lets a minor control their own records.
* **Handle direction to third parties.** Capture who the recipient is and where to send the copy, and log the disclosure.
* **Cover the whole record set.** Access is not limited to what the portal displays. Include billing records, images and records held by your business associates.
* **Log access and disclosures.** See the `audit-logging` topic.

## Related rules

* **Information blocking.** A separate federal rule (45 CFR Part 171) prohibits health care providers, developers of certified health IT and health information networks from practices likely to interfere with access to electronic health information. It has its own definitions and exceptions.
* **State law** may give individuals faster or cheaper access. The shorter deadline applies.

## Enforcement

OCR has run an enforcement initiative on the right of access since 2019. Most of its cases involve delay or refusal in providing records.
