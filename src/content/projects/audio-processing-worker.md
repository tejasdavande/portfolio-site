---
title: Media Processing Worker Service
summary: Event-driven audio workers that trim silence with a local YAMNet model on ONNX Runtime and slice recordings into speech sub-sessions for transcription.
category: enterprise
role: Backend developer — owned the media processing pipeline
icon: lucide:audio-waveform
accent: '#22c55e'
highlight: { value: 'Local ML', label: 'replaced a paid cloud audio-classification API' }
metrics:
  - { value: 'ONNX', label: 'YAMNet inference on the worker' }
  - { value: 'Stateless', label: 'horizontally scalable workers' }
stack: [Node.js, FFmpeg, ONNX Runtime, BullMQ, Redis, AWS S3, MongoDB]
order: 7
---

## The problem

Large volumes of raw audio had to be cleaned up before transcription and AI analysis. Silence and background noise cost transcription money and hurt analysis quality, and classifying audio through a cloud API added cost and latency to every file.

## How it works

Job from the queue → download the media → detect speech with FFmpeg and a local ML model → trim silence → slice into sub-sessions → upload to S3 → log to MongoDB → hand off to the transcription queue.

## What I built

- **ML-based silence trimming:** a YAMNet model running locally on ONNX Runtime scores the audio, so speech is kept and non-speech is cut, with no cloud API call.
- **Sub-session extraction:** multi-part recordings are split into separate, timestamped sessions based on continuous speech.
- **Resilient jobs:** exponential backoff, automatic retries for transient failures and error states recorded in the database.
- **Self-healing cleanup:** a sweep removes stale temp files so a crashed worker can't fill the disk.
- **Environment isolation:** separate queues and environment-based database routing keep production and sandbox traffic apart without duplicating code.
