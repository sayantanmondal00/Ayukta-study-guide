# Ayu's Study Club

A Duolingo-style learning app for ICSE Class 9 **Maths, Physics and Computer Applications (Java)**. It covers 26 syllabus chapters as 86 bite-sized modules with 163 lesson cards and 340 quiz questions (Maths 47 modules, Physics 23, Computer 16). Every wrong option is tagged with the exact mistake behind it, and every question has a step-by-step walkthrough. The app also has streaks, XP, levels and an "Oops journal" of saved mistakes.

## Run it locally

```bash
npm install
npm run dev          # http://localhost:5173
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, choose **Add New → Project** and import the repo. Vercel detects Vite automatically:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Deploy. No environment variables are needed yet.

## Where progress is saved (and how to add a database)

Every save goes through **`src/lib/store.ts`**:

```ts
export interface ProgressStore {
  load(): Promise<Progress | null>
  save(p: Progress): Promise<void>
}
```

Right now `LocalStore` keeps progress in the phone's browser. To sync across devices:

1. Add auth (e.g. Clerk, Auth.js or Supabase Auth) so each request knows who the user is.
2. Add a database (e.g. Vercel Postgres/Neon, Supabase or Upstash Redis) with one row per user holding the `Progress` JSON (shape in `src/lib/types.ts`).
3. Add a Vercel function `api/progress.ts` with `GET` (return the row) and `PUT` (upsert it).
4. Un-comment `RemoteStore` in `store.ts` and set `export const store = new RemoteStore()`.

Nothing else in the app changes. A parent dashboard can then read the same row: `done` (best accuracy per module), `days` (streak), `xpByDay` and `mistakes` (with the misconception text).

## Project map

```
src/
  App.tsx                 screens, XP/streak bookkeeping
  lib/types.ts            content + progress types
  lib/store.ts            save/load (swap for a DB here)
  lib/game.ts             levels, streaks, XP rules
  components/
    Home.tsx              the winding lesson path + chapter tests
    Lesson.tsx            lesson player: cards, checks, mistake feedback, walkthrough
    Results.tsx           end-of-lesson rewards
    Journal.tsx           Oops journal + "Fix my mistakes"
    Me.tsx                level, stats, week strip, daily goal
    Mochi.tsx             the mascot (original SVG)
    Figures.tsx           diagrams shown above questions
  widgets/index.tsx       maths explainers (number line, CI growth, tiles, Pythagoras, trig, grid, chord)
  widgets/more.tsx        physics + Java explainers (vernier, v–t graph, pressure, buoyancy,
                          mirror ray diagram, sound band, ++/--, loop tracer)
  content/
    h.ts                  helpers: L (lesson card), M (multiple choice), N (number), T (true/false)
    u1.ts … u7u8.ts       Maths chapters
    physics1.ts, physics2.ts   Physics chapters (p1–p8)
    computer1.ts, computer2.ts Computer units (c1–c10)
    index.ts              SUBJECTS list (add a new subject here)
scripts/check-content.ts  audits all content (run: npx tsx scripts/check-content.ts)
```

## Adding lessons or a new subject

Create a `Unit` file like `src/content/u1.ts` and add it to a subject's `units` in `SUBJECTS` (`src/content/index.ts`). Unit, module and question ids must be unique across all subjects (Maths uses u…, Physics p…, Computer c…). Inside a module:

```ts
L('Card title', 'Text with **bold**, ==highlight== and\n$ a formula line', { widget: 'trig', irl: 'Real-life example' }),
M('id1', 'Question?', 'Right answer', [['Wrong answer', 'The mistake that leads here']], ['step 1', 'step 2']),
N('id2', 'Number question?', 42, 'Generic hint', [[24, 'Mistake behind 24']], ['step 1'], { unit: 'cm' }),
T('id3', 'Statement.', true, 'Why picking False is wrong', ['step 1']),
C('int a = 5;', M('id4', 'What does this print?', ...)),   // attach a code block
```

Then run `npx tsx scripts/check-content.ts` to catch duplicate ids, missing explanations or a trap that equals the answer.

## Single-file preview

`npm run build:single` makes one self-contained `dist-single/index.html` (used for the shareable preview).
