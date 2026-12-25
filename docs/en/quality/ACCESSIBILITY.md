# Accessibility

[Українська](../../uk/quality/ACCESSIBILITY.md) | [Русский](../../ru/quality/ACCESSIBILITY.md) | **English**

## Commitment

AEON CORE aims to make its browser interface usable with a keyboard, browser zoom, assistive technology, and reduced-motion settings. Accessibility is an ongoing engineering requirement, not a claim of certification. The project has not been independently certified as conforming to WCAG 2.2 AA.

## Current implementation

- Each application route declares its document language and provides a skip link, navigation landmark, main landmark, and page footer.
- Form controls should have a visible label or programmatic accessible name. Icon-only controls require an accessible name.
- Keyboard focus should remain visible. Dialogs and Zen reading mode should preserve, contain, and restore focus appropriately.
- The application honors the operating-system reduced-motion preference. The visual motion panel also offers reduced and disabled motion preferences.
- Text can be enlarged in the reading view, and layouts adapt to narrow screens and browser zoom.
- Generated prose and visual captions provide text alongside procedural artwork. Canvas artwork itself is not a full substitute for an equivalent non-visual representation.

## Known limitations

Some generated visual compositions, animated effects, dense data displays, and dynamically created controls may remain difficult to interpret with some assistive technologies. Browser speech synthesis depends on the voices and language support installed on the device. Automated tools cannot establish that every task is usable by every person or assistive technology.

The project does not claim complete WCAG conformance. Human testing with keyboard-only navigation, screen readers, zoom, high-contrast settings, and reduced motion remains necessary.

## Reporting an accessibility issue

Use the GitHub **Accessibility issue** form. Include the affected route and feature, interface language, browser and version, operating system, assistive technology (if applicable), keyboard steps, expected result, and actual result. Synthetic examples are preferred. Do not attach private archives, passwords, personal data, or confidential text.

Security vulnerabilities must be reported privately using [SECURITY.md](../legal/SECURITY.md), not through a public accessibility issue.

The public support contact is **exmoril.one@gmail.com**. Reports are reviewed as project capacity allows; no response or remediation deadline is guaranteed.
