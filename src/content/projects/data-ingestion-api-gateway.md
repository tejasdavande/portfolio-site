---
title: Data Ingestion API Gateway
summary: Lightweight TypeScript ingestion API for third-party clients with signed JWTs, nonce-based replay protection and NoSQL injection guards.
category: enterprise
role: Backend developer — designed and built the gateway
icon: lucide:shield-check
accent: '#0ea5e9'
highlight: { value: 'Anti-replay', label: 'nonce validation on every request' }
metrics:
  - { value: 'Argon2', label: 'password hashing' }
  - { value: 'JWT', label: 'signed tokens + origin checks' }
stack: [TypeScript, Express.js, Node.js, MongoDB, JWT, Argon2]
order: 8
---

## The problem

External clients needed to push transcriptions, lead conversions and activity logs into the platform. That ingestion path had to be secure against replayed and malicious requests, and isolated from the heavy processing backends behind it.

## How it works

External POST → CORS → origin check → payload sanitisation → nonce check → JWT verification → schema validation → write to MongoDB → standard response.

## What I built

- **Nonce validation middleware** that rejects replayed requests and makes payloads idempotent.
- **A custom JWT layer** with signed tokens and origin checks for each client.
- **NoSQL injection prevention:** queries are sanitised at the API edge before they reach MongoDB.
- **Argon2 password hashing**, chosen over bcrypt for stronger resistance to GPU cracking.
- **A global response wrapper** that standardises every response and handles internal errors without leaking stack traces.

Keeping the gateway small and separate from the computation-heavy services means ingestion stays up even when those services are busy.
