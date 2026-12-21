---
title: 'Fault-Tolerant Batch Jobs with Apache Iceberg'
summary: 'Designed Apache Iceberg tables for multi-step batch jobs, cutting runtimes by 30–40% and making failures recoverable through atomic commits, snapshot isolation and rollbacks.'
category: work
org: Walmart Global Tech
role: 'Table design & architecture'
stack: ['Apache Iceberg', 'Apache Spark', 'Scala', 'GCP']
metrics:
  - { value: '30–40%', label: 'shorter runtimes' }
order: 4
featured: false
---

## The problem

Multi-step batch jobs write data in several stages. On plain file-based tables, a failure halfway through can leave partially written data behind. A reader might see an incomplete result, and recovering means manual cleanup before a rerun.

## What I did

I **architected Apache Iceberg tables** for these multi-step jobs. Iceberg is an open table format that adds database-style guarantees on top of files in a data lake:

- **Atomic commits**: a write either fully lands or doesn't land at all, so a failed step leaves no half-written data.
- **Snapshot isolation**: readers always see a consistent version of the table, even while a job is writing to it.
- **Rollbacks**: if a bad write does get committed, the table can be returned to an earlier snapshot.

## Impact

- **30–40% shorter runtimes** for the affected jobs.
- The jobs became **fault-tolerant**: a failure is now a clean retry, not a cleanup exercise.
