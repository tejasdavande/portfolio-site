---
title: Sales Intelligence & AI Analysis Backend
summary: NestJS backend that transcribes sales calls with Deepgram, analyses them with LangChain and OpenAI on BullMQ workers, and searches them in under a second.
category: enterprise
role: Backend developer — AI pipeline, search and real-time updates
icon: lucide:brain-circuit
accent: '#6366f1'
highlight: { value: '<1s', label: 'search across thousands of call transcripts' }
metrics:
  - { value: 'Async', label: 'LLM work on BullMQ workers' }
  - { value: 'Live', label: 'job progress over Socket.io' }
stack: [NestJS, TypeScript, MongoDB, Elasticsearch, BullMQ, Redis, OpenAI, LangChain, Deepgram, Socket.io]
order: 5
---

## The problem

A sales and opportunity-management platform needed to turn recorded sales calls into something useful — transcripts, summaries, sentiment and action items — and make all of it searchable, without making users wait on slow AI calls.

## How it works

Upload a call → the API validates it and returns `202 Accepted` → a BullMQ worker transcribes it with Deepgram → LangChain and OpenAI extract sentiment, action items and summaries → results are saved to MongoDB, synced to Elasticsearch, and pushed to the dashboard over Socket.io.

## What I built

- **Dynamic prompt library:** prompts are stored, versioned and injected into analysis pipelines centrally, instead of being hard-coded per feature.
- **Full-text search:** Elasticsearch indices kept in sync with MongoDB, giving sub-second keyword and semantic search across thousands of transcripts.
- **Real-time job tracking:** a Socket.io gateway broadcasts progress ("Transcribing…", "Analyzing…") from workers to the user's session.
- **Multi-step AI workflows** in LangChain — text splitting, embeddings and several LLM calls combined into one analysis report.
- **Swappable LLM providers** through NestJS dependency injection, so a model or vendor can change without touching business logic.

## Architecture

A modular monolith with domain modules (auth, projects, opportunities, prompts, search, sessions). Writes and heavy work go through queues and reads come from Elasticsearch, a CQRS-style split that keeps the API fast.
