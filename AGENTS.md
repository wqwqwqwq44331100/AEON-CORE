# Repository instructions

## Project model

- AEON CORE is a static, client-side browser application hosted on GitHub Pages.
- The root `index.html` is a language gateway. The Ukrainian, Russian, and English applications live in `uk/index.html`, `ru/index.html`, and `en/index.html`, with ordered shared CSS modules in `assets/css/` and browser modules in `assets/js/`. The project has no application backend or remote AI service.
- Preserve the existing architecture and extend the current implementation. Do not replace the application with a new framework or rewrite it from scratch.
- Keep CSS modules numbered in loading order and synchronized across the root gateway and all three language pages, and the service-worker cache.
- Keep newly added code free of comments unless comments are explicitly requested.
- Avoid adding runtime dependencies. Prefer browser APIs and Node built-ins for repository tooling.

## Localization

- Ukrainian, Russian, and English are supported. Every new visible label, button, title, placeholder, status, generated tool output, dialog, and error message must work in all three languages.
- Keep Ukrainian, Russian, and English strings in `assets/js/21-language.js` or provide an explicit language-aware implementation for dynamically created UI.
- Dynamic generators must provide language-specific output; do not rely on translating only the visible static DOM.
- Keep input attributes such as `placeholder`, `title`, and `aria-label` covered by the translator.
- Test a language switch after dynamic content has been created, not only on the initial page.

## Product and data boundaries

- The built-in generators use local templates and procedural logic. Do not describe or implement them as a connected AI model.
- Do not add external API calls, analytics, telemetry, or remote services without an explicit product requirement and privacy review.
- Never place API keys, credentials, or private tokens in `index.html` or other client-side files.
- Keep user data local unless an explicitly approved backend is designed.
- Do not claim that the security dashboard, checksum, or SIG value is an independent security audit or a cryptographic digital signature.

## Security and storage

- The custom-password archive uses Web Crypto AES-256-GCM with PBKDF2-SHA-512. Preserve authenticated encryption and secure random salt/IV generation.
- The device-key mode is not an independent protection boundary against access to the same browser profile or origin.
- Toolbox notes, editor drafts, reading notes, preferences, JSON exports, and Markdown exports are separate from the encrypted archive.
- Validate and normalize imported files before using their contents. Preserve existing size limits.
- Do not weaken the Content Security Policy or introduce remote scripts without a reviewed need.

## Documentation and validation

- The ordered browser modules now extend through `30-storyboard-studio.js`; keep `uk/index.html`, `ru/index.html`, `en/index.html`, `sw.js`, quality checks, and browser smoke tests synchronized when adding modules.
- New customization and prompt-library UI must support Ukrainian, Russian, and English and persist only approved non-secret preferences locally. Cross-device profile transfer is explicit JSON export/import with checksum validation; do not add background cloud synchronization or transfer credentials.

- Keep the Ukrainian, Russian, and English README documents aligned in meaning and feature coverage.
- Keep the Ukrainian, Russian, and English SECURITY documents aligned in security claims and limitations.
- Keep the Research Lab and Storyboard Studio modules available in Ukrainian, Russian, and English, local-only, and included in the page bundles and service-worker cache.
- Run `node scripts/quality-check.mjs`, `node scripts/site-metadata-check.mjs`, `node scripts/documentation-link-check.mjs`, and `node scripts/accessibility-check.mjs` after modifying application, documentation, or validation code.
- Review GitHub Actions, Dependabot, CodeQL, and Lighthouse results before treating a change as complete.
- Lighthouse measures performance and accessibility; it does not automatically optimize the application.
