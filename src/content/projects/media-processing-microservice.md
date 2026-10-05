---
title: Media Processing Microservice
summary: Standalone FFmpeg + Sharp + BullMQ service processing 5K+ files a day, taking 80% of the load off the core API server.
category: production
role: Sole developer and owner
period: Aug 2023 — Present
icon: lucide:clapperboard
accent: '#7c3aed'
highlight: { value: '80%', label: 'core server load offloaded' }
metrics:
  - { value: '5K+', label: 'files processed / day' }
  - { value: 'HLS', label: 'adaptive bitrate streaming' }
  - { value: '3', label: 'media types: image, video, audio' }
stack: [Node.js, FFmpeg, Sharp, BullMQ, Redis, AWS S3, HLS]
featured: true
order: 2
---

## The problem

Every image, video and audio file uploaded to the platform was processed on the main application server — 5K+ files a day competing with API traffic for the same CPU.

## What I built

A separate service that owns all media work, connected to the core platform through queues.

- **Job pipeline on BullMQ** with concurrency limits, retries and real-time monitoring. I also built and deployed a queue dashboard so the team can see and act on jobs.
- **Video:** HLS adaptive-bitrate streaming behind signed-token access control, with handling for partial failures reported by the transcoding webhook.
- **Images:** Sharp-based compression, HEIC/HEIF support, blur detection and image variants, uploaded to S3 with CDN `Cache-Control` headers (verified with real cache hits).
- **Audio:** in-house compression that removed a third-party dependency.

## A production incident worth mentioning

HEIC uploads started getting stuck in processing in production. The fix was a Sharp upgrade with HEIF support plus error handling and a fallback path, so a format the library can't read fails cleanly instead of blocking the queue.

## Results

80% less load on the core server, 5K+ files processed a day, and the main API left free to serve requests.
