# AEON CORE

[Українська](../uk/README.md) · [Русский](../ru/README.md) · **English**

AEON CORE is a local-first, browser-based workspace for philosophical idea generation, structured writing, procedural visual art, synthesized ambient audio, reading, and personal archiving.

**Live application:** https://wqwqwqwq44331100.github.io/AEON-CORE/

**Ukrainian interface:** [Open `/uk/`](https://wqwqwqwq44331100.github.io/AEON-CORE/uk/) · The root route redirects to the Ukrainian version.

**Project owner:** Ivan Rozumnyi  
**Public contact:** exmoril.one@gmail.com  
**Initial operating and distribution country:** Ukraine

**Security policy:** [Українська](../uk/legal/SECURITY.md) | [Русский](../ru/legal/SECURITY.md) | [English](legal/SECURITY.md)

**License:** [Українська](../uk/legal/LICENSE.md) | [Русский](../ru/legal/LICENSE.md) | [English](legal/LICENSE.md)

The application is a static client-side project. Its generators use templates, seeded procedural logic, Canvas, and browser APIs. It is not a hosted AI model, chatbot, research engine, or fact-checking service.

## Project handbook

- [Documentation index](../README.md)
- [Contributing](community/CONTRIBUTING.md)
- [Code of Conduct](community/CODE_OF_CONDUCT.md)
- [Privacy and data handling](legal/PRIVACY.md)
- [Support](community/SUPPORT.md)
- [Promotion kit](marketing/PROMOTION_KIT.md)
- [Legal documents index](legal/README.md)
- [Website terms](legal/TERMS_OF_USE.md)
- [Copyright notice](legal/COPYRIGHT.md)
- [Legal notice](legal/LEGAL_NOTICE.md)
- [Ukraine compliance checklist](legal/UA_COMPLIANCE_CHECKLIST.md)
- [Accessibility statement](quality/ACCESSIBILITY.md)

## Product areas

### 1. Core generator

The Core workspace creates short conceptual and philosophical text blocks from built-in topic, language, and composition data. It also creates procedural visual compositions in the browser.

Available controls include:

- Generate a new block, move through the block history, or start automatic generation.
- Open a block through its URL identifier and copy or share its link.
- Save generated blocks to the local archive.
- Download a generated visual as a PNG poster.
- Change the visual composition and use the Zen display mode.
- View the generated block's context, dialectical structure, interpretation, and visual description.

Core blocks are generated locally. Their wording and visual output are based on the application's built-in data and algorithms, not on a remote language model.

### 2. Creative Studio

The Creative Studio produces longer topic-based materials. Its settings include topic, subject area, audience, purpose, five writing tones, five text architectures, five variation levels, short, expanded, long-form, deep-analysis, and complete-treatise lengths, visual style, detail level, and optional source notes.

An extended context panel adds academic, social, technology, ethics, culture, environment, and other perspectives; audience selection; output format; reasoning structure; analysis depth; examples; counterarguments; reflection questions; practical steps; and a verification checklist. These preferences are stored in the local browser profile and included in JSON backups for manual transfer to another device.

The expanded generator also supports balanced, critical, comparative, strategic, educational, creative, ethical, and systems perspectives; working definitions; stakeholder analysis; alternative scenarios; risk and limitation maps; evaluation criteria; a mini glossary; evidence-verification plans; and implementation roadmaps. A trilingual idea library provides 40 topic prompts and records recent selections locally.

The Appearance panel saves accent color, content width, text scale, background intensity, density, grid visibility, and animation preferences. Its portable profile file can transfer appearance and generator settings between browsers. This is a manual JSON transfer, not automatic cloud synchronization.

The visual motion engine adds five procedural scenes (aurora, orbit, tide, pulse, and nebula), interactive particles, adjustable speed and intensity, pointer response, scroll-based section reveals, random scene generation, pause, and reset. Settings are saved in the browser and included in the portable profile. The system reduced-motion preference and the Reduced or Off appearance settings are respected.

Supported material formats include:

- Article or explanation
- Essay
- Report
- Learning material
- Practical guide
- Questions and answers
- Checklist
- Presentation outline

The Studio can generate a visual preview, save a result to the Core archive, copy the material, download it as a text file, and open a dedicated reading view.

The writing engine builds tone-specific reasoning sections for contemplative, dialectical, existential, analytical, and poetic writing, with balanced, research, debate, reflection, and practical document architectures. Deep analysis and complete-treatise modes add scenario comparison, inference quality, conceptual mapping, stakeholder perspectives, limits, and a further-research agenda. A local history of recent output fingerprints helps avoid exact repeats and adds a new perspective when a recent result is encountered again. These are procedural browser-local generators, not a remote language model; outputs still require review and independent fact-checking.

Zen focus mode now includes a dedicated reader with adjustable text size, line spacing, reading width, clipboard copy, TXT export, keyboard-focus restoration, and Z/Escape shortcuts.

The built-in source-note field provides context to the local generator. It does not fetch, authenticate, or independently verify the supplied sources.

### 3. Additional tools

The Tools workspace includes:

- **Outline generator:** outlines for essays, research, projects, articles, and presentations.
- **Thesis generator:** structured key points based on a supplied topic.
- **Question generator:** prompts for reflection and analysis.
- **Research laboratory:** local research briefs, methodology matrices, and literature-review maps.
- **Storyboard studio:** 4-, 6-, or 8-scene scripts with framing, camera direction, narration, sound, transitions, and accessibility notes.
- **Knowledge map:** a local node-and-relation workspace with categories, search, editing, JSON import/export, and direct transfer of a structured map into Studio.
- **Text editor:** live word, character, paragraph, and sentence counts, plus a reading-time estimate; whitespace cleanup; paragraph normalization; case conversion; search and replace.
- **Word frequency:** counts and displays frequently used words in the current text.
- **Draft autosave:** stores the editor draft in the current browser profile.
- **Personal notes:** create, edit, search, copy, delete, import, and export notes as JSON.
- **Focus timer:** 5-, 25-, and 50-minute sessions; the running countdown is restored after a page reload.
- **Generator autosave:** the current topic, format, and generated result are restored from the browser profile.
- **Automatic note saving:** note edits are saved locally while typing, without requiring a manual save click.
- **Local backup manager:** up to eight IndexedDB restore points, manual restore, JSON export/import with a SHA-256 consistency checksum, browser storage estimates, and a persistent-storage request.

The editor draft, generator draft, and personal notes are stored locally in the browser and are not part of the encrypted Core archive.

### 4. Archive and data transfer

The Archive stores selected Core blocks in the browser's local storage. It supports searching, opening, removing, and clearing saved entries.

Available archive exports:

| Format | Contents | Protection |
| --- | --- | --- |
| `.AEON` | Encrypted archive container | AES-GCM encryption; can use a custom export password |
| JSON | Structured archive data | Plain text JSON with an application checksum |
| Markdown | Readable collection of saved blocks | Plain text Markdown |

JSON import accepts archive data and supported encrypted containers. Imported archive items are normalized and checked against the application's accepted fields before being added.

The portable profile transfer exports appearance and generator settings, Studio preferences, reading preferences, the active workspace tab, and recent prompt history. It uses a SHA-256 integrity checksum and can be moved manually between devices. It does not include the Core archive, encrypted vault, passwords, notes, or editor drafts; automatic cloud synchronization is not available.

### 5. Reading and accessibility tools

The application includes:

- A reading view for generated Studio material.
- Adjustable text size and line spacing.
- Copy and print controls.
- Browser speech synthesis for reading the current Core material aloud.
- A focus layout that hides the visual column.
- Per-block notes stored in the current browser profile.
- Keyboard navigation and a searchable command palette.

Speech synthesis depends on voices and language support installed in the browser or operating system.

### 6. Audio and interaction

Ambient audio is synthesized in the browser with the Web Audio API. The application includes selectable procedural sound patterns, volume control, and audio state controls. Browsers may require a user action before audio can start.

The interface also includes swipe navigation, keyboard controls, an automatic generation mode, and a Zen display mode.

### 7. Languages

The interface is available in Ukrainian, Russian, and English. The `/uk/`, `/ru/`, and `/en/` routes share the same application modules:

- **AUTO** uses the preferred language reported by the browser.
- **UKRAINIAN** selects Ukrainian.
- **RUSSIAN** selects Russian.
- **ENGLISH** selects English.

The selection is stored in the current browser profile. A website cannot directly read the Windows display-language setting. AUTO uses `navigator.language` and `navigator.languages`; browser language preferences commonly follow the operating-system language, but may be configured independently.

## Local processing and storage

AEON CORE does not require a user account or a project backend. Generation, visual rendering, audio synthesis, archive operations, and personal settings run in the browser.

The application stores data in the browser's origin storage, including:

- Saved Core archive data.
- Interface and Studio preferences.
- Language preference.
- Editor drafts and personal notes.
- Reading preferences and per-block notes.
- Copyright notice acknowledgement.

This storage is local to the browser profile and origin. It is not synchronized between devices. Clearing browser or site data, using a different browser profile, or resetting the browser can remove locally stored content. Use the export functions to create independent backups.

The Local Backups panel keeps up to eight restore points in IndexedDB in the same browser profile. These points are not independent device backups and can be removed when site data is cleared. The downloadable JSON backup excludes the device-specific vault key. It includes the vault only when a custom master password protects it; notes and drafts in the JSON remain readable plain text. The SHA-256 checksum detects accidental or deliberate file changes but does not authenticate the author or encrypt the file.

### Vault encryption

When a custom master password is configured, the archive uses the browser Web Crypto API with AES-256-GCM. The encryption key is derived using PBKDF2 with SHA-512 and 210,000 iterations. Each encrypted package uses a generated salt and initialization vector.

The application requires a master password of at least 12 characters with at least three character classes when setting the vault password. An unlocked custom-password vault is automatically locked after 10 minutes without activity. Five unsuccessful unlock attempts cause a 30-second pause in the current page session.

When no custom master password is configured, the application derives its local vault key from device-specific entropy stored in the same browser origin. This mode is intended for local storage handling; it is not an independent protection boundary against someone who can access the browser profile or execute code in the same origin.

The application checksum and displayed `SIG` values are custom consistency identifiers. They are not cryptographic digital signatures, certificates, or proof of authorship.

### Data that is not encrypted by the vault

The following features use ordinary browser storage or downloadable files and are separate from the encrypted Core archive:

- Toolbox notes and editor drafts.
- Per-block reading notes.
- Interface preferences and language choice.
- Profile export files.
- JSON and Markdown archive exports.

Treat these items as readable by anyone with access to the relevant browser profile or exported file.

## Installation and use

### Open the published site

Visit https://wqwqwqwq44331100.github.io/AEON-CORE/ in a modern browser.

### Install as an application

The project includes a web app manifest and a service worker. On supported browsers, use the browser's install option to add AEON CORE to the device.

The service worker caches the application shell and same-origin resources for subsequent visits. The first visit requires an internet connection. Offline availability depends on which resources have already been cached; it is not a guarantee that every browser feature or external browser service will work offline.

### Run locally

The project is static and has no package installation or build step. Serve the repository directory with a local web server, for example:

```bash
python -m http.server 8000
```

Then open http://localhost:8000/.

A secure context such as HTTPS or localhost is required for browser features including Web Crypto and service workers.

## Repository structure

| Path | Purpose |
| --- | --- |
| `index.html` | Root language-selection gateway |
| `uk/index.html` | Ukrainian application page |
| `ru/index.html` | Russian application page |
| `en/index.html` | English application page |
| `assets/css/01-foundation.css` through `13-knowledge-graph.css` | Ordered shared CSS modules for the gateway and all language routes |
| `assets/js/01-*.js` through `31-knowledge-graph.js` | Ordered browser modules |
| `manifest.webmanifest` | Russian PWA metadata |
| `manifest.en.webmanifest` | English PWA metadata |
| `manifest.uk.webmanifest` | Ukrainian PWA metadata |
| `sw.js` | Application-shell and same-origin resource caching |
| `icon.svg` | Application icon |
| `scripts/quality-check.mjs` | Static structure, syntax, and reference checks |
| `scripts/localization-check.mjs` | Three-language routes, active generator labels, tools, and canonical documents |
| `scripts/browser-smoke.mjs` | Chromium browser interaction and persistence checks |
| `.github/workflows/browser-smoke.yml` | Browser smoke test workflow |
| `.github/workflows/static.yml` | GitHub Pages deployment workflow |
| `README.md` / `README.ru.md` / `README.uk.md` | English, Russian, and Ukrainian project documentation |
| `SECURITY.md` / `SECURITY.ru.md` / `SECURITY.uk.md` | English, Russian, and Ukrainian security policies |
| `.github/workflows/quality.yml` | Automated structure and syntax checks |
| GitHub Security / Code scanning | Repository's existing default CodeQL analysis configuration |
| `.github/workflows/lighthouse.yml` | Lighthouse audits for performance, accessibility, and SEO |
| `.github/dependabot.yml` | Automated GitHub Actions version updates |
| `AGENTS.md` | Repository instructions for coding assistants |
| `.github/copilot-instructions.md` | Instructions for GitHub Copilot |
| `docs/` | Product, hosting, release, quality, and promotion handbook |
| `CONTRIBUTING.md` / `CONTRIBUTING.ru.md` / `CONTRIBUTING.uk.md` | Trilingual contribution guidelines |
| `CODE_OF_CONDUCT.md` / `.ru.md` | Community behavior policy |
| `PRIVACY.md` / `PRIVACY.ru.md` | Browser data handling notice |
| `SUPPORT.md` / `SUPPORT.ru.md` | Support and issue reporting guidance |
| `CITATION.cff` | Software citation metadata |
| `robots.txt` / `sitemap.xml` | Search crawler and canonical route metadata |
| `.github/ISSUE_TEMPLATE/` | Structured bug and feature reports |

GitHub Pages deploys the static repository content from the `main` branch using `.github/workflows/static.yml`.

## Automated GitHub checks

The repository uses GitHub Actions to run the following checks:

- JavaScript syntax, both language-specific web manifests, unique HTML IDs, service-worker asset coverage, and local asset references.
- Chromium browser smoke tests for autosave and restore, extended generation, localized prompt search, appearance settings, cross-device profile export/import, audio playback, animation, and mobile layout.
- A dedicated localization check verifies the three routes, active Studio output, tool labels, and the canonical documentation set in each language.
- GitHub's existing default CodeQL configuration scans supported source code for security issues. An additional advanced workflow is not used because GitHub's default CodeQL setup is already enabled.
- Lighthouse audits of performance, accessibility, best practices, and SEO on the published site.
- Dependabot checks for GitHub Actions updates and opens pull requests when newer versions are available.

CodeQL and Lighthouse produce reports that help identify issues. They do not rewrite the application or guarantee that it is automatically faster or free of vulnerabilities.

## Limitations

- Generated text is produced from built-in templates and procedural rules. It is not a substitute for original research or expert review.
- The application does not perform web search, source verification, or live data retrieval for generated content.
- Medical, legal, financial, and other specialist material must be checked against current authoritative sources and qualified advice.
- There is no account system, cloud synchronization, server-side archive, or remote recovery service.
- Browser storage can be cleared or become unavailable. Backups must be created and retained separately.
- The security mechanisms are client-side controls, not a certified security product or an independent security audit.

## License and third-party material

AEON CORE original project materials are covered by the custom [AEON CORE Personal & Non-Commercial Project License](legal/LICENSE.md). A Russian translation is available in [LICENSE.ru.md](legal/LICENSE.md).

The license permits private, personal, non-commercial use and local evaluation. It does not grant commercial-use, public redistribution, rehosting, or publication rights for the original or modified project. AEON CORE is not distributed under MIT, GPL, or an OSI-approved open-source license.

Third-party components and materials remain subject to their respective licenses. User-provided content is not transferred to the project rights holders. The legal status of generated results depends on applicable law and the user's creative contribution.

## Current site structure

The root route is the Ukrainian default entry point. The Ukrainian, Russian, and English application pages live in `uk/`, `ru/`, and `en/`. Shared styles live in `assets/css/`; numbered browser scripts live in `assets/js/` and preserve the original execution order and globals.

The toolbox also includes a research laboratory, a storyboard studio, a local knowledge map, local text-version comparison, SHA-256 file integrity checking, autosaved notes and drafts, a persistent focus timer, and a local backup manager. The visual motion engine provides eight procedural scenes with locally saved controls. Selected files are processed in the browser and are not uploaded.

## Documentation structure

- [Community](community/CONTRIBUTING.md): contribution guide, Code of Conduct, and support.
- [Legal](legal/README.md): privacy, terms, copyright, license, and security.
- [Product](product/PRODUCT_BRIEF.md): features and architectural boundaries.
- [Operations](operations/HOSTING_AND_DEPLOYMENT.md): deployment and release procedures.
- [Quality](quality/QUALITY_ASSURANCE.md): test strategy and release gates.
- [Accessibility](quality/ACCESSIBILITY.md): current measures, limitations, and reporting.
- [Marketing](marketing/PROMOTION_KIT.md): communication and distribution materials.
