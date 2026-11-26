---
title: Realtime Chat Gateway
summary: Open-source NestJS + Socket.io chat and notifications service that scales across instances on Redis, with JWT-gated rooms, presence and MongoDB history.
category: open-source
role: Author
period: Nov 2026
icon: lucide:messages-square
accent: '#ec4899'
highlight: { value: '2', label: 'app instances in the end-to-end tests for messages, presence and notifications' }
metrics:
  - { value: 'Socket.io', label: 'on the Redis adapter' }
  - { value: 'JWT', label: 'handshake auth + room rules' }
  - { value: 'MongoDB', label: 'history + unread inbox' }
stack: [NestJS, TypeScript, Socket.io, Redis, MongoDB, JWT, Jest, Docker, GitHub Actions]
github: https://github.com/tejasdavande/realtime-chat-gateway
order: 11
---

## Why I built it

A single Socket.io server only knows the sockets connected to it. Put two instances behind a load balancer and the hard parts show up: a message sent on one instance has to reach room members on the other, "who's in this room" has to count sockets everywhere, and a notification from another backend service has to reach every device a user has open, wherever it landed. This service solves those with the Socket.io Redis adapter and keeps what must survive a restart in MongoDB.

## What's in it

- **JWT handshake auth.** The socket is rejected before it connects unless it carries a valid access token from [Auth Gateway Service](/projects/auth-gateway-service). Refresh tokens are refused.
- **Rooms with access rules.** Join, leave and send, with admin-only and announce-only rooms decided by the role in the token. Messages are saved to MongoDB before they're broadcast, and room history pages newest first.
- **Presence without stored state.** Room member lists, joined/left events and an "is this user online" check all read the live sockets on every instance through the adapter. A user with a phone and a laptop open counts once, and "left" is only announced when their last socket goes.
- **Notification fanout.** Other services `POST /notifications` with an API key. Each user gets a copy in MongoDB first, then every socket they have open gets it. Offline users catch up on connect, and marking one read on a device clears it on the others.
- **Per-user rate limit** on sending, counted in Redis across all of a user's sockets and instances.
- **Tests that boot two instances.** The end-to-end suites start two copies of the app on one Redis and prove cross-instance delivery for messages, presence and notifications.

## Things I found by running it for real

- The Redis adapter calls `publish()` without catching errors, so with Redis down a rejected publish was an unhandled rejection that would kill Node. The adapter's publisher keeps its offline queue so broadcasts buffer during an outage instead.
- The adapter's `fetchSockets` waits for every instance to answer. Awaiting it in the join handler made joins stall, so presence announcements run in the background after the ack.
- End-to-end suites running in parallel on one Redis shared the adapter's channels and waited on each other's instances, which made one test flaky. Each suite now gets its own channel prefix.
