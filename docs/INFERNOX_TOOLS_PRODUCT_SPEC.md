# Infernox Tools — product specification

## Positioning

Infernox Tools is an independent, local-first developer workbench for common data transformations and inspection tasks. It is distinct from Wealth Playbook, which remains a creator toolkit for personal-finance education and planning.

## Current tools

- Base64 UTF-8 encoder and decoder.
- URL component encoder and decoder.
- SHA-256 text checksum using Web Crypto.
- JWT header/payload decoder.
- Cryptographically strong UUID v4 generation.

## Security and privacy boundaries

- Text transforms execute in the current browser tab.
- SHA-256 uses the browser's Web Crypto API and is a checksum, not encryption.
- JWT inspection decodes the payload only. It does not verify signatures, issuer, audience, expiry, or any claim. Never treat decoded claims as trusted.
- UUID generation requires the browser's secure random UUID support.
- The app does not need an account or external API for these tools.
- Clipboard use requires browser clipboard permission and may be unavailable outside secure contexts.

## Quality requirements

- UTF-8 Base64 round trips must preserve non-ASCII characters.
- Invalid Base64, invalid UTF-8, malformed URL escapes, malformed JWT structures, and unsupported crypto APIs must produce clear feedback without crashing.
- SHA-256 must match published known-answer vectors, including SHA-256("abc").
- UUID output must match the UUID v4 format and respect the selected count.
- All controls must remain keyboard operable and fit narrow viewports.
- Avoid logging or transmitting user-provided input.

## Not yet claimed

This release is a focused browser utility set, not a full API client, secret manager, JWT verifier, password manager, or cryptographic signing suite. Those capabilities should not be implied in marketing copy.

## Future improvements

1. Add copy buttons and explicit copy feedback for each result.
2. Add batch input and downloadable text output for Base64 and UUID workflows.
3. Add JWT expiry/iat/aud display with prominent unverified warnings.
4. Add a test suite for Unicode edge cases, malformed input, and Web Crypto availability.
5. Add accessible keyboard focus and screen-reader announcements to every result state.
6. Add metadata, canonical URLs, social previews, and product-specific structured data.
