# General API Security Checklist

This is general security practice based on the OWASP API Security Top 10 (2023). It is not specific to HIPAA. An API that handles ePHI must also meet the Security Rule; see the `security-rule` and `secure-coding` topics.

1. **Authorize access to each object.** On every request, check that the caller may access the specific record requested. Broken object-level authorization is the most common serious API flaw: user A reads user B's data by changing an ID.
2. **Authorize each function and each field.** Check permission for the action as well as the record, especially for administrative endpoints. Return only the fields the caller is entitled to see, and do not let clients set fields they should not control.
3. **Use standard authentication.** Use an established mechanism such as OAuth 2.0 or OpenID Connect, with a maintained library. Do not write your own. Keep tokens short-lived, validate them on every request and support revocation.
4. **Validate input.** Check type, format, length and range against a schema, and reject what does not conform. Use parameterized queries.
5. **Limit resource use.** Apply rate limits, payload size limits and pagination limits to resist brute-force attacks and denial of service.
6. **Use TLS everywhere.** Require TLS 1.2 or later for every endpoint, including internal ones.
7. **Handle errors carefully.** Return generic messages. Do not expose stack traces, queries or internal names.
8. **Configure securely.** Disable unused methods and debug endpoints, restrict CORS to known origins, and set security headers such as `Strict-Transport-Security` and `X-Content-Type-Options`.
9. **Guard outbound requests.** If the API fetches URLs supplied by a client, restrict the destinations to prevent server-side request forgery.
10. **Keep an inventory.** Know every API version and environment that is exposed. Retire old versions.
11. **Treat third-party APIs as untrusted.** Validate the data you receive from other services as you would user input.
12. **Log and monitor.** Record requests, authentication failures and authorization failures, without recording sensitive data in the logs. Alert on unusual patterns.
