# Expense Tracker

> Instructions for **every AI coding assistant** working in this repo (Claude Code, GitHub Copilot, Cursor, Codex, Gemini, etc.). Keep this file as the single source of truth; tool-specific files should just point here.

Personal expense tracker: add, list and delete expenses, with summary cards. Single page, client-side only — no backend, no auth.

## Stack
- Next.js 14.2 (App Router), React 18, TypeScript (strict)
- UI: NextUI (`@nextui-org/react`) + Tailwind CSS 3; charts: Recharts; dates: date-fns
- Import alias: `@/*` → project root

## Commands
- `npm install` — no lockfile committed yet
- `npm run dev` — dev server on http://localhost:3000
- `npm run build` / `npm run lint`
- No tests exist yet.

## Layout
- `app/page.tsx` — the only page; wires the hook to the components
- `app/providers.tsx` — `NextUIProvider` wrapper; `app/layout.tsx` — root layout (light theme)
- `components/` — `ExpenseForm` (add modal), `ExpenseList` (table + delete), `SummaryCards` (totals/charts)
- `hooks/useExpenses.ts` — all state; persists to `localStorage` key `expense-tracker-data`
- `types/expense.ts` — `Expense`, `Category`, `CATEGORIES`, `CATEGORY_COLORS`

## Conventions
- Components using hooks or NextUI need `"use client"`.
- New category: update `Category`, `CATEGORIES` and `CATEGORY_COLORS` together.
- Changing the `Expense` shape breaks data already in users' localStorage — handle migration.

## Known issue
- `next.config.ts` is only supported from Next.js 15; on 14.2 `next dev`/`build` will fail. Rename to `next.config.mjs` (or upgrade Next) before running.

## Workflow
- `git pull` before starting. Work on a branch and open a PR into `main`; don't push to `main` directly.
