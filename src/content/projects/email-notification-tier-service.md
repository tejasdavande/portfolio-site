---
title: Email Notification Tier Service
summary: Redis-backed 6-tier notification pipeline with BullMQ digests that cut monthly email volume 90% (144,800 → 14,600) without losing engaged users.
category: production
role: Owned end to end — design, build and rollout
icon: lucide:mail-check
accent: '#14b8a6'
highlight: { value: '90%', label: 'fewer emails (144,800 → 14,600 / month)' }
metrics:
  - { value: '26.6K', label: 'users analysed' }
  - { value: '95%', label: 'fewer sends to unengaged users' }
  - { value: '6', label: 'engagement tiers' }
stack: [NestJS, BullMQ, Redis, SendGrid, MongoDB]
featured: true
order: 3
---

## The problem

The platform was sending 144,800 notification emails a month. More than 126,500 of them went to users who never engaged, which hurt sender reputation and deliverability for everyone else.

## What I built

- **Six engagement tiers (T1–T6)** that decide how often each user hears from the platform, with promotion and demotion as behaviour changes.
- **Per-user digests** scheduled on BullMQ instead of one email per event, with a fast path that still delivers immediately to the most engaged tier.
- **A feature-flagged rollout** behind a Redis queue pipeline, with an ingest worker and a capped drain so a backlog can't flood SendGrid.
- **SendGrid hardening:** template overhaul, categories and custom args for tracking, and per-subaccount webhook signature verification — which surfaced a go-live blocker before launch.
- Before rollout, an impact analysis across 26.6K users projected the reduction the system went on to deliver.

## Results

Monthly volume went from 144,800 to 14,600 emails (−90%), sends to unengaged users dropped 95% (126,500+ emails avoided), and engaged users kept getting their notifications.
