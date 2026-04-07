# AI_USAGE.md

## Use of AI-tools in the T36 Movies Project

This document explains how AI tools were used during the development of the project. <br/>
Our goal was to use AI in a responsible, transparent, and academically acceptable way.

## Table of Contents

- [AI_USAGE.md](#ai_usagemd)
  - [Use of AI-tools in the T36 Movies Project](#use-of-ai-tools-in-the-t36-movies-project)
  - [Table of Contents](#table-of-contents)
  - [Purpose of Using AI](#purpose-of-using-ai)
  - [What AI was used for](#what-ai-was-used-for)
    - [1. AI as a Development Support Tool.](#1-ai-as-a-development-support-tool)
    - [2. AI-Assisted Code Generation](#2-ai-assisted-code-generation)
      - [**Test Generation**](#test-generation)
  - [What AI was **not** used for](#what-ai-was-not-used-for)
    - [1. Automatically generating entire features](#1-automatically-generating-entire-features)
    - [2. Letting AI write complex logic without review](#2-letting-ai-write-complex-logic-without-review)
    - [3. Sharing sensitive information](#3-sharing-sensitive-information)
  - [before using AI in any context.](#before-using-ai-in-any-context)
  - [Responsibility Statement](#responsibility-statement)
  - [Ensuring Academic Integrity](#ensuring-academic-integrity)
  - [Files Influenced by AI](#files-influenced-by-ai)

## Purpose of Using AI

AI tools were used to increase development efficiency and improve code quality — _not_ to replace our understanding of the course material. <br/>

If used coreectly, ChatGPT can be used to increase understanding and guide to make better decisions.
As a group, we experienced a steep learning curve, especially in the early stages of the project. Working with a full-stack setup involving React, TypeScript, GraphQL, Apollo Server etc. can be overwhelming for students who have never built such systems before.

We found that when used responsibly, AI can support learning in a positive way — especially when students are new to complex technologies and need guidance to get started. It helped reduce frustration and gave us the confidence to move forward, while the real understanding came from implementing everything ourselves.

Ultimately, the project reflects our own work, and AI served only as a supportive tool during the learning process.

## What AI was used for

### 1. AI as a Development Support Tool.

The group mainly used ChatGPT, which helped us with the following:

- Debug complex issues.
- Improve project structure.
- Speed up repetitive tasks.
- Draft tests and documentation.
- Validate implementation ideas.
- Understand error messages more quickly.

In situations where we felt lost or unsure how to approach a new concept, AI tools helped us:

- Spark ideas when we didn’t know where to begin.
- Understand unfamiliar technologies more quickly.
- Compare different approaches.
- Break down large tasks into smaller, understandable steps.

Importantly, AI did not remove the challenge of the project — we still had to:

- Choose our own tech stack.
- Set up the project architecture manually.
- Write all logic and all features ourselves (with some guidance from AI).
- Debug errors that AI could not solve automatically.
- Learn how GraphQL, MongoDB, and React interact (difficult at the beginning of M2).
- Understand every part of the codebase to complete the assignment.

AI made the process more manageable, not trivial.

### 2. AI-Assisted Code Generation

The following section explains which parts of the project were originally generated with AI assistance. Keep in mind that these files were manually reviewed, corrected, and understood by the group before including it in the final codebase.

#### **Test Generation**

Some of the frontend component tests were initially generated using ChatGPT to speed up the development process.

However, we manually:

- validated the assertions
- adjusted test selectors
- rewrote logic that was incorrect or too generic
- ensured tests aligned with our actual UI behavior

All tests are **manually verified** and reflect our own understanding of component behavior.

## What AI was **not** used for

We avoided the following:

### 1. Automatically generating entire features

No major feature (authentication, filters, rating system, Movie page, resolvers, etc.) was written directly by AI.

### 2. Letting AI write complex logic without review

AI never produced final logic without us fully understanding and modifying it.

### 3. Sharing sensitive information

We removed:

- `.env` values
- IP addresses
- NTNU usernames
- tokens
- hostnames

## before using AI in any context.

## Responsibility Statement

All implementation, architecture, debugging, and technical decisions were made by the group.  
AI tools provided suggestions and drafts, but **no code or logic was included without full manual review, rewriting, and understanding**.  
The final project reflects our own work, not AI-generated output.

## Ensuring Academic Integrity

We always attempted to solve problems ourselves first, and AI was used only to clarify concepts, propose solutions, or help debug.  
All decisions, final implementations, naming, structure, and logic were created by the group.

## Files Influenced by AI

A few files were initially drafted with AI assistance, but all were manually reviewed, corrected, rewritten, and understood:

- Some frontend **unit tests**
- AppLayout.test.tsx
- Footer.test.tsx
- GenreFilter.test.tsx
- graphql.test.ts
- Header.test.tsx
- landingContext.test.tsx
- Logo.test.tsx
- ModeToggle.test.tsx
- MovieCard.test.tsx
- MovieFilterPanel.test.tsx
- MovieGrid.test.tsx
- NotFound.test.tsx
- RatingFilter.test.tsx
- scrollbarStyles.test.ts
- SearchFilter.test.tsx
- useMovieFilters.test.ts
- user.test.ts
- YearRangeFilter.test.tsx

frontend/src/

- /queries/apollo.ts
- /api/movies.ts

backend/

- /scripts/build-seed-tmdbAPI.ts
- /src/seed.ts
