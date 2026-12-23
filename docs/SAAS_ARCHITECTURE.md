# SaaS Architecture — Target State and Implementation Rules

This document defines the intended shared platform for Eleanor Ridge. It does not assert that authentication, cloud persistence, billing, or third-party integrations are already deployed.

## Product policy
All currently published functionality remains free and unlocked. Do not add subscription checks, premium flags, feature locks, or paywalls. If monetization is introduced later, it must be a separately approved product decision and must not silently disable existing free functionality.

## Shared experience
- One accessible portfolio shell with global navigation, search, category discovery, favorites, recently used tools, and direct deep links.
- Each app remains independently usable and has a clear purpose, instructions, sample data, reset, and export where appropriate.
- Consistent typography, responsive behavior, keyboard support, error states, empty states, and privacy notices.
- Shareable URLs must preserve safe, non-sensitive state only. Never put credentials, personal data, or private business records in query strings.

## Data and identity
- Keep local-first functionality for tools that do not need accounts or a server.
- Add optional account sync only when it provides clear value and can be secured.
- Enforce server-side authorization on every private record; derive the owner from the authenticated session, never from a client-supplied user ID.
- Deny by default. Validate inputs at trust boundaries and use least-privilege service credentials.
- Use row-level security for every multi-user data table; test both owner access and cross-account denial.
- Do not place API keys, service-role secrets, or privileged tokens in browser bundles or public environment variables.

## Persistence, import, and export
- Clearly distinguish local browser storage from cloud sync.
- Version stored schemas and include migrations or safe reset behavior.
- Validate and sanitize imported files; cap size and handle malformed content safely.
- Make exports deterministic, correctly encoded, and explicit about included fields.
- Provide deletion and data portability paths before introducing accounts or cloud storage.

## Integrations
- Each integration must document scopes, data sent/received, token storage, refresh behavior, rate limits, failure handling, and disconnect/revocation.
- Use server-side secret storage and least-privilege OAuth scopes.
- External services must be optional; core app workflows should degrade gracefully when a provider is unavailable.
- Never claim an integration is connected unless a real authorization and health check succeed.

## Reliability and observability
- Add unit tests for business logic, browser tests for critical user journeys, and contract tests for external APIs.
- Capture actionable errors without logging secrets or sensitive user payloads.
- Define service-level objectives only after baseline measurement.
- Add dependency review, security scanning, backup/restore tests, and incident procedures before production accounts are introduced.

## Cross-product workflows
- Business: Lead Tracker → Quote Builder → Invoice Generator, with Margin Calculator available for pricing support. Transfer should be explicit, validated, and reversible.
- Developer: JSON Formatter, Regex Tester, Cron Builder, and API Inspector share consistent import/export patterns without sending code to external services by default.
- Productivity: notes, habits, receipts, workflows, and session tools should share safe export conventions; cross-app sync is opt-in.

## Release rule
A shared feature is not considered complete until its data model, authorization, failure behavior, tests, user-facing disclosure, and rollback path are documented and verified.
