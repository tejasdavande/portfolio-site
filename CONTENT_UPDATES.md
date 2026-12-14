# Content updates

Running record of what's on the site, when it changed, and what was left out on purpose.
Read the latest entry and the "Not on the site yet" list before the next update.

Source of truth for content: my private experience report (kept locally, not committed).
The previous single-page site (`tejasdavande.github.io`) has its own log in that repo's `PORTFOLIO_UPDATES.md`.

---

## 2026-10-06 — first version

Built as a multi-page Astro site to replace the single-page github.io site.

- **Pages:** Home, About, Experience, Projects, 10 case studies, Skills, Contact, 404
- **Case studies:** Content Creator Platform core backend, Media Processing Microservice, Email Notification Tier Service, Hefty Verse (client Hungama), Sales Intelligence & AI Analysis Backend, Retail AI Analytics & Retargeting, Media Processing Worker Service, Data Ingestion API Gateway, auth-gateway-service, async-media-pipeline
- **Smaller projects (cards only):** File Upload Service, Healthcare Data Platform (client Dr. Reddy's), Serverless Forms, Voting Application, Sampark
- **Numbers used:** 3+ years, 300+ endpoints, 4 microservices, 30K+ registered users, 800–1,000 concurrent at peak, 99.9% uptime, 85% latency cut, 80% load offloaded, 5K+ files/day, 90% email cut (144,800 → 14,600), 26.6K users analysed, 150+ migrations with zero data loss, <200ms geo search across 10K+ locations, 7–8% conversion uplift, 50+ permission rules, ₹8L+ GMV at 98% success, 600+ transactions/month, 800+ DAU, 4,000+ coupons/month at 60% redemption, 25% engagement lift
- **Skills:** marked Core / Used in production / Working knowledge. RabbitMQ, PostgreSQL, Docker, Route 53 and Python are "working knowledge".
- **Enterprise AI projects** use an "Enterprise" badge rather than "Production".
- **Contact:** tejasdavande369@gmail.com, LinkedIn, GitHub, resume. No phone number on the site.

## 2026-11-26 — realtime-chat-gateway case study

- **Case studies:** added Realtime Chat Gateway (open source, order 11): Socket.io on the Redis adapter, JWT handshake auth, room access rules, presence, MongoDB history, notification fanout, two-instance end-to-end tests.
- **Numbers used:** none beyond what's in the repo (2 app instances in the end-to-end tests).

## 2026-11-26 — stripe-commerce-engine case study, async-media-pipeline rewrite

- **Case studies:** added Stripe Commerce Engine (open source, order 12): stock reservation, Idempotency-Key checkout, Stripe PaymentIntents, signed and deduplicated webhooks, unpaid order expiry, transactional outbox to RabbitMQ, a consumer with a dead-letter queue.
- **Async Media Pipeline:** rewritten now that the repo is feature complete (BullMQ workers, Sharp thumbnails, FFmpeg HLS ladder, HLS playback through the API, CORS). No longer marked in progress, period Oct 2026.
- **Numbers used:** none beyond what's in the repos (3 of 10 concurrent checkouts for 3 units in stock, 2 GB max upload, 2 queues, 720p + 480p ladder).

## 2026-12-14 — rag-search-service case study

- **Case studies:** added RAG Search Service (open source, order 13): Markdown/HTML/PDF ingestion, two chunking strategies, hybrid BM25 + kNN search fused with RRF, optional reranking, streamed answers with citations, document list/delete, retrieval and faithfulness evals.
- **Numbers used:** none beyond what's in the repo (30 eval questions). The CI recall numbers come from fake embeddings and aren't quoted. The faithfulness eval hasn't run against a real model yet, so no result is claimed.

## Not on the site yet

| Item | Why not / when |
|---|---|
| Team size / leadership details | Deliberately left off the website (resume only) |
| Client incident figures (refund amounts, duplicate-payout totals) | Client-sensitive. Covered in general terms only. |
| ~40K API calls per peak cycle | Resume only |
| Cost savings, DB size, test coverage, deploy frequency | Not measured yet. Don't add estimates. |
| Case study for each later showcase repo (llm-gateway onwards) | Add one once the repo has real code on GitHub |
| Technical blog posts | Planned. Biggest long-term source of search traffic. |

## Rules for future updates

- Never use internal client codenames anywhere: site, README, file names or commit messages.
- Use 30K+ for platform users. Don't quote an older, smaller user count alongside it.
- Team size and leadership details stay off the website (resume only).
- Only list skills that can be defended in an interview. Mark depth honestly.
- Keep the site, the resume PDF and LinkedIn consistent. When one changes, update the others.
- Don't add numbers that weren't measured.
- Add a dated entry here for every content change.
