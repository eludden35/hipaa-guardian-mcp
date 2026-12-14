# HIPAA Secure SDLC Checklist

Questions to ask of any feature or change that touches PHI. Each maps to a Security Rule or Privacy Rule requirement where one exists. The checklist prompts a review. It does not verify code.

## Data collection and flow

1. **Minimum necessary.** Does the feature collect, use and disclose only the PHI it needs (45 CFR 164.502(b))?
2. **Data map.** Is every place this PHI will be stored or sent known, and reflected in the risk analysis (164.308(a)(1)(ii)(A))?
3. **Third parties.** Does any PHI go to a vendor, SDK or API? Is a BAA in place with each one (164.502(e))?

## Access

4. **Authentication.** Is every endpoint and screen that exposes PHI behind authentication (164.312(d))? Is multi-factor authentication available for workforce and administrator access?
5. **Authorization.** Does the server check that the signed-in user may access the specific record requested, not only that they are signed in (164.312(a)(1))?
6. **Unique users.** Does each person have their own account, with no shared logins (164.312(a)(2)(i))?
7. **Sessions.** Do sessions expire after inactivity, and can they be revoked (164.312(a)(2)(iii))?
8. **Emergency access.** Is there a controlled, logged way to reach ePHI in an emergency (164.312(a)(2)(ii))?

## Protection

9. **In transit.** Is PHI sent only over TLS 1.2 or later, including between internal services (164.312(e)(1))?
10. **At rest.** Is PHI encrypted where it is stored, including backups, caches, queues and exports (164.312(a)(2)(iv))? Are keys kept apart from the data?
11. **Integrity.** Is PHI protected against improper alteration or destruction (164.312(c)(1))?
12. **Secrets.** Are credentials and keys kept in a secrets manager, out of source code and logs?

## Places PHI leaks

13. **Logs.** Are application logs, traces and metrics free of PHI?
14. **URLs.** Are identifiers and PHI kept out of URLs and query strings, which end up in logs, browser history and referrer headers?
15. **Errors.** Do error messages and error-tracking reports omit PHI? For example, "User jane@example.com not found" discloses information, and "Invalid username or password" does not.
16. **Analytics and tracking.** Is PHI kept out of analytics events, tag managers, pixels and session replay? See the `third-party-sdks-and-tracking` topic.
17. **Notifications.** Are emails, SMS and push notifications free of PHI unless the individual has asked otherwise?
18. **AI services.** Is PHI sent only to model providers that have signed a BAA, and under settings the BAA covers? See the `ai-and-llm` topic.

## Records and recovery

19. **Audit logging.** Does the code record who did what to which record and when, for reads as well as writes (164.312(b))? Are the logs protected from alteration, and does someone review them (164.308(a)(1)(ii)(D))? HIPAA sets no retention period for audit logs. The six-year rule applies to required documentation (164.316(b)(2)(i)). Many organizations keep audit logs for six years to match, and your risk analysis should set the period. See the `audit-logging` topic.
20. **Backup and recovery.** Is new PHI storage covered by backups, and has restoring it been tested (164.308(a)(7))?
21. **Deletion and disposal.** Can PHI be deleted or returned when retention ends or a contract terminates, including from backups and vendor systems (164.310(d)(2)(i), 164.504(e)(2)(ii)(J))?

## Development practice

22. **Test data.** Do development, test and demonstration environments use synthetic or de-identified data instead of production PHI (164.514(b))? See the `test-data-and-environments` topic.
23. **Input handling.** Are inputs validated, and outputs encoded, to prevent injection?
24. **Dependencies.** Are third-party libraries scanned for known vulnerabilities and updated?
25. **Review.** Has someone who understands the PHI data flow reviewed the change?
