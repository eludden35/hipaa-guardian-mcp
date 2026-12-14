# The HIPAA Security Rule

The Security Rule (45 CFR Part 164, Subpart C) sets the standards for protecting electronic protected health information (ePHI). It applies to covered entities and to business associates.

## General requirements

Under 45 CFR 164.306(a) you must:

* ensure the **confidentiality, integrity and availability** of all ePHI you create, receive, maintain or transmit;
* protect against reasonably anticipated threats to its security or integrity;
* protect against reasonably anticipated uses or disclosures the Privacy Rule does not permit;
* ensure your workforce complies.

The rule is flexible about how. You choose measures that are reasonable and appropriate for your size, capabilities, costs and risks (164.306(b)).

## Required and addressable

Each standard has implementation specifications marked **Required** or **Addressable** (164.306(d)).

* **Required** specifications must be implemented.
* **Addressable** does not mean optional. For each one you must assess whether it is reasonable and appropriate in your environment. If it is, implement it. If it is not, document why and implement an equivalent alternative where that is reasonable and appropriate.

Below, (R) marks a required specification and (A) an addressable one. A standard with no specifications listed is itself the requirement.

## Administrative safeguards (164.308)

* **Security management process.** Risk analysis (R), risk management (R), sanction policy (R), information system activity review (R). The risk analysis must be accurate and thorough, and it underpins everything else.
* **Assigned security responsibility.** Name a security official.
* **Workforce security.** Authorization and supervision (A), workforce clearance (A), termination procedures (A).
* **Information access management.** Access authorization (A), access establishment and modification (A).
* **Security awareness and training,** for all workforce members including management. Security reminders (A), protection from malicious software (A), log-in monitoring (A), password management (A).
* **Security incident procedures.** Response and reporting (R): identify, respond to, mitigate and document incidents.
* **Contingency plan.** Data backup plan (R), disaster recovery plan (R), emergency mode operation plan (R), testing and revision (A), applications and data criticality analysis (A).
* **Evaluation.** Periodically evaluate how well your safeguards meet the rule, and again when your environment or operations change.
* **Business associate contracts.** Written contract or other arrangement (R) with each business associate, and between a business associate and each subcontractor.

## Physical safeguards (164.310)

* **Facility access controls.** Contingency operations (A), facility security plan (A), access control and validation (A), maintenance records (A).
* **Workstation use** and **workstation security.**
* **Device and media controls.** Disposal (R), media re-use (R), accountability (A), data backup and storage (A).

In a cloud environment the provider covers the data center under its BAA. You remain responsible for the devices your workforce uses and for how you dispose of media.

## Technical safeguards (164.312)

* **Access control.** Unique user identification (R), emergency access procedure (R), automatic logoff (A), encryption and decryption (A).
* **Audit controls.** Record and examine activity in systems that contain or use ePHI.
* **Integrity.** Mechanism to authenticate ePHI (A), meaning a way to confirm it has not been altered or destroyed without authorization.
* **Person or entity authentication.** Verify that whoever seeks access is who they claim to be.
* **Transmission security.** Integrity controls (A), encryption (A).

## Organizational requirements and documentation

* **Business associate contracts** (164.314(a)) must require the business associate to comply with the Security Rule, to flow the same terms down to subcontractors, and to report security incidents, including breaches, to the covered entity.
* **Policies and procedures** (164.316(a)) must be reasonable, appropriate and written.
* **Documentation** (164.316(b)) must be kept for six years from when it was created or last in effect, whichever is later, and reviewed and updated as things change.

## What this means in practice

* **Encrypt ePHI at rest and in transit.** Both are addressable, so the rule allows a documented alternative. In practice no alternative is easier to defend than encryption, and properly encrypted data is exempt from breach notification. Use TLS 1.2 or later in transit.
* **Use multi-factor authentication.** The rule requires authentication without naming a method. MFA is the expected way to meet it for remote and privileged access.
* **Give every user their own account.** Shared logins defeat unique user identification and make audit logs useless.
* **Log access to ePHI and review the logs.** Recording activity and reviewing it are both requirements.
* **Do the risk analysis and keep it current.** Missing or stale risk analysis is a common finding in HHS enforcement actions.

## Proposed changes

In January 2025 HHS proposed a major revision of the Security Rule (90 FR 898). Among other things it would:

* remove the distinction between required and addressable specifications, with limited exceptions;
* require encryption of ePHI at rest and in transit;
* require multi-factor authentication;
* require a written technology asset inventory and network map;
* require vulnerability scanning at least every six months and penetration testing at least every twelve;
* require the ability to restore certain systems and data within 72 hours.

As of December 2026 this is still a proposal. It has not been finalized, and the current rule described above is the law. Building to the proposed requirements now is a reasonable way to avoid rework. The `regulatory-watch` topic tracks its status.
