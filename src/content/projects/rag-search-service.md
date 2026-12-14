---
title: RAG Search Service
summary: Open-source NestJS semantic search and RAG API on Elasticsearch and OpenAI, with hybrid retrieval, cited streaming answers and an eval set in CI.
category: open-source
role: Author
period: Dec 2026
icon: lucide:file-search
accent: '#eab308'
highlight: { value: '30 questions', label: 'in a retrieval eval set scored for every search mode and chunking strategy on each CI run' }
metrics:
  - { value: 'Hybrid', label: 'BM25 + kNN, fused with RRF' }
  - { value: 'Citations', label: 'streamed answers cite their sources' }
  - { value: 'Evals', label: 'recall@k + LLM-as-judge' }
stack: [NestJS, TypeScript, Elasticsearch, OpenAI, Jest, Docker, GitHub Actions]
github: https://github.com/tejasdavande/rag-search-service
order: 13
---

## Why I built it

A RAG demo usually stops at "embed some text and ask a question". What decides whether it works is the rest: how documents are cut into chunks, whether keyword and vector search are combined, whether an answer can only say what its sources say, and whether anyone measures retrieval before and after a change. This service covers that path end to end on Elasticsearch and OpenAI, with each step testable on its own.

## What's in it

- **Ingestion for Markdown, HTML and PDF.** HTML pages keep only their main content, converted to Markdown, so navigation and scripts never reach the index. PDFs become one section per page, so a citation can name the page it came from. All three go through the same chunkers.
- **Two chunking strategies, side by side.** Every document is indexed twice: as fixed token windows with overlap, and as heading-aware sections that keep their heading path. Search picks the strategy per request, so the two can be compared on the same data.
- **Hybrid search.** BM25 and dense kNN run in parallel on one Elasticsearch index, and their rankings are fused with reciprocal rank fusion in the app. The index sits behind an alias with a strict mapping, so a bad write fails instead of guessing a mapping.
- **Optional reranking.** When a reranker is configured, it reorders a wider candidate set. If it fails, search falls back to the retrieval order instead of returning an error.
- **Answers with citations, streamed.** The model is told to answer only from the numbered sources it gets and to cite them as `[n]`, and each response returns the cited chunks. The streaming endpoint sends the sources first, then the text as server-sent events, and cancels the model call when the client disconnects.
- **Document list and delete.** Documents are listed straight from the chunk index with cursor paging, and a delete removes every chunk of a document in one call.
- **An evaluation set in CI.** 30 reworded questions over a small corpus score recall@k and MRR for every search mode and chunking strategy, and CI fails when hybrid retrieval drops below a threshold. A second eval asks a judge model whether each answer is supported by the sources it cites, and whether questions the documents don't cover get declined. That one runs in CI only when an API key is configured.
- **Tests without paid APIs.** End-to-end tests run against a real Elasticsearch, with small fake OpenAI and reranker servers standing in for the paid APIs, including streaming, provider failures and disconnects.

## Things I found by running it for real

- Elasticsearch's built-in RRF retriever needs a paid license and answers 403 on the basic one, so fusion runs in the app.
- Searches right after boot sometimes failed with no shard available. When several instances create the index at once, the ones that lose the race carried on before the shard had started, and cluster health reports a brand-new index as yellow even then. Setup now waits for active shards instead of the health status.
- Elasticsearch 9 leaves vector values out of `_source` by default, which looks like embeddings were never stored until you ask for them explicitly.
- The HTML-to-Markdown converter escaped every underscore, so `api_key` was indexed as `api\_key` and keyword search missed it. Escaping is now limited to what would actually break the Markdown.
