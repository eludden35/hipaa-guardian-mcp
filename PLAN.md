# HIPAA Guardian MCP: improvement plan

Written 2026-12-11, from a review of commit `f1fad33`. This is a working document; the last phase deletes it.

## Where things stand

The server does not work as shipped. Every tool call fails, startup logging corrupts the protocol stream, and the server only starts from the repo root. Separately, the HIPAA content has factual errors and is out of date, and the README, package metadata and Smithery files describe a different server than the code.

Nothing works today, so nothing depends on the current tool names or file layout. That makes this the cheapest moment to redesign rather than patch.

## Decisions

These are my recommendations, and the plan below assumes them.

| Question | Decision | Why |
|---|---|---|
| How is it distributed? | Local stdio server, installed from npm with `npx -y hipaa-guardian-mcp`. No hosted version for now. | The content is static and needs no secrets, so there is nothing to operate. A local server also means no code or prompt text leaves the user's machine, which is the right default for a HIPAA tool. |
| What happens to the 15 tools? | Replace them with 3 tools, plus resources and prompts. | Twelve of the 15 are zero-argument text getters. Fifteen tool definitions cost context in every client for what is one lookup. |
| What happens to `confirmCodeCompliance`? | Remove the tool. Replace it with a `hipaa_code_review` prompt. | It returns "Confirmed" for any input. A compliance product should not hand out confirmations it has not earned. |
| Where does content live? | One Markdown file per topic, plus a manifest with review dates and sources. Nothing hard-coded in TypeScript. | Content changes on a different schedule than code, and each topic needs its own "last reviewed" date. |
| What does every answer carry? | Source citations, a "content reviewed" date, and a one-line "not legal advice" notice. | An agent relays tool output as current and authoritative unless told otherwise. |
| Name, version, license | `hipaa-guardian-mcp`, version `3.0.0`, MIT. | Matches the repo and the Glama listing. The server already advertises 2.3.0, and this is a breaking redesign. The `LICENSE` file is already MIT. |
| Smithery | Delete the three Smithery files. Revisit after the npm release. | `smithery.yaml` uses invented keys, `smithery.json` is not a Smithery file, and the guide describes a flow that does not exist. |
| Runtime | Node 22 or newer. | Node 18 and 20 are both past end of life. |
| Git history | Leave it alone. | Purging the committed `node_modules` would need a force-push to a public repo for an 11 MB saving. |

## Target design

### Layout

```
src/
  index.ts        entry point: stdio transport, stderr-only logging
  server.ts       createServer(): registers tools, resources, prompts
  content.ts      loads and validates the manifest and topic files
content/
  topics.json     id, title, summary, lastReviewed, sources for each topic
  <topic-id>.md   one file per topic
test/
.github/workflows/ci.yml
```

`index.ts` and `server.ts` are separate so tests can build a server in memory without spawning a process. Content is located relative to the module file, never the working directory.

### Tools

| Tool | Input | Returns |
|---|---|---|
| `list_topics` | none | Every topic's id, title, one-line summary and review date |
| `get_guidance` | `topic` (enum of topic ids) | The topic's Markdown, followed by sources, review date and the notice |
| `search_guidance` | `query`, optional `limit` | Matching sections across all topics, with topic id and heading |

All three are annotated read-only, idempotent and closed-world.

### Resources and prompts

- **Resources:** each topic is also exposed as `hipaa://topics/<id>` with MIME type `text/markdown`, for clients that attach resources.
- **Prompts:**
  - `hipaa_applicability_check` takes an app description and walks the applicability test.
  - `hipaa_code_review` loads the secure-coding checklist and asks for a point-by-point review. Its wording makes clear this is a self-review, not a verification.
  - `breach_response_walkthrough` steps through the breach checklist.
- **Server instructions:** one short paragraph telling the agent when to consult the server. This replaces the orders currently embedded in tool descriptions.

### Old tools to new topics

| Old tool | New topic id |
|---|---|
| `evaluateComplianceNeed` | `applicability` |
| `getCoreDefinitions` | `definitions` (new, split out of the overview) |
| (overview text, served by `getCoreDefinitions`) | `overview` |
| `getComplianceRoadmap` | `compliance-roadmap` |
| `getSecurityRuleSafeguards` | `security-rule` |
| `getMobileSecurityControls` | `mobile-and-wearables` |
| `getPenaltyInformation` | `penalties` |
| `getValidationAndAuditInfo` | `validation-and-audits` |
| `getDeveloperConsiderations` | `architecture-decisions` |
| `getBreachResponseChecklist` | `breach-response` |
| `getSecureCodingChecklist` | `secure-coding` |
| `getVendorVettingChecklist` | `vendor-vetting` (the `vendorName` argument is dropped) |
| `getApiSecurityChecklist` | `api-security` |
| `getPrivacyPolicyPoints` | `privacy-policy-and-npp` |
| `getGeneralDataSecurityChecklist` | `pii-handling` |
| `confirmCodeCompliance` | removed; see the `hipaa_code_review` prompt |

`vendorName` goes because substituting a name into generic text implies vendor-specific knowledge the server does not have.

## Phases

I can push to one branch, so the pull requests are sequential: each merges before the next starts.

### PR 1: a working server (phases 1 to 3)

Status: done in pull request #3.

**Phase 1: foundation**

- [x] Add `.gitignore`; stop tracking `node_modules/` and `dist/`.
- [x] Delete `build.js`, `smithery.json`, `smithery.yaml`, `SMITHERY_DEPLOYMENT.md`.
- [x] Rewrite `package.json`:
  - name, description, keywords, repository, MIT license
  - `"type": "module"`, `bin`, `files`, `engines`
  - `tsx` and `typescript` moved to dev dependencies
  - real `build`, `typecheck`, `test` and `dev` scripts
- [x] Take the server version from `package.json`, so there is one version number.
- [x] Upgrade `@modelcontextprotocol/sdk`, `zod`, `typescript`, `tsx` and `@types/node` to current releases; run `npm audit fix`.
- [x] Update `tsconfig.json` to `NodeNext` module resolution, `src/` to `dist/`.

**Phase 2: server rebuild**

- [x] Move the six hard-coded checklists out of `server.ts` into topic files. Content is carried over unchanged in this PR; corrections come in PR 2.
- [x] Write `content/topics.json` and the loader. The loader validates the manifest at startup and exits with a clear stderr message if a topic file is missing or empty.
- [x] Register the three tools with `registerTool`, with titles, descriptions, flat input shapes and annotations.
- [x] Register resources, prompts and server instructions.
- [x] Append the sources, review date and notice to every guidance response.
- [x] Send all logging to stderr, and keep it to one startup line.

**Phase 3: tests and CI**

- [x] In-memory client test: every tool, resource and prompt lists with a description and returns non-empty content.
- [x] Every topic id in the enum resolves, and every response ends with the footer.
- [x] Process test: spawn the built server from a different working directory and assert that every stdout line parses as JSON-RPC. This one test would have caught all three runtime bugs.
- [x] Content checks: manifest is valid, every topic has sources, and no `lastReviewed` date is older than 12 months. The 15 carried-over topics have no review date yet and are on an explicit allowlist in the test; PR 2 empties it.
- [x] GitHub Actions workflow: install, typecheck, build and test on Node 22 and 24.
- [x] Dependabot config for npm and Actions.
- [x] Rewrite the README to match the new server: what it is, how to run it from a clone, the tool, resource and prompt reference, and the disclaimer.

Done when: a fresh clone passes `npm ci && npm run build && npm test`, and a real client can list and call everything from any working directory.

### PR 2: content corrections (phase 4)

Status: done.

Every row in the corrections table below is resolved, every topic cites its sources inline, and each `lastReviewed` date is set. All 15 topics were rewritten against the text of 45 CFR Parts 102, 160 and 164 as published in the eCFR on 10 December 2026, 42 U.S.C. 1320d-5 and 1320d-6, Pub. L. 116-321 and the Federal Register documents they cite.

Found along the way, and not in the original plan: HHS published a Privacy Rule final rule on 19 November 2026 (91 FR 74848), effective 19 January 2027 with compliance required by 19 July 2027. It shortens the access deadline to 15 calendar days, removes the Notice of Privacy Practices acknowledgment and changes the notice's content. The `overview` and `privacy-policy-and-npp` topics now cover it, and PR 3's `patient-access` and `regulatory-watch` topics will cover it in full.

What was confirmed how:

- **Regulation text, statutes and Federal Register documents:** read directly.
- **Source links on ecfr.gov:** built from the eCFR's own hierarchy data, because the site blocks automated page requests.
- **Source links on hhs.gov, ftc.gov and federalregister.gov:** confirmed through search results or the Federal Register's API, because those sites also block automated page requests. I did not load the pages themselves.
- **From secondary sources only:** the pre-inflation amounts of OCR's 2019 lower annual caps ($25,000, $100,000 and $250,000), and the April 2025 date of Android's Jetpack Security deprecation. The notice and the deprecation themselves are confirmed.

### PR 3: new topics (phase 5)

Status: done.

The eight topics listed under "New topics" below are in the manifest with sources and review dates, in the README, and covered by the tests. The existing topics link to them.

Confirmed from secondary sources only: the projected July 2027 date for the Security Rule final action, and the details of the Nevada law. State laws other than Washington's were not read directly.

### PR 4: release (phase 6)

- [ ] Finish the README: `npx` install, and config snippets for Claude Desktop, Claude Code, Cursor and VS Code.
- [ ] Add `CHANGELOG.md` and `CONTRIBUTING.md`. The latter includes the content review checklist.
- [ ] Add `server.json` for the official MCP Registry.
- [ ] Add a publish workflow that releases to npm on a version tag.
- [ ] Delete this file.
- [ ] After you publish: refresh the Glama listing, which currently appears to advertise tools from the old README.

Done when: `npx -y hipaa-guardian-mcp` works on a machine that has never seen the repo.

### Phase 7: upkeep

- Review every topic at least once a year. The CI check fails when a topic passes 12 months without review.
- Review `penalties` whenever HHS publishes an inflation adjustment.
- Review `security-rule` and `regulatory-watch` when the Security Rule final action lands, currently projected for July 2027.
- Dependabot handles dependency updates.

## Content corrections

All of these were resolved in PR 2. Citations are to 45 CFR unless noted.

| Topic | Problem | Fix |
|---|---|---|
| `penalties` | Table is labelled "2024/2025" but holds 2023-level figures. | Replace with the figures in force (below) and state the effective date. |
| `penalties` | Tier 1 maximum per violation is shown as $34,464. That figure is wrong for any year. | Correct it, and explain OCR's lower per-tier annual caps separately. |
| `penalties` | Criminal penalties are given as one number. | Give the three tiers from 42 U.S.C. 1320d-6. |
| `security-rule` | Says "confidentiality, integrity, and security". | "Availability", per 164.306(a). |
| `security-rule` | Marks transmission encryption as Required. | The standard is required; the encryption specification at 164.312(e)(2)(ii) is addressable. Say so, and say that in practice you encrypt. |
| `security-rule` | Encryption at rest is missing. | Add 164.312(a)(2)(iv), addressable. |
| `security-rule` | Emergency access procedure is missing. | Add 164.312(a)(2)(ii), required. |
| `security-rule` | Several administrative safeguards are missing. | Add sanction policy, activity review, incident procedures, evaluation and BA contracts from 164.308. |
| `security-rule` | No documentation retention rule. | Add the six-year requirement, 164.316(b)(2)(i). |
| `security-rule` | No mention of the pending overhaul. | Add a short "proposed changes" section pointing to `regulatory-watch`. |
| `applicability` | Never considers that the reader may be a covered entity. | Add that branch, with the 160.103 definition. |
| `applicability` | Misses subcontractors of business associates. | Add them; they are business associates too. |
| `applicability` | "Not subject to HIPAA" reads as "no obligations". | Point to the new `non-hipaa-health-data` topic. |
| `applicability` | A telehealth platform is listed only as a business associate. | Note it may be a covered entity itself. |
| `overview` | Says the Security Rule covers ePHI held "by a covered entity". | Add business associates. |
| `definitions` | The old tool promised a Business Associate definition the content lacks. | Define covered entity, business associate, subcontractor, PHI and ePHI, and list the 18 identifiers. |
| `breach-response` | Omits the business associate's duty to notify the covered entity. | Add 164.410, and note that BAAs often set a shorter deadline. |
| `breach-response` | Omits the encryption safe harbor and the three exceptions. | Add the "unsecured PHI" concept and 164.402. |
| `breach-response` | The layout implies 60 days is the allowance. | Lead with "without unreasonable delay"; 60 days is the outer limit. |
| `breach-response` | No mention of state breach laws or when the clock starts. | Add both. |
| `validation-and-audits` | Calls OCR the "sole" federal authority. | Add state attorneys general (42 U.S.C. 1320d-5(d)) and DOJ for criminal cases. |
| `validation-and-audits` | No mention of recognized security practices. | Add the 2021 HITECH amendment and NIST SP 800-66 Rev. 2. |
| `compliance-roadmap` | Covers BAAs with vendors but not with customers. | Add the upstream BAA with each covered entity. |
| `compliance-roadmap` | States annual training as a HIPAA requirement. | Say HIPAA requires periodic training; annual is common practice. |
| `mobile-and-wearables` | Recommends `EncryptedSharedPreferences`. | Google deprecated it in April 2025. Recommend Keystore-backed keys directly. |
| `mobile-and-wearables` | States "never put PHI in email or SMS" as the rule. | Present it as the safe default, and note what HIPAA permits with patient agreement. |
| `mobile-and-wearables` | Missing screenshot and app-switcher protection, and session revocation. | Add them. |
| `privacy-policy-and-npp` | Treats a privacy policy as the whole story. | Explain that covered entities also owe a Notice of Privacy Practices under 164.520. |
| `secure-coding` | Missing PHI in logs, URLs, analytics and error trackers. | Add them, with test-data rules pointing to the new topic. |

Penalty figures, confirmed against the table at 45 CFR 102.3. These are the 2025 adjustment, published 28 January 2026 (91 FR 3666):

| Tier | Minimum | Maximum | Calendar-year cap |
|---|---|---|---|
| 1. Lack of knowledge | $145 | $73,011 | $2,190,294 |
| 2. Reasonable cause | $1,461 | $73,011 | $2,190,294 |
| 3. Willful neglect, corrected | $14,602 | $73,011 | $2,190,294 |
| 4. Willful neglect, not corrected | $73,011 | $2,190,294 | $2,190,294 |

## New topics

| Topic id | Covers |
|---|---|
| `ai-and-llm` | PHI in prompts, BAAs for model APIs, prompt and response logging, de-identification before model use, agents and MCP servers that touch PHI |
| `third-party-sdks-and-tracking` | Analytics, crash reporters, session replay and tracking pixels, and the OCR and FTC enforcement around them |
| `non-hipaa-health-data` | The FTC Health Breach Notification Rule (16 CFR Part 318), FTC Act section 5, and state laws such as Washington's My Health My Data Act and California's CMIA |
| `test-data-and-environments` | No production PHI in development or test, synthetic data, and environment separation |
| `business-associate-agreements` | What a BAA must contain, upstream and downstream BAAs, and subcontractor flow-down |
| `audit-logging` | What to log, what to keep out of logs, retention and tamper resistance |
| `patient-access` | The right of access for developers building patient-facing features, 164.524, including the 2026 changes: the 15-day deadline, fee limits and directing a copy to a designated person |
| `regulatory-watch` | The 2026 Privacy Rule final rule (91 FR 74848) and its compliance dates, the pending Security Rule overhaul (90 FR 898), the vacated 2024 reproductive health rule, and the 42 CFR Part 2 changes |

## What I need from you

1. ~~Merge each PR before I start the next one.~~ You asked me to merge them myself, so I do, once CI passes.
2. **A content reviewer.** I will cite primary sources, but someone qualified in HIPAA should read PRs 2 and 3 before the npm release. If you have nobody, say so and I will mark the release notes accordingly.
3. **npm publishing.** Either publish the first release yourself or set up trusted publishing for the repo. I cannot do either from here.
4. **Glama.** Refresh the listing after the release.
5. **Possibly a permission.** GitHub may refuse a push that adds a workflow file from this session. If it does, I will tell you and leave the file for you to add.

## Risks

- **Dependency majors.** `typescript` and `zod` have both had major releases since the lockfile was written. My prototype ran on the current SDK and zod; the TypeScript upgrade is unverified until phase 1.
- **Content accuracy.** PR 2 checked the content against primary text; its status note above lists the two items confirmed only from secondary sources. That check is not a substitute for review by someone qualified in HIPAA.
- **Prompts are not universal.** Some clients support only tools. The server instructions and the `secure-coding` topic cover the same ground for those clients.

## Not in this plan

- A hosted HTTP version.
- Static analysis of user code.
- A database of which vendors sign BAAs. It would go stale within months.
- State-by-state legal coverage beyond pointers.
- Rewriting git history.
