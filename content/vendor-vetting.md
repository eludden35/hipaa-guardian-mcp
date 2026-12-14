# Business Associate Vetting Checklist

Do this before any vendor creates, receives, maintains or transmits PHI for you. If you are a business associate yourself, such a vendor is your subcontractor and the same duties apply.

This server holds no information about particular vendors. Check each vendor's current terms.

## 1. Will they sign a BAA?

If a vendor that would handle PHI will not sign a business associate agreement, you cannot use it for PHI (45 CFR 164.502(e), 164.308(b)). The one narrow exception is a true conduit, such as a postal service or an internet service provider that only transports data. See the `applicability` topic. A service that stores PHI is not a conduit, even when the data is encrypted.

## 2. What does the BAA cover?

* **Which services.** Many vendors cover only named products, plans or tiers. PHI must stay within them.
* **What conditions.** Some BAAs require particular configuration, such as turning on encryption or turning off certain features.
* **Who signs.** A BAA is often available only on enterprise plans or on request.

## 3. Does the BAA contain the required terms?

The `business-associate-agreements` topic covers the agreement in detail. A BAA must (164.504(e)(2), 164.314(a)(2)):

* set out the permitted and required uses and disclosures of PHI;
* bar any use or disclosure the agreement or the law does not allow;
* require appropriate safeguards and compliance with the Security Rule for ePHI;
* require the vendor to report to you any use or disclosure not allowed by the agreement, any security incident, and any breach of unsecured PHI;
* bind the vendor's own subcontractors to the same restrictions;
* support individual rights: access, amendment and accounting of disclosures;
* make the vendor's records available to HHS;
* require return or destruction of PHI at termination where feasible;
* let you terminate the agreement for a material violation.

## 4. Breach and incident reporting

* **How fast?** HIPAA lets a business associate take up to 60 calendar days to report a breach to you (164.410). That is too slow for most purposes. Negotiate a shorter period, and remember that your own BAAs with customers may commit you to one.
* **What will they tell you?** You need the identities of affected individuals and enough detail to make your own notifications.

## 5. Security evidence

* **Independent audits.** Ask for a SOC 2 Type 2 report or HITRUST certification, and read the scope and exceptions.
* **Shared responsibility.** Does the vendor document which controls are theirs and which are yours?
* **Technical controls.** Check encryption in transit and at rest, access controls, audit logs you can obtain, and backup and recovery.

## 6. Subcontractors

Ask which subcontractors will handle your PHI. The vendor must have a BAA with each of them (164.502(e)(1)(ii)).

## 7. Data location and use

* **Location.** HIPAA does not require PHI to stay in the United States. Storing it abroad is a risk to weigh in your risk analysis, and your customer contracts or state rules may restrict it.
* **Secondary use.** Does the vendor use your data for its own purposes, such as analytics, product improvement or training AI models? A business associate may use PHI only as its BAA allows.

## 8. Termination

How and when will the vendor return or destroy your PHI, including backups? Ask for written confirmation of destruction.

## 9. Keep records

Keep the signed BAA and your vetting notes for six years (164.316(b)(2)(i), 164.530(j)). Review the vendor again when its services or your use of them change.
