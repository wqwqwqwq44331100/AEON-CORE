# Release Runbook

[Українська](../../uk/operations/RELEASE_RUNBOOK.md) | [Русский](../../ru/operations/RELEASE_RUNBOOK.md) | **English**

## Release model

The project currently deploys the main branch continuously through GitHub Actions. The repository does not yet publish formal versioned release artifacts. A GitHub Release or version tag should be created only after the maintainer approves the version number and release notes.

## Before release

1. Review the diff and confirm that only intended files changed.
2. Check the custom project license and all third-party asset notices.
3. Run node scripts/quality-check.mjs.
4. Run node scripts/site-metadata-check.mjs.
5. Run node scripts/documentation-link-check.mjs.
6. Run node scripts/accessibility-check.mjs.
7. Run node scripts/localization-check.mjs.
8. Run the Chromium suite using the commands in CONTRIBUTING.md.
9. Check Ukrainian, Russian, and English pages, language switching, mobile layout, keyboard access, and reduced-motion behavior.
10. Verify local data, archive encryption, import limits, export contents, and restore behavior when related code changed.
11. Confirm that no credentials, user data, generated backups, or local browser files are included.

## Deployment

1. Merge or push the reviewed change to main.
2. Check the Source quality checks and Browser smoke tests workflows.
3. Check Deploy static content to Pages.
4. Open the deployment URL and test the root, /uk/, /ru/, and /en/ routes.
5. Review the Lighthouse workflow result triggered after a successful Pages deployment.
6. Verify robots.txt and sitemap.xml.

## Rollback

If a deployment introduces a material regression, revert the offending commit on main and allow the Pages workflow to deploy the corrected tree. Do not remove or rewrite unrelated history. Re-run source, browser, deployment, and Lighthouse checks after the rollback.

## Versioning and release notes

When formal releases are introduced, use a consistent version scheme and publish notes containing:

- Added features and user-visible changes.
- Fixes and compatibility changes.
- Privacy, storage, and security implications.
- Known limitations and migration or backup instructions.
- The commit SHA and supported published URL.

Do not claim a release is security-audited, certified, or fully compatible with every browser unless that has been independently established.
