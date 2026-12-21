// Single source of truth for the portfolio content on the home page.
// Keep this in sync with the resume (Aditya_Kumar_s_Resume/main.tex).
//
// Text fields support **bold** (see `rich()` below); everything else is escaped.

import fs from 'node:fs'
import path from 'node:path'

export const profile = {
  name: 'Aditya Kumar',
  role: 'Software Engineer (SDE-II)',
  company: 'Walmart Global Tech',
  location: 'Bangalore, India',
  availability: 'Open to relocation',
  email: 'adityakarn26@gmail.com',
  github: 'https://github.com/AdityaKarn',
  linkedin: 'https://www.linkedin.com/in/aditya-kumar-2605/',
  summary:
    'I build **backend services** and **large-scale data platforms** on GCP (Spark, Iceberg, Airflow, BigQuery), and lately **agentic AI applications** on top of them. I own 114+ production pipelines that power replenishment at Walmart, and I like the unglamorous wins: jobs that run in minutes instead of hours, and platforms that cost less and break less.',
}

// Drop a compiled resume at public/resume.pdf and the "Resume" buttons appear automatically.
export const resumeUrl = fs.existsSync(path.resolve('public/resume.pdf'))
  ? '/resume.pdf'
  : undefined

export const metrics = [
  { value: '114+', label: 'production data pipelines owned' },
  { value: '2h → 7m', label: 'safety stock batch runtime' },
  { value: '~70%', label: 'compute cost cut via ephemeral Dataproc' },
  { value: '50+', label: 'managers using the AI assistant I built' },
  { value: '30–40%', label: 'faster batch jobs with Apache Iceberg' },
  { value: '0 → 95%+', label: 'unit test coverage on legacy services' },
]

export const experience = [
  {
    company: 'Walmart Global Tech India',
    role: 'SDE-II · AI & Data team',
    period: 'Jul 2023 – Present',
    location: 'Bangalore, India',
    bullets: [
      'Built an **agentic AI application** (Google Agentic SDK) used by **50+ replenishment managers** to query supply chain data in natural language, **cutting data exploration from hours to minutes**. Owned the REST API, React UI, containerization and deployment.',
      'Own **114+ production data pipelines** (Apache Spark, Scala) powering replenishment, including a portfolio inherited during a reorg that I re-architected to fix design flaws. Led Spark upgrades and performance tuning, and exposed insights via **Spring Boot microservices**.',
      'Redesigned the **safety stock calculation framework** with a new data model, improving output accuracy and **cutting batch runtime from 2 hours to 7 minutes**.',
      'Architected **Apache Iceberg** tables for multi-step batch jobs, **cutting runtimes by 30–40%** and making them **fault-tolerant** via atomic commits, snapshot isolation and rollbacks.',
      'Led platform migrations: **40+ workflows from Automic to Apache Airflow**, **10+ legacy sources to real-time Kafka events**, mainframe sources to **BigQuery**, and **50+ jobs** from persistent to ephemeral Dataproc clusters, **cutting compute cost by ~70%**.',
      'Modernized legacy Java REST services (redesign, upgrade to **Java 21**) to close security vulnerabilities, and raised unit test coverage **from 0% to 95%+** with automated CI/CD.',
    ],
  },
  {
    company: 'Walmart Global Tech India',
    role: 'Software Development Engineer Intern · Search',
    period: 'May 2022 – Jul 2022',
    location: 'Bangalore, India',
    bullets: [
      'Integrated machine learning models into the e-commerce **search ranking pipeline** to improve product relevance.',
      'Built **interactive analytics dashboards** to visualize experiment performance and search trends across production environments, speeding up decision-making.',
    ],
  },
]

export const skills = [
  { group: 'Languages', items: ['Scala', 'Python', 'Java', 'SQL'] },
  {
    group: 'Backend & Frontend',
    items: ['Spring Boot', 'REST APIs', 'Microservices', 'React', 'Node.js'],
  },
  {
    group: 'AI & Data',
    items: [
      'Agentic AI',
      'LLMs',
      'Google Agentic SDK',
      'MCP Servers',
      'Vector Databases',
      'Apache Spark',
      'Apache Iceberg',
      'Apache Airflow',
      'Kafka',
      'BigQuery',
    ],
  },
  {
    group: 'Cloud & DevOps',
    items: [
      'GCP (Dataproc, BigQuery)',
      'Docker',
      'Kubernetes',
      'CI/CD',
      'Git',
      'MySQL',
      'NoSQL',
    ],
  },
]

export const education = {
  school: 'Netaji Subhas University of Technology',
  degree: 'B.Tech in Computer Engineering',
  grade: '8.33 CGPA',
  period: 'Aug 2019 – May 2023',
  location: 'New Delhi',
}

export const achievements: { title: string; detail: string; url?: string }[] = [
  {
    title: 'Walmart Internal Hackathon Winner',
    detail:
      'Won with a solution that visualizes real-time navigation inside distribution centers, reducing associates’ on-ground time.',
  },
  {
    title: 'Bravo Awards',
    detail:
      'Multiple awards at Walmart Global Tech for technical contributions and cross-team collaboration.',
  },
  {
    title: 'Published Research Paper',
    detail:
      '“A Novel Technique to Detect Inappropriate Content Accessed by Children on Smartphone” (deep neural networks, CNNs). Springer.',
    url: 'https://link.springer.com/chapter/10.1007/978-981-19-2821-5_8',
  },
]

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

// Escape text, then turn **bold** into <strong>.
export const rich = (s: string) =>
  escapeHtml(s).replace(/\*\*(.+?)\*\*/g, '<strong class="text-heading2">$1</strong>')
