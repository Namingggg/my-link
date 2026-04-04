# GEMINI Context: my-profile (Next.js 16.2.1)

This project is a Next.js 16.2.1 application using React 19, Tailwind CSS 4, and the Next.js App Router architecture.

## Project Overview
- **Purpose**: A personal profile or link-in-bio style application.
- **Main Technologies**:
  - **Framework**: Next.js 16.2.1 (App Router)
  - **UI Library**: React 19.2.4
  - **Styling**: Tailwind CSS 4.0
  - **Language**: TypeScript 5.x
  - **Linting**: ESLint 9+ (Next.js core-web-vitals + TypeScript)

## Architecture
- **Root**: `my-profile/`
- **Source**: `my-profile/app/` (Next.js App Router)
- **Public Assets**: `my-profile/public/`
- **Configuration Files**:
  - `my-profile/next.config.ts`
  - `my-profile/tailwind.config.mjs` (or integrated in postcss/next.config in v4)
  - `my-profile/tsconfig.json`
  - `my-profile/eslint.config.mjs`

## Building and Running
All commands should be executed from the `my-profile/` directory.

- **Development**: `npm run dev` (Starts development server on port 3000)
- **Production Build**: `npm run build`
- **Start Production**: `npm run start`
- **Linting**: `npm run lint`

## Development Conventions
- **TypeScript**: Use strict typing. Follow the existing patterns in `app/layout.tsx` and `app/page.tsx`.
- **Breaking Changes**: **IMPORTANT** - This version of Next.js (16.2.1) has breaking changes. Refer to `my-profile/AGENTS.md` for specific warnings. APIs, conventions, and file structure may differ from standard training data.
- **Styling**: Use Tailwind CSS 4 utility classes. Prefer vanilla CSS where necessary via `globals.css`.
- **Linting**: Adhere to ESLint rules defined in `eslint.config.mjs`.
- **Components**: Use Server Components by default; use `'use client'` only when client-side interactivity or hooks are required.

## Key Files
- `my-profile/app/layout.tsx`: Root layout with font and metadata configuration.
- `my-profile/app/page.tsx`: Main landing page.
- `my-profile/app/globals.css`: Global styles including Tailwind directives.
- `my-profile/AGENTS.md`: Crucial documentation regarding Next.js 16 breaking changes and agent instructions.
