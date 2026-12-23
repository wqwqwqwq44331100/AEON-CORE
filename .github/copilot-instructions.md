# AEON CORE coding instructions

- Treat `index.html` as the existing static client-side application. Extend it in place; do not rebuild it in a new framework.
- Do not add runtime packages or a backend without an explicit requirement.
- Keep user-visible functionality fully bilingual. Add translations for visible text, dynamic messages, placeholders, titles, ARIA labels, generated topics, and tool output.
- Keep generation local and procedural. Do not claim that the application uses a hosted AI model or add external AI calls without an approved backend and privacy design.
- Never expose API keys, credentials, or private tokens in browser code.
- Preserve AES-GCM authenticated encryption, secure random salt and IV generation, import validation, and current data-size limits.
- Do not describe the local device-key mode, checksum, SIG value, or security dashboard as stronger protection than the code actually provides.
- Keep the English and Russian README and Security documents synchronized.
- Avoid adding code comments unless explicitly requested.
- Run `node scripts/quality-check.mjs` after changes and inspect relevant GitHub Actions results.
