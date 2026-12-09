---
title: Battinala
summary: Citizen-to-authority issue reporting - mobile app and admin dashboard with Gemini-assisted triage and location-aware reports.
role: Independent Project
date: 2026-04-10
tags: [Python, PostgreSQL, pgvector, Gemini API]
category: independent
repo: https://github.com/BattiNala
featured: true
---

## Overview

Battinala is a citizen-to-authority gateway for reporting unmanaged electricity and sewage issues. Citizens submit reports with photos and GPS coordinates from a mobile app; authorities triage and resolve them from an admin dashboard.

The project is developed under the [BattiNala GitHub organization](https://github.com/BattiNala), which publicly lists three repositories: `backend` (Python), `mobile-app` (Dart), and `admin-dashboard` (JavaScript).

## Problem and requirements

Civic issues like broken street lights, exposed wiring, and blocked sewage are easy to see and hard to report: no clear channel, no location precision, and duplicate reports for the same problem from different people.

Battinala needed:

- A simple mobile reporting flow with photos and GPS coordinates.
- A dashboard where authorities can review, deduplicate, and track issues.
- Resistance to duplicate reports for the same underlying issue.

## Why duplicate detection matters

The same broken transformer or blocked drain gets reported by many citizens, each with different wording, photos, and GPS readings. Without similarity matching, every report becomes its own ticket and the authority sees noise instead of one issue with many confirmations. Grouping near-duplicate reports - by what was reported and where - keeps issue tracking coherent: one underlying problem, one thread, many witnesses.

## Technical approach

- **Mobile app:** photo and GPS-capture reporting flow.
- **Admin dashboard:** review queue and issue management.
- **Gemini API integration:** assisting report understanding and triage.
- **pgvector:** semantic similarity over issue-report embeddings so repeat reports of the same problem can be grouped rather than tracked as separate issues.
- **GPS coordinates:** location-aware reporting, so similarity combines *what* was reported with *where*.

## Scope note

Repository internals beyond the public organization listing have not been independently verified here, so implementation specifics (frameworks, auth, deployment) are not claimed. No production deployment, user counts, or accuracy figures are stated.

## Challenges

- Duplicate detection is genuinely hard: two photos of the same broken transformer from different angles and distances should match, while two different potholes on the same street should not.
- GPS accuracy on low-end devices and vague civic categories make both AI-assisted triage and vector search noisier than a demo suggests.
