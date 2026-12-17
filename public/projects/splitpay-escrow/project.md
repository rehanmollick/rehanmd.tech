---
title: SplitPay Escrow
date: 2025-12-29
dateDisplay: December 2025
stationName: SplitPay Plaza
context: null
liveUrl: https://splitpay-escrow-13jh.vercel.app/
repoUrl: https://github.com/rehanmollick/splitpay-escrow
description: >-
  Decentralized escrow dApp for freelance work. Automatic multi-party
  payment splits and deadline-based refunds. Mainly built to learn Solidity
  end-to-end; the freelance-payments problem was the excuse.
tags:
  - web3
  - ethereum
  - defi
  - solidity
  - learning
techStack:
  - name: Solidity
    reason: Ethereum's smart-contract language. Wanted hands-on with on-chain payment flows.
  - name: Remix IDE
    reason: Fastest Solidity feedback loop without setting up a local chain.
  - name: Next.js + TypeScript
    reason: Wallet connect, contract calls, and the manage-by-address dashboard.
  - name: ethers.js
    reason: Smaller bundle than web3.js, cleaner TS types for contract calls.
  - name: Ethereum Sepolia
    reason: Testnet so I could iterate without real money on the line.
# Captured from the live site on Sepolia. The Manage shot is a real escrow
# this wallet deployed and paid out (0x6889...2aD9), read straight off chain.
slides:
  - { src: manage.webp, alt: "SplitPay Escrow's Manage page with a real Sepolia escrow loaded: state Complete, deadline passed, the buyer's address, two recipients splitting 20% and 80%, and the Deposit, Confirm Delivery and Refund actions." }
  - { src: create.webp, alt: "SplitPay Escrow's Create Contract form on Sepolia: buyer address filled from the connected wallet, two recipients at 60% and 40% with the total shares check reading 100%, and a 7-day deadline." }
---
