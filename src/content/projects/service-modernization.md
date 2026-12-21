---
title: 'Legacy Java Service Modernization'
summary: 'Redesigned legacy Java REST services and upgraded them to Java 21 to close security vulnerabilities. Took unit test coverage from 0% to 95%+ with automated CI/CD.'
category: work
org: Walmart Global Tech
role: 'Lead engineer'
stack: ['Java 21', 'Spring Boot', 'REST APIs', 'CI/CD']
metrics:
  - { value: '0 → 95%+', label: 'unit test coverage' }
  - { value: 'Java 21', label: 'upgraded runtime' }
order: 6
featured: false
---

## The problem

A set of legacy Java REST services were running on an old stack with **known security vulnerabilities** and **no unit tests at all**, so every change was risky.

## What I did

- **Redesigned the services' architecture** and onboarded them to Walmart's internal platform.
- **Upgraded them to Java 21**, closing the known security vulnerabilities.
- Raised **unit test coverage from 0% to 95%+** across the replenishment repositories.
- Set up **automated CI/CD pipelines**, so every change is built and tested before it ships.

## Impact

The services went from untested code on a vulnerable runtime to a patched, fully tested codebase where every change ships through automated CI/CD.
