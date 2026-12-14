# Key Considerations for Compliant Development

These are the architectural decisions that most affect HIPAA compliance for a development team.

## Shared responsibility in the cloud

A cloud provider that stores or processes ePHI for you is your business associate, even if the data is encrypted and the provider does not hold the key. HHS's cloud computing guidance says so directly. Compliance is then shared between you.

* **The provider is responsible** for the physical security of its data centers and for the security of its hardware, network and underlying services, as set out in its BAA.
* **You are responsible** for everything you build and configure on top:
    * identity and access management, network rules and service configuration;
    * encryption in transit and at rest, and key management;
    * your application code;
    * user authentication, authorization and audit logging in your application.

Using a HIPAA-eligible hosting service does not make your application compliant. How you configure and use it does.

## Sign the BAA first, and stay inside it

* **Sign the BAA before any PHI reaches the service.** Using a cloud service for ePHI without a BAA is itself a violation (45 CFR 164.502(e), 164.308(b)).
* **Use only the services the BAA covers.** Major providers publish a list of HIPAA-eligible services. Their other services are outside the BAA, and PHI must not go to them.
* **Meet the conditions the BAA sets.** A BAA often requires particular settings, such as encryption or a specific account type.
* **Check the supporting tools too.** Logging, monitoring, email, error tracking, analytics, support desks and AI services all need a BAA if PHI can reach them.

## Build or buy

* **Building in-house** gives you the most control and the most work. You design, implement and maintain each safeguard yourself: audit logging, encryption, access control, backup and recovery. This needs continuing security expertise.
* **Buying from a vendor** that signs a BAA moves part of the technical work to that vendor, for example a managed database or a messaging API. It does not move your responsibility. You must still vet the vendor, configure the service correctly and oversee the relationship. The `vendor-vetting` topic covers this.

## Keep PHI out of places it does not belong

PHI often ends up where nobody planned for it: free-text fields, support tickets, logs, analytics events, URLs, error reports and test databases. Two requirements address this.

1. **Minimum necessary.** Limit the PHI you use, disclose and request to the minimum needed for the purpose (164.502(b)). Design features to collect only what they need. The standard does not apply to disclosures for treatment or to the individual.
2. **Risk analysis.** Your risk analysis must cover every place ePHI is created, received, maintained or transmitted (164.308(a)(1)(ii)(A)). Mapping the data flows is how you find the unplanned ones. Then add controls, such as redaction in logs or field-level filtering before data leaves your system.

## Design choices that reduce exposure

* **Separate PHI from other data.** A smaller PHI footprint means fewer systems, people and vendors in scope.
* **De-identify where you can.** Data de-identified under 164.514(b) is not PHI. Use it for analytics, testing and demonstrations.
* **Keep environments apart.** Do not copy production PHI into development or test systems.
* **Plan for availability.** The Security Rule protects availability as well as confidentiality. Backups, a disaster recovery plan and an emergency mode plan are required (164.308(a)(7)).
