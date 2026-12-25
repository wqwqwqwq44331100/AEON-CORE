# Contributing to AEON CORE

[Українська](../../uk/community/CONTRIBUTING.md) | [Русский](../../ru/community/CONTRIBUTING.md) | **English**

Thank you for taking the time to improve AEON CORE. The project is maintained as a static, browser-based application. The repository is public, but the project uses a custom proprietary personal and non-commercial license; it is not an OSI-approved open-source project.

## Before proposing a change

1. Read LICENSE, SECURITY.md, PRIVACY.md, and the Ukrainian editions where relevant.
2. Open an issue describing the problem or proposed improvement.
3. Obtain written permission from the relevant rights holder before publishing a modified version, derivative work, or contribution where the current license requires it.
4. Do not submit third-party assets, fonts, code, or text unless their licenses permit the intended use.

Opening a public repository does not grant permission to redistribute, mirror, rehost, or commercially use the project.

## Development principles

- Extend the existing implementation; do not replace the architecture or introduce a framework without an approved design.
- Keep the Ukrainian, Russian, and English interfaces and user-facing generated output aligned.
- Keep personal content and preferences in the browser unless a separately reviewed privacy design authorizes another approach.
- Do not add analytics, telemetry, remote AI calls, external scripts, or network dependencies without explicit approval and a privacy review.
- Preserve archive encryption, import validation, size limits, and service-worker behavior.
- Do not describe procedural generation as a hosted AI model, fact-checking service, or live research service.
- Avoid code comments unless they are explicitly requested.

## Local checks

The project has no application build step or runtime package installation.

Run the source and metadata checks:

~~~bash
node scripts/quality-check.mjs
node scripts/site-metadata-check.mjs
~~~

For Chromium browser tests, install the test runner locally and run:

~~~bash
npm install --no-save --no-package-lock playwright
npx playwright install chromium
node scripts/browser-smoke.mjs
~~~

Do not commit node_modules, generated browser profiles, local backups, credentials, or test artifacts.

## Pull request checklist

- Explain the user-visible behavior and why the change is needed.
- Identify the affected language pages, browser modules, styles, cache entries, and tests.
- Keep equivalent wording across Ukrainian, Russian, and English.
- Add or update tests for behavior changes.
- Run both source checks and relevant browser tests.
- Check keyboard operation, reduced-motion behavior, small screens, and persisted preferences where relevant.
- Do not include personal data, secrets, API keys, private tokens, or real user archives.
- Confirm that the proposed change is compatible with the project's current license.

A pull request may be closed or declined when it lacks required permissions, breaks the project's privacy boundaries, or cannot be validated safely.
