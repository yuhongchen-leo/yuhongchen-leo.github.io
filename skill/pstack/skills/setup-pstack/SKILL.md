---
name: setup-pstack
description: Inspect and configure operator-bounded seats, per-role pools, and reasoning budget in skill/pstack/config/seats.toml against live LoopDex or CLI capabilities. Use for /setup-pstack, "configure pstack models", "pstack budget", or changing pstack's seat policy.
---

# Setup pstack

Inspect and update [`../../config/seats.toml`](../../config/seats.toml) (or optional gitignored `.pstack-seats.local.toml` at `<checkout_root>` for local-only narrowing), validated against live harness entitlements and [`../../tools/check_pstack.py`](../../tools/check_pstack.py).

## Steps

### 1. Discover live harnesses, models, and efforts

Resolve `<checkout_root>` via `git rev-parse --show-toplevel`.

- **LoopDex Mode** (`orchestration.child.start` available): call `orchestration.harness.list(limit=50)` and collect every harness's `backend`, `child_mode.available`, `models.source`, `models.error`, `models.items` (`value`, `efforts`), and `models.accounts` (`state`, `models`). If `omitted_models > 0`, run targeted `search` queries for candidate models.
- **Standalone CLI Mode**: identify the active CLI (`agy`, `codex`, or `claude`) and note which harnesses are local-only vs LoopDex-only.

### 2. Inspect current policy state

Read `<checkout_root>/skill/pstack/config/seats.toml` (and `<checkout_root>/.pstack-seats.local.toml` if present). Present a concise status summary showing:

1. `[limits]`: `max_parallel`, `effort_ceiling`, and `budget` (`large` = `0` step shift, `medium` = `-1` step shift, `small` = `-2` step shift on `xhigh > high > medium > low`).
2. `[seats.*]`: each seat's `(harness, vendor, models, efforts, gate)` and whether it is **READY** or **UNAVAILABLE** in the current live session (and why, e.g. `discovery_failed` or account not ready).
3. `[roles.*]`: each role's `mode`, `min..max`, optional `default_effort_override` (else seat `default_effort`), `isolation`, `allowed_seats`, and currently eligible live count (flagging any role below `min` or missing distinct vendors for `panel` / `cross_vendor_single`).

### 3. Gather operator adjustments

Ask the operator what they want to configure (prefer structured `ask_question` / `AskUserQuestion` / `request_user_input` when available, otherwise concise plain text):

- **Target file**: shared repo policy `skill/pstack/config/seats.toml` vs local gitignored override `.pstack-seats.local.toml` (remind the operator that `.pstack-seats.local.toml` may **only narrow** `seats.toml`, never add seats/models/efforts or raise ceilings).
- **Reasoning budget (`limits.budget`)**:
  - `large` — `0` shift (keeps `xhigh` / `high` role defaults)
  - `medium` — `-1` step shift (`xhigh -> high`, `high -> medium`)
  - `small` — `-2` step shift (`xhigh -> medium`, `high -> low`)
- **Concurrency & ceiling**: `limits.max_parallel` and `limits.effort_ceiling` (`<= xhigh`).
- **Seat definitions & per-role `allowed_seats` pools**: add/remove/reorder seats, adjust `gate = "panel_or_two_failures"`, or tune role `min`/`max`/`isolation`. Never propose a model slug that violates `<= xhigh` effort bounds or mislabels `vendor` (`claude-*` models on `antigravity` MUST keep `vendor = "anthropic"`).

### 4. Preview diff and require explicit operator confirmation

Render the exact unified diff for `skill/pstack/config/seats.toml` (or `.pstack-seats.local.toml`) and wait for explicit operator confirmation before writing to disk. Never modify seat policy silently.

### 5. Write and run structural verification

After confirmation, write the updated TOML file and run:

```sh
python3 <checkout_root>/skill/pstack/tools/check_pstack.py <checkout_root>
```

If `check_pstack.py` reports any schema, distinct-vendor, effort-bound, or local-narrowing error, explain the violation, propose a compliant fix, and re-confirm before finishing. Confirm that new delegations immediately honor the updated policy.

### 6. Offer a verification skill (optional)

Check whether the project has a scripted way to drive the real app for proof (a `verify-*` skill or existing harness). If not, offer once: "Want a project-local verification skill so agents can drive the app and prove changes work? I can generate one with [`create-verification-skill`](../create-verification-skill/SKILL.md)." On yes, read and follow `../create-verification-skill/SKILL.md`. On no, move on without pushing.

### 7. Offer a formal verification skill (optional)

Check whether the project already has a formal verification skill (model checker, proof, or property verifier). If not, offer once: "Want a formal verification skill so agents can prove key invariants hold across all reachable states? I can generate one with [`create-formal-verification-skill`](../create-formal-verification-skill/SKILL.md)." On yes, read and follow `../create-formal-verification-skill/SKILL.md`. On no, move on without pushing.
