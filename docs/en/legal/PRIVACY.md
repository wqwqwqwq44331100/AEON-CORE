# Privacy and Data Handling Notice

[Українська](../../uk/legal/PRIVACY.md) | [Русский](../../ru/legal/PRIVACY.md) | **English**

Last reviewed: 25 December 2026

This notice describes the current AEON CORE application behavior. It is an engineering transparency document, not legal advice or a substitute for a jurisdiction-specific privacy notice prepared by the responsible operator.

## Application architecture

AEON CORE is a static, client-side browser application. It does not provide application accounts, a project backend, remote archive storage, or automatic cross-device synchronization. Text generation, procedural visuals, audio synthesis, archive operations, notes, and preferences are processed in the browser.

The project does not intentionally send user-entered text, notes, archive contents, or profile preferences to a project-operated application server. The application does not currently include project-operated analytics or advertising scripts.

## Data stored in the browser

Depending on the features used, the browser profile for the site origin may store:

- Core archive entries and vault metadata.
- Interface, language, and Creative Studio preferences.
- Editor drafts, personal notes, and reading notes.
- Reading and accessibility preferences.
- Local backup restore points in IndexedDB.
- A record that the copyright notice was acknowledged.

This information remains associated with the browser profile and site origin. It is not automatically synchronized with another device. Clearing site data, changing profiles, or removing browser storage may remove it.

## Vault and exports

When a custom master password is enabled, the Core archive uses Web Crypto AES-256-GCM with a key derived using PBKDF2 and SHA-512. The application also supports a device-key mode; that mode stores the key material in the same browser origin and is not an independent security boundary against someone who can access the browser profile or execute code in the origin.

The encrypted vault does not cover every local feature. Notes, drafts, preferences, and some exported data may remain readable. JSON backups can contain plain-text notes and drafts. A SHA-256 checksum detects changes but does not encrypt the file or prove who created it.

## Network and hosting

The published website is delivered by GitHub Pages. Normal page visits and resource requests necessarily reach the hosting infrastructure, which may process connection and request metadata under its own policies. The project maintainer does not control GitHub's infrastructure logs or retention practices.

The service worker caches application resources from the same origin for subsequent visits. The application may use browser-provided features such as Web Crypto, IndexedDB, Canvas, and Web Audio. It does not require an external AI service to generate its built-in content.

## Your choices

- Do not enter information that you are not comfortable storing in the current browser profile.
- Use a strong, unique master password for the encrypted archive.
- Keep independent backups in a secure location.
- Treat JSON exports as potentially readable files.
- To remove local application data, use the browser's site-data controls and separately delete exported files you no longer need.
- Review SECURITY.md before relying on the vault for sensitive information.

## Changes and contact

This notice may change when application behavior, hosting, or data handling changes. For privacy questions or ordinary support, use SUPPORT.md. For a security vulnerability, use the private reporting guidance in SECURITY.md.

The project owner and privacy contact supplied for this website is **Ivan Rozumnyi**, Ukraine, **exmoril.one@gmail.com**. No FOP or company registration, tax number, or business postal address has been supplied; this notice does not state that the operator is a registered business entity.

When a visitor voluntarily emails the contact address, the owner may process the sender address, name, message, and attachments to respond, provide support, or handle copyright and security requests. Do not send passwords, private keys, access tokens, or vault exports. Correspondence is retained only as long as reasonably needed for the request, related legal claims, or a legal obligation; no fixed mailbox retention period is represented.

GitHub Pages and the email provider may process technical request or communication data under their own privacy policies. The project owner does not set the hosting provider's log-retention periods. Data subject requests concerning information handled directly by the project owner may be sent to exmoril.one@gmail.com.

This notice is primarily prepared for Ukraine. GDPR may also apply where Article 3 conditions are met, including an EU establishment, offering goods or services to people in the EU, or monitoring their behaviour in the EU. Assess GDPR Articles 3 and 27 before targeted EU distribution or behavioural monitoring. Official text: https://eur-lex.europa.eu/eli/reg/2016/679/oj.

This document should be reviewed by Ukrainian privacy counsel before commercial or regulated processing begins.
