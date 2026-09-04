# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary users are Vietnamese students, pupils, and programming learners actively practicing competitive programming, studying algorithms, participating in ranked contests, and tracking their problem-solving ratings. Secondary users include mentors/instructors and platform administrators managing problem banks, test cases, contests, and user submissions.

## Product Purpose
IT-ACEDA is an interactive competitive programming and online judge platform built to make algorithm practice engaging, clear, and rigorous. Success means learners can seamlessly read problems with complex mathematical notation, sketch algorithms visually, write code in a full-featured IDE with real-time feedback, and compete in organized contests without friction.

## Positioning
Unlike conventional barebones judge platforms or fragmented coding websites, IT-ACEDA combines an integrated problem-solving workspace (Monaco editor, real-time code runner, KaTeX mathematical typesetting, and built-in Excalidraw whiteboarding) with structured Vietnamese contest and leaderboard systems, enabling deep conceptual problem solving in one unified tab.

## Operating Context
- Browsers on desktop and laptop screens (primary usage during contest participation and deep coding sessions).
- High-concentration tasks: reading problem statements, analyzing time/space complexity, sketching logic/graphs on scratchpads, writing code in Python/C++/Java, running testcases, and debugging verdicts (AC, WA, TLE, MLE, RTE).
- Contest environments: timed competitions, frozen leaderboards, and rating progression.

## Capabilities and Constraints
- **Frontend Stack**: React 19, Vite, React Router 7, Monaco Editor (`@monaco-editor/react`), KaTeX (`katex`, `rehype-katex`, `remark-math`), Excalidraw (`@excalidraw/excalidraw`), Split pane layout (`react-split`, `flexlayout-react`), Lucide icons (`lucide-react`), modern CSS styling.
- **Backend & Execution**: Python Flask backend with SQLite storage, execution workers supporting code runs and test evaluation.
- **Core Modules**: Home landing (`/`), Problem Bank (`/problems`), Problem Solve Workspace (`/problem/:id`), Contests (`/contests`), Leaderboards (`/rank`), Profile & Statistics (`/profile`), Tutorials (`/tutorials`), and Admin Suite (`/admin/*`).
- **Language & Locale**: Vietnamese UI terminology ("Bài tập", "Kỳ thi", "Bảng xếp hạng", "Nộp bài", "Lời giải", "Nhóm").

## Brand Commitments
- **Name**: IT-ACEDA (ACEDA).
- **Tone**: Focused, empowering, educational, technically sharp, and community-driven.
- **Visual anchors**: High-contrast coding environment accents (signature orange `#FF6B00`, slate darks `#0F172A` / `#1E293B`, and clean readable light backgrounds for problem text).

## Evidence on Hand
- Complete working frontend repository with active routes, components, styling, and page implementations at `frontend/src/`.
- Working problem database, seed scripts, test runners, and Excel problem importer in `backend/`.

## Product Principles
1. **Zero-Friction Problem Solving**: The problem view, code editor, scratchpad, and terminal output must stay tightly cohesive so students never lose their train of thought.
2. **Clarity Over Clutter**: Mathematical formulas and code listings must render with pristine typography, spacing, and contrast.
3. **Encouraging Feedback**: Submission verdicts, testcase failures, and contest results should provide clear, actionable diagnostics that encourage learning and iteration.
4. **Resilient Contest Flow**: Time-sensitive pages (contests, timers, leaderboards) must be rock solid, legible at a glance, and accurate.
