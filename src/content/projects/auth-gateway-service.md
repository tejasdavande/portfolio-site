---
title: Auth Gateway Service
summary: Open-source NestJS auth service — rotating refresh tokens, TOTP 2FA, RBAC, rate limiting, account lockout, password reset and audit logs.
category: open-source
role: Author
period: Sep 2026 — Oct 2026
icon: lucide:lock-keyhole
accent: '#0ea5e9'
highlight: { value: '6', label: 'end-to-end test suites against real Postgres in CI' }
metrics:
  - { value: 'JWT', label: 'access + rotating refresh tokens' }
  - { value: 'TOTP', label: 'two-factor authentication' }
  - { value: 'RBAC', label: 'guards + audit log' }
stack: [NestJS, TypeScript, PostgreSQL, TypeORM, JWT, otplib, Jest, Docker, GitHub Actions]
github: https://github.com/tejasdavande/auth-gateway-service
order: 9
---

## Why I built it

Most auth demos stop at "login returns a JWT". This one covers what actually shows up in production: refresh-token rotation and revocation, two-factor enrollment, role checks that can't go stale, brute-force protection and an audit trail.

## What's in it

- **Access and refresh tokens** with separate lifetimes. Refresh tokens rotate on every use, are revoked on logout, and are stored hashed — never in plaintext.
- **TOTP two-factor auth** that users enroll in themselves with an authenticator app.
- **Role-based access control** through a reusable guard and decorator. The current role is read from the database on each request, so a demotion takes effect immediately instead of when the token expires.
- **Rate limiting** on login, refresh and 2FA routes, and **account lockout** for 15 minutes after 5 failed logins — with the same generic error, so it can't be used to find accounts.
- **Password reset** with single-use, hashed tokens sent over SMTP. Requests always return `202` so they can't be used to probe which emails exist, and a reset revokes every refresh token the user holds.
- **Audit log** of logins, failures, lockouts, password resets and role changes, with an admin-only paginated API.

## How it's built

Controller → service → repository → entity throughout, with TypeORM migrations checked against a real Postgres database. Unit tests plus six end-to-end suites run against Postgres in GitHub Actions on every push.
