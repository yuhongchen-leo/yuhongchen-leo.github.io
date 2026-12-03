#!/usr/bin/env python3
"""Structural, policy, link, and dirty-worktree hydration verifier for loopdex-pstack.

Zero external dependencies: Python 3.11+ stdlib + git CLI only.

Modes:
  1. Target repo check (default):
       python3 check_pstack.py [<target-repo>]
  2. Source repo self-check (stages upstream + patches + overlay and verifies):
       python3 check_pstack.py --source [<source-repo>]
  3. Non-mutating dirty-worktree snapshot export:
       python3 check_pstack.py hydrate-export --repo <dir> --bundle-dir <bundle-dir>
  4. Isolated worktree snapshot hydration & verification:
       python3 check_pstack.py hydrate-apply --repo <dir> --bundle-dir <bundle-dir>
"""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
import io
import json
import os
from pathlib import Path, PurePosixPath
import re
import shutil
import stat
import subprocess
import sys
import tarfile
import tempfile
import tomllib
from typing import Any

CODEX_FRONTMATTER_ALLOWLIST = frozenset(
    {"name", "description", "license", "allowed-tools", "metadata"}
)
EFFORT_ORDER = ("low", "medium", "high", "xhigh")
EFFORT_RANK = {name: idx for idx, name in enumerate(EFFORT_ORDER)}
BUDGET_ORDER = ("small", "medium", "large")
BUDGET_RANK = {name: idx for idx, name in enumerate(BUDGET_ORDER)}
ALLOWED_VENDORS = frozenset({"anthropic", "openai", "google", "xai"})
ALLOWED_ROLE_MODES = frozenset({"single", "fanout", "panel", "cross_vendor_single"})
ALLOWED_ISOLATIONS = frozenset({"worktree", "shared"})
ALLOWED_GATES = frozenset({"panel_or_two_failures"})

REQUIRED_INTERNAL_SKILLS = (
    "poteto-mode",
    "poteto-help",
    "setup-pstack",
    "arena",
    "swarm",
    "interrogate",
    "no-comments",
    "architect",
    "unslop",
)

EXCLUDED_DEPLOY_PATHS = (
    "automations",
    ".cursor-plugin",
    "skills/make-bot-ui",
    "docs/harness/claude-code.md",
    "assets",
)

PATCHED_HOTPATH_FILES = (
    "skills/poteto-mode/SKILL.md",
    "skills/poteto-mode/worker.md",
    "skills/arena/SKILL.md",
    "skills/swarm/SKILL.md",
    "skills/interrogate/SKILL.md",
    "skills/no-comments/SKILL.md",
    "skills/setup-pstack/SKILL.md",
    "skills/poteto-help/SKILL.md",
    "agents/poteto-agent.md",
    "README.md",
)

FORBIDDEN_HOTPATH_SUBSTRINGS = (
    "pstack-models.mdc",
    "~/.cursor/rules",
    "~/.cursor/plugins",
    'subagent_type: "poteto-agent"',
    'subagent_type: "comment-sicko"',
    "subagent_type: generalPurpose",
    "cloud_base_branch",
)

BEGIN_MARKER = "<!-- BEGIN PSTACK-LOOPDEX -->"
END_MARKER = "<!-- END PSTACK-LOOPDEX -->"

REQUIRED_AGENTS_SNIPPETS = (
    "Session Role Gate",
    "Delegated Child",
    "Lead",
    "Read skill/pstack/skills/poteto-mode/worker.md from your assigned worktree root before anything else.",
    "orchestration.message.post",
    "Role:",
    "Persona:",
    "Goal:",
    "Scope & Write Policy:",
    "Inputs / Base Snapshot:",
    "Subagents:",
    "Verification Bar:",
    "Report Format & Channel:",
)

SKILL_PSTACK_REF_RE = re.compile(r"skill/pstack/[A-Za-z0-9._/<>*{}-]+")
MD_LINK_RE = re.compile(r"(?<!!)\[[^\]]+\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)")


class CheckFailure(Exception):
    """Raised when structural or policy validation fails."""


def _run_git(repo: Path, args: list[str], *, check: bool = True, text: bool = True) -> subprocess.CompletedProcess[Any]:
    return subprocess.run(
        ["git", "-C", str(repo), *args],
        check=check,
        capture_output=True,
        text=text,
    )


def parse_frontmatter(markdown_text: str) -> dict[str, str]:
    lines = markdown_text.splitlines()
    if not lines or lines[0].strip() != "---":
        raise CheckFailure("Missing opening YAML frontmatter delimiter '---'")
    end_idx: int | None = None
    for idx in range(1, len(lines)):
        if lines[idx].strip() == "---":
            end_idx = idx
            break
    if end_idx is None:
        raise CheckFailure("Missing closing YAML frontmatter delimiter '---'")

    result: dict[str, str] = {}
    current_key: str | None = None
    for raw in lines[1:end_idx]:
        stripped = raw.strip()
        if not stripped or stripped.startswith("#"):
            continue
        if raw[0].isspace() and current_key is not None:
            result[current_key] = (result[current_key] + " " + stripped).strip()
            continue
        if ":" not in raw:
            raise CheckFailure(f"Malformed frontmatter line: {raw!r}")
        key, val = raw.split(":", 1)
        key = key.strip()
        if not key:
            raise CheckFailure(f"Empty frontmatter key in line: {raw!r}")
        val = val.strip().strip('"').strip("'")
        result[key] = val
        current_key = key
    return result


def infer_expected_vendor(model_name: str) -> str | None:
    lowered = model_name.lower()
    if lowered in {"opus", "sonnet", "fable", "haiku"} or lowered.startswith("claude-"):
        return "anthropic"
    if lowered.startswith("gemini-"):
        return "google"
    if lowered.startswith(("gpt-", "codex-")):
        return "openai"
    if lowered.startswith("grok-"):
        return "xai"
    return None


def validate_seats_policy(
    seats_toml_path: Path,
    local_override_path: Path | None = None,
) -> list[str]:
    errors: list[str] = []
    if not seats_toml_path.is_file() or seats_toml_path.is_symlink():
        return [f"Missing or non-regular seats policy file: {seats_toml_path}"]

    try:
        base = tomllib.loads(seats_toml_path.read_text(encoding="utf-8"))
    except (OSError, tomllib.TOMLDecodeError) as exc:
        return [f"Failed to parse {seats_toml_path}: {exc}"]

    errors.extend(_validate_base_seats_dict(base, label=str(seats_toml_path)))
    if errors:
        return errors

    if local_override_path is not None and local_override_path.exists():
        if local_override_path.is_symlink() or not local_override_path.is_file():
            errors.append(f"Local override must be a regular file: {local_override_path}")
            return errors
        try:
            local = tomllib.loads(local_override_path.read_text(encoding="utf-8"))
        except (OSError, tomllib.TOMLDecodeError) as exc:
            errors.append(f"Failed to parse {local_override_path}: {exc}")
            return errors
        errors.extend(_validate_local_narrowing(base, local, label=str(local_override_path)))

    return errors


def _validate_base_seats_dict(data: dict[str, Any], *, label: str) -> list[str]:
    errors: list[str] = []
    allowed_top = {"version", "limits", "harnesses", "seats", "roles"}
    extra_top = set(data.keys()) - allowed_top
    if extra_top:
        errors.append(f"{label}: unknown top-level keys {sorted(extra_top)}")

    if data.get("version") != 1:
        errors.append(f"{label}: version must be 1, got {data.get('version')!r}")

    limits = data.get("limits")
    if not isinstance(limits, dict):
        errors.append(f"{label}: missing [limits] table")
        limits = {}
    else:
        max_parallel = limits.get("max_parallel")
        if not isinstance(max_parallel, int) or isinstance(max_parallel, bool) or max_parallel < 1:
            errors.append(f"{label}: limits.max_parallel must be an integer >= 1, got {max_parallel!r}")
        ceiling = limits.get("effort_ceiling")
        if ceiling not in EFFORT_RANK:
            errors.append(f"{label}: limits.effort_ceiling must be one of {EFFORT_ORDER}, got {ceiling!r}")
        budget = limits.get("budget")
        if budget not in BUDGET_RANK:
            errors.append(f"{label}: limits.budget must be one of {BUDGET_ORDER}, got {budget!r}")

    harnesses = data.get("harnesses")
    if not isinstance(harnesses, dict) or not harnesses:
        errors.append(f"{label}: [harnesses] must be a non-empty table")
        harnesses = {}
    else:
        for h_id, h_cfg in harnesses.items():
            if not isinstance(h_cfg, dict):
                errors.append(f"{label}: harnesses.{h_id} must be a table")
                continue
            for req_key in ("loopdex_list_id", "child_start_backend", "cli"):
                val = h_cfg.get(req_key)
                if not isinstance(val, str) or not val.strip():
                    errors.append(f"{label}: harnesses.{h_id}.{req_key} must be a non-empty string")

    seats = data.get("seats")
    if not isinstance(seats, dict) or not seats:
        errors.append(f"{label}: [seats] must be a non-empty table")
        seats = {}
    else:
        for s_id, s_cfg in seats.items():
            if not isinstance(s_cfg, dict):
                errors.append(f"{label}: seats.{s_id} must be a table")
                continue
            extra_seat_keys = set(s_cfg.keys()) - {
                "harness",
                "vendor",
                "models",
                "efforts",
                "default_effort",
                "account",
                "gate",
            }
            if extra_seat_keys:
                errors.append(f"{label}: seats.{s_id} has unknown keys {sorted(extra_seat_keys)}")
            harness_name = s_cfg.get("harness")
            if harness_name not in harnesses:
                errors.append(f"{label}: seats.{s_id}.harness {harness_name!r} not in [harnesses]")
            vendor = s_cfg.get("vendor")
            if vendor not in ALLOWED_VENDORS:
                errors.append(f"{label}: seats.{s_id}.vendor must be in {sorted(ALLOWED_VENDORS)}, got {vendor!r}")
            models = s_cfg.get("models")
            if not isinstance(models, list) or not models or not all(isinstance(m, str) and m.strip() for m in models):
                errors.append(f"{label}: seats.{s_id}.models must be a non-empty list of strings")
            else:
                for m in models:
                    inferred = infer_expected_vendor(m)
                    if inferred is not None and vendor in ALLOWED_VENDORS and inferred != vendor:
                        errors.append(
                            f"{label}: seats.{s_id} model {m!r} belongs to vendor {inferred!r}, but vendor is {vendor!r}"
                        )
            efforts = s_cfg.get("efforts")
            if (
                not isinstance(efforts, list)
                or not efforts
                or not all(isinstance(e, str) and e in EFFORT_RANK for e in efforts)
                or len(set(efforts)) != len(efforts)
            ):
                errors.append(
                    f"{label}: seats.{s_id}.efforts must be a non-empty unique list within {EFFORT_ORDER}, got {efforts!r}"
                )
            default_effort = s_cfg.get("default_effort")
            if not isinstance(efforts, list) or default_effort not in efforts:
                errors.append(
                    f"{label}: seats.{s_id}.default_effort {default_effort!r} must be in seats.{s_id}.efforts"
                )
            account = s_cfg.get("account")
            if not isinstance(account, str) or not account.strip():
                errors.append(f"{label}: seats.{s_id}.account must be a non-empty string")
            if "gate" in s_cfg and s_cfg["gate"] not in ALLOWED_GATES:
                errors.append(f"{label}: seats.{s_id}.gate must be in {sorted(ALLOWED_GATES)}, got {s_cfg['gate']!r}")

    roles = data.get("roles")
    if not isinstance(roles, dict) or not roles:
        errors.append(f"{label}: [roles] must be a non-empty table")
    else:
        errors.extend(_validate_roles_table(roles, seats, label=label))

    return errors


def _validate_roles_table(roles: dict[str, Any], seats: dict[str, Any], *, label: str) -> list[str]:
    errors: list[str] = []
    for r_id, r_cfg in roles.items():
        if not isinstance(r_cfg, dict):
            errors.append(f"{label}: roles.{r_id} must be a table")
            continue
        extra_role_keys = set(r_cfg.keys()) - {
            "mode",
            "allowed_seats",
            "min",
            "max",
            "default_effort_override",
            "isolation",
            "readonly",
            "prefer_distinct_vendors",
            "different_vendor_from_lead",
        }
        if extra_role_keys:
            errors.append(f"{label}: roles.{r_id} has unknown keys {sorted(extra_role_keys)}")

        mode = r_cfg.get("mode")
        if mode not in ALLOWED_ROLE_MODES:
            errors.append(f"{label}: roles.{r_id}.mode must be in {sorted(ALLOWED_ROLE_MODES)}, got {mode!r}")

        r_min = r_cfg.get("min")
        r_max = r_cfg.get("max")
        if not isinstance(r_min, int) or isinstance(r_min, bool) or not isinstance(r_max, int) or isinstance(r_max, bool):
            errors.append(f"{label}: roles.{r_id}.min and max must be integers")
            r_min = 0
            r_max = 0
        else:
            min_floor = 0 if mode == "cross_vendor_single" else 1
            if r_min < min_floor:
                errors.append(f"{label}: roles.{r_id}.min must be >= {min_floor}, got {r_min}")
            if r_max < 1:
                errors.append(f"{label}: roles.{r_id}.max must be >= 1, got {r_max}")
            if r_min > r_max:
                errors.append(f"{label}: roles.{r_id}.min ({r_min}) cannot exceed max ({r_max})")

        allowed_seats = r_cfg.get("allowed_seats")
        if not isinstance(allowed_seats, list) or (r_min >= 1 and not allowed_seats):
            errors.append(f"{label}: roles.{r_id}.allowed_seats must be a non-empty list")
            allowed_seats = []
        elif len(set(allowed_seats)) != len(allowed_seats):
            errors.append(f"{label}: roles.{r_id}.allowed_seats contains duplicate entries: {allowed_seats!r}")

        valid_role_seats: list[dict[str, Any]] = []
        for s_ref in allowed_seats:
            if not isinstance(s_ref, str) or s_ref not in seats:
                errors.append(f"{label}: roles.{r_id}.allowed_seats references unknown seat {s_ref!r}")
            elif isinstance(seats[s_ref], dict):
                valid_role_seats.append(seats[s_ref])

        if "default_effort_override" in r_cfg and r_cfg["default_effort_override"] not in EFFORT_RANK:
            errors.append(
                f"{label}: roles.{r_id}.default_effort_override must be in {EFFORT_ORDER}, got {r_cfg.get('default_effort_override')!r}"
            )
        if r_cfg.get("isolation") not in ALLOWED_ISOLATIONS:
            errors.append(
                f"{label}: roles.{r_id}.isolation must be in {sorted(ALLOWED_ISOLATIONS)}, got {r_cfg.get('isolation')!r}"
            )

        for bool_field in ("readonly", "prefer_distinct_vendors", "different_vendor_from_lead"):
            if bool_field in r_cfg and not isinstance(r_cfg[bool_field], bool):
                errors.append(f"{label}: roles.{r_id}.{bool_field} must be a boolean")

        if r_cfg.get("prefer_distinct_vendors") is True and valid_role_seats and r_min >= 1:
            distinct_vendors = {s["vendor"] for s in valid_role_seats if "vendor" in s}
            if len(distinct_vendors) < r_min:
                errors.append(
                    f"{label}: roles.{r_id} requires prefer_distinct_vendors with min={r_min}, "
                    f"but allowed_seats only span {len(distinct_vendors)} vendor(s): {sorted(distinct_vendors)}"
                )

        if r_cfg.get("different_vendor_from_lead") is True and valid_role_seats and r_max >= 1:
            distinct_vendors = {s["vendor"] for s in valid_role_seats if "vendor" in s}
            if len(distinct_vendors) < 2:
                errors.append(
                    f"{label}: roles.{r_id} sets different_vendor_from_lead=true, "
                    f"which requires >=2 distinct vendors in allowed_seats, got {sorted(distinct_vendors)}"
                )

    return errors


def _validate_local_narrowing(
    base: dict[str, Any],
    local: dict[str, Any],
    *,
    label: str,
) -> list[str]:
    errors: list[str] = []
    allowed_top = {"version", "limits", "harnesses", "seats", "roles"}
    extra_top = set(local.keys()) - allowed_top
    if extra_top:
        errors.append(f"{label}: unknown top-level keys {sorted(extra_top)}")

    if "version" in local and local["version"] != 1:
        errors.append(f"{label}: version must be 1")

    if "harnesses" in local:
        if not isinstance(local["harnesses"], dict):
            errors.append(f"{label}: [harnesses] must be a table")
        else:
            for h_id, h_cfg in local["harnesses"].items():
                if h_id not in base["harnesses"]:
                    errors.append(f"{label}: local override cannot add new harness {h_id!r}")
                    continue
                if not isinstance(h_cfg, dict):
                    errors.append(f"{label}: harnesses.{h_id} must be a table")
                    continue
                for k, v in h_cfg.items():
                    if base["harnesses"][h_id].get(k) != v:
                        errors.append(f"{label}: harnesses.{h_id}.{k} cannot override base transport mapping")

    if "limits" in local:
        l_lim = local["limits"]
        b_lim = base["limits"]
        if not isinstance(l_lim, dict):
            errors.append(f"{label}: [limits] must be a table")
        else:
            extra_lim = set(l_lim.keys()) - {"max_parallel", "effort_ceiling", "budget"}
            if extra_lim:
                errors.append(f"{label}: unknown limits keys {sorted(extra_lim)}")
            if "max_parallel" in l_lim:
                mp = l_lim["max_parallel"]
                if not isinstance(mp, int) or isinstance(mp, bool) or mp < 1 or mp > b_lim["max_parallel"]:
                    errors.append(
                        f"{label}: limits.max_parallel ({mp!r}) must be between 1 and base ({b_lim['max_parallel']})"
                    )
            if "effort_ceiling" in l_lim:
                ec = l_lim["effort_ceiling"]
                if ec not in EFFORT_RANK or EFFORT_RANK[ec] > EFFORT_RANK[b_lim["effort_ceiling"]]:
                    errors.append(
                        f"{label}: limits.effort_ceiling ({ec!r}) cannot exceed base ({b_lim['effort_ceiling']!r})"
                    )
            if "budget" in l_lim:
                bg = l_lim["budget"]
                if bg not in BUDGET_RANK or BUDGET_RANK[bg] > BUDGET_RANK[b_lim["budget"]]:
                    errors.append(
                        f"{label}: limits.budget ({bg!r}) cannot exceed base ({b_lim['budget']!r})"
                    )

    effective_seats: dict[str, dict[str, Any]] = {
        s_id: dict(s_cfg) for s_id, s_cfg in base["seats"].items()
    }
    if "seats" in local:
        if not isinstance(local["seats"], dict):
            errors.append(f"{label}: [seats] must be a table")
        else:
            for s_id, l_seat in local["seats"].items():
                if s_id not in base["seats"]:
                    errors.append(f"{label}: local override cannot add new seat {s_id!r}")
                    continue
                if not isinstance(l_seat, dict):
                    errors.append(f"{label}: seats.{s_id} must be a table")
                    continue
                b_seat = base["seats"][s_id]
                merged_seat = dict(b_seat)
                for immutable in ("harness", "vendor"):
                    if immutable in l_seat and l_seat[immutable] != b_seat[immutable]:
                        errors.append(f"{label}: seats.{s_id}.{immutable} cannot differ from base")
                if "models" in l_seat:
                    lm = l_seat["models"]
                    if not isinstance(lm, list) or not lm or not set(lm).issubset(set(b_seat["models"])):
                        errors.append(
                            f"{label}: seats.{s_id}.models {lm!r} must be a non-empty subset of base {b_seat['models']!r}"
                        )
                    else:
                        merged_seat["models"] = lm
                if "efforts" in l_seat:
                    le = l_seat["efforts"]
                    if (
                        not isinstance(le, list)
                        or not le
                        or not all(isinstance(x, str) for x in le)
                        or not set(le).issubset(set(b_seat["efforts"]))
                    ):
                        errors.append(
                            f"{label}: seats.{s_id}.efforts {le!r} must be a non-empty subset of base {b_seat['efforts']!r}"
                        )
                    else:
                        merged_seat["efforts"] = le
                if "default_effort" in l_seat:
                    de = l_seat["default_effort"]
                    if de not in merged_seat["efforts"] or EFFORT_RANK.get(de, 99) > EFFORT_RANK[b_seat["default_effort"]]:
                        errors.append(
                            f"{label}: seats.{s_id}.default_effort {de!r} must stay in narrowed efforts and <= base {b_seat['default_effort']!r}"
                        )
                    else:
                        merged_seat["default_effort"] = de
                elif merged_seat["default_effort"] not in merged_seat["efforts"]:
                    # Automatically clamp or require explicit valid default_effort
                    merged_seat["default_effort"] = max(
                        merged_seat["efforts"], key=lambda e: EFFORT_RANK[e]
                    )
                if b_seat.get("gate") == "panel_or_two_failures":
                    if "gate" in l_seat and l_seat["gate"] != "panel_or_two_failures":
                        errors.append(f"{label}: seats.{s_id}.gate cannot relax base gate 'panel_or_two_failures'")
                elif "gate" in l_seat and l_seat["gate"] not in ALLOWED_GATES:
                    errors.append(f"{label}: seats.{s_id}.gate invalid: {l_seat['gate']!r}")
                effective_seats[s_id] = merged_seat

    effective_roles: dict[str, dict[str, Any]] = {
        r_id: dict(r_cfg) for r_id, r_cfg in base["roles"].items()
    }
    if "roles" in local:
        if not isinstance(local["roles"], dict):
            errors.append(f"{label}: [roles] must be a table")
        else:
            for r_id, l_role in local["roles"].items():
                if r_id not in base["roles"]:
                    errors.append(f"{label}: local override cannot add new role {r_id!r}")
                    continue
                if not isinstance(l_role, dict):
                    errors.append(f"{label}: roles.{r_id} must be a table")
                    continue
                b_role = base["roles"][r_id]
                merged_role = dict(b_role)
                if "mode" in l_role and l_role["mode"] != b_role["mode"]:
                    errors.append(f"{label}: roles.{r_id}.mode cannot change from base {b_role['mode']!r}")
                if "isolation" in l_role and l_role["isolation"] != b_role["isolation"]:
                    errors.append(f"{label}: roles.{r_id}.isolation cannot change from base {b_role['isolation']!r}")
                for strict_flag in ("readonly", "prefer_distinct_vendors", "different_vendor_from_lead"):
                    if b_role.get(strict_flag) is True and l_role.get(strict_flag) is False:
                        errors.append(f"{label}: roles.{r_id}.{strict_flag} cannot relax true -> false")
                    elif strict_flag in l_role and isinstance(l_role[strict_flag], bool):
                        merged_role[strict_flag] = l_role[strict_flag]
                if "allowed_seats" in l_role:
                    ls = l_role["allowed_seats"]
                    if (
                        not isinstance(ls, list)
                        or not all(isinstance(x, str) for x in ls)
                        or not set(ls).issubset(set(b_role["allowed_seats"]))
                    ):
                        errors.append(
                            f"{label}: roles.{r_id}.allowed_seats {ls!r} must be a subset of base {b_role['allowed_seats']!r}"
                        )
                    else:
                        merged_role["allowed_seats"] = ls
                if "max" in l_role:
                    lmax = l_role["max"]
                    if not isinstance(lmax, int) or isinstance(lmax, bool) or lmax > b_role["max"] or lmax < 1:
                        errors.append(
                            f"{label}: roles.{r_id}.max ({lmax!r}) must be an integer between 1 and base ({b_role['max']})"
                        )
                    else:
                        merged_role["max"] = lmax
                if "min" in l_role:
                    lmin = l_role["min"]
                    if (
                        not isinstance(lmin, int)
                        or isinstance(lmin, bool)
                        or lmin < b_role["min"]
                        or lmin > b_role["max"]
                    ):
                        errors.append(
                            f"{label}: roles.{r_id}.min ({lmin!r}) must be between base min ({b_role['min']}) and base max ({b_role['max']})"
                        )
                    else:
                        merged_role["min"] = lmin
                if "default_effort_override" in l_role:
                    lde = l_role["default_effort_override"]
                    effective_ceiling = local.get("limits", {}).get(
                        "effort_ceiling", base["limits"]["effort_ceiling"]
                    )
                    base_cap = b_role.get("default_effort_override", effective_ceiling)
                    cap_rank = min(
                        EFFORT_RANK.get(base_cap, -1),
                        EFFORT_RANK.get(effective_ceiling, -1),
                    )
                    if lde not in EFFORT_RANK or EFFORT_RANK[lde] > cap_rank:
                        errors.append(
                            f"{label}: roles.{r_id}.default_effort_override ({lde!r}) cannot exceed cap ({base_cap!r} / ceiling {effective_ceiling!r})"
                        )
                    else:
                        merged_role["default_effort_override"] = lde
                if "default_effort" in l_role:
                    errors.append(
                        f"{label}: roles.{r_id} uses legacy key 'default_effort'; use 'default_effort_override'"
                    )
                effective_roles[r_id] = merged_role

    if not errors:
        errors.extend(_validate_roles_table(effective_roles, effective_seats, label=f"{label} (effective)"))

    return errors


def _check_single_native_entry_dir(
    skills_parent: Path,
    *,
    label: str,
    internal_skill_names: set[str],
) -> list[str]:
    errors: list[str] = []
    if skills_parent.is_symlink() or not skills_parent.is_dir():
        return [f"{label}: missing or symlinked directory {skills_parent}"]

    for ancestor in (skills_parent.parent, skills_parent):
        if ancestor.is_symlink():
            errors.append(f"{label}: symlinked ancestor {ancestor} is forbidden")

    entries = sorted(p.name for p in skills_parent.iterdir())
    if "pstack" not in entries:
        errors.append(f"{label}: missing required 'pstack' entry inside {skills_parent}, found {entries}")
        return errors

    leaked = sorted(set(entries) & internal_skill_names)
    if leaked:
        errors.append(
            f"{label}: leaked internal pstack skill(s) inside {skills_parent}: {leaked}"
        )

    pstack_dir = skills_parent / "pstack"
    if pstack_dir.is_symlink() or not pstack_dir.is_dir():
        errors.append(f"{label}: {pstack_dir} must be a regular directory (not symlink)")
        return errors

    inner_entries = sorted(p.name for p in pstack_dir.iterdir())
    if inner_entries != ["SKILL.md"]:
        errors.append(f"{label}: expected ONLY ['SKILL.md'] inside {pstack_dir}, found {inner_entries}")
        return errors

    skill_md = pstack_dir / "SKILL.md"
    if skill_md.is_symlink() or not skill_md.is_file():
        errors.append(f"{label}: {skill_md} must be a regular file (not symlink)")

    return errors


def _check_repo_paths_and_links(target_root: Path, files_to_scan: list[tuple[Path, str]]) -> list[str]:
    errors: list[str] = []
    verified_concrete = 0

    for file_path, content in files_to_scan:
        for raw_match in SKILL_PSTACK_REF_RE.findall(content):
            cleaned = raw_match.rstrip(".,;:)")
            if not cleaned or cleaned == "skill/pstack" or cleaned == "skill/pstack/":
                continue
            if any(ch in cleaned for ch in ("<", ">", "*", "{", "}")) or cleaned.endswith("..."):
                prefix_parts: list[str] = []
                for seg in cleaned.split("/"):
                    if any(ch in seg for ch in ("<", ">", "*", "{", "}")) or seg == "...":
                        break
                    prefix_parts.append(seg)
                if len(prefix_parts) >= 2:
                    prefix_path = target_root.joinpath(*prefix_parts)
                    if not prefix_path.exists():
                        errors.append(
                            f"{file_path.relative_to(target_root)}: template path prefix {cleaned!r} -> missing {prefix_path.relative_to(target_root)}"
                        )
                continue

            resolved = target_root / cleaned
            if not resolved.exists():
                errors.append(
                    f"{file_path.relative_to(target_root)}: referenced path {cleaned!r} does not exist on disk"
                )
            else:
                verified_concrete += 1

        for raw_target in MD_LINK_RE.findall(content):
            target = raw_target.split("#", 1)[0].strip()
            if not target or target.startswith(("http://", "https://", "mailto:")):
                continue
            if any(ch in target for ch in ("<", ">", "*", "{", "}")):
                continue
            resolved = (file_path.parent / target).resolve()
            try:
                resolved.relative_to(target_root.resolve())
            except ValueError:
                errors.append(
                    f"{file_path.relative_to(target_root)}: relative link {raw_target!r} escapes repository root"
                )
                continue
            if not resolved.exists():
                errors.append(
                    f"{file_path.relative_to(target_root)}: broken relative link {raw_target!r}"
                )

    if verified_concrete < 5:
        errors.append(f"Expected >=5 concrete skill/pstack/... references across governance files, found {verified_concrete}")

    return errors


def check_target_repo(target_root: Path) -> list[str]:
    errors: list[str] = []
    if not target_root.is_dir():
        return [f"Target directory does not exist: {target_root}"]

    # 1. Native entry skills (.agents/skills/pstack/SKILL.md and .claude/skills/pstack/SKILL.md)
    pstack_root = target_root / "skill" / "pstack"
    internal_skills_dir = pstack_root / "skills"
    internal_skill_names: set[str] = set(REQUIRED_INTERNAL_SKILLS)
    if internal_skills_dir.is_dir():
        internal_skill_names.update(p.name for p in internal_skills_dir.iterdir() if p.is_dir())
    internal_skill_names.discard("pstack")

    agents_skills_dir = target_root / ".agents" / "skills"
    claude_skills_dir = target_root / ".claude" / "skills"
    errors.extend(
        _check_single_native_entry_dir(
            agents_skills_dir, label=".agents/skills", internal_skill_names=internal_skill_names
        )
    )
    errors.extend(
        _check_single_native_entry_dir(
            claude_skills_dir, label=".claude/skills", internal_skill_names=internal_skill_names
        )
    )

    agents_entry = agents_skills_dir / "pstack" / "SKILL.md"
    claude_entry = claude_skills_dir / "pstack" / "SKILL.md"
    entry_text = ""
    if not errors:
        agents_bytes = agents_entry.read_bytes()
        claude_bytes = claude_entry.read_bytes()
        if agents_bytes != claude_bytes:
            errors.append(
                ".agents/skills/pstack/SKILL.md and .claude/skills/pstack/SKILL.md are NOT byte-identical"
            )
        entry_text = agents_bytes.decode("utf-8")
        try:
            fm = parse_frontmatter(entry_text)
            disallowed = set(fm.keys()) - CODEX_FRONTMATTER_ALLOWLIST
            if disallowed:
                errors.append(
                    f"Entry SKILL.md contains Codex-disallowed frontmatter keys: {sorted(disallowed)}"
                )
            if fm.get("name") != "pstack":
                errors.append(f"Entry SKILL.md frontmatter name must be 'pstack', got {fm.get('name')!r}")
            if not fm.get("description"):
                errors.append("Entry SKILL.md frontmatter description must be non-empty")
        except CheckFailure as exc:
            errors.append(f"Entry SKILL.md frontmatter invalid: {exc}")

        if "../poteto-mode/SKILL.md" in entry_text:
            # Allow explicitly forbidding it in prose? Wait: check markdown links only so prose warning doesn't trip,
            # OR check MD_LINK_RE for ../poteto-mode/SKILL.md.
            for lnk in MD_LINK_RE.findall(entry_text):
                if "poteto-mode" in lnk and lnk.startswith(".."):
                    errors.append(f"Entry SKILL.md must not link to {lnk!r}")

    # 2. Deployed skill/pstack/ layout, symlinks, nested .git, excluded Cursor deadweight
    if pstack_root.is_symlink() or not pstack_root.is_dir():
        errors.append(f"Missing or symlinked {pstack_root}")
        return errors

    for dirpath, dirnames, filenames in os.walk(pstack_root, followlinks=False):
        dp = Path(dirpath)
        for name in [*dirnames, *filenames]:
            candidate = dp / name
            if candidate.is_symlink():
                errors.append(f"Forbidden symlink inside deployed tree: {candidate.relative_to(target_root)}")
            if name == ".git":
                errors.append(f"Forbidden nested .git inside deployed tree: {candidate.relative_to(target_root)}")

    for forbidden_rel in ("automations", ".cursor-plugin", "skills/make-bot-ui", "docs/harness/claude-code.md"):
        forbidden_path = pstack_root / forbidden_rel
        if forbidden_path.exists() or forbidden_path.is_symlink():
            errors.append(f"Forbidden Cursor path present in deployed target: skill/pstack/{forbidden_rel}")

    harness_doc = pstack_root / "docs" / "harness" / "loopdex-harness.md"
    if not harness_doc.is_file():
        errors.append("Missing skill/pstack/docs/harness/loopdex-harness.md")

    verifier_copy = pstack_root / "tools" / "check_pstack.py"
    if not verifier_copy.is_file():
        errors.append("Missing skill/pstack/tools/check_pstack.py")

    deploy_meta = pstack_root / ".pstack-deploy.json"
    if not deploy_meta.is_file():
        errors.append("Missing skill/pstack/.pstack-deploy.json")
    else:
        try:
            meta = json.loads(deploy_meta.read_text(encoding="utf-8"))
            for k in ("source_commit", "upstream_commit", "upstream_version", "deployed_at_utc"):
                if not isinstance(meta.get(k), str) or not meta[k].strip():
                    errors.append(f".pstack-deploy.json missing non-empty string field {k!r}")
        except (OSError, json.JSONDecodeError) as exc:
            errors.append(f"Invalid .pstack-deploy.json: {exc}")

    if not internal_skills_dir.is_dir():
        errors.append("Missing skill/pstack/skills/ directory")
    else:
        skill_dirs = sorted(p for p in internal_skills_dir.iterdir() if p.is_dir())
        skill_names = {p.name for p in skill_dirs}
        missing_core = sorted(set(REQUIRED_INTERNAL_SKILLS) - skill_names)
        if missing_core:
            errors.append(
                f"Missing required core internal skills under skill/pstack/skills/: {missing_core}"
            )
        for sd in skill_dirs:
            if not (sd / "SKILL.md").is_file():
                errors.append(f"Internal skill directory missing SKILL.md: {sd.relative_to(target_root)}")

    # 3. Hot-path Cursor residue check
    patched_texts: list[tuple[Path, str]] = []
    for rel_file in PATCHED_HOTPATH_FILES:
        fp = pstack_root / rel_file
        if not fp.is_file():
            errors.append(f"Missing expected patched file skill/pstack/{rel_file}")
            continue
        txt = fp.read_text(encoding="utf-8")
        patched_texts.append((fp, txt))
        for needle in FORBIDDEN_HOTPATH_SUBSTRINGS:
            if needle in txt:
                errors.append(f"skill/pstack/{rel_file} contains forbidden Cursor string {needle!r}")

    # 4. Seat policy validation
    errors.extend(
        validate_seats_policy(
            pstack_root / "config" / "seats.toml",
            target_root / ".pstack-seats.local.toml",
        )
    )

    # 5. AGENTS.md block validation
    agents_md = target_root / "AGENTS.md"
    agents_block_text = ""
    if agents_md.is_symlink() or not agents_md.is_file():
        errors.append("Missing or symlinked AGENTS.md at target root")
    else:
        full_agents = agents_md.read_text(encoding="utf-8")
        begin_count = full_agents.count(BEGIN_MARKER)
        end_count = full_agents.count(END_MARKER)
        if begin_count != 1 or end_count != 1:
            errors.append(
                f"AGENTS.md must contain exactly 1 {BEGIN_MARKER!r} and 1 {END_MARKER!r} "
                f"(found {begin_count} and {end_count})"
            )
        else:
            b_idx = full_agents.index(BEGIN_MARKER)
            e_idx = full_agents.index(END_MARKER)
            if b_idx >= e_idx:
                errors.append("AGENTS.md BEGIN PSTACK-LOOPDEX marker appears after END marker")
            else:
                agents_block_text = full_agents[b_idx : e_idx + len(END_MARKER)]
                for req_snippet in REQUIRED_AGENTS_SNIPPETS:
                    if req_snippet not in agents_block_text:
                        errors.append(f"AGENTS.md PSTACK-LOOPDEX block missing required text: {req_snippet!r}")

    # 6. Concrete path & relative Markdown link integrity
    scan_list: list[tuple[Path, str]] = []
    if agents_block_text:
        scan_list.append((agents_md, agents_block_text))
    if entry_text:
        scan_list.append((agents_entry, entry_text))
    if harness_doc.is_file():
        scan_list.append((harness_doc, harness_doc.read_text(encoding="utf-8")))
    scan_list.extend(patched_texts)
    errors.extend(_check_repo_paths_and_links(target_root, scan_list))

    return errors


def parse_upstream_version(path: Path) -> dict[str, str]:
    fields: dict[str, str] = {}
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        if "=" not in line:
            raise CheckFailure(f"Malformed line in {path}: {raw!r}")
        k, v = line.split("=", 1)
        fields[k.strip()] = v.strip()
    for req in ("repo", "subdir", "commit", "version"):
        if not fields.get(req):
            raise CheckFailure(f"{path} missing required field {req!r}")
    return fields


def stage_from_source(source_root: Path, stage_target: Path) -> None:
    upstream_dir = source_root / "upstream" / "pstack"
    overlay_dir = source_root / "overlay"
    patches_dir = overlay_dir / "patches"

    for req_path in (
        source_root / "UPSTREAM_VERSION",
        upstream_dir,
        overlay_dir / "AGENTS.block.md",
        overlay_dir / "entry" / "SKILL.md",
        overlay_dir / "harness.md",
        overlay_dir / "seats.default.toml",
        patches_dir,
    ):
        if not req_path.exists():
            raise CheckFailure(f"Source repository missing required path: {req_path}")

    uv = parse_upstream_version(source_root / "UPSTREAM_VERSION")
    pstack_dest = stage_target / "skill" / "pstack"
    pstack_dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copytree(upstream_dir, pstack_dest, symlinks=True)

    patch_files = sorted(patches_dir.glob("*.patch"))
    if not patch_files:
        raise CheckFailure(f"No .patch files found in {patches_dir}")

    apply_env = dict(os.environ)
    apply_env["GIT_CEILING_DIRECTORIES"] = str(stage_target)
    for pf in patch_files:
        proc = subprocess.run(
            ["git", "apply", "-p1", str(pf)],
            cwd=str(pstack_dest),
            env=apply_env,
            capture_output=True,
            text=True,
        )
        if proc.returncode != 0:
            raise CheckFailure(f"Patch failed to apply cleanly ({pf.name}):\n{proc.stderr.strip()}")

    for rel in EXCLUDED_DEPLOY_PATHS:
        target = pstack_dest / rel
        if target.is_symlink() or target.is_file():
            target.unlink()
        elif target.is_dir():
            shutil.rmtree(target)

    (pstack_dest / "docs" / "harness").mkdir(parents=True, exist_ok=True)
    shutil.copyfile(overlay_dir / "harness.md", pstack_dest / "docs" / "harness" / "loopdex-harness.md")

    (pstack_dest / "config").mkdir(parents=True, exist_ok=True)
    shutil.copyfile(overlay_dir / "seats.default.toml", pstack_dest / "config" / "seats.toml")

    (pstack_dest / "tools").mkdir(parents=True, exist_ok=True)
    shutil.copyfile(Path(__file__).resolve(), pstack_dest / "tools" / "check_pstack.py")
    os.chmod(pstack_dest / "tools" / "check_pstack.py", 0o755)

    for entry_dest in (
        stage_target / ".agents" / "skills" / "pstack" / "SKILL.md",
        stage_target / ".claude" / "skills" / "pstack" / "SKILL.md",
    ):
        entry_dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(overlay_dir / "entry" / "SKILL.md", entry_dest)

    shutil.copyfile(overlay_dir / "AGENTS.block.md", stage_target / "AGENTS.md")

    meta = {
        "source_repo": "loopdex-pstack",
        "source_commit": "staged-source-check",
        "source_dirty": False,
        "upstream_repo": uv["repo"],
        "upstream_subdir": uv["subdir"],
        "upstream_commit": uv["commit"],
        "upstream_version": uv["version"],
        "deployed_at_utc": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
    }
    (pstack_dest / ".pstack-deploy.json").write_text(json.dumps(meta, indent=2) + "\n", encoding="utf-8")


def check_source_repo(source_root: Path) -> list[str]:
    errors: list[str] = []
    upstream_dir = source_root / "upstream" / "pstack"
    if not upstream_dir.is_dir():
        return [f"Missing upstream/pstack directory in {source_root}"]

    for dirpath, dirnames, filenames in os.walk(upstream_dir, followlinks=False):
        dp = Path(dirpath)
        for name in [*dirnames, *filenames]:
            candidate = dp / name
            if candidate.is_symlink():
                errors.append(f"Forbidden symlink in upstream/pstack: {candidate.relative_to(source_root)}")

    if (source_root / ".git").exists():
        proc = _run_git(source_root, ["status", "--porcelain", "--", "upstream/pstack"], check=False)
        if proc.returncode == 0 and proc.stdout.strip():
            errors.append(
                "upstream/pstack has local modifications (must remain pristine; put changes in overlay/patches/):\n"
                + proc.stdout.strip()
            )

    block_file = source_root / "overlay" / "AGENTS.block.md"
    if block_file.is_file():
        btxt = block_file.read_text(encoding="utf-8").strip()
        if not btxt.startswith(BEGIN_MARKER) or not btxt.endswith(END_MARKER):
            errors.append(
                f"overlay/AGENTS.block.md must start with {BEGIN_MARKER!r} and end with {END_MARKER!r}"
            )

    with tempfile.TemporaryDirectory(prefix="pstack-source-check-") as tmp:
        stage_dir = Path(tmp)
        try:
            stage_from_source(source_root, stage_dir)
        except CheckFailure as exc:
            errors.append(str(exc))
            return errors
        errors.extend(check_target_repo(stage_dir))

    return errors


# ---------------------------------------------------------------------------
# Dirty-worktree hydration helpers (hydrate-export / hydrate-apply)
# ---------------------------------------------------------------------------


def _sha256_bytes(payload: bytes) -> str:
    return hashlib.sha256(payload).hexdigest()


def _sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        while chunk := fh.read(65536):
            h.update(chunk)
    return h.hexdigest()


def _validate_rel_path(rel_posix: str) -> None:
    if not rel_posix or rel_posix.startswith("/"):
        raise CheckFailure(f"Invalid non-relative path: {rel_posix!r}")
    p = PurePosixPath(rel_posix)
    if any(part in ("", ".", "..") for part in p.parts):
        raise CheckFailure(f"Path traversal or invalid segment in {rel_posix!r}")


def _assert_symlink_stays_inside_root(repo_root: Path, rel_posix: str, link_target: str) -> None:
    if os.path.isabs(link_target):
        raise CheckFailure(f"Escaping absolute symlink {rel_posix!r} -> {link_target!r}")
    root_real = repo_root.resolve()
    link_parent = (root_real / rel_posix).parent
    # Ensure no intermediate component already escapes root_real
    cur = root_real
    for part in PurePosixPath(rel_posix).parts[:-1]:
        cur = cur / part
        if cur.is_symlink():
            resolved_cur = cur.resolve()
            try:
                resolved_cur.relative_to(root_real)
            except ValueError as exc:
                raise CheckFailure(f"Intermediate symlink escapes repo root: {rel_posix!r}") from exc
    norm_dest = Path(os.path.normpath(os.path.join(str(link_parent), link_target)))
    try:
        norm_dest.relative_to(root_real)
    except ValueError as exc:
        raise CheckFailure(f"Escaping symlink {rel_posix!r} -> {link_target!r}") from exc
    # If target exists, also ensure its resolved path stays inside root_real
    if norm_dest.exists() or norm_dest.is_symlink():
        resolved_dest = norm_dest.resolve()
        try:
            resolved_dest.relative_to(root_real)
        except ValueError as exc:
            raise CheckFailure(f"Symlink resolves outside repo root: {rel_posix!r} -> {link_target!r}") from exc


def hydrate_export(repo_dir: Path, bundle_dir: Path) -> None:
    top = _run_git(repo_dir, ["rev-parse", "--show-toplevel"]).stdout.strip()
    root = Path(top).resolve()
    base_head = _run_git(root, ["rev-parse", "HEAD"]).stdout.strip()

    # Gate 1: Reject unmerged index entries
    unmerged = _run_git(root, ["diff", "--name-only", "--diff-filter=U"]).stdout.strip()
    if unmerged:
        raise CheckFailure(f"UNSUPPORTED_DIRTY_STATE: unmerged conflict entries present:\n{unmerged}")

    porcelain = _run_git(root, ["status", "--porcelain=v1", "-z"]).stdout
    for record in porcelain.split("\0"):
        if len(record) < 3:
            continue
        xy = record[:2]
        rel = record[3:]
        if "U" in xy or xy in {"AA", "DD"}:
            raise CheckFailure(f"UNSUPPORTED_DIRTY_STATE: conflict entry {xy!r} on {rel!r}")
        cand = root / rel
        if cand.is_dir() and not cand.is_symlink() and (cand / ".git").exists():
            raise CheckFailure(f"UNSUPPORTED_DIRTY_STATE: dirty submodule or nested git repo at {rel!r}")

    submod = _run_git(root, ["submodule", "status", "--recursive"], check=False)
    if submod.returncode == 0:
        for line in submod.stdout.splitlines():
            if line.startswith(("+", "U")):
                raise CheckFailure(f"UNSUPPORTED_DIRTY_STATE: dirty submodule state: {line.strip()}")

    if bundle_dir.exists():
        shutil.rmtree(bundle_dir)
    if bundle_dir.parent.name == "pstack-runs":
        bundle_dir.parent.mkdir(parents=True, exist_ok=True)
        os.chmod(bundle_dir.parent, 0o700)
    bundle_dir.mkdir(parents=True, mode=0o700)
    os.chmod(bundle_dir, 0o700)

    has_staged = _run_git(root, ["diff", "--cached", "--quiet"], check=False).returncode != 0
    file_hashes: dict[str, str] = {}

    if has_staged:
        patch_mode = "split"
        staged_bytes = _run_git(root, ["diff", "--cached", "--binary"], text=False).stdout
        unstaged_bytes = _run_git(root, ["diff", "--binary"], text=False).stdout
        (bundle_dir / "staged.patch").write_bytes(staged_bytes)
        (bundle_dir / "unstaged.patch").write_bytes(unstaged_bytes)
        file_hashes["staged.patch"] = _sha256_bytes(staged_bytes)
        file_hashes["unstaged.patch"] = _sha256_bytes(unstaged_bytes)
    else:
        patch_mode = "combined"
        tracked_bytes = _run_git(root, ["diff", "HEAD", "--binary"], text=False).stdout
        (bundle_dir / "tracked.patch").write_bytes(tracked_bytes)
        file_hashes["tracked.patch"] = _sha256_bytes(tracked_bytes)

    untracked_raw = _run_git(
        root, ["ls-files", "--others", "--exclude-standard", "-z"], text=False
    ).stdout
    (bundle_dir / "untracked.list0").write_bytes(untracked_raw)
    file_hashes["untracked.list0"] = _sha256_bytes(untracked_raw)

    untracked_paths = [p.decode("utf-8") for p in untracked_raw.split(b"\0") if p]
    if untracked_paths:
        tar_path = bundle_dir / "untracked.tar"
        with tarfile.open(tar_path, "w", format=tarfile.PAX_FORMAT) as tf:
            for rel_p in untracked_paths:
                _validate_rel_path(rel_p)
                full_p = root / rel_p
                st = os.lstat(full_p)
                if stat.S_ISLNK(st.st_mode):
                    link_target = os.readlink(full_p)
                    _assert_symlink_stays_inside_root(root, rel_p, link_target)
                    ti = tarfile.TarInfo(name=rel_p)
                    ti.type = tarfile.SYMTYPE
                    ti.linkname = link_target
                    ti.mode = 0o777
                    ti.mtime = int(st.st_mtime)
                    tf.addfile(ti)
                elif stat.S_ISREG(st.st_mode):
                    ti = tarfile.TarInfo(name=rel_p)
                    ti.type = tarfile.REGTYPE
                    ti.size = st.st_size
                    ti.mode = 0o755 if (st.st_mode & stat.S_IXUSR) else 0o644
                    ti.mtime = int(st.st_mtime)
                    with full_p.open("rb") as fobj:
                        tf.addfile(ti, fobj)
                else:
                    raise CheckFailure(
                        f"UNSUPPORTED_DIRTY_STATE: unsupported special untracked file {rel_p!r}"
                    )
        file_hashes["untracked.tar"] = _sha256_file(tar_path)

    diffstat_bytes = _run_git(root, ["diff", "HEAD", "--stat", "--no-color"], text=False).stdout
    (bundle_dir / "expected.diffstat").write_bytes(diffstat_bytes)
    file_hashes["expected.diffstat"] = _sha256_bytes(diffstat_bytes)

    manifest = {
        "version": 1,
        "base_head": base_head,
        "patch_mode": patch_mode,
        "untracked_paths": untracked_paths,
        "files": file_hashes,
    }
    manifest_bytes = (json.dumps(manifest, indent=2, sort_keys=True) + "\n").encode("utf-8")
    (bundle_dir / "manifest.json").write_bytes(manifest_bytes)

    all_hashes = dict(file_hashes)
    all_hashes["manifest.json"] = _sha256_bytes(manifest_bytes)
    sha_lines = [f"# BASE_HEAD={base_head}"]
    for fname in sorted(all_hashes):
        sha_lines.append(f"{all_hashes[fname]}  {fname}")
    (bundle_dir / "manifest.sha256").write_text("\n".join(sha_lines) + "\n", encoding="utf-8")


def hydrate_apply(repo_dir: Path, bundle_dir: Path) -> None:
    top = _run_git(repo_dir, ["rev-parse", "--show-toplevel"]).stdout.strip()
    root = Path(top).resolve()

    sha_file = bundle_dir / "manifest.sha256"
    if not sha_file.is_file():
        raise CheckFailure(f"BLOCKED: missing {sha_file}")

    recorded_hashes: dict[str, str] = {}
    header_head: str | None = None
    for raw in sha_file.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line:
            continue
        if line.startswith("# BASE_HEAD="):
            header_head = line.split("=", 1)[1].strip()
            continue
        if line.startswith("#"):
            continue
        parts = line.split("  ", 1)
        if len(parts) != 2 or len(parts[0]) != 64:
            raise CheckFailure(f"BLOCKED: malformed manifest.sha256 line: {raw!r}")
        digest, fname = parts
        _validate_rel_path(fname)
        fpath = bundle_dir / fname
        if not fpath.is_file() or fpath.is_symlink():
            raise CheckFailure(f"BLOCKED: missing or symlinked bundle artifact {fname!r}")
        actual = _sha256_file(fpath)
        if actual != digest:
            raise CheckFailure(
                f"BLOCKED: SHA-256 mismatch for {fname!r} (expected {digest}, got {actual})"
            )
        recorded_hashes[fname] = digest

    if "manifest.json" not in recorded_hashes:
        raise CheckFailure("BLOCKED: manifest.json missing from manifest.sha256")

    manifest = json.loads((bundle_dir / "manifest.json").read_text(encoding="utf-8"))
    base_head = manifest.get("base_head")
    if not isinstance(base_head, str) or (header_head is not None and header_head != base_head):
        raise CheckFailure("BLOCKED: inconsistent BASE_HEAD in hydration manifest")

    current_head = _run_git(root, ["rev-parse", "HEAD"]).stdout.strip()
    if current_head != base_head:
        raise CheckFailure(
            f"BLOCKED: worktree HEAD ({current_head}) != bundle BASE_HEAD ({base_head})"
        )

    pre_status = _run_git(root, ["status", "--porcelain=v1", "-uall"]).stdout.strip()
    if pre_status:
        raise CheckFailure(f"BLOCKED: target worktree is not clean before hydration:\n{pre_status}")

    for fname, fhash in manifest.get("files", {}).items():
        if recorded_hashes.get(fname) != fhash:
            raise CheckFailure(f"BLOCKED: manifest.json hash mismatch for {fname!r}")

    # Validate & extract untracked.tar first (inspecting all members before writing any bytes)
    if "untracked.tar" in recorded_hashes:
        tar_path = bundle_dir / "untracked.tar"
        planned_writes: list[tuple[tarfile.TarInfo, bytes | None]] = []
        with tarfile.open(tar_path, "r:*") as tf:
            for member in tf.getmembers():
                _validate_rel_path(member.name)
                if member.islnk() or member.ischr() or member.isblk() or member.isfifo() or member.isdir():
                    raise CheckFailure(f"BLOCKED: forbidden tar entry type in {member.name!r}")
                if member.issym():
                    _assert_symlink_stays_inside_root(root, member.name, member.linkname)
                    planned_writes.append((member, None))
                elif member.isfile():
                    extracted = tf.extractfile(member)
                    if extracted is None:
                        raise CheckFailure(f"BLOCKED: unreadable tar member {member.name!r}")
                    planned_writes.append((member, extracted.read()))
                else:
                    raise CheckFailure(f"BLOCKED: unsupported tar member {member.name!r}")

        # Verify symlink targets iteratively once parents exist too
        for member, payload in planned_writes:
            dest = root / member.name
            for parent in reversed(dest.parents):
                if parent == root or root not in parent.parents and parent != root:
                    continue
                if parent.is_symlink():
                    raise CheckFailure(f"BLOCKED: parent symlink traversal at {parent}")
            dest.parent.mkdir(parents=True, exist_ok=True)
            if dest.exists() or dest.is_symlink():
                raise CheckFailure(f"BLOCKED: untracked file collides with existing path {member.name!r}")
            if member.issym():
                _assert_symlink_stays_inside_root(root, member.name, member.linkname)
                os.symlink(member.linkname, dest)
            else:
                assert payload is not None
                dest.write_bytes(payload)
                os.chmod(dest, 0o755 if (member.mode & 0o100) else 0o644)

    patch_mode = manifest.get("patch_mode")
    if patch_mode == "split":
        staged_p = bundle_dir / "staged.patch"
        unstaged_p = bundle_dir / "unstaged.patch"
        if staged_p.stat().st_size > 0:
            proc = _run_git(root, ["apply", "--index", "--binary", str(staged_p)], check=False)
            if proc.returncode != 0:
                raise CheckFailure(f"BLOCKED: git apply --index staged.patch failed:\n{proc.stderr.strip()}")
        if unstaged_p.stat().st_size > 0:
            proc = _run_git(root, ["apply", "--binary", str(unstaged_p)], check=False)
            if proc.returncode != 0:
                raise CheckFailure(f"BLOCKED: git apply unstaged.patch failed:\n{proc.stderr.strip()}")
    elif patch_mode == "combined":
        tracked_p = bundle_dir / "tracked.patch"
        if tracked_p.stat().st_size > 0:
            proc = _run_git(root, ["apply", "--binary", str(tracked_p)], check=False)
            if proc.returncode != 0:
                raise CheckFailure(f"BLOCKED: git apply tracked.patch failed:\n{proc.stderr.strip()}")
    else:
        raise CheckFailure(f"BLOCKED: unknown patch_mode {patch_mode!r}")

    actual_diffstat = _run_git(root, ["diff", "HEAD", "--stat", "--no-color"], text=False).stdout
    expected_diffstat = (bundle_dir / "expected.diffstat").read_bytes()
    if actual_diffstat != expected_diffstat:
        raise CheckFailure(
            "BLOCKED: post-hydration git diff HEAD --stat mismatch:\n"
            f"Expected:\n{expected_diffstat.decode('utf-8', 'replace')}\n"
            f"Actual:\n{actual_diffstat.decode('utf-8', 'replace')}"
        )

    actual_untracked = _run_git(
        root, ["ls-files", "--others", "--exclude-standard", "-z"], text=False
    ).stdout
    expected_untracked = (bundle_dir / "untracked.list0").read_bytes()
    if actual_untracked != expected_untracked:
        raise CheckFailure("BLOCKED: post-hydration untracked file list mismatch")


def main(argv: list[str] | None = None) -> int:
    args_list = list(sys.argv[1:] if argv is None else argv)

    if args_list and args_list[0] in {"hydrate-export", "hydrate-apply"}:
        sub = args_list[0]
        p = argparse.ArgumentParser(prog=f"check_pstack.py {sub}")
        p.add_argument("--repo", default=".", help="Git checkout or worktree root")
        p.add_argument("--bundle-dir", required=True, help="Staging bundle directory path")
        ns = p.parse_args(args_list[1:])
        try:
            if sub == "hydrate-export":
                hydrate_export(Path(ns.repo), Path(ns.bundle_dir))
                print(f"OK: exported dirty-worktree snapshot to {ns.bundle_dir}")
            else:
                hydrate_apply(Path(ns.repo), Path(ns.bundle_dir))
                print(f"OK: hydrated and verified snapshot from {ns.bundle_dir}")
            return 0
        except (CheckFailure, subprocess.CalledProcessError) as exc:
            msg = exc.stderr.strip() if isinstance(exc, subprocess.CalledProcessError) and exc.stderr else str(exc)
            print(f"ERROR: {msg}", file=sys.stderr)
            return 2

    parser = argparse.ArgumentParser(
        description="Verify a deployed pstack target repository or the loopdex-pstack source repository."
    )
    parser.add_argument(
        "--source",
        action="store_true",
        help="Validate loopdex-pstack source repo (pristine upstream + clean patches + staged target check)",
    )
    parser.add_argument(
        "path",
        nargs="?",
        default=".",
        help="Target repository path (or source repository path when --source is set)",
    )
    ns = parser.parse_args(args_list)
    root = Path(ns.path).resolve()

    errors = check_source_repo(root) if ns.source else check_target_repo(root)
    if errors:
        mode_label = "source" if ns.source else "target"
        print(f"FAIL ({mode_label} check on {root}): {len(errors)} issue(s):", file=sys.stderr)
        for idx, err in enumerate(errors, 1):
            print(f"  {idx}. {err}", file=sys.stderr)
        return 1

    mode_label = "source" if ns.source else "target"
    print(f"PASS ({mode_label} check): {root}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
