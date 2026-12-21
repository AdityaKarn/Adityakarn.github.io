---
title: 'Platform Migrations & ~70% Compute Cost Cut'
summary: 'Led batch and streaming migrations: 40+ workflows to Airflow, 10+ sources to real-time Kafka events, mainframe sources to BigQuery, and 50+ jobs to ephemeral Dataproc clusters, cutting compute cost by ~70%.'
category: work
org: Walmart Global Tech
role: 'Migration lead'
stack: ['Apache Airflow', 'Kafka', 'BigQuery', 'GCP Dataproc', 'Apache Spark']
metrics:
  - { value: '~70%', label: 'compute cost reduction' }
  - { value: '40+', label: 'workflows moved to Airflow' }
  - { value: '50+', label: 'jobs moved to ephemeral clusters' }
order: 5
featured: true
---

I led several migrations that moved replenishment workloads off legacy systems and onto a modern, cheaper GCP stack.

## Automic → Apache Airflow

Moved **40+ workflows** from the legacy Automic scheduler to **Apache Airflow**. I treated the migration as a cleanup, not a copy: I **fixed legacy bugs** on the way and **decommissioned redundant jobs** instead of carrying them over.

## Legacy sources → real-time Kafka events

Moved **10+ legacy data sources** to **real-time Kafka events**, so downstream systems get changes as they happen instead of waiting for the next batch.

## Mainframe → BigQuery

Led the migration of **mainframe file sources to BigQuery** for core replenishment and purchase-order tables. I optimized the move for time and cost, and resolved the downstream issues that came up during on-call rotations.

## Persistent → ephemeral Dataproc clusters (~70% cost cut)

On my own initiative, moved **50+ jobs** off long-running (persistent) clusters. Each job now runs on an **ephemeral Dataproc cluster** that is created for the run and torn down afterwards, or on an Airflow-native operator where a cluster isn't needed at all. Compute is paid for only while work is actually running.

**Result: compute cost down by about 70%.**
