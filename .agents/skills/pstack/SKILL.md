---
name: pstack
description: Run pstack engineering workflows (poteto-mode, playbooks, arena, swarm, interrogate, architect, tdd, no-comments, principles) in Antigravity (agy), Codex, Claude Code, and LoopDex.
---

# pstack Entry Router

This is the single native skill entry for `agy`, `codex`, and `claude`. Internal skills, playbooks, personas, and seat policies live under `skill/pstack/` at `<checkout_root>` (`git rev-parse --show-toplevel`).

## Path Resolution

1. Resolve `<checkout_root>` via `git rev-parse --show-toplevel` in your active checkout or worktree, then read files under `<checkout_root>/skill/pstack/`.
2. Never resolve relative paths from `.agents/skills/pstack/` or `.claude/skills/pstack/`. Inside any file under `skill/pstack/skills/<name>/`, resolve `./` and `../` from that file's directory.

## Routing Steps

1. **Role Gate**: Check `AGENTS.md` first. If you are a **Delegated Child**, stop routing here and follow `skill/pstack/skills/poteto-mode/worker.md` plus your kickoff brief.
2. **Adapter (Lead only)**: Read `skill/pstack/docs/harness/loopdex-harness.md` once per session. In LoopDex Mode (`orchestration.child.start` callable), call `orchestration.harness.list` once to cache live availability against `skill/pstack/config/seats.toml`.
3. **Dispatch by request**:
   - Named internal skill (for example `arena`, `swarm`, `interrogate`, `architect`, `tdd`, `no-comments`, `how`, `why`, `unslop`, `figure-it-out`, or `principle-<slug>`): read `skill/pstack/skills/<name>/SKILL.md`.
   - Usage or skill-selection question (`/poteto-help`): read `skill/pstack/skills/poteto-help/SKILL.md`.
   - Seat, role pool, or budget configuration (`/setup-pstack`): read `skill/pstack/skills/setup-pstack/SKILL.md`.
   - Default engineering task (feature, bug fix, refactor, perf, review, PR, multi-phase plan): read `skill/pstack/skills/poteto-mode/SKILL.md` and match a playbook.
