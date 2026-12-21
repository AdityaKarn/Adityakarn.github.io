---
title: 'Safety Stock Framework Redesign'
summary: 'Rebuilt the safety stock calculation on a new data model. The output is more accurate and the batch now runs in 7 minutes instead of 2 hours.'
category: work
org: Walmart Global Tech
role: 'Redesign lead'
stack: ['Apache Spark', 'Scala', 'Data Modeling']
metrics:
  - { value: '2h → 7m', label: 'batch runtime' }
  - { value: '~17×', label: 'faster' }
order: 3
featured: true
---

## What safety stock is

Safety stock is the extra inventory a retailer keeps as a buffer against uncertainty in demand and supply. Too little and shelves go empty. Too much and capital sits in the warehouse. Replenishment relies on these numbers, so they have to be both **accurate** and **ready on time**.

## The problem

The existing calculation framework ran on legacy logic and took about **2 hours** per batch. A job that slow takes up a big part of the batch window and makes every rerun or fix expensive.

## What I did

Rather than patching the old job, I **redesigned the framework**:

- **Retired the legacy logic** instead of layering more fixes on top of it.
- **Designed a new data model** for the calculation.
- Rebuilt the batch on top of that model.

## Impact

- Batch runtime went from **2 hours to 7 minutes** (about 17× faster).
- **More accurate** safety stock output.

A 7-minute job is cheap to rerun, quick to validate after a change, and leaves room in the schedule for the jobs that depend on it.
