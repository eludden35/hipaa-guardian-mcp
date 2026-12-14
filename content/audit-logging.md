# Audit Logging

The Security Rule requires you to record activity in systems that hold ePHI and to review those records. It does not say what to log or for how long. Those decisions come from your risk analysis. This topic sets out what the rule requires and what teams usually build.

## What the rule requires

* **Audit controls** (45 CFR 164.312(b), required). Implement hardware, software or procedural mechanisms that record and examine activity in information systems that contain or use ePHI.
* **Information system activity review** (164.308(a)(1)(ii)(D), required). Regularly review records of system activity, such as audit logs, access reports and security incident tracking reports.
* **Log-in monitoring** (164.308(a)(5)(ii)(C), addressable). Monitor log-in attempts and report discrepancies.
* **Unique user identification** (164.312(a)(2)(i), required). Each user needs a unique identifier, so that activity can be traced to a person.

## What to record

For each event, capture:

* **who:** the user or service identity, and the person a support agent or administrator was acting as;
* **what:** the action, such as view, create, update, delete, export, print or search;
* **which:** the record and the patient it belongs to;
* **when:** a timestamp from a synchronized clock;
* **where from:** the source address, device or client application;
* **outcome:** success or failure.

Events worth recording:

* reads of PHI, not only changes;
* searches and list views that return PHI;
* exports, downloads, reports and bulk operations;
* sign-ins, failed sign-ins, sign-outs and password or MFA changes;
* changes to roles, permissions and group membership;
* emergency ("break-glass") access;
* administrative and configuration changes, including changes to logging;
* access by service accounts, integrations and API clients;
* access to the audit log itself.

## Keep PHI out of the log

* Record identifiers of the record and patient. Do not record the contents.
* Do not log request or response bodies, free text, or query strings that carry PHI.
* An audit entry that ties a named user to a patient's record is itself sensitive, and the log as a whole is ePHI. Protect it accordingly.
* Keep the audit trail separate from application and debug logs. They have different readers, retention and sensitivity. See the `secure-coding` topic for keeping PHI out of application logs.

## Protect integrity

An audit trail that can be edited by the people it records proves little.

* Make it append-only, for example with write-once storage or an object lock.
* Send it to a separate account or system that application administrators cannot change.
* Restrict and log access to it.
* Consider hash chaining or signing if you need to demonstrate integrity later.

## Retention

HIPAA sets no retention period for audit logs. The six-year rule applies to required documentation: policies, procedures, and records of actions, activities and assessments (164.316(b)(2)(i)).

Reasons many organizations keep audit logs for six years anyway:

* an individual can ask for an accounting of disclosures going back six years (164.528), and logs often supply it;
* breach investigations look back to when an intrusion began, which can be long before discovery;
* contracts with covered entities and state law may set their own periods.

Choose a period in your risk analysis, write it down and apply it.

## Review

Logging without review does not meet the rule.

* **Define who reviews what, and how often.** Keep evidence that the reviews happen. That evidence is documentation subject to the six-year rule.
* **Alert on patterns** such as:
    * access to many records in a short time, or bulk export;
    * access outside a user's normal role, patients or hours;
    * access to records of employees, relatives or public figures;
    * repeated failed sign-ins, or sign-ins from unexpected locations;
    * use of emergency access;
    * changes to permissions or to logging.
* **Feed findings into incident response.** A suspicious pattern is a possible security incident. See the `breach-response` topic.

## Cloud and vendor logs

* Turn on your cloud provider's audit trails for the accounts and services that hold ePHI, and retain them.
* Confirm that vendors under BAA can give you the access records you need for investigations and accounting requests.

## Accounting of disclosures

A covered entity must be able to tell an individual about certain disclosures of their PHI over the past six years. Disclosures for treatment, payment and health care operations, and those made to the individual, are excluded (164.528(a)(1)). If your system makes disclosures that are not excluded, such as to public health authorities or in response to legal process, record the date, recipient, a description and the purpose.
