---
title: Hefty Verse — Gaming & E-commerce
summary: Stripe payments (₹8L+ GMV at 98% success), gamification and a coupon marketplace for a gaming platform built for client Hungama.
category: production
client: Hungama
role: Backend developer
icon: lucide:gamepad-2
accent: '#f59e0b'
highlight: { value: '₹8L+', label: 'GMV through Stripe, 98% success' }
metrics:
  - { value: '600+', label: 'transactions / month' }
  - { value: '800+', label: 'daily active users' }
  - { value: '4,000+', label: 'coupons / month' }
  - { value: '25%', label: 'engagement lift from AI characters' }
stack: [Node.js, NestJS, MongoDB, Stripe, WebSockets, Stable Diffusion]
featured: true
order: 4
---

## The problem

Hungama wanted a gaming and rewards platform where players earn, spend and redeem — which needs real payments, game mechanics that keep people coming back, and rewards worth redeeming.

## What I built

- **Stripe payments** across the full e-commerce lifecycle — product listing, cart and orders — handling 600+ transactions a month at a 98% success rate.
- **Gamification engines:** spin wheel, leaderboards and rewards, with 800+ daily active users.
- **Coupon marketplace** on a third-party coupon API, serving 4,000+ coupons a month at a 60% redemption rate.
- **AI conversational characters** that lifted engagement by 25%.
- **AI image generation:** a queue-based Stable Diffusion pipeline that processes requests one at a time and streams progress to the client over WebSockets.

## Results

₹8L+ in GMV through Stripe at 98% success, 800+ daily active users, and 4,000+ coupons served each month with 60% redeemed.
