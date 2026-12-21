---
title: 'Agentic AI Assistant for Supply Chain Data'
summary: 'A natural-language assistant that lets 50+ replenishment managers ask questions of supply chain data directly, cutting data exploration from hours to minutes.'
category: work
org: Walmart Global Tech
role: 'End-to-end owner: API, UI, containerization, deployment'
stack: ['Google Agentic SDK', 'LLMs', 'REST API', 'React', 'Docker']
metrics:
  - { value: '50+', label: 'replenishment managers using it' }
  - { value: 'Hours → minutes', label: 'time to explore data' }
order: 1
featured: true
---

## The problem

Replenishment managers decide how much inventory to order and when. Getting a straight answer from the data behind those decisions meant knowing where it lives and writing queries, or waiting on someone who could. Exploring the data could take hours.

## What I built

An **agentic AI application** built with Google's agent SDK. The agent combines LLM reasoning with Walmart's replenishment data, so a manager can ask a question in plain English and get an answer grounded in the actual data, without writing a query.

I owned the application end to end:

- **REST API**: the service layer between the UI and the agent.
- **React UI**: the interface the managers use day to day.
- **Containerization & deployment**: packaged the app and took it to production.

## Impact

- Adopted by **50+ replenishment managers**.
- Data exploration that used to take **hours now takes minutes**.

