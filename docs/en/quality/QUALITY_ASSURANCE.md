# Quality Assurance Matrix

[Українська](../../uk/quality/QUALITY_ASSURANCE.md) | [Русский](../../ru/quality/QUALITY_ASSURANCE.md) | **English**

This matrix defines the minimum checks for changes to the published application. Passing automated checks does not constitute a security certification or guarantee the absence of defects.

| Area | Minimum verification |
| --- | --- |
| Source structure | node scripts/quality-check.mjs |
| Public metadata and documents | node scripts/site-metadata-check.mjs |
| Browser behavior | Chromium smoke workflow and manual checks of changed features |
| Localization | node scripts/localization-check.mjs; Ukrainian, Russian, and English labels, dynamic content, errors, and generated output |
| [Accessibility](ACCESSIBILITY.md) | Keyboard navigation, accessible names, visible focus, contrast, reduced motion, axe-core, and Lighthouse |
| Responsive layout | Narrow mobile viewport, tablet, and desktop |
| Persistence | Reload and restore of preferences, drafts, notes, and archive data |
| Offline behavior | First online visit, cached repeat visit, and service-worker update |
| Security boundaries | Import validation, archive encryption, data limits, safe text rendering, no secrets |
| SEO and distribution | Canonical URLs, hreflang, robots.txt, sitemap.xml, Lighthouse |
| Deployment | GitHub Pages workflow and public HTTPS routes |

## Required CI workflows

- Source quality checks validates source structure, syntax, language manifests, unique identifiers, and local resource references.
- Localization checks verify the three language routes, active generator labels, tool outputs, and the canonical documentation sets.
- Browser smoke tests exercises key interactions in Chromium.
- Deploy static content to Pages publishes the repository's static files.
- Lighthouse site audit reviews performance, accessibility, best practices, and SEO after deployment and on its configured schedule.
- Dependabot checks the versions used by GitHub Actions.

## Manual review

Automated tests cannot fully establish usability, factual accuracy, copyright ownership, legal compliance, or security. Review changes in all three language versions and test the affected feature with realistic but synthetic data. Never use real personal information or production secrets as test fixtures.

Record failures with the affected commit SHA, workflow run, browser version, and reproducible steps. Do not mark a release ready while a required workflow is failing or an unresolved high-impact defect remains.
