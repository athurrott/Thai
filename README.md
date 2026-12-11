# Thai Sentence Builder

An interactive React + TypeScript web app for practicing Thai sentence structure across **TSL School Chiang Mai Speaking & Listening Books 1–3**, with standardized IPA phonetics and instant grammar feedback.

## Features

- **108 Exercises Across 10 Grammar Topics**:
  - Possessives (`ของ`) & Copula
  - Comparatives (`กว่า`) & Superlatives (`ที่สุด`)
  - Shopping, Prices & Bargaining
  - Spatial Prepositions & Locations
  - Food, Drinks & Classifiers
  - Time, Weather & Daily Routines
  - Questions, Origins & Particles
  - Negation, Ability (`ได้`) & Aspect (`กำลัง / เคย / จะ`)
  - Family, Age & Jobs
  - Colours, Appearance & Taste
- **Three Exercise Modes**:
  - **Word Tiles**: Assemble Thai sentences from shuffled word tiles and grammar distractors.
  - **Fill-in-the-Blank**: Pick the missing Thai word, particle, or classifier.
  - **Spot & Fix**: Identify and correct common English-to-Thai word-order mistakes.
  - **Cross-Mode Practice**: Selecting **Word Tiles** or **Fill-in-Blank** adapts sentences across the curriculum so you can practice all 108 sentences in either mode.
- **Custom Sessions**: Combine multiple grammar topics, filter by level (`Thai 1–3`), set session size (`10`, `20`, `30`, or `All`), and toggle **Random** order with one-click reshuffle.
- **Learning Aids**:
  - Toggleable standardized TSL IPA phonetics and a Phonetic System Key.
  - Thai script font switcher (**Noto Sans Thai**, **Sarabun**, **Prompt**, **Mali**).
  - Context-aware **Grammar Spotlight**, **Topic Mastery** tracking, **Review Mistakes** mode, and `localStorage` progress persistence.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Project Structure

```text
src/
├── components/
│   ├── BlankExerciseView.tsx
│   ├── FilterBar.tsx
│   ├── FixExerciseView.tsx
│   ├── HeaderStats.tsx
│   ├── Sidebar.tsx
│   ├── TilesExerciseView.tsx
│   └── Workspace.tsx
├── data/
│   ├── bookExercises.ts
│   ├── exercises.ts
│   ├── expandedExercises.ts
│   ├── legacyExercises.ts
│   ├── topics.ts
│   └── variationExercises.ts
├── types/
│   └── curriculum.ts
├── utils/
│   ├── audio.ts
│   ├── exerciseAdapter.ts
│   ├── shuffle.ts
│   └── storage.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Deployment (GitHub Pages)

This repository includes `.github/workflows/deploy.yml` to automatically build and deploy `dist/` to GitHub Pages on pushes to `main` (configured for `/Thai/` in `vite.config.ts`).
