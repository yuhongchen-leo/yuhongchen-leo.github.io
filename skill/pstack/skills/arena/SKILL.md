---
name: arena
description: "Spawn N parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it. Use for /arena, 'arena this', 'throw it in the arena', or when one attempt at a non-trivial artifact would lock in the wrong shape."
disable-model-invocation: true
---

# Arena

Open a todolist with one entry per phase (Frame, Fan out, Cross-judge, Pick, Graft, Verify) before launching anything.

## Phase A: Frame

Every candidate gets the same prompt, so the prompt is the contract.

1. State the artifact each candidate is producing.
2. Derive the rubric, 3-6 concrete gradeable criteria for what success looks like on *this* task. It is the picker's tool in Phase D. Candidates only see the task.
3. Pick 2-3 candidate seats from `[roles.arena_runner]` in [`../../config/seats.toml`](../../config/seats.toml), validated live per [`../../docs/harness/loopdex-harness.md`](../../docs/harness/loopdex-harness.md), maximizing distinct `seat.vendor` values (always read `vendor` from `seats.toml`, never infer it from harness name). On seat rejection or quota failure, blacklist that `(harness, model, effort)` tuple and pick another eligible seat inside `roles.arena_runner.allowed_seats` (never omit `model`/`effort`), keeping at least `roles.arena_runner.min` runners or recording the exact verification gap. Spawn more up to `min(roles.arena_runner.max, limits.max_parallel)` for multiple design directions, or repeat one eligible seat when the work is generation-bound rather than judgment-sensitive.
4. Give each candidate its own isolated output location (`isolation: "worktree"` in LoopDex or a git worktree where possible, hydrating uncommitted edits first via the Dirty-Worktree Hydration Protocol in [`../../docs/harness/loopdex-harness.md`](../../docs/harness/loopdex-harness.md) when `git status --porcelain` is non-empty; otherwise `/tmp/arena-<slug>/candidate-<n>/`), per the **separate-before-serializing-shared-state** principle skill.

## Phase B: Fan out

Spawn all N candidates asynchronously per [`../../docs/harness/loopdex-harness.md`](../../docs/harness/loopdex-harness.md) with the Mandatory Child Kickoff Header (`Role: arena_runner`, `Persona: none`, `Subagents: forbidden`), each with the task, the path to the shared grounding, its own output path, and instructions to produce the artifact and a short rationale naming the alternatives it considered and what it rejected. In Standalone CLI Mode, run eligible active-CLI seats and explicitly record any cross-vendor verification gap.

If a candidate produces no output, proceed with N-1 and note the dropout.

## Phase C: Cross-judge

After all Phase B candidates complete, spawn one readonly judge from `[roles.arena_judge]` in [`../../config/seats.toml`](../../config/seats.toml) (`isolation: "shared"`, `Scope & Write Policy: readonly`) per [`../../docs/harness/loopdex-harness.md`](../../docs/harness/loopdex-harness.md). The judge MUST satisfy `seat.vendor != lead_vendor` (determining `lead_vendor` from the Lead's actual model, so Claude Opus and Claude Fable both map to `anthropic` regardless of harness). Never omit `model`/`effort`; on rejection, try the next eligible cross-vendor seat in `roles.arena_judge.allowed_seats`, or skip the judge (`min = 0`) and record why. While you read in Phase D, the judge scores each candidate, by path label, on each rubric criterion and recommends a base.

## Phase D: Pick a base

Read every candidate end to end before picking. Score each against the rubric criterion by criterion, not on holistic feel, and compare with the cross-judge when Phase C ran one. Agreement on the base confirms the pick. Disagreement means one of you is biased or the rubric was ambiguous. Read both rationales before deciding.

Pick the base a future maintainer can extend most easily without breaking invariants. When two feel tied, prefer the cleaner boundary or smaller API, per the Laziness Protocol.

## Phase E: Graft

Walk each losing candidate once more for what is worth porting into the base, usually one or two things per candidate, not most of it. Fold each graft in by hand, per the **redesign-from-first-principles** principle skill, so the result stays coherent under one mental model. Don't paste mechanically.

If the candidates converge on one shape, that is strong agreement. Note it and ship the consensus shape. No graft is needed. If they wildly diverge, Phase A was under-specified. Reframe and re-run rather than averaging the divergence.

## Phase F: Verify

Verify the synthesized artifact like any other output, per the **prove-it-works** principle skill. If verification finds a problem the arena missed, either Phase A was wrong (re-frame and re-run) or a candidate caught it and you missed the graft (go back to Phase E). Don't paper over it.

## Outputs

One synthesized artifact, with a short synthesis note alongside naming the base and why, the cross-judge's verdict or that Phase C skipped the judge, each graft with its source candidate, what was rejected and why, any convergence or dropouts, and the verification result.
