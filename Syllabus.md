# Shopware 6 — Global Market Learning Syllabus

This syllabus is laser-focused on what European (DACH, UK, Nordics) agencies and enterprises actually hire Shopware developers for. If you already have a senior PHP/Symfony background, this is the shortest path to being production-ready.

---

## Phase 1: Core Architecture (Interview Heavyweight)

Senior interviews center on architecture, not syntax. Master these three pillars:

### Dependency Injection & Service Container
- How Shopware extends Symfony's DI container
- Decorating core services (`service decoration`) without touching vendor code
- Registering custom services in the DI container via `services.xml`

### Data Abstraction Layer (DAL)
This is the heart of Shopware. Every data operation flows through it.
- `EntityRepository`, `Criteria`, `SearchFilter`, `Aggregation`
- Writing complex filtered queries without raw SQL
- Understanding entity definitions, field types, and associations
- `EntityExtension` — adding fields to core entities without migration hacks

### Event-Driven Architecture
- `Business Events` vs `System Events` — when to use which
- Hooking into order placement, payment status changes, and cart operations via `EventSubscriber`
- Building decoupled flows with the event system

---

## Phase 2: Plugin System vs App System

Shopware is pushing two extension models. Senior devs must know both and when to choose each.

| | Plugin System | App System |
|---|---|---|
| **Runtime** | PHP inside Shopware | External, language-agnostic |
| **Deployment** | Composer, custom/plugins | Shopware Cloud Store |
| **Communication** | Direct API calls | Webhooks + App Server |
| **Lifecycle** | `install`, `activate`, `update`, `deactivate` methods | Registration + webhook handshake |
| **Use case** | Deep integrations, admin customization | Cloud-ready, multi-tenant SaaS |

- Know the lifecycle method signatures and their execution order
- Understand the App System registration flow: manifest.xml → registration webhook → event webhooks
- Can articulate trade-offs to a client or architect

---

## Phase 3: API-First & Headless Commerce

Shopware is API-first. The Storefront (Twig) is just one possible consumer.

### Store-API vs Admin-API
- **Store-API:** Customer-facing, rate-limited, sales-channel-scoped. For storefronts, mobile apps, headless frontends.
- **Admin-API:** Admin panel use only. Full CRUD across all entities. Requires OAuth token with admin scope.
- Know the authentication flow for both (context token vs OAuth).

### Headless / Composable Commerce
- Shopware as a backend with **Vue/Nuxt (Shopware Frontends)** or **React/Next.js** consuming the Store-API
- Understanding CORS, context tokens, and sales channel domain routing in a headless setup
- CMS pages via API (Shopware's Shopping Experiences / Layout Composer)

---

## Phase 4: Admin Customization (Vue.js)

The admin is a full Vue.js SPA. Enterprise projects always need admin tweaks.

- Creating custom admin modules with `main.js`, `index.js`, and route registration
- Overriding existing components (`component overrides`) — e.g., adding a field to the product detail page
- Admin extension points: `sw-product-detail`, `sw-order-detail`, etc.
- State management with the admin's Vuex store
- Admin API communication patterns

---

## Phase 5: Performance, Scaling & B2B (What Sells You as Senior)

### Caching
- HTTP cache layer (reverse proxy) with Varnish or the built-in Symfony HTTP cache
- Redis for session, cache, and message queue storage
- Cache invalidation strategies (tag-based invalidation via the DAL)

### Message Queue
- Symfony Messenger + RabbitMQ for async processing
- Common consumers: email dispatch, Elasticsearch indexing, stock updates, order export
- Configuring `messenger.yaml` and understanding transport routing

### B2B Suite (Enterprise Edge)
- Multi-customer, multi-employee hierarchy
- Budget management per customer/sub-customer
- Quote/offer workflows
- Rights and role management across organizational structures

---

## Phase 6: Real-World Integration Patterns

### ERP / PIM / CRM Sync
- SAP, Microsoft Dynamics, Odoo → Order + Stock + Customer sync
- Akeneo / Pimcore → Product + Category + Media import
- Common patterns: scheduled sync, webhook-driven, message-queue-based

### Payment & Shipping Gateways
- European heavy-hitters: Klarna, Mollie, Stripe, Adyen (Payments)
- DHL, DPD, DHL Parcel, Sendcloud (Shipping)
- Know the plugin-based approach (payment handler, shipping method) and the API-only approach

### External APIs & Web Services
- Building a middleware that transforms Shopware data to the target system's format
- Handling rate limits, retries, and data consistency

---

## What Agencies Actually Assign to Developers

| Task | Frequency | Level |
|---|---|---|
| Custom plugin development (business logic, cart rules, discount engines) | Very High | Mid–Senior |
| Third-party API integration (ERP, PIM, payment, shipping) | Very High | Mid–Senior |
| Admin panel customization (new modules, field overrides) | High | Mid |
| Performance optimization (DAL queries, caching, queue tuning) | Medium | Senior |
| Version upgrades and migration (6.x → newer 6.x) | Medium | Senior |
| Headless storefront setup (Shopware Frontends / Next.js + Store-API) | Growing | Senior |
| App System / Cloud Store development | Growing | Senior |
| Theme / Twig template tweaks | Low (dedicated frontend devs do this) | Junior–Mid |

---

## Action Plan (Maximum Output in Minimum Time)

1. **Read the Concepts section** of the official Shopware Developer Documentation cover-to-cover. Understanding beats coding.
2. **Build one open-source plugin.** Pick one: a payment gateway, an ERP connector, or a custom discount engine. Put it on GitHub.
3. **Follow the certification syllabus** — even if you don't take the exam, the "Certified Advanced Developer" curriculum is the gold standard for interview prep.
4. **Brush up on Symfony:** routing, request-response lifecycle, YAML/XML config, compiler passes, and tagged services.
5. **Hands-on with a headless demo:** Wire up Shopware Frontends (Nuxt) or a React storefront to the Store-API.
