---
title: Async Media Pipeline
summary: Open-source NestJS media service in progress — presigned direct-to-S3 uploads verified server-side, tested end to end against LocalStack in CI.
category: open-source
role: Author
period: Oct 2026 — in progress
status: in-progress
icon: lucide:film
accent: '#a855f7'
highlight: { value: 'E2E', label: 'real presigned uploads tested against LocalStack in CI' }
metrics:
  - { value: '2 GB', label: 'max upload, straight to S3' }
  - { value: '15 min', label: 'presigned URL lifetime' }
stack: [NestJS, TypeScript, MongoDB, AWS S3, LocalStack, BullMQ, FFmpeg, Docker, GitHub Actions]
github: https://github.com/tejasdavande/async-media-pipeline
order: 10
---

## What it is

An open-source version of the media pipelines I run at work. Clients upload straight to S3 with presigned URLs, and the heavy work — FFmpeg HLS transcoding and Sharp thumbnails — will run in BullMQ workers with retries and a job-status API.

**Status:** the upload flow is done. The processing queue is next.

## What's in it so far

- **Presigned uploads.** `POST /media/uploads` checks the declared content type and size, stores a pending record in MongoDB and returns a 15-minute presigned `PUT` URL. The API never touches file bytes.
- **Content type in the signature.** The declared type is part of what's signed, so uploading a different file type is rejected by S3 itself.
- **Server-side verification.** `POST /media/:id/complete` checks the object really exists in the bucket at the declared size before marking it uploaded. The status change is a conditional update, so two concurrent completes can't both win.
- **End-to-end tests** do real uploads to presigned URLs against LocalStack in GitHub Actions.

## Things I found by running it for real

- The AWS SDK's default checksum mode bakes an empty-body checksum into presigned PUT URLs, so every real upload fails until you set `requestChecksumCalculation: 'WHEN_REQUIRED'`.
- LocalStack accepts any signature unless signature validation is turned on — without it, content-type enforcement looks broken when it isn't.
