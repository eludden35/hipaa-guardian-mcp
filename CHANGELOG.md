# Changelog

Notable changes to this project. Versions follow [semantic versioning](https://semver.org/).

## 3.0.0

Not yet published to npm.

A rebuild. Earlier versions did not work: every tool call failed, and the server wrote log lines into the protocol stream.

### Breaking changes

- **Three tools replace fifteen.** `list_topics`, `get_guidance` and `search_guidance` replace the per-topic tools. Clients that called the old tool names must change.
- **`confirmCodeCompliance` is removed.** It returned "Confirmed" for any input. The `hipaa_code_review` prompt replaces it and does not claim to verify code.
- **Node.js 22 or newer is required.**
- **The package is renamed** from `ultimate-hipaa-guide-mcp-server` to `hipaa-guardian-mcp`.
- **Smithery configuration is removed.** The server runs locally over stdio.

### Added

- Resources: every topic at `hipaa://topics/<id>`.
- Prompts: `hipaa_applicability_check`, `hipaa_code_review` and `breach_response_walkthrough`.
- Eight topics: `business-associate-agreements`, `patient-access`, `audit-logging`, `test-data-and-environments`, `third-party-sdks-and-tracking`, `ai-and-llm`, `non-hipaa-health-data` and `regulatory-watch`.
- Sources and a last-checked date on every answer, and a notice that the guidance is not legal advice.
- Coverage of the Privacy Rule final rule published on 19 November 2026 (91 FR 74848).
- A test suite and CI on Node.js 22 and 24.
- `server.json` for the MCP Registry, and a release workflow.

### Fixed

- Tool registration, so that calls succeed and tools carry descriptions and input schemas.
- Logging, which now goes to stderr and no longer corrupts the protocol stream.
- Content loading, which no longer depends on the directory the server is started from.
- Content errors in the original fifteen topics. The largest:
    - civil penalty amounts, which were wrong for every year;
    - the Security Rule safeguards, several of which were missing or mislabelled as required;
    - breach notification, which omitted the business associate's duties, the definition of a breach and the encryption safe harbor;
    - the Android storage advice, which recommended a deprecated library.

### Removed

- `node_modules` and build output from the repository.

### Content review

Every topic was checked against the regulation text and the other sources it cites on 14 December 2026. That check was not done by a lawyer or a HIPAA professional.
