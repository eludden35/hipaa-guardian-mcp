# Key HIPAA Terms

These are the terms a developer meets most often. The regulatory definitions are at 45 CFR 160.103 unless another section is given.

## Who is regulated

**Covered entity.** A health plan, a health care clearinghouse, or a health care provider that transmits health information electronically in connection with a standard transaction such as billing a health plan.

**Business associate.** A person or organization that creates, receives, maintains or transmits PHI on behalf of a covered entity, or that provides certain services to a covered entity involving PHI. The definition names services such as claims processing, data analysis, billing, legal, accounting and consulting. A subcontractor that handles PHI for a business associate is also a business associate.

**Subcontractor.** A person to whom a business associate delegates a function, activity or service, other than a member of its workforce.

**Workforce.** Employees, volunteers, trainees and others whose work is under the direct control of a covered entity or business associate, paid or not.

**Business associate agreement (BAA).** The written contract HIPAA requires between a covered entity and a business associate, and between a business associate and each subcontractor (45 CFR 164.502(e), 164.504(e)). It sets what the business associate may do with PHI.

## What is protected

**Individually identifiable health information.** Health information, including demographic data, that relates to a person's health or condition, their care, or payment for their care, and that identifies the person or could reasonably be used to identify them.

**Protected health information (PHI).** Individually identifiable health information that a covered entity or business associate holds or transmits, in any form. It excludes education records covered by FERPA, employment records a covered entity holds as an employer, and information about a person who has been dead for more than 50 years.

**Electronic PHI (ePHI).** PHI that is transmitted by or maintained in electronic media. The Security Rule applies to ePHI.

**Unsecured PHI.** PHI that has not been made unusable, unreadable or indecipherable to unauthorized people by a method HHS has specified, which means encryption or destruction (45 CFR 164.402). Only a breach of unsecured PHI triggers breach notification.

## Using and sharing PHI

**Use.** Sharing, applying or examining PHI within the organization that holds it.

**Disclosure.** Releasing PHI, or giving access to it, outside the organization that holds it.

**Minimum necessary.** When using, disclosing or requesting PHI, limit it to the minimum needed for the purpose (45 CFR 164.502(b)). The rule does not apply to disclosures for treatment or to the individual, among other exceptions.

## De-identification

Information that has been de-identified is not PHI and HIPAA does not restrict it. There are two methods (45 CFR 164.514(a) and (b)).

**Expert determination.** A person with appropriate statistical knowledge determines that the risk of identifying an individual is very small, and documents the method and result.

**Safe harbor.** All 18 of the following identifiers of the individual, and of their relatives, employers and household members, are removed, and the organization has no actual knowledge that what remains could identify the individual:

1. Names.
2. Geographic subdivisions smaller than a state, including street address, city, county and zip code. The first three digits of a zip code may be kept if the area they cover holds more than 20,000 people.
3. All elements of dates, except the year, that relate directly to an individual, such as birth, admission, discharge and death dates. Ages over 89 must be grouped as 90 or older.
4. Telephone numbers.
5. Fax numbers.
6. Email addresses.
7. Social security numbers.
8. Medical record numbers.
9. Health plan beneficiary numbers.
10. Account numbers.
11. Certificate and license numbers.
12. Vehicle identifiers and serial numbers, including license plates.
13. Device identifiers and serial numbers.
14. Web URLs.
15. IP addresses.
16. Biometric identifiers, including finger and voice prints.
17. Full-face photographs and comparable images.
18. Any other unique identifying number, characteristic or code.

Identifiers in free-text fields count. Removing the structured columns is not enough if a notes field still contains a name.

A covered entity may keep a code that lets it re-identify the data, provided the code is not derived from information about the individual and the re-identification mechanism is not disclosed (45 CFR 164.514(c)).

Hashing an identifier does not by itself de-identify data. A hash of a medical record number is still a unique code derived from the individual's information.
