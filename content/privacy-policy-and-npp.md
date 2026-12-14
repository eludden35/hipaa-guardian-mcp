# Privacy Policies and the Notice of Privacy Practices

These are two different documents. A privacy policy is the general statement most apps and websites publish. A Notice of Privacy Practices (NPP) is a specific document that HIPAA requires of covered entities. Have legal counsel draft or review both.

## Which one do you need?

* **Covered entities** (health plans and most health care providers) must provide an NPP (45 CFR 164.520). They usually also publish a website privacy policy for data that is not PHI.
* **Business associates** are not required to provide an NPP. They need a privacy policy for their own products. Their handling of PHI is governed by their BAAs and must be consistent with their customers' NPPs.
* **Companies outside HIPAA** need a privacy policy only. For health apps it carries real weight: the FTC treats a misleading privacy statement as a deceptive practice.

## Notice of Privacy Practices

### What it must contain

The notice must be in plain language and include (164.520(b)):

* the required header;
* how the covered entity may use and disclose PHI, with examples for treatment, payment and health care operations;
* the other uses and disclosures permitted without authorization;
* a statement that other uses and disclosures need the individual's written authorization, which can be revoked;
* the individual's rights: to request restrictions, to receive confidential communications, to access and amend PHI, to receive an accounting of disclosures, and to get a paper copy of the notice;
* the covered entity's duties, including to protect PHI, to give notice of a breach and to follow the notice in effect;
* how to complain to the covered entity and to HHS, with a statement that there will be no retaliation;
* a contact for more information;
* the effective date.

### How it must be provided

* **Website.** A covered entity with a website about its services or benefits must post the notice prominently there and make it available through the site (164.520(c)(3)(i)).
* **Providers with a direct treatment relationship** must give the notice no later than the first service delivery, have it available at the delivery site and post it there.
* **Health plans** must give the notice at enrollment and remind enrollees at least every three years that it is available.
* **Electronic delivery** is allowed if the individual agrees. The individual can still ask for a paper copy.
* **Acknowledgment.** Under the current rule, a provider with a direct treatment relationship must make a good-faith effort to obtain written acknowledgment of receipt (164.520(c)(2)(ii)). This requirement is being removed; see below.

### Changes with a compliance date of 19 July 2027

A final rule published on 19 November 2026 (91 FR 74848) changes the NPP. It takes effect on 19 January 2027, and compliance is required by 19 July 2027. The rule:

* removes the written acknowledgment requirement and the duty to keep those acknowledgments;
* changes the required header;
* adds a right to discuss the notice with a designated person or office;
* requires the contact's email address as well as telephone number;
* requires the notice to explain the right to get copies of records at limited cost or, in some cases, free of charge, and to direct an electronic copy to a person the individual designates.

If you build software that displays the NPP or collects acknowledgments for covered entities, plan for these changes. The `regulatory-watch` topic lists the rule's other changes.

## Website and app privacy policy

Cover these topics:

1. **What you collect.** List the kinds of data, and separate what users give you from what you collect automatically, such as device identifiers, IP addresses and usage data.
2. **How you use it.** State the purposes, such as providing the service, analytics and marketing.
3. **How you share it.** Name the categories of recipients, such as cloud providers, analytics services and payment processors, and the circumstances.
4. **Tracking technologies.** Describe cookies, pixels, SDKs and similar tools, and the choices users have.
5. **Security.** Describe your safeguards in general terms. Do not promise more than you deliver.
6. **Retention.** Say how long you keep data and how it is deleted.
7. **Rights and choices.** Explain how users can access, correct, delete or export their data and opt out of marketing.
8. **Contact.** Give a way to reach you with privacy questions.
9. **Changes.** Explain how you will tell users about updates.

### Points to watch

* **Make the policy match what the product does.** Check it against your actual data flows, including third-party SDKs and trackers. A policy that says you do not share health data while an analytics SDK sends it out is the pattern behind several FTC enforcement actions.
* **Do not claim "HIPAA compliant" loosely.** If HIPAA does not apply to you, or you cannot support the claim, it can be deceptive.
* **Check state law.** Consumer health data laws, such as Washington's My Health My Data Act, can require a separate consumer health data privacy policy and specific consent.
