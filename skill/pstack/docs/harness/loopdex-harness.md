# pstack Unified LoopDex & 3-CLI Adapter

Read this once per **Lead** session. Resolve `<checkout_root>` with `git rev-parse --show-toplevel`. Delegated Children skip this file and follow `AGENTS.md` + `skill/pstack/skills/poteto-mode/worker.md`.

## 1. Mode Detection & Permission Boundary

1. **LoopDex Mode**: active when `orchestration.child.start` is callable. Call `orchestration.harness.list(limit=50)` once per session and cache `you` and `harnesses[]` (`backend`, `native_subagents`, `child_mode.available`, `models.items`, `models.error`, `models.omitted_models`, `models.scope`, `models.accounts`). If `models.omitted_models > 0` for a needed harness, run a targeted `orchestration.harness.list(backend=<loopdex_list_id>, search=<model>, limit=50)` before treating a model as missing.
2. **Managed Refusal Boundary**: inside LoopDex (`ORCH IDENTITY` framing or `mcp_loopdex_*` tools present), if a capability is refused or unavailable (`you.can_start_children == false`, missing grant, `browser_host_unavailable`, or service refusal), report a **managed-session verification gap**. Never shell-spawn `claude`/`codex`/`agy`, start dev servers via shell, or drive LoopDex tabs with external browser tools.
3. **Standalone CLI Mode**: active only outside LoopDex (zero `orchestration.*` tools). Identify `active_cli` (`agy`, `codex`, `claude`), use its native subagent tool for same-CLI seats, and report a **cross-vendor verification gap** whenever non-active-CLI seats are unreachable.

## 2. Seat & Role Policy (`skill/pstack/config/seats.toml`)

### 2.1 Load & Local Narrowing

Load `skill/pstack/config/seats.toml`. If gitignored `<checkout_root>/.pstack-seats.local.toml` exists, validate it with `python3 skill/pstack/tools/check_pstack.py <checkout_root>`. It may only narrow base policy (drop seats, shrink models/efforts, lower `max_parallel`, `effort_ceiling`, `budget`, or `roles.<r>.max` while keeping `base.min <= local.min <= max`). If it expands policy, ignore it, log one line, and enforce base `seats.toml`.

### 2.2 Role Mapping (Deny-by-Default)

| Workflow / Playbook Step | Role Key | Default Persona |
|---|---|---|
| `feature`, `refactoring` | `implement` | `skill/pstack/agents/poteto-agent.md` |
| `bug-fix`, `perf-issue`, `hillclimb`, `runtime-forensics`, `trace-forensics`, `investigation` | `diagnose` | `skill/pstack/agents/poteto-agent.md` |
| `judgment`, `prose`, `technical-writing`, `unslop`, `architect` | `prose` | `skill/pstack/agents/poteto-agent.md` |
| Independent verification, `shipping`, `visual-parity`, `eval`, smoke checks | `verify` | `none` |
| `swarm` slices and races | `swarm_worker` | `none` |
| `no-comments` (`comment-sicko`) | `comments_reviewer` | `skill/pstack/agents/comment-sicko.md` |
| `arena` Phase B candidates | `arena_runner` | `none` |
| `arena` Phase C cross-vendor judge | `arena_judge` | `none` |
| `interrogate` adversarial reviewers | `interrogate_reviewer` | `none` |

Omitted roles or empty `allowed_seats` deny delegation.

### 2.3 Eligibility & Effort Clamping

For each `seat_id` in `role.allowed_seats`:

1. **Entitlement**:
   - **LoopDex**: match `entry.backend == harnesses[seat.harness].loopdex_list_id`. Require `entry.child_mode.available == true` and `entry.models.error != "discovery_failed"`. Pick the first `m` in `seat.models` found in `entry.models.items`. When `entry.models.scope.account_exact == true` and `entry.models.accounts` is non-empty, require a `ready` account matching `seat.account` (or auto-pick ready account for `"auto"`) that lists `m`.
   - **Standalone**: require `harnesses[seat.harness].cli == active_cli` and pick the first `m` in `seat.models` supported locally.
2. **Effort**: ladder `low` (0) < `medium` (1) < `high` (2) < `xhigh` (3); never select `max` or `ultra`. Start from `role.default_effort_override` if set, else `seat.default_effort`; apply `limits.budget` shift (`large`: 0, `medium`: -1, `small`: -2) plus optional task shift (`+1` hardest, `-1` judgment, `-2` routine; `0` for `panel`), clamped to `[low, limits.effort_ceiling]`. Let `V = seat.efforts ∩ live_model_efforts` at or below `limits.effort_ceiling`. Drop the seat if `V` is empty; else pick the highest effort in `V <= target` (or `min(V)`).
3. **Gated seats (`gate = "panel_or_two_failures"`)**: outside `mode = "panel"`, drop unless named by the operator or after two prior primary-seat runs failed verification. State which unlocked it.

### 2.4 Selection & No-Escape Fallback

- `single`: pick any eligible seat in `role.allowed_seats` by task fit (list order breaks ties).
- `fanout`: spawn up to `min(N, role.max, limits.max_parallel)` eligible seats.
- `panel`: pick `role.min..min(role.max, limits.max_parallel)` seats maximizing distinct `seat.vendor` from `seats.toml` (never infer vendor from harness name; `agy-opus` has `vendor = "anthropic"`).
- `cross_vendor_single`: infer `lead_vendor` from the Lead's model (`claude-*`/`opus`/`sonnet`/`fable`/`haiku` -> `anthropic`, `gpt-*`/`codex-*` -> `openai`, `gemini-*` -> `google`, `grok-*` -> `xai`). Require `seat.vendor != lead_vendor` when `different_vendor_from_lead == true`. Skip judge and note why if none is eligible and `role.min == 0`.
- **No-Escape Fallback**: on rejection or quota error, blacklist `(harness, model, effort)` for the session, optionally refresh `orchestration.harness.list` once, and retry within the same `role.allowed_seats`. Never omit `model`/`effort` or step outside the pool. If eligible count drops below `role.min`, preserve completed work and report the shortfall.
- **Receipt**: record `role -> seat -> (harness, vendor, model, effort, isolation)` and any fallback or gap in every run report.

## 3. Dispatch & Tool Mapping

| Upstream Cursor Concept | LoopDex / 3-CLI Equivalent |
|---|---|
| `Task` (cross-harness or `you.native_subagents == false`, including `antigravity_acp`) | `orchestration.child.start(backend=harnesses[seat.harness].child_start_backend, model, effort, account=seat.account, isolation="worktree"\|"shared", mode="async", idempotency_key="<run>-<role>-<n>", title, brief)` |
| `Task` (same-harness when `you.native_subagents == true` or Standalone) | Native subagent (`Agent` in `claude`, `invoke_subagent` in standalone `agy`, Codex subagent) if it honors `model`, `effort`, `isolation`, and write scope; else `orchestration.child.start` in LoopDex |
| `subagent_type: "poteto-agent"` / `"comment-sicko"` | Kickoff `Persona: skill/pstack/agents/poteto-agent.md` or `skill/pstack/agents/comment-sicko.md` |
| `environment: "cloud"` / `cloud_base_branch: <b>` | `isolation: "worktree"` (instruct child to checkout/verify `<b>` if needed) |
| `readonly: true` | `isolation: "shared"` + `Scope & Write Policy: readonly` + verify `git status --porcelain` unchanged |
| `resume` | Prefer a fresh child with prior report/branch; message an existing child via `orchestration.message.post` only to preserve live worktree/process state |
| Wait for workers | Reactive wakeup only. Never poll or sleep. Inspect idle notices with `orchestration.child.read(orch_id=<N>, view="activity")`. Never send ack/thanks (`reply: "none"` if no answer needed; `answer: true` when answering `reply: "needed"`). |
| Todolist / `AskQuestion` | Todo: `update_steps` (`agy`), `TodoWrite` (`claude`), `update_plan` (`codex`). Ask (Lead only): `ask_question`, `AskUserQuestion`, `request_user_input`, or plain text. |
| Internal `/skill-name` | Read `<checkout_root>/skill/pstack/skills/<skill-name>/SKILL.md` directly. |

## 4. Dirty-Worktree Hydration Protocol

`orchestration.child.start(isolation="worktree")` branches from Lead `HEAD` without uncommitted edits. When `git status --porcelain=v1 -uall` is non-empty before isolated fan-out (`interrogate`, dirty `arena`, dirty `no-comments`):

1. **Export (Lead)**: without mutating Lead `HEAD`, index, `.git/refs/`, or `git stash`, run:
   ```sh
   python3 skill/pstack/tools/check_pstack.py hydrate-export --repo . --bundle-dir /tmp/pstack-runs/<repo-slug>-<run-id>
   ```
   This rejects unmerged conflicts and dirty submodules, exports staged/unstaged or combined binary patches plus a NUL-safe `untracked.tar` (rejecting escaping symlinks/paths), and writes `expected.diffstat`, `manifest.json`, and `manifest.sha256` inside a `0700` dir.
2. **Apply (Child)**: pass `Hydration Bundle: /tmp/pstack-runs/<repo-slug>-<run-id> (BASE_HEAD=<sha>, manifest.sha256=<digest>)` in `Inputs / Base Snapshot`. The child runs before inspecting code:
   ```sh
   python3 skill/pstack/tools/check_pstack.py hydrate-apply --repo . --bundle-dir /tmp/pstack-runs/<repo-slug>-<run-id>
   ```
   On any `HEAD`, SHA-256, tar traversal, or diffstat mismatch, `hydrate-apply` exits non-zero and the child reports `BLOCKED`.
3. **Verify & Clean Up (Lead)**: rerun surviving repro commands locally against the Lead snapshot, then delete `/tmp/pstack-runs/<repo-slug>-<run-id>/`.

## 5. Workflow Overrides & Cursor-Only Denylist

- **`swarm` (Antigravity guard)**: never call Antigravity's built-in `swarm` tool unless the user explicitly invoked `/swarm`. Missing slices or missing SHA/method receipts are gaps, never `PASS`.
- **`no-comments`**: spawn `comments_reviewer` with `Persona: skill/pstack/agents/comment-sicko.md` (`readonly` report by default). Lead owns edits, `architect` reshapes, and constraint encodings.
- **`control-ui` / `control-cli`**: in LoopDex, read runtime JSON first, manage singleton services only via `project.service.{status,start,stop,logs}`, and drive UI via `browser.guide` -> `browser.workspace_open` -> scoped `browser.status` -> `browser.inspect`/`act`/`screenshot` (view returned images) -> `browser.artifact_export(evidence_format="v2")` -> `browser.workspace_close`. In Standalone Mode, run CLI/test suites and log a 1-line UI gap if browser automation is unavailable.
- **Cursor-only mappings**:
  - `/deslop` -> `skill/pstack/skills/unslop/SKILL.md` + `skill/pstack/skills/principle-laziness-protocol/SKILL.md` + `skill/pstack/skills/principle-minimize-reader-load/SKILL.md` before `no-comments`.
  - `/loop` -> `schedule` tool or a bounded check-driven loop with an explicit pass/fail exit predicate.
  - `Bugbot` -> triage existing PR review threads via `gh api`; skip triggering/waiting when no Bugbot threads exist.
  - Cursor `Automations`, `benny`, `make-bot-ui`, or Cloud dashboard steps -> print `Skipped in <cli/loopdex>: <step>. <reason>.` and continue.
