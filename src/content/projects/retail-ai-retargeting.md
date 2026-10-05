---
title: Retail AI Analytics & Retargeting Platform
summary: LLM-personalised WhatsApp and email campaigns driven by AI lead scores, with rate-limited dispatch and production LLM observability.
category: enterprise
role: Backend developer — campaign engine, webhooks and lead scoring
icon: lucide:megaphone
accent: '#f97316'
highlight: { value: 'AI', label: 'personalised campaigns over WhatsApp + email' }
metrics:
  - { value: '2', label: 'channels: WhatsApp and email' }
  - { value: 'W&B', label: 'LLM cost and drift monitoring' }
stack: [NestJS, TypeScript, MongoDB, Elasticsearch, BullMQ, OpenAI, LangChain, WhatsApp Meta API, SendGrid, Weights & Biases]
order: 6
---

## The problem

A retail analytics platform — part CRM, part analytics engine, part marketing automation — needed to work out which customers were likely to convert and re-engage them with messages that didn't read like a template.

## How it works

Customer interactions → LLM analysis → semantic profiles and lead scores → scheduled evaluation → retargeting queue → the LLM writes personalised copy → dispatch over WhatsApp or SendGrid within rate limits → delivery receipts come back by webhook → lead status updates and the loop continues.

## What I built

- **LLM-driven campaigns** that evaluate customer intent and generate personalised WhatsApp and email outreach.
- **Lead scoring** that combines historical interaction data with AI-derived sentiment to rank how likely each customer is to convert.
- **Webhook receivers** for the Meta WhatsApp API — deliveries, read receipts and inbound replies — processed in order through queues.
- **Rate-limited dispatch** using BullMQ rate limiting and delayed jobs to stay inside WhatsApp's sending limits and protect the business account.
- **LLM observability** with Weights & Biases, tracking token usage, cost and prompt drift for every generative workflow.
- **A template engine** that lets the marketing team change messaging themes without a backend deploy.
