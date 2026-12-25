# Security Policy

[Українська](../../uk/legal/SECURITY.md) | [Русский](../../ru/legal/SECURITY.md) | **English**

## Supported version

Security fixes are applied to the current application source on the `main` branch and the corresponding GitHub Pages deployment:

https://wqwqwqwq44331100.github.io/AEON-CORE/

The repository does not currently publish formal versioned release artifacts. Older copies, forks, and independently hosted versions may not contain current fixes.

## Reporting a vulnerability

Do not publish an unpatched vulnerability, exploit steps, sensitive data, or proof-of-concept code in a public issue.

**Preferred reporting channel:** use GitHub's private vulnerability reporting feature for this repository, when it is available, through **Security → Advisories → Report a vulnerability**.

If private vulnerability reporting is not available, send a private report to **exmoril.one@gmail.com** with the subject `AEON CORE security report`. Do not post exploit details in a public issue.

Project owner and security contact: **Ivan Rozumnyi**, Ukraine. A machine-readable contact is also published at `.well-known/security.txt`.

A report should include:

1. A concise description of the suspected vulnerability.
2. The affected page, file, component, or commit.
3. The browser, operating system, and relevant environment.
4. Reproduction steps and the expected versus actual result.
5. The security impact and any realistic attack prerequisites.
6. A minimal proof of concept or supporting evidence, where safe to provide.
7. A suggested mitigation, if known.

Do not include passwords, private keys, access tokens, personal information, or other users' data in a report.

Reports are reviewed on a best-effort basis. There is no guaranteed response or remediation deadline. The maintainer may request further details, reproduce the issue, publish a fix, or explain why a report is not considered a security vulnerability. Coordinate public disclosure with the maintainer and allow time for assessment and remediation.

## Scope

The project is a static, client-side browser application hosted on GitHub Pages. Security reports relevant to this project include:

- Cross-site scripting or unsafe handling of imported or generated content.
- Unexpected execution of untrusted code through application features.
- Archive encryption, decryption, key derivation, or data-integrity defects.
- Unauthorized access to locally stored archive data caused by an application flaw.
- Unsafe JSON or encrypted-container import and export handling.
- Service worker cache or origin-isolation issues affecting application data.
- Vulnerabilities in the GitHub Actions workflow or deployment configuration.
- Incorrect security claims or security-state indicators that could cause users to rely on protection that is not actually provided.

Reports about a third-party browser, operating system, browser extension, or unrelated GitHub service should be directed to the relevant vendor unless the issue demonstrates a vulnerability in AEON CORE's own integration.

## Implemented security-related controls

The following controls are present in the current source code. They are defense-in-depth measures and must not be interpreted as a guarantee that the application is secure against every threat.

### Browser and transport

- The published application is served through GitHub Pages over HTTPS.
- The HTML document defines a Content Security Policy meta element. It restricts default resource origins and disallows objects and frames, but currently allows inline scripts and styles.
- The document sets a `no-referrer` referrer policy.
- Web Crypto and service worker features are used only where supported by the browser's secure-context rules.

The Content Security Policy is currently delivered as an HTML meta policy, not as a configurable HTTP response header. It allows `unsafe-inline` for scripts and styles to support the existing application structure. It is therefore not equivalent to a strict nonce- or hash-based policy, and it does not replace secure coding or browser protections.

### Encrypted Core archive

When a custom master password is configured, the archive uses:

- AES-256-GCM through the browser Web Crypto API.
- PBKDF2 with SHA-512 and 210,000 iterations for key derivation.
- A generated 24-byte salt and 12-byte initialization vector for each encrypted package.
- Authenticated decryption; modified ciphertext or an incorrect password causes decryption to fail.

A custom master password must contain at least 12 characters and use at least three of these character classes: lowercase letters, uppercase letters, digits, and special characters.

After five unsuccessful unlock attempts, the current page session pauses further attempts for 30 seconds. This is a client-side delay, not server-enforced rate limiting.

When a custom master password is active, the vault is automatically locked after 10 minutes without detected user activity.

### Import validation and local integrity checks

- Archive imports are restricted to JSON and AEON file extensions and a 5 MB maximum file size.
- Imported archive items are normalized against an allowlist of fields and bounded text lengths before being added to the archive.
- Profile imports are limited to 64 KB and validated against the application's profile structure.
- Toolbox note imports are limited to 2 MB and filtered to expected note fields.
- The application checks whether Web Crypto, a secure browser context, and local storage are available and displays their current status.
- A browser-side observer checks for removal of a specific application security-status element.

The custom `SIG` and checksum values are non-cryptographic consistency markers. They are not digital signatures, HMACs, certificates, or proof that content was created by a particular person. The DOM observer is a limited interface check, not a general tamper-proof integrity mechanism.

## Important security limitations

AEON CORE has no server-side account system, remote archive, cloud synchronization, or server-side authorization layer. User content is stored in the browser profile on the current device.

The following limitations are important:

- If the vault is used without a custom master password, its device-specific key is stored in the same browser origin as the encrypted archive. This mode does not protect the archive against an attacker who can read the browser profile or execute code in the same origin.
- The vault protects the Core archive only. Toolbox notes, editor drafts, per-block reading notes, interface preferences, and language settings are stored separately in ordinary browser storage.

The Local Backups panel may keep up to eight restore points in IndexedDB under the same browser origin. These points can help recover from an accidental application change but are not independent backups and can be lost with the browser profile or site data. External JSON backup files include notes and drafts as readable plain text. The device-specific key is not exported; an archive is included in the file only when it is protected by a custom master password. The SHA-256 checksum is an integrity check, not encryption or an authenticated digital signature.
- JSON and Markdown archive exports are readable files. Only the AEON encrypted-container export uses the archive encryption format.
- A profile export is a settings transfer file, not an encrypted archive backup.
- Once the vault is unlocked, the application must hold decrypted archive data in the active page context. Malicious scripts, compromised browser extensions, malware, or access to an unlocked device may expose that data.
- Clearing site data, losing the browser profile, or losing the custom master password can make local data unavailable. The project has no remote password reset or account recovery function.
- The in-page lockout is temporary and resets when the page session is restarted. It is not protection against offline password guessing of a copied encrypted container.
- The built-in checksum and `SIG` labels are not cryptographic authentication mechanisms.
- The security dashboard performs local feature checks. It is not a penetration test, vulnerability scanner, or independent security audit.

Do not use the application as the sole storage location for critical secrets, credentials, regulated records, or information requiring a professionally audited security system. Keep independent backups and protect the browser profile and device.

## Safe handling of reports

Security testing must be limited to the application and data that the researcher is authorized to test. Do not access, modify, or delete another person's data; do not disrupt GitHub Pages or GitHub Actions; and do not perform denial-of-service, phishing, or social-engineering tests.

Please avoid public disclosure until the issue has been assessed and a coordinated disclosure plan has been agreed.

## Project license

The original AEON CORE source code, interface, design, documentation, and project assets are covered by the custom [AEON CORE Personal & Non-Commercial Project License](LICENSE.md). The license permits private non-commercial use and local evaluation; it does not grant commercial use, public redistribution, or rehosting rights. Third-party components remain governed by their own licenses. Ukrainian and Russian translations are available in [LICENSE.uk.md](../../uk/legal/LICENSE.md) and [LICENSE.ru.md](../../ru/legal/LICENSE.md).
