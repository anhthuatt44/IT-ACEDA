---
name: IT-ACEDA
description: High-performance interactive competitive programming and online judge platform
colors:
  primary: "#FF6B00"
  primary-hover: "#EA580C"
  primary-tint: "#FFF4EB"
  secondary: "#3B82F6"
  secondary-hover: "#2563EB"
  secondary-tint: "#EFF6FF"
  accent-teal: "#22C55E"
  accent-teal-tint: "#F0FDF4"
  accent-coral: "#EF4444"
  accent-coral-tint: "#FEF2F2"
  neutral-bg: "#F8FAFC"
  neutral-bg-soft: "#F3F4F6"
  neutral-bg-warm: "#FFF7ED"
  neutral-dark: "#0F172A"
  neutral-dark-card: "#1E293B"
  neutral-dark-border: "#334155"
  ink-900: "#111827"
  ink-700: "#374151"
  ink-500: "#6B7280"
  ink-300: "#9CA3AF"
  ink-100: "#E2E8F0"
typography:
  display:
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.02em"
rounded:
  sm: "6px"
  md: "10px"
  lg: "14px"
  xl: "20px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  xxl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.neutral-dark-card}"
    textColor: "{colors.ink-300}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
---

# Design System: IT-ACEDA

## Overview

**Creative North Star: "The Algorithmic Foundry"**

IT-ACEDA is built around the ethos of an elite programming workshop: focused, industrial-grade, and free of distraction. The interface marries a deep slate command center with high-clarity daylight reading surfaces, punctuated by Electric Ember (`#FF6B00`) accents that command decisive user intent. Every interaction prioritizes cognitive endurance during long algorithm practice sessions and high-stakes contest rounds.

The system explicitly rejects juvenile "gamified edtech" clichés—such as cartoon avatars, excessive pastel gradients, low-density cards, and bouncy ornamental animations. It equally rejects the visual disorder of legacy competitive programming judges. Instead, IT-ACEDA maintains an authentic software engineering posture: high information density, razor-sharp mathematical typesetting, structured testcase diagnostics, and instantaneous workspace responsiveness.

**Key Characteristics:**
- **Dual-Tone Architectural Split:** Clean ivory-white daylight reading surfaces for problem text juxtaposed against deep slate panels (`#0F172A`, `#1E293B`) for the Monaco IDE and terminal.
- **Surgical Color Economy:** Electric Ember (`#FF6B00`) drives primary action verbs; Accepted Emerald (`#22C55E`) and Verdict Crimson (`#EF4444`) are strictly diagnostic signals.
- **Engineered Spatial Rhythm:** High-density split layouts with fine 1px slate borders (`#E2E8F0`, `#334155`), clean typography hierarchies, and zero wasted margin.

## Colors

The palette balances deep terminal darkness with bright, fatigue-reducing reading light, using intense chromatic accents only to indicate execution states and strategic focal points.

### Primary
- **Electric Ember** (`#FF6B00`): The signature brand color and primary call-to-action driver. Used exclusively on primary interactive controls such as "Nộp bài" (Submit), active tab indicators, and primary links.
- **Deep Ember Hover** (`#EA580C`): Immediate tactile state change on primary button hover.
- **Ember Warm Tint** (`#FFF4EB`): Background tint for active sidebar items, selected testcase chips, and focused tag highlights.

### Secondary
- **Terminal Blue** (`#3B82F6`): Structural accent used for subsection headers ("Định dạng đầu vào/đầu ra"), secondary links, and info badges.
- **Blue Tint** (`#EFF6FF`): Background for general category chips and informational alerts.

### Tertiary
- **Accepted Emerald** (`#22C55E`): Uncompromising success green used solely for passing test cases, Accepted (AC) verdicts, and positive rating changes.
- **Emerald Tint** (`#F0FDF4`): Background fill for passing test banners and success states with green stroke (`#BBF7D0`).
- **Verdict Crimson** (`#EF4444`): High-alert crimson used for Wrong Answer (WA), Runtime Error (RTE), Time Limit Exceeded (TLE), and constraint warnings.
- **Crimson Tint** (`#FEF2F2`): Background fill for failing testcase diagnostics with warning stroke (`#FECACA`).

### Neutral
- **Deep Slate Ground** (`#0F172A`): Core shell background for the top navigation bar, code editor chrome, and terminal containers.
- **Card Slate** (`#1E293B`): Secondary dark surface used for run buttons, editor headers, and dark card fills.
- **Slate Border** (`#334155`): 1px structural dividing lines across dark panels.
- **Canvas Day** (`#F8FAFC`): Base neutral background for public pages, problem lists, and problem statement panels.
- **Soft Neutral** (`#F3F4F6`): Neutral card background, code block backdrop, and button-hover tint.
- **Ink 900** (`#111827`): Dominant high-contrast text color for page headings and primary problem statements.
- **Ink 700** (`#374151`): Main body text color for problem descriptions and readable paragraphs.
- **Ink 500** (`#6B7280`): Secondary label text, metadata, and problem constraints.
- **Ink 100** (`#E2E8F0`): Fine structural 1px border on all light surfaces.

### Named Rules
**The One Voice Rule.** The primary accent (`#FF6B00`) occupies ≤10% of any given view. Its visual scarcity ensures immediate recognition of the primary action.
**The Verdict Sanctity Rule.** Emerald (`#22C55E`) and Crimson (`#EF4444`) are strictly reserved for judge evaluation diagnostics and execution outcomes; never repurpose them as general decorative tags or unrelated buttons.

## Typography

**Display Font:** `'Inter'`, system-ui, -apple-system, sans-serif
**Body Font:** `'Inter'`, system-ui, -apple-system, sans-serif
**Label/Mono Font:** `'JetBrains Mono'`, `'Fira Code'`, ui-monospace, Consolas, monospace

**Character:** Technical, crisp, and neutral. Inter provides robust tabular numbers and legibility at micro sizes, while JetBrains Mono renders programming tokens, formulas, and testcase inputs with optical clarity.

### Hierarchy
- **Display** (800, `clamp(2rem, 5vw, 3.5rem)`, 1.15 line-height, -0.02em letter-spacing): Hero headlines and landing title banners.
- **Headline** (700, 26px, 1.25 line-height): Major page headers, contest titles, and modal headers.
- **Title** (600, 17px, 1.35 line-height): Problem statement titles, card titles, and section dividers.
- **Body** (400, 15px, 1.6 line-height, max line length 75ch): Problem text, editorial tutorials, and explanations.
- **Label** (600, 12px, 0.02em letter-spacing): Tab headers, testcase pills, language selectors, and status chips.
- **Code / Monospace** (500, 13.5px, 1.85 line-height): Monaco code editor, terminal I/O, custom testcase inputs, and inline code tags.

### Named Rules
**The Formula Legibility Rule.** Mathematical expressions formatted with KaTeX must maintain strict vertical baseline alignment with surrounding prose, preserving minimum 4px inline padding and clear breathing room for exponents and subscripts.

## Layout

The layout uses high-density responsive grids and split-view panes engineered for multi-tasking:
- **Max Content Width:** 1200px on marketing and listing pages (`/`, `/problems`, `/contests`); 100% full-viewport flex on problem-solving surfaces (`/problem/:id`).
- **Workspace Split:** 50/50 default split between problem statement (left panel) and IDE/terminal (right panel) with a resizable divider (`react-split` / `flexlayout-react`).
- **Spacing Grid:** Systematic 4px base increments (4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px).
- **Responsive Adaptations:** Below 768px, split panels collapse to stacked tabs; navigation collapses to a slide-over mobile drawer; secondary sidebars convert to full-width sheets.

## Elevation & Depth

Surfaces rely on structural 1px borders and tonal layering rather than heavy ambient drop shadows. Depth communicates interaction hierarchy:

### Shadow Vocabulary
- **Surface Rest** (`box-shadow: 0 1px 2px rgba(0,0,0,0.05)`): Default subtle lift for white problem cards and statement containers.
- **Hover Lift** (`box-shadow: 0 4px 12px rgba(0,0,0,0.08)`): Interactive card hover with -1px vertical transform.
- **Dropdown & Flyout** (`box-shadow: 0 12px 28px rgba(0,0,0,0.12)`): Quick-switch problem sidebar and floating menus.
- **Primary Glow** (`box-shadow: 0 8px 28px rgba(255,107,0,0.35)`): Ambient focus aura under active primary execution triggers.

### Named Rules
**The Flat-By-Default Rule.** All surfaces rest completely flat with crisp 1px borders (`#E2E8F0` or `#334155`). Shadows appear strictly as dynamic feedback upon hover, modal elevation, or active focus.

## Shapes

- **Corners:** Controlled radii conveying technical precision.
  - Interactive Buttons & Controls: 6px (`--bc-r-1`)
  - Input Fields & Search Bars: 10px (`--bc-r-2`)
  - Content Cards & Split Panels: 12px to 14px (`--bc-r-3`)
  - Floating Drawers & Modals: 20px (`--bc-r-4`)
  - Status Pills & Counter Badges: 999px (`--bc-r-pill`)
- **Borders:** Consistent 1px solid outlines (`#E2E8F0` on light themes, `#334155` on dark shells). Active states introduce a 1.5px or 2px accent stroke (`#FF6B00`).

## Components

### Buttons
- **Primary Submit ("Nộp bài"):** Background `#FF6B00`, white text, 6px radius, padding 8px 16px, font-weight 700, 13px. Hover shifts to `#EA580C` with subtle `translateY(-1px)`.
- **Secondary Run ("Chạy thử"):** Background `#1E293B`, text `#94A3B8`, 1px border `#334155`, 6px radius, padding 8px 14px. Hover shifts to `#334155` with text `#F1F5F9`.
- **Ghost Action / Tool:** Background transparent, text `#6B7280`, hover background `#F3F4F6`.

### Testcase Tabs & Badges
- **Testcase Tab:** Padding 12px 15px, 13px font-weight 600, color `#6B7280`. Active state receives white background, `#FF6B00` text, and a 2px right border highlight.
- **Verdict Banner Correct:** Background `#F0FDF4`, text `#16A34A`, 1px solid `#BBF7D0`, 8px radius.
- **Verdict Banner Wrong:** Background `#FEF2F2`, text `#DC2626`, 1px solid `#FECACA`, 8px radius.

### Cards / Containers
- **Problem & Contest Cards:** White background, 1.5px border `#E2E8F0`, 12px radius, 16px internal padding. On hover: border `#FFF4EB`, shadow `0 4px 12px rgba(0,0,0,0.08)`, and -1px translateY.
- **Data Box (I/O Display):** Background `#F8FAFC`, border `#E2E8F0`, 8px radius, padding 10px, monospace 13px font, pre-wrap display.

### Inputs & Selects
- **Search & Filter Inputs:** Background `#FFFFFF`, 1.5px border `#E2E8F0`, 10px radius, 13px font. On focus: border `#FF6B00`, glow ring `0 0 0 3px rgba(255,107,0,0.1)`.
- **Language Selector:** Background `#0F172A`, text `#94A3B8`, 1px border `#334155`, 6px radius, padding 4px 8px.

### Navigation
- **Top Header:** Fixed 60px height, background `#0F172A`, border-bottom 1px solid `#1E293B`, sticky top-0, z-index 50. Text links `#94A3B8` shifting to `#FFFFFF` and `#FF6B00` under active indicator.

### Signature Component: The Dual-Tone Problem Solve Workspace
A split-screen command console where the left problem-statement panel delivers high-contrast editorial clarity on a crisp white card with KaTeX math rendering, while the right code-execution panel delivers a dark Monaco IDE stacked over a testcase tab matrix with live judge verdicts.

## Do's and Don'ts

### Do:
- **Do** maintain the 60px sticky dark navigation bar (`#0F172A`) across all core application screens for persistent platform orientation.
- **Do** enclose code snippets, sample inputs, and outputs in monospace data boxes with `#F8FAFC` backgrounds and `#E2E8F0` borders.
- **Do** format all mathematical notation, formula variables, and constraints using KaTeX inline and display blocks.
- **Do** use Electric Ember (`#FF6B00`) as the single prominent accent for primary action buttons.
- **Do** display real-time execution feedback (Running, AC, WA, TLE) with clear icon signals and matching verdict tint banners.

### Don't:
- **Don't** use neon, pastel, or low-contrast colors for text on daylight problem reading surfaces.
- **Don't** use Emerald green or Crimson red for general navigational buttons, marketing tags, or decorative badges.
- **Don't** use rounded bubble radiuses (>14px) on compact data grids, code containers, or editor tabs.
- **Don't** introduce heavy multi-directional blur shadows on flat interface cards.
- **Don't** displace the user's cursor or reset testcase state during editor resizing or pane toggling.
