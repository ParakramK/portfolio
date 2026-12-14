---
title: Battinala
summary: Citizen-to-authority reporting for electricity and drainage/water issues, with a React admin dashboard, Gemini image checks, and multi-signal duplicate detection.
role: Backend Developer
date: 2026-04-10
tags: [Python, PostgreSQL, React, Gemini API, pgvector]
category: independent
repo: https://github.com/BattiNala
featured: true
---

## Overview

Battinala is a citizen-to-authority gateway for reporting electricity and drainage/water issues. Citizens submit reports with photos and GPS coordinates from a mobile app; authorities triage and resolve them from an admin dashboard.

The project is split across three repositories under the [BattiNala GitHub organization](https://github.com/BattiNala): `backend` (Python), `mobile-app` (Dart), and `admin-dashboard` (JavaScript).

## Problem and requirements

Civic issues like an electrical fault or a blocked drain are easy to see and hard to report: no clear channel, no location precision, and duplicate reports for the same problem from different people. The supported issue types are electricity and drainage/water.

Battinala needed:

- A simple mobile reporting flow with photos and GPS coordinates.
- A dashboard where authorities can review, deduplicate, and track issues.
- Resistance to duplicate reports for the same underlying issue.

## Why duplicate detection matters

The same faulty transformer or blocked drain gets reported by many citizens, each with different wording, photos, and GPS readings. Without similarity matching, every report becomes its own ticket and the authority sees noise instead of one issue with many confirmations. Grouping near-duplicate reports - by what was reported and where - keeps issue tracking coherent: one underlying problem, one thread, many witnesses.

## My contribution

My work was on the backend, the admin dashboard, and the mobile build pipeline - not the mobile app itself, which lives in its own repository.

- Developed backend functionality in the Python service.
- Built the admin dashboard using React for reviewing and managing issues.
- Set up CI to build the mobile APKs.
- Integrated Gemini image classification to check uploaded images.
- Integrated Gemini embeddings and built the duplicate-detection workflow.

## Technical approach

- **Admin dashboard:** React-based review queue and issue management.
- **Image relevance check:** Gemini image classification checks uploaded images so unrelated or random images are not submitted as issue reports. This is separate from duplicate detection.
- **Embeddings:** Gemini embeddings are stored and searched using pgvector.
- **GPS coordinates:** location-aware reporting, so similarity combines *what* was reported with *where*.

Duplicate detection combines geographic location, perceptual hashing (pHash), ORB feature matching, and cosine similarity between Gemini embeddings. The signals are not interchangeable: location describes where a report was made, pHash provides a compact overall fingerprint of an image, ORB compares local image features, and cosine similarity compares the Gemini embeddings.

## Challenges

- Duplicate detection is genuinely hard: two photos of the same faulty transformer or blocked drain from different angles and distances should match, while two different nearby faults should not.
- GPS accuracy on low-end devices and imprecise reports make location-based grouping less reliable.

## Outcome

The backend, React admin dashboard, image-relevance check, and multi-signal duplicate detection are implemented across the project's repositories. I have not published accuracy figures because none were measured under controlled conditions.
