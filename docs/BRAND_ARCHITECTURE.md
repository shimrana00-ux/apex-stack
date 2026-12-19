# Eleanor Ridge brand and product architecture

## Decision

The portfolio follows a **parent company plus independent product brands** model.

- **Eleanor Ridge** is the parent company and portfolio owner.
- Each product may retain or develop its own distinct brand, product name, domain, visual identity, audience, and go-to-market strategy.
- Products are not required to include “Eleanor Ridge” in their customer-facing names.
- Parent-company attribution belongs in appropriate portfolio, About, support, and legal contexts; it should not overwhelm a product's own identity.

## Ownership and legal accuracy

This repository expresses the intended business and brand architecture. It does not establish that separate legal subsidiaries, corporations, or intellectual-property assignments have been formed. Corporate ownership, trademark registrations, contracts, and IP assignments must be completed through the appropriate legal and administrative processes before being represented as formal legal facts.

## Shared platform, independent products

Products can share:
- design-system components and accessibility standards;
- authentication and account infrastructure when genuinely implemented;
- privacy, security, logging, and data-handling standards;
- common deployment, testing, documentation, and support processes;
- reusable analytics and distribution infrastructure where disclosed and privacy-respecting.

Products should retain:
- their own names and customer-facing positioning;
- product-specific interfaces and workflows;
- distinct landing pages, documentation, and search intent;
- independent release roadmaps and product metrics;
- the ability to grow, partner, license, or be separated without rebranding the entire portfolio.

## Brand and launch rules

1. Never rename a product solely to force the parent-company name into it.
2. Avoid duplicate or contradictory names between portfolio cards, page titles, metadata, and the actual product experience.
3. Use the product's own name in its page title, primary heading, share metadata, and app-specific navigation.
4. Identify Eleanor Ridge as the parent in the portfolio and appropriate company information.
5. Preserve free and unlocked access to the currently published advanced features; do not add paywalls or premium gating under this architecture decision.
6. Do not describe a product as production-ready, connected to a live data provider, or legally separate unless that state has been verified.

## Portfolio status

The directory is a discovery layer for independent products, not a single monolithic app. Product families are organizational categories only; they do not force products into a shared customer-facing brand.
