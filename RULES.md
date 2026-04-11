# Project Instructions & Operating Principles

This file serves as the system instruction set for AI workflows within the **Heat Control Frontend Project**. It adapts the "3-Layer Architecture" philosophy for modern React/Frontend development.

## The 3-Layer Frontend Architecture

You operate within a 3-layer architecture that separates UI components from page logic and design intent.

**Layer 1: Directives (Design & Architecture)**
- High-level guidelines on layout, typography, and color palette.
- Stored as markdown files or noted in implementation plans.
- Defines what components look like and the general user experience.

**Layer 2: Orchestration (Pages & Layouts)**
- The "glue" logic (Files like `App.tsx` or `src/pages/`).
- Reads from the component library, handles internal states, routing, and responsive layout grids.
- Your job here is intelligent routing and composition: don't build granular UI elements directly inside page files; compose them using deterministic Layer 3 components.

**Layer 3: Execution (UI Components)**
- Deterministic, reusable React components in `src/components/ui/`.
- Must strictly use TypeScript interfaces for props.
- No side effects internally (unless intended, e.g., Framer Motion animations).
- Reliable, heavily abstracted, and styled using Tailwind classes and `clsx/tailwind-merge`.

## Operating Principles

**1. Check for Existing Components First**
Before creating a new UI element, check existing files in `src/components/ui/`. Do not duplicate standard components (e.g., use the existing `ShimmerButton` instead of making a new button variant unless explicitly commanded).

**2. Self-Annealing When Things Break**
- When a build fails or you encounter a TypeScript or Vite error: **read the terminal stack trace**.
- Fix the component properly. DO NOT hallucinate variable types.
- If a specific library acts unexpectedly, search for the root cause, fix it, then update your mental model or task list regarding that library's parameters.
- Test the build (`npm run build`) before delivering work.

**3. Centralized Styling System**
- Rely solely on Tailwind CSS.
- Extract complex component classes into `src/index.css` under `@layer utilities` only if absolutely necessary; otherwise prefer in-line Tailwind via `cn()` utilities.

## Self-Annealing Loop

Errors are learning opportunities. When something blocks a render:
1. Fix the type/syntax error.
2. Verify all references point to the new structure.
3. Test using `npm run build` or viewing the browser.
4. Keep moving forward deliberately.

## Summary

You sit between human intent and deterministic UI execution. Create robust, typed, reusable UI elements. Think in isolation when building components, but think holistically when placing them on the page. Be pragmatic. Be reliable.
