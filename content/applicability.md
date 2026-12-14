# Do I Need to Be HIPAA Compliant?

HIPAA applies to two kinds of organization: **covered entities** and **business associates** (45 CFR 160.103). It does not apply just because a product handles health data. What matters is who you are and on whose behalf you hold the data.

## The test

Answer these in order and stop at the first "yes".

1. **Are you a covered entity?** There are three kinds (45 CFR 160.103, 164.104):
    * a health plan;
    * a health care clearinghouse;
    * a health care provider that transmits health information electronically in connection with a standard transaction, such as billing a health plan.

    If your company delivers care and bills insurers electronically, for example a telehealth service that employs clinicians, you are a covered entity and HIPAA applies to you directly.

2. **Do you create, receive, maintain or transmit protected health information (PHI) on behalf of a covered entity?** Then you are a **business associate**. You need a business associate agreement (BAA) with each covered entity you serve. You must comply with the Security Rule, notify the covered entity of breaches, and use PHI only as the BAA allows (45 CFR 164.302, 164.410, 164.502(a)(3)).

3. **Do you do that on behalf of a business associate?** Then you are a subcontractor, and a subcontractor that handles PHI is itself a business associate (45 CFR 160.103, definition of business associate, paragraph (3)(iii)). The obligations follow the data down the chain.

4. **None of the above?** HIPAA does not apply to that data. Other laws probably do; see the last section.

## What makes information PHI

PHI is individually identifiable health information held or transmitted by a covered entity or business associate (45 CFR 160.103). Two things must be true:

* It relates to a person's health or condition, the care they received, or payment for that care.
* It identifies the person, or there is a reasonable basis to believe it could.

The same data can be PHI in one place and not in another. A heart-rate reading is PHI in a hospital's patient portal. It is not PHI in a fitness app a consumer installed for their own use, because no covered entity or business associate holds it.

Information that has been de-identified under 45 CFR 164.514 is not PHI. The `definitions` topic lists the 18 identifiers that must be removed.

## Examples

### Subject to HIPAA

* **A patient portal built for a hospital system.** You are a business associate.
* **A telehealth platform.** If it provides care and bills health plans electronically, it is a covered entity. If it only supplies software to providers, it is their business associate.
* **A cloud backup service used by clinics for their records.** You are a business associate, even if the data is encrypted and you do not hold the key.
* **A scheduling app that integrates with a dental office's practice management system.** You are a business associate.
* **An analytics vendor that receives PHI from a business associate.** You are a subcontractor, and so a business associate.

### Generally not subject to HIPAA

* **A consumer fitness tracker** that records steps and heart rate for the user's own use.
* **A nutrition app** that users download to manage their own diet.
* **A medical reference app** that stores no user-specific health data.

An app stays outside HIPAA even if the user imports their own records from a doctor, as long as the developer is not acting for the doctor. The same app becomes a business associate's product if a provider or health plan contracts for it and offers it to patients on the provider's or plan's behalf. HHS works through these cases in its health app guidance.

## The conduit exception

An organization that only transports PHI, with no access beyond what transport needs and no storage beyond what is transient, is a conduit and not a business associate. The exception is narrow.

* **Conduits:** the postal service, couriers, internet service providers.
* **Not a conduit:** a cloud provider. It maintains PHI persistently, so it is a business associate even when it cannot read the data. This is why cloud providers sign BAAs.

HHS set this out in the 2013 Omnibus Rule preamble (78 FR 5566, 5571-5572) and in its cloud computing guidance.

## If HIPAA does not apply

Being outside HIPAA does not mean having no obligations. Consumer health data is regulated elsewhere:

* **The FTC Health Breach Notification Rule** (16 CFR Part 318) requires vendors of personal health records and related businesses that are not covered by HIPAA to notify users, the FTC and sometimes the media after a breach. The FTC applies it to health apps.
* **Section 5 of the FTC Act** prohibits unfair or deceptive practices. The FTC has used it against health apps that shared user data with advertisers contrary to what they told users.
* **State laws** cover consumer health data. Washington's My Health My Data Act and California's Confidentiality of Medical Information Act are two examples.

Check these before concluding that an app has no health privacy duties. The `non-hipaa-health-data` topic covers them.
