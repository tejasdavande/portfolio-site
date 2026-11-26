---
title: Async Media Pipeline
summary: Open-source NestJS media service with presigned S3 uploads, BullMQ workers for Sharp thumbnails and FFmpeg HLS transcoding, and signed HLS playback.
category: open-source
role: Author
period: Oct 2026
icon: lucide:film
accent: '#a855f7'
highlight: { value: '720p + 480p', label: 'HLS ladder transcoded in one FFmpeg pass and played back through the API in the end-to-end tests' }
metrics:
  - { value: '2 GB', label: 'max upload, straight to S3' }
  - { value: '2 queues', label: 'images and videos on BullMQ' }
  - { value: 'HLS', label: 'playback from a private bucket' }
stack: [NestJS, TypeScript, MongoDB, BullMQ, Redis, FFmpeg, Sharp, AWS S3, LocalStack, Docker, GitHub Actions]
github: https://github.com/tejasdavande/async-media-pipeline
order: 10
---

## Why I built it

An open-source version of the media pipelines I run at work. The API never touches file bytes: clients upload straight to S3 with presigned URLs, and the CPU-heavy work runs in queue workers that only share Redis, MongoDB and S3 with the API, so they can be moved to their own deployment and scaled on queue depth.

## What's in it

- **Presigned uploads.** `POST /media/uploads` checks the declared content type and size (up to 2 GB), stores a pending record in MongoDB and returns a 15-minute presigned `PUT` URL. The content type is part of the signature, so S3 itself rejects a different file type.
- **Server-side verification.** `POST /media/:id/complete` checks the object is really in the bucket at the declared size before marking it uploaded. Every status change is a conditional update, so two concurrent completes can't both win.
- **Two BullMQ queues.** Images and videos go to separate queues, so slow transcodes can't starve thumbnails. Jobs retry 3 times with exponential backoff, and a file that can't be decoded or is missing from the bucket fails straight away instead of burning retries. If Redis is down, `complete` returns `503` at once and the client can call it again.
- **Sharp thumbnails.** Images are auto-rotated, measured and turned into a WebP thumbnail that's never upscaled.
- **FFmpeg HLS transcoding.** Videos are streamed from S3 to disk, probed, and transcoded in one pass to a 720p and 480p HLS ladder with 6-second segments. The ladder never upscales and is sized by the short side, so portrait phone video stays portrait. A poster frame becomes the thumbnail.
- **HLS playback from a private bucket.** The API serves the playlists itself and swaps each segment for a presigned S3 link, so any HLS player can play a video while segment bytes still come straight from S3. Thumbnails get a presigned link too, and storage keys never leave the API.
- **CORS for browser clients** on both the API and the bucket, with startup validation of the allowed origins.
- **End-to-end tests against LocalStack in CI.** They do real uploads to presigned URLs, run both workers, and play a generated 720p clip back through the playlist routes and signed segment URLs.

## Things I found by running it for real

- The AWS SDK's default checksum mode bakes an empty-body checksum into presigned `PUT` URLs, so every real upload fails until you set `requestChecksumCalculation: 'WHEN_REQUIRED'`.
- Phone video is stored sideways with a rotation flag. FFmpeg rotates the output but `ffprobe` reports the stored size, so the ladder had the width and height swapped until the probe applied the rotation.
- With Redis down, ioredis buffers commands by default, so queuing a job hung for over a minute instead of failing. Turning off the offline queue makes it fail in milliseconds and roll the record back.
- LocalStack accepts any signature unless signature validation is on, and it enforces bucket CORS like real S3, so without a bucket rule a browser couldn't even do the presigned upload.
