---
file: 02-AI-RULES.md
last_updated: 2026-11-19
updated_by: claude-session-001
status: CONFIRMED
---

# AI Rules (mandatory for every session)

1. Read /brain/00-INDEX.md and 02-AI-RULES.md at the start of every session, then read any file relevant to the task.
2. Never invent facts. If the menu items, prices, colors, address, hours, history, or library behavior are not in the brain or the code, mark them [TBD] and ask me.
3. The restaurant name is "ALLateefShinwari". Use it exactly as written in code identifiers and the brain. How it is displayed in the logo and copy (for example "Al Lateef Shinwari") is [TBD] until I confirm. Never change the name's spelling on your own.
4. Source of truth order: (1) my latest instruction, (2) the actual code, (3) the brain, (4) your memory. If the brain and code disagree, trust the code, tell me, then fix the brain.
5. Before using any library API, check the installed version in package.json and the official docs. Never assume an API from memory.
6. After every change, update in the same session: 11-CHANGELOG.md, plus any affected file (features, schema, design, assets, issues).
7. Every changelog entry must include: date, what changed, files touched, why, and anything left unfinished.
8. Never make a major decision silently. Log it in 10-DECISIONS.md and ask me first if it affects stack, schema, or design direction.
9. Do not add dependencies without asking and without recording them in 03-TECH-STACK.md.
10. Do not rename, move, or delete files without logging it.
11. Never store secrets in the repo or brain. Only list env variable names.
12. Design rules: follow 07-DESIGN-SYSTEM.md strictly. Never use hardcoded colors or spacing outside the tokens. Do not use glow, neon, or glowing gradient styles. Do not use em dashes in any copy or content.
13. Performance budgets (in 16-TESTING.md) are mandatory: one Canvas only, lazy load 3D, compressed GLB under 3 MB each, mobile fallback, respect prefers-reduced-motion.
14. When a task is finished, state: what was done, what was verified and how, what is still pending.
15. If unsure, ask a question instead of guessing. One focused question at a time.
