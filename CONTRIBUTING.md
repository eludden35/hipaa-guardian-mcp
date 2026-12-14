# Contributing

## Setup

You need Node.js 22 or newer.

```bash
npm ci
npm run typecheck
npm test
```

`npm test` builds the server first, because one test runs the built entry point.

## Code

- Nothing in `src/` may write to stdout. It carries the protocol stream. Log to stderr.
- Tools are read-only and take no network or file access beyond the bundled content.
- The server must not claim to confirm, certify or verify compliance. A test checks tool output for this.

## Content

Guidance lives in `content/`: one Markdown file per topic, and `topics.json` with each topic's title, summary, sources and review date.

### Changing a topic

1. Edit `content/<id>.md`.
2. Check every statement you add or change against a primary source. See the checklist below.
3. Update the topic's `sources` in `content/topics.json` if they changed.
4. Set `lastReviewed` to today's date only if you rechecked the whole topic. Otherwise leave it.
5. Run `npm test`.

### Adding a topic

1. Add `content/<id>.md`, starting with a `# ` heading.
2. Add an entry to `content/topics.json` with a summary, sources and `lastReviewed`.
3. Add a row to the topic table in `README.md`, and update the topic count under "Check that it works".
4. Link to it from related topics, written as: the `` `<id>` `` topic.
5. Run `npm test`.

### Review checklist

- [ ] Each legal statement cites its source in the text: a CFR section, a U.S. Code section, a Federal Register page or named agency guidance.
- [ ] You read the cited text yourself. The eCFR shows the regulations as currently amended.
- [ ] Dates are explicit. Write "from 19 July 2027", not "soon" or "recently".
- [ ] Proposed rules are described as proposals, with the date you checked their status.
- [ ] Dollar amounts and deadlines name the rule and the adjustment they come from.
- [ ] What HIPAA requires is kept apart from common practice. Say "HIPAA requires" only when it does.
- [ ] Anything you could confirm only from a secondary source is noted in the pull request.
- [ ] Every link in `sources` opens the document it names.
- [ ] The topic does not tell the reader they are compliant, and does not give advice for a specific situation.

### Yearly review

The tests fail when a topic's `lastReviewed` date is more than a year old. To review a topic, reread it against its sources, fix what has changed, and set the date. Also review:

- `penalties`, when HHS publishes an inflation adjustment to 45 CFR 102.3;
- `security-rule` and `regulatory-watch`, when HHS acts on the proposed Security Rule changes;
- `patient-access`, `privacy-policy-and-npp`, `business-associate-agreements` and `regulatory-watch`, after 19 July 2027, to drop the text about the earlier rule.

## Releasing

Releases go to npm and then to the MCP Registry.

### One-time setup

1. **Publish the first version by hand.** npm needs the package to exist before it can be linked to this repository. From a clean checkout of `main`:

    ```bash
    npm ci
    npm login
    npm publish
    ```

2. **Push the tag for that version,** for example `v3.0.0`. The release workflow sees that the version is already on npm, skips the upload and publishes `server.json` to the MCP Registry.
3. **Remove the "not yet published" note** from the Install section of `README.md` and from `CHANGELOG.md`.
4. **Turn on trusted publishing shortly before the second release.** On npmjs.com, open the package's settings and add a trusted publisher: GitHub Actions, this repository, and the workflow filename `release.yml`. Allow `npm publish`. npm drops the configuration if no release uses it within two days, so set it up when you are ready to release.

### Each release

1. Set the new version in `package.json` and in both places in `server.json`. Run `npm install` to update the lockfile.
2. Add a section to `CHANGELOG.md`.
3. Merge to `main`.
4. Tag and push:

    ```bash
    git tag v3.0.1
    git push origin v3.0.1
    ```

The release workflow checks that the tag matches the versions, runs the tests, publishes to npm and then publishes `server.json` to the MCP Registry. If the npm step fails, nothing is published. If the registry step fails, the npm release stands, and the workflow can be re-run: it skips a version that is already on npm.

After a release, refresh any third-party directory listings, which do not update themselves.
