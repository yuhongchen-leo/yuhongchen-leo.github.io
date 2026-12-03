---
name: swarm
description: "Fan out N parallel workers, drain them, and return one report. Use for /swarm, 'swarm this', or parallel coverage, races, gauntlets, and exploration."
disable-model-invocation: true
---

# Swarm

## Start

Open a todolist with one entry per phase before launching anything.

1. Frame
2. Fan out
3. Aggregate
4. Report

## Phase A: Frame

1. State the done predicate and the artifact or report the swarm must return.
2. Choose the shape. Partition into slices, race N workers on identical briefs, or mix both. For a race or mixed shape, declare `first pass`, `rank all`, or `best-of` before spawning.
3. Pick worker seat(s) from `[roles.swarm_worker]` in [`../../config/seats.toml`](../../config/seats.toml), bounded by `roles.swarm_worker.min..roles.swarm_worker.max` and `limits.max_parallel`, validated live per [`../../docs/harness/loopdex-harness.md`](../../docs/harness/loopdex-harness.md). On seat rejection, fall back strictly within `roles.swarm_worker.allowed_seats` (never omit `model`/`effort`) and record any fallback or gap. For a model race, assign an explicit eligible `(seat, model, effort)` per arm up front.
4. Give each worker its own writable output (`isolation: "worktree"` or dedicated slice path) when it writes. When workers verify or measure commits, each brief names the exact SHAs. A measurement brief also names the method (sample count, what one sample is, order). The worker records both in its result.

## Phase B: Fan out

Spawn workers asynchronously per [`../../docs/harness/loopdex-harness.md`](../../docs/harness/loopdex-harness.md) with the Mandatory Child Kickoff Header (`Role: swarm_worker`, `Persona: none`, `Subagents: forbidden`), using `isolation: "worktree"` for isolated checks/writes or `isolation: "shared"` (`readonly`) for pure readers. In Antigravity (`agy`), NEVER call the built-in `swarm` tool unless the user explicitly invoked Antigravity's native `/swarm` command.

When a worker must start from a non-HEAD branch or commit, name the exact ref/SHA in `Inputs / Base Snapshot` and instruct the isolated worktree worker to check it out and echo `git rev-parse HEAD` first.

Every brief stands alone. Include the goal, scope, exact slice or race arm, how to verify, and what to report. Reports use `PASS`, `ISSUES`, or `BLOCKED` with evidence. A worker that can prove a defect reports `ISSUES` and lists every issue it can prove, not only the first.

If a worker drops out, proceed with N-1 and note it.

## Phase C: Aggregate

Read the terminal results. Drop a result that does not record the SHAs and method its brief names, and respawn that worker once. After a second miss, record a gap. A gap does not count as a pass. For coverage, every required slice needs a result. For a race, apply the selection rule declared up front. Use first pass, rank all, or best-of. Do not paste raw worker dumps.

## Phase D: Report

Return one consolidated in-chat report with a result table, issue one-liners, gaps or dropouts, and the race rule when used.
