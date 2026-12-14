# A Roadmap to HIPAA Compliance

Compliance is a continuing program, not a one-time project. For a software team it breaks down into the steps below. They apply to covered entities and business associates unless a step says otherwise.

## Step 1: Assign responsibility

* **Security official.** Covered entities and business associates must each name one person responsible for security policies and procedures (45 CFR 164.308(a)(2)).
* **Privacy official.** Covered entities must also name a privacy official and a contact for complaints (164.530(a)). The Privacy Rule does not require this of business associates, though someone still needs to own the privacy obligations in your BAAs.

In a small company one person can hold both roles.

## Step 2: Conduct a risk analysis

The Security Rule requires an accurate and thorough assessment of the risks to the confidentiality, integrity and availability of the ePHI you hold (164.308(a)(1)(ii)(A)).

* **Find the ePHI.** Document everywhere it is created, received, stored or sent: databases, object storage, logs, backups, analytics, support tools, laptops and third-party services.
* **Identify threats and vulnerabilities,** such as ransomware, stolen devices, misuse by insiders, unpatched software and weak authentication.
* **Assess likelihood and impact** for each risk and rank them.

Write it down. This is the document OCR asks for first, and the rest of your program is measured against it.

## Step 3: Manage the risks

Implement security measures that reduce the risks you found to a reasonable and appropriate level (164.308(a)(1)(ii)(B)). This is where the administrative, physical and technical safeguards in the `security-rule` topic are put in place. Record what you decided for each addressable specification and why.

## Step 4: Write policies and procedures

Your policies must be written and must reflect what you actually do (164.316). At a minimum cover:

* access management, including how access is granted, reviewed and removed;
* security incident response and breach notification;
* a contingency plan: data backup, disaster recovery and emergency mode operation;
* device and media handling, including disposal;
* sanctions for workforce members who break the rules (164.308(a)(1)(ii)(C));
* for covered entities, the Privacy Rule policies, including how individuals exercise their rights.

Keep policies and other required documentation for six years from when they were created or last in effect (164.316(b)(2)(i), 164.530(j)).

## Step 5: Train your workforce

* **Security awareness training** is required for all workforce members, including management (164.308(a)(5)).
* **Privacy training** is required for a covered entity's workforce: for new members within a reasonable time of joining, and again when policies change materially (164.530(b)).

HIPAA does not fix an interval. Annual training is the common practice and what auditors expect. Record who was trained and when.

## Step 6: Put agreements in place

A BAA is needed in both directions before PHI moves. See the `business-associate-agreements` topic.

* **Upstream.** If you are a business associate, sign a BAA with each covered entity, or each business associate, whose PHI you handle.
* **Downstream.** Sign a BAA with every vendor that will create, receive, maintain or transmit PHI for you: cloud providers, email and messaging services, support and ticketing tools, analytics, error tracking and AI model providers.

A downstream BAA must impose the same restrictions that apply to you (164.502(e), 164.504(e)). Do not send PHI to a service that will not sign one. Check which of a vendor's services its BAA actually covers, because it is often not all of them.

## Step 7: Monitor, evaluate and repeat

* **Review system activity** regularly: audit logs, access reports and incident tracking (164.308(a)(1)(ii)(D)).
* **Evaluate** your safeguards periodically, and whenever your environment or operations change (164.308(a)(8)).
* **Update the risk analysis** when you add systems, vendors or features that touch ePHI.
* **Test** your contingency and incident response plans.
