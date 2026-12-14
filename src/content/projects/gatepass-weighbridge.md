---
title: Gatepass / Weighbridge
summary: One gatepass/weighbridge application deployed for two clients, covering gate entry, weighment capture, operational reporting, and MySQL query optimization.
role: Backend Developer
date: 2025-08-15
tags: [MySQL, Backend Development]
category: professional
featured: true
---

## Business context

Gate operations record which vehicles and materials enter, weigh, and leave a site. The ledger has to be correct during busy operating hours - a missed or duplicated entry corrupts inventory and billing downstream.



## Gatepass / Weighbridge workflows

The system records gate movements and links weighbridge captures to the correct gatepass record: vehicle entry, weighment capture, exit, and the reports and reconciliation views operations teams rely on. Keeping weighment captures attached to gate records - rather than in a parallel store - keeps reconciliation a query instead of a matching exercise.

## Backend and database design

I built the backend behind entry logging, weighment capture, and operational reporting for the shared application deployed at both clients. The data model keeps weighment records tied to their gatepass so that history stays coherent as volume grows, and the same application could be deployed for two clients without becoming two unrelated products.

## MySQL optimization at Shiv Automation

At Shiv Automation I optimized a MySQL query over a ledger of **more than 1.35 million records**, reducing execution time from **3.66 seconds to 5.38 milliseconds**. I investigated slow operational and reporting queries, identified bottlenecks in query and access patterns as historical records accumulated, and improved the queries while keeping gate and weighment records correct.

## Challenges and engineering decisions

- Operational systems accumulate history fast: queries that pass in testing degrade in production, where missing indexes and unselective filters only show up at volume.
- Weighbridge environments are unforgiving of downtime, so changes had to stay backward-compatible with daily operations.
- I worked at the query layer first before considering structural changes - the cheapest fix that addresses slow reads.

## Outcome

One application deployed for two clients, carried across the change of employer and client relationship. The optimization brought a 1.35M+ record query down from 3.66 seconds to 5.38 milliseconds.
