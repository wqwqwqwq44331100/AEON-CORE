# Accessibility and Inclusive Use

[Українська](../../uk/quality/ACCESSIBILITY.md) | [Русский](../../ru/quality/ACCESSIBILITY.md) | **English**

## Purpose and conformance status

AEON CORE treats accessibility as an ongoing product and engineering requirement. This document describes the project scope, interface expectations, automated checks, manual review, known limitations, and reporting route.

The project does not claim WCAG 2.2 AA conformance, independent accessibility certification, or universal compatibility with every assistive technology. Automated results apply to the routes and states actually tested; they do not guarantee that every task is accessible to every person.

## Scope and architecture

This statement applies to the public static website and its Ukrainian, Russian, and English application routes:

- Ukrainian: /uk/
- Russian: /ru/
- English: /en/
- The root language gateway and the not-found recovery page.

AEON CORE is a local-first browser application. Its main areas include the Core generator and Canvas artwork, Creative Studio, research and storyboard tools, archive and encrypted vault, appearance customization, Zen reading view, procedural motion, audio, browser speech synthesis, file import/export, and local profile tools. These areas do not all have identical interaction or accessibility characteristics.

Most application state is processed in the browser. An account, remote generation service, or cloud workspace is not required for ordinary use. Reports should identify the exact route, browser, and feature state without sharing private data.

## Accessibility principles and implementation expectations

### Structure and navigation

- Each localized application page declares its document language with the HTML lang attribute.
- Application routes include a skip link, header, labelled navigation, main content landmark, page heading, and footer.
- Heading levels should describe content hierarchy rather than serve only as visual styling.
- Prefer native buttons, links, inputs, selects, and textareas for interactive controls.
- Decorative imagery and effects should not create redundant announcements. Meaningful images need useful text alternatives.

### Keyboard operation and focus

- Essential actions should be reachable without a pointer.
- Tab and Shift+Tab should move through controls in a predictable order. Enter and Space should activate native controls.
- Keyboard focus must remain visible and must not be obscured by fixed navigation, dialogs, or floating panels.
- Dialogs should expose an accessible name, move focus into the active dialog, prevent accidental background interaction, and return focus to the invoking control when closed.
- Zen reading mode should support its documented keyboard exit behavior and restore focus to the previous reading context.
- Do not introduce positive tabindex values.

### Forms, labels, and status messages

- Every visible form control needs a visible label or programmatic accessible name.
- Icon-only buttons need an accessible name describing the action, not the icon shape.
- Errors should identify the affected field and explain how to correct the input.
- Dynamic status and progress messages should be exposed to assistive technology without unexpectedly moving keyboard focus.
- Hidden file inputs activated by a visible label or button still require a stable identifier and accessible name.

### Reading, text size, and responsive layout

- The reading view provides controls for text size, line spacing, and reading width.
- Content should reflow at narrow viewport widths and browser zoom without requiring horizontal scrolling for ordinary reading.
- Text must remain usable when users enlarge browser content. Do not rely on color, position, or animation alone to communicate meaning.
- Long generated materials should retain meaningful headings and paragraph structure when copied or exported.

### Color, contrast, and themes

- Text, controls, focus indicators, and status messages should remain distinguishable from their backgrounds.
- The Appearance panel allows users to adjust accent color and other visual preferences. A custom accent can change the contrast of themed elements; user-selected combinations must not be assumed to meet a contrast target automatically.
- Important state must not be communicated by color alone.
- Review the default appearance and any alternate appearance under test. Check labels, active and disabled states, controls, and focus indicators.

### Motion, visual effects, and audio

- The interface responds to the operating-system reduced-motion preference and offers reduced or disabled motion settings.
- Non-essential animation should be suppressible. Essential information must not depend on a moving effect.
- Procedural Canvas art is a visual feature, not a complete non-visual alternative. Generated prose and visual captions provide context but may not describe every visual detail.
- Audio is user-controlled. Browser speech synthesis depends on installed voices and language support; a particular voice or pronunciation cannot be guaranteed.

### Localization

- Interface controls, accessible names, errors, and dynamic states should follow the selected Ukrainian, Russian, or English route.
- The lang attribute must match the displayed language.
- Technical names, code, URLs, and product names may remain in their original form where translation would be misleading.
- A language regression should identify the affected route and exact control or generated output.

### Privacy and user-provided content

- Use synthetic examples for accessibility tests and public issue reports.
- Do not attach private archives, vault backups, personal notes, passwords, private messages, medical information, access tokens, or confidential documents.
- Security vulnerabilities must be reported privately through the security policy, not in a public accessibility issue.

## Known limitations

- Canvas compositions, animated procedural scenes, dense visual panels, and dynamically inserted controls may not provide a complete equivalent for every screen reader or input method.
- Speech synthesis quality and available voices vary by operating system, browser, and installed language pack.
- Custom accent colors and user-selected appearance settings can affect contrast.
- Automated axe-core, Lighthouse, and source checks cannot determine whether all generated content is understandable or every end-to-end task is usable.
- No independent user testing or WCAG certification is claimed by this document.

## Verification and release checks

Run these commands from the repository root:

- node scripts/accessibility-check.mjs
- node scripts/quality-check.mjs
- node scripts/site-metadata-check.mjs
- node scripts/documentation-link-check.mjs

CI also runs node --check for every file matching scripts/*.mjs. The Browser smoke tests workflow launches Chromium and runs axe-core checks against localized application routes, including the configured default and alternate test appearance. Lighthouse audits the deployed site. Check the exact workflow result for the commit under review.

### Manual review matrix

| Area | Minimum manual review |
| --- | --- |
| Language routes | Open /uk/, /ru/, and /en/; verify document language, labels, errors, and dynamic text |
| Keyboard | Use Tab, Shift+Tab, Enter, Space, and Escape; check visible focus and focus restoration |
| Main navigation | Reach Core, Studio, archive, security, and tools without a pointer |
| Dialogs and toolbox | Open and close dialogs; verify accessible names and focus behavior |
| Forms | Confirm labels, required states, errors, and file import controls |
| Reading | Test Zen mode, text size, line spacing, width, copy, and exit behavior |
| Responsive layout | Check narrow mobile, tablet, desktop, and browser zoom at 200% or higher |
| Motion and audio | Enable reduced motion; verify pause/disable controls and user-initiated audio |
| Contrast | Review text, controls, status labels, focus indicators, and custom accents |
| Persistence | Reload after changing preferences; verify saved settings remain understandable and operable |

A release review should record the commit SHA, affected routes, browser and operating-system versions, test results, and unresolved high-impact barriers. Do not describe an unrun test as passed.

## Reporting an accessibility barrier

Use the [Accessibility issue form](https://github.com/wqwqwqwq44331100/AEON-CORE/issues/new?template=accessibility.yml). Include the affected route and feature, interface language, browser and version, operating system, viewport, assistive technology or access setting (when relevant), reproduction steps, expected behavior, actual barrier, and its impact.

Read the [Russian statement](../../ru/quality/ACCESSIBILITY.md) or [Ukrainian statement](../../uk/quality/ACCESSIBILITY.md).

Public project contact: **exmoril.one@gmail.com**. Reports are reviewed as project capacity allows; no response or remediation deadline is guaranteed.
