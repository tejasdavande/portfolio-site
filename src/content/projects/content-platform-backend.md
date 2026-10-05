---
title: Content Creator Platform — Core Backend
summary: 300+ REST endpoints across 4 NestJS microservices serving 30K+ registered users at 99.9% uptime, with API latency cut 85%.
category: production
role: Backend developer, end-to-end ownership
period: Aug 2023 — Present
icon: lucide:server
accent: '#0ea5b7'
highlight: { value: '85%', label: 'faster APIs (8s → ~1.5s)' }
metrics:
  - { value: '300+', label: 'REST endpoints' }
  - { value: '30K+', label: 'registered users' }
  - { value: '99.9%', label: 'uptime' }
  - { value: '<200ms', label: 'geo search, 10K+ locations' }
stack: [NestJS, TypeScript, MongoDB, Redis, BullMQ, AWS EC2, AWS S3, ALB, CASL]
featured: true
order: 1
---

## The problem

A social media and content creator platform — creators and agencies, subscriptions, media vaults, shops, chat and location-based matchmaking. It runs 800–1,000 concurrent users at peak, with 40–50 API calls per session, so slow endpoints and fragile releases show up immediately.

## What I built

- **API performance.** Media upload and post-creation endpoints were taking 8 seconds. Moving the heavy work onto queues, tightening MongoDB queries and adding Redis caching brought them to about 1.5 seconds — an 85% cut.
- **Geospatial matchmaking.** MongoDB geo-indexed search that returns results in under 200ms across 10K+ locations, which lifted conversions by 7–8%.
- **Authentication and access control.** SSO, 2FA/TOTP and CASL-based role permissions with 50+ rules.
- **Direct-to-S3 uploads.** Presigned URLs and multipart transfers up to 5 GB, so file bytes never pass through the API servers.
- **Payments.** Centrobill and Skrill integrations with chargeback sync, a SEPA/IBAN subscriber migration, and idempotent webhooks guarded by terminal states so a late "success" can't re-fulfil a cancelled order.
- **Monolith to modules.** Migrated a legacy JavaScript monolith to modular NestJS with dependency injection.

## Running it in production

- **150+ live data migrations with zero data loss** — backups first, dry runs, `bulkWrite` and cursor-based iteration, and stopping a run early when the data didn't match expectations.
- Graceful shutdown across every service, so deploys and auto-scaling scale-in don't drop in-flight requests.
- Purged committed secrets from git history with `git-filter-repo`, rotated the keys and moved environments to a secrets manager.
- Ran the whole platform solo for 2–3 months — 4 microservices, AWS infrastructure and production support — then onboarded and trained the incoming backend team.

## Results

300+ REST endpoints across 4 microservices, 30K+ registered users, 99.9% uptime with a release window capped at 10 minutes a week, and API latency down 85%.
