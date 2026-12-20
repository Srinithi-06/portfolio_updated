# Srinithi S — Portfolio Website

A modern, responsive, executive-grade personal portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

## Features

- **Editorial Light & Dark Modes** with system-preference detection and `localStorage` persistence
- **Responsive Navigation** with active-section highlighting, scroll progress bar, and mobile drawer
- **Candidate Dossier Hero** featuring resume-verified metrics, core stack, and PDF-friendly print support (`Save PDF`)
- **Education Timeline & Internship Showcase** with structured Frontend / Backend skills breakdown
- **Interactive Project Showcase** with category filter tabs, custom architectural previews, and accessible case-study modals
- **Technical Skills Matrix**, **Coding Profiles** (`LeetCode`, `SkillRack`, `HackerRank`), and **Certifications** ledger
- **Contact Section** with one-click email copy and a validated `mailto:` message composer

## Getting Started

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Customizing Links & Content

All portfolio data lives in a single file: `src/data/resume.js`.

Fill in the empty string URLs with your actual links:

- `PROFILE.links.linkedin` & `PROFILE.links.github`
- `EXPERIENCE[0].repoUrl`
- `PROJECTS[].repoUrl` (CareBridge AI, TripNest, Take Chance, To-Do List Monthly Planner)
- `CODING_PROFILES[].url` (LeetCode, SkillRack, HackerRank)
