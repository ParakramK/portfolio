---
title: AssetHub
summary: IT asset management - devices, SIMs, servers, domains, and employees with role-based access, credential vault, and audit logging.
role: Independent Project
date: 2025-05-20
tags: [Laravel, PHP, React, TypeScript, Tailwind CSS, MySQL]
category: independent
repo: https://github.com/ParakramK/AssetHub
featured: true
---

## Overview

AssetHub is a central hub for IT assets - devices, SIM cards, servers, domains, and employees - originally built for the SaurabhGroup IT team. It tracks the full asset lifecycle (assign, return, history) with permission-gated access and automatic audit logging.

## Problem and requirements

IT teams lose track of who holds what: laptops, SIMs, server credentials, and domain renewals spread across spreadsheets and chat threads. AssetHub consolidates that into one system with:

- Multi-company scoping for all assets.
- Employee directory with current assignments and history.
- Permission-gated credential and SSH-key vaults.
- An audit trail over asset changes.

## My contribution

Independent design and implementation - backend, frontend, permissions model, and audit logging (see [repository](https://github.com/ParakramK/AssetHub)).

## Technical implementation

- **Backend:** Laravel 12 (PHP 8.4) with Laravel Octane (FrankenPHP); resource controllers for companies, employees, devices, SIM cards, servers, domains.
- **Frontend:** Inertia.js v2 + React 19 + TypeScript, Tailwind CSS v4, Vite 6, Radix UI, Lucide - SPA experience without a separate API client.
- **AuthZ:** `spatie/laravel-permission`, enforced per route (`permission:*` middleware - see `routes/web.php`).
- **Credentials vault:** server credentials and SSH keys stored server-side, revealed on demand only with the right permission.
- **Audit logs:** automatic model auditing via an `Auditable` trait, with view / prune / delete controls.
- **Database:** SQLite by default for local dev; MySQL/Postgres supported.

## Architecture and important decisions

- Used a monolith with Inertia instead of a split API + SPA: one deployment, server-side authorization on every route, no token handling in the browser.
- Secrets are never broadly readable - credential reveal is an explicit permission-gated action, and the permission matrix is documented in the README.
- Every state change worth questioning gets an audit row, with pruning built in so the log table itself stays manageable.

## Challenges

- Permission modeling across eight asset areas without turning every page into special cases - solved with consistent `*.view / *.create / *.update / *.delete` conventions.
- Keeping the vault usable (reveal-on-demand) while ensuring keys and passwords never leak through logs, caches, or API responses.

## Results

- Working system with Pest feature + unit tests, Pint style checks, and documented local setup (`composer install` / `pnpm install` / `migrate --seed`).
