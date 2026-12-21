---
title: 'Replenishment Data Platform: 114+ Production Pipelines'
summary: 'Own the Spark/Scala pipelines behind Walmart replenishment. Re-architected an inherited portfolio, led Spark upgrades and tuning, and served the results through Spring Boot microservices.'
category: work
org: Walmart Global Tech
role: 'Owner of the pipeline portfolio'
stack: ['Apache Spark', 'Scala', 'Spring Boot', 'Apache Airflow', 'GCP Dataproc', 'BigQuery']
metrics:
  - { value: '114+', label: 'production pipelines owned' }
order: 2
featured: true
---

## Context

Replenishment (deciding what to restock, where and when) runs on a large set of batch data pipelines. I own **114+ of them** in production, written in **Apache Spark and Scala**.

## Taking over an inherited portfolio

During a reorg, a set of workflows built by another team moved to me. Instead of just keeping them alive, I **re-architected them to fix their design flaws** and make them easier to maintain, so future changes would not have to work around old problems.

## Keeping the platform fast and current

- **Led Spark upgrades** across the pipelines.
- **Tuned performance** of the heavy jobs.
- **Exposed the results through Spring Boot microservices** and dashboards, so downstream consumers get the insights through APIs.

## Keeping it reliable

Pipelines that feed business decisions have to be on time. Along the way I:

- Added **automated Airflow alerting** for delayed arrivals of high-priority (P1) input files, and tuned the thresholds of the jobs that poll for them.
- Integrated API jobs with a **service registry** so we can track which upstream services they consume.
- Fixed **repeated production failures caused by upstream schema (DDL) changes**.
- Took part in **on-call rotations** for the platform.

Related deep dives: [Safety Stock Framework Redesign](/projects/safety-stock-framework), [Fault-Tolerant Batch Jobs with Apache Iceberg](/projects/iceberg-fault-tolerant-batch), and [Platform Migrations](/projects/platform-migrations).
