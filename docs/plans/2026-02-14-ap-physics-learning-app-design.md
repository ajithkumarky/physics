# AP Physics 1 Learning App — Design Document

## Goal
Interactive web app to help prepare for the AP Physics 1 exam with step-by-step lessons, curated videos, AP-style quizzes (MC + Free Response), and interactive physics simulations.

## Architecture
- **Stack**: React + TypeScript (Create React App) + styled-components + React Router v6
- **State**: localStorage for progress tracking (no backend)
- **Pattern**: Matches tulu-titans-web architecture — self-contained screens, styled-components co-located at bottom of each file

## File Structure
```
src/
├── App.tsx
├── navigation/Router.tsx
├── screens/
│   ├── HomeScreen.tsx         # Dashboard with unit progress overview
│   ├── UnitScreen.tsx         # List of concepts within a unit
│   ├── LessonScreen.tsx       # Step-by-step concept teaching
│   ├── QuizScreen.tsx         # MC + Free Response practice
│   ├── SimulationScreen.tsx   # Interactive physics simulations
│   └── ProgressScreen.tsx     # Overall progress & weak areas
├── data/
│   ├── units.ts               # AP Physics 1 curriculum structure
│   ├── lessons.ts             # Step-by-step lesson content
│   ├── questions.ts           # Quiz questions (MC + FR)
│   └── videos.ts              # Curated YouTube video links
└── components/
    └── VideoEmbed.tsx          # YouTube embed component
```

## AP Physics 1 Units (College Board)
1. Kinematics
2. Dynamics (Newton's Laws)
3. Circular Motion & Gravitation
4. Energy
5. Momentum
6. Simple Harmonic Motion
7. Torque & Rotational Motion

## User Flow
Home → Pick Unit → Pick Concept → Lesson (steps + video) → Quiz (MC + FR) → Simulation → Mark Complete

## Features
- Step-by-step lessons (4-6 steps per concept)
- Curated YouTube video embeds (Flipping Physics, Khan Academy)
- AP-style multiple choice with answer explanations
- Free response with step-by-step solution reveals
- Canvas-based interactive physics simulations
- localStorage progress tracking
- Clean, study-focused visual theme (blues/whites)
