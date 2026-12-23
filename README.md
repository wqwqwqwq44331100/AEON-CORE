# AEON CORE

AEON CORE is a browser-based creative workspace for idea generation, procedural visuals, text editing, personal notes, and local archives.

## Version 3

Live website: https://wqwqwqwq44331100.github.io/AEON-CORE/

### Languages

The interface supports Russian and English.

- **AUTO** detects the browser's preferred language.
- **РУССКИЙ** switches the interface and generated content to Russian.
- **ENGLISH** switches the interface and generated content to English.

The language choice is stored in the current browser profile. A website cannot read the Windows display-language setting directly; AUTO uses the language preferences exposed by the browser, which commonly follow the operating-system preferences.

### Workspace

- Core idea generator with Russian and English output.
- Creative studio for essays, reports, lessons, guides, FAQs, checklists, and presentation outlines.
- Outline, thesis, and question generator.
- Text editor with statistics, formatting, search, replace, and word-frequency analysis.
- Personal notes with search and JSON import/export.
- Focus timer with 5, 25, and 50 minute sessions.
- Reading controls, keyboard shortcuts, archive, and local vault.
- PWA installation and cached app shell for offline access.

### Local data

Notes and preferences are stored in the browser profile on the device. Use the available export tools to create backups before clearing browser data or changing devices. The focus timer runs in the current tab.

### GitHub Pages

The project is a static website and is published through the workflow in `.github/workflows/static.yml`. No build framework or server-side runtime is required.
