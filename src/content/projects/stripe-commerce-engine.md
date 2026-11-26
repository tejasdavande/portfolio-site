---
title: Stripe Commerce Engine
summary: Open-source NestJS payments and order service on PostgreSQL and Stripe, with retry-safe checkout, deduplicated webhooks and a RabbitMQ outbox.
category: open-source
role: Author
period: Oct 2026 — Nov 2026
icon: lucide:credit-card
accent: '#10b981'
highlight: { value: '3 of 10', label: 'concurrent checkouts succeed for a product with 3 in stock, proven in the end-to-end tests' }
metrics:
  - { value: 'Idempotency-Key', label: 'retry-safe checkout' }
  - { value: 'Webhooks', label: 'signed + deduplicated' }
  - { value: 'Outbox', label: 'order events to RabbitMQ' }
stack: [NestJS, TypeScript, PostgreSQL, Prisma, Stripe, RabbitMQ, Jest, Docker, GitHub Actions]
github: https://github.com/tejasdavande/stripe-commerce-engine
order: 12
---

## Why I built it

Taking money is mostly about what happens when things go wrong. A checkout request times out after the order was created and the client retries. Stripe delivers the same webhook twice, at the same time, or after the order already expired. A message broker is down when an order is paid. This service is built around those cases: an explicit order state machine in PostgreSQL, Stripe PaymentIntents, and order events that reach RabbitMQ without ever being lost or sent for a change that rolled back.

## What's in it

- **Stock that can't be oversold.** An order reserves stock in one transaction with a guarded update (`stock >= n`) and a `CHECK (stock >= 0)` constraint. Lines are locked in product id order so concurrent multi-item orders can't deadlock. Prices always come from the catalog in integer minor units, never from the client.
- **Retry-safe checkout.** An `Idempotency-Key` header makes a retry return the original order instead of reserving stock again. Ten concurrent requests with one key produce one order and nine replays, and reusing a key with a different body is refused.
- **Stripe PaymentIntents, created outside the transaction.** The intent is created after the order commits, so no row locks are held during a call to Stripe. If Stripe is down the order waits in `pending_payment` and heals when the client retries with the same key.
- **Signed, deduplicated webhooks.** The signature is checked against the raw body, and the event id is stored in the same transaction as its effect, so a duplicate delivery is acknowledged without being applied twice. Paid, failed and cancelled intents drive the state machine, and a payment that lands on an already cancelled order is refunded.
- **Unpaid order expiry.** A job cancels abandoned checkouts every minute: it cancels the intent at Stripe first, then the order, and releases the stock exactly once even if the cancellation webhook arrives at the same moment.
- **Transactional outbox to RabbitMQ.** Every status change writes an event row in the same transaction. A relay claims rows with `FOR UPDATE SKIP LOCKED`, publishes them with publisher confirms and only then marks them published, so several instances can relay at once and checkout keeps working while the broker is down.
- **A consumer with retries and a dead-letter queue.** The order confirmation consumer dedupes on the message id, retries with growing delays on a quorum queue, and sends malformed or repeatedly failing messages to a dead-letter queue.
- **End-to-end tests against real services.** CI runs the suites against PostgreSQL, RabbitMQ and stripe-mock, including the concurrency races for stock, idempotency keys, duplicate webhooks and `SKIP LOCKED`.

## Things I found by running it for real

- With PostgreSQL down, Prisma's `pg` adapter throws a refused connection as an error with an empty message, so every outage logged a blank reason. Logs now fall back to the error code.
- Quorum queues only set the delivery count header on redeliveries, and a delivery limit of N allows N+1 deliveries in total, so the retry and dead-letter logic had to count from that.
- Jest kept warning that a worker failed to exit. The cause wasn't the app: a timer in a `Promise.race` in one test was never cleared. Finding it took dumping the active handles after each suite, because `--detectOpenHandles` runs tests in band and hides it.
