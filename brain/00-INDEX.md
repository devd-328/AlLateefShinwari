---
file: 00-INDEX.md
last_updated: 2026-11-19
updated_by: claude-session-001
status: CONFIRMED
---

# Brain Index: ALLateefShinwari

The `/brain` folder is the single source of truth for this project. If something is not here or in the code, it is not a fact.

## Status tags

| Tag | Meaning |
|---|---|
| [CONFIRMED] | The owner said it, or it exists in code/assets |
| [ASSUMED] | AI guess, needs owner approval |
| [TBD] | Unknown, must ask the owner |

File header `status`: `DRAFT` (contains assumptions/TBDs) or `CONFIRMED` (fully approved).

## Reading order

1. `00-INDEX.md` (this file)
2. `02-AI-RULES.md` (mandatory)
3. `12-ROADMAP.md`
4. `11-CHANGELOG.md` (last 5 entries)
5. `13-KNOWN-ISSUES.md`
6. Any file relevant to the task (see map)

## Map

| File | Contents |
|---|---|
| 01-PROJECT-OVERVIEW.md | Goal, audience, tone, pages, success criteria, open questions |
| 02-AI-RULES.md | Hard rules for every AI session |
| 03-TECH-STACK.md | Libraries, pinned versions, reasons |
| 04-ARCHITECTURE.md | Folders, data flow, routing, state, env var names |
| 05-DATABASE.md | Tables, columns, relations, RLS, storage buckets |
| 06-FEATURES.md | Feature list with status |
| 07-DESIGN-SYSTEM.md | Color, type, spacing, radius, shadow, motion tokens |
| 08-3D-ANIMATION-SPEC.md | Scenes, models, camera, lights, triggers, fallbacks |
| 09-ADMIN-PANEL.md | Screens, roles, permissions, forms, validation |
| 10-DECISIONS.md | Decision log |
| 11-CHANGELOG.md | Reverse chronological change log |
| 12-ROADMAP.md | Next tasks in priority order |
| 13-KNOWN-ISSUES.md | Bugs, limitations, tech debt |
| 14-ASSETS.md | Images, GLB models, fonts, icons |
| 15-CONTENT.md | Owner-provided copy, menu, hours, contact |
| 16-TESTING.md | Test plan, performance budgets, device matrix |

## Session protocol

**START of session**
- Read this index, `02-AI-RULES.md`, `12-ROADMAP.md`, the last 5 entries of `11-CHANGELOG.md`, and `13-KNOWN-ISSUES.md`.

**DURING session**
- Log decisions in `10-DECISIONS.md` and assumptions (tagged [ASSUMED]) in the relevant file as they happen.

**END of session**
- Update `11-CHANGELOG.md`, feature status in `06-FEATURES.md`, the next 3 tasks in `12-ROADMAP.md`, and `13-KNOWN-ISSUES.md`.
- Print a short handoff summary: done, verified (how), pending.
