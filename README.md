# HIPAA Guardian MCP Server

A [Model Context Protocol](https://modelcontextprotocol.io/) server that gives coding agents reference guidance on HIPAA while they build healthcare software. It runs locally over stdio, needs no API keys, and sends nothing off your machine.

<a href="https://glama.ai/mcp/servers/@eludden35/hipaa-guardian-mcp">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/@eludden35/hipaa-guardian-mcp/badge" alt="HIPAA Guardian Server MCP server" />
</a>

> **Content status.** Every topic was checked against the regulation text and the other sources it cites on 14 December 2026. Each answer lists those sources and that date. The check was not done by a lawyer or a HIPAA professional, so have someone qualified confirm anything you rely on.

This server provides general guidance for developers. It is not legal advice, and using it does not make an application compliant.

## What it provides

### Tools

| Tool | Input | Returns |
|---|---|---|
| `list_topics` | none | Every topic's id, summary and the date it was last checked |
| `get_guidance` | `topic` | The full guidance for one topic, with its sources and the date it was last checked |
| `search_guidance` | `query`, optional `limit` (1 to 10, default 5) | The best-matching sections across all topics |

All three are read-only.

### Topics

| Id | Covers |
|---|---|
| `applicability` | A step-by-step test for whether an application is subject to HIPAA, and what applies if it is not |
| `overview` | The main HIPAA rules and amendments, and individuals' rights |
| `definitions` | Covered entity, business associate, PHI and other core terms, and de-identification |
| `compliance-roadmap` | Seven organizational steps toward compliance |
| `security-rule` | Administrative, physical and technical safeguards, and which are required or addressable |
| `architecture-decisions` | Cloud shared responsibility, staying inside a provider's BAA, and building versus buying controls |
| `mobile-and-wearables` | Storage, transmission, notifications, sessions and SDKs on mobile and wearable devices |
| `secure-coding` | A checklist for code that touches PHI |
| `api-security` | A general API security checklist |
| `pii-handling` | A checklist for personal data that is not PHI |
| `vendor-vetting` | What to check before sending PHI to a vendor, starting with the BAA |
| `breach-response` | What to do after a suspected breach: whether it is reportable, who notifies whom, and by when |
| `penalties` | Civil penalty tiers with current amounts, state enforcement and criminal liability |
| `validation-and-audits` | Why there is no HIPAA certification, who enforces the rules, and how audits are used |
| `privacy-policy-and-npp` | The HIPAA Notice of Privacy Practices, and what a privacy policy should cover |
| `business-associate-agreements` | When a BAA is required, what it must contain, and what is left to negotiation |
| `patient-access` | The right of access, before and after the July 2027 changes, and how to build for it |
| `audit-logging` | What to record, keeping PHI out of logs, integrity, retention and review |
| `test-data-and-environments` | Synthetic and de-identified data, and keeping PHI out of non-production systems |
| `third-party-sdks-and-tracking` | Analytics, pixels and SDKs that can disclose PHI, and how to control them |
| `ai-and-llm` | Model providers as business associates, prompts and logs, agents and coding assistants |
| `non-hipaa-health-data` | The FTC and state rules for health apps that HIPAA does not cover |
| `regulatory-watch` | Recent, pending and unsettled rule changes, with dates |

### Resources

Each topic is also available as a Markdown resource at `hipaa://topics/<id>`, for clients that attach resources to a conversation.

### Prompts

| Prompt | Arguments | What it does |
|---|---|---|
| `hipaa_applicability_check` | `appDescription` | Walks an application through the applicability test |
| `hipaa_code_review` | optional `focus` | Reviews code point by point against the secure coding checklist |
| `breach_response_walkthrough` | optional `situation` | Steps through the breach response checklist |

`hipaa_code_review` is a self-review aid. It does not verify code or certify compliance.

## Install

The server needs Node.js 22 or newer. It runs on your machine over stdio and makes no network requests.

> The first npm release has not been published yet. Until it is, use [Run from a clone](#run-from-a-clone).

Every client below runs the same command: `npx -y hipaa-guardian-mcp`.

**Claude Code**

```bash
claude mcp add hipaa-guardian -- npx -y hipaa-guardian-mcp
```

**Claude Desktop**

Add this to `claude_desktop_config.json` (Settings, then Developer, then Edit Config), and restart the app:

```json
{
  "mcpServers": {
    "hipaa-guardian": {
      "command": "npx",
      "args": ["-y", "hipaa-guardian-mcp"]
    }
  }
}
```

**Cursor**

Add the same `mcpServers` block to `.cursor/mcp.json` in your project, or to `~/.cursor/mcp.json` for every project.

**VS Code**

Add this to `.vscode/mcp.json` in your workspace:

```json
{
  "servers": {
    "hipaa-guardian": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "hipaa-guardian-mcp"]
    }
  }
}
```

**Other clients**

Any client that can start a stdio server works. Give it the command `npx` with the arguments `-y hipaa-guardian-mcp`.

### Run from a clone

```bash
git clone https://github.com/eludden35/hipaa-guardian-mcp.git
cd hipaa-guardian-mcp
npm ci
npm run build
```

Then use `node` as the command and the absolute path to `dist/index.js` as its argument. For example, in Claude Code:

```bash
claude mcp add hipaa-guardian -- node /absolute/path/to/hipaa-guardian-mcp/dist/index.js
```

### Check that it works

Ask your agent to "list the HIPAA Guardian topics". It should call `list_topics` and show 23 topics.

## Development

```bash
npm run dev         # run from source
npm run typecheck   # type-check src and test
npm test            # build, then run the test suite
```

```
src/
  index.ts        entry point: stdio transport, logs to stderr only
  server.ts       registers tools, resources and prompts
  content.ts      loads, validates, renders and searches topics
content/
  topics.json     id, title, summary, review date and sources for each topic
  <id>.md         one Markdown file per topic
test/
scripts/
  check-release.mjs   checks that a tag, package.json and server.json agree
server.json       metadata for the MCP Registry
```

stdout carries the protocol stream, so nothing in `src/` may write to it. A test runs the built server and fails if any stdout line is not JSON-RPC.

To add or change a topic, or to cut a release, see [CONTRIBUTING.md](CONTRIBUTING.md). Changes are listed in [CHANGELOG.md](CHANGELOG.md).

## Reporting a content error

If something here is wrong or out of date, please [open an issue](https://github.com/eludden35/hipaa-guardian-mcp/issues) with a link to the regulation or official guidance that shows it.

## Resources

- [HHS: HIPAA for Professionals](https://www.hhs.gov/hipaa/for-professionals/index.html)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)

## License

[MIT](LICENSE)
