# AGENTS.md — Personal Website (`yuhongchen-leo.github.io`)

Handoff & maintenance guide for downstream agents adding production visuals, polishing copy, or updating pages on Yuhong Chen's (`@ForthgoerGa`) personal website.

---

## 1. Site Overview & Deployment

- **Live URL:** `https://yuhongchen-leo.github.io/`
- **GitHub Repository (`origin`):** `https://github.com/yuhongchen-leo/yuhongchen-leo.github.io` (public)
- **Canonical Redirect Repo:** `https://github.com/ForthgoerGa/ForthgoerGa.github.io` (auto-redirects `forthgoerga.github.io` → `yuhongchen-leo.github.io`)
- **Framework:** Astro 5 static site (`output: "static"`), zero external UI libraries, custom light/dark CSS tokens.
- **Auto-Deploy:** Pushing or merging a PR into `main` triggers `.github/workflows/deploy.yml`, which builds `dist/` and deploys directly to GitHub Pages in ~30–40 seconds.
- **Local Build Check:**
  ```powershell
  cd d:\Projects\ForthgoerGa.github.io
  npm run build   # Must complete with 0 errors across all 10 routes
  ```

---

## 2. Information Architecture & File Map

The site is intentionally a **single unified homepage hub** (`/` — NO standalone `/projects`, `/cv`, `/writing`, or `/papers` pages) plus **9 dedicated interleaved technical blog/report pages** (`/work/[slug]/`):

```text
d:\Projects\ForthgoerGa.github.io\
├── public/
│   ├── images/                # All verified PNG / JPG / SVG figures (served as /images/<file>)
│   ├── videos/                # All web-compressed MP4 loops (served as /videos/<file>)
│   ├── robots.txt
│   └── sitemap.xml            # Keep synced if adding/removing any /work/[slug]/ route
├── src/
│   ├── layouts/
│   │   └── BaseLayout.astro   # Header (Projects, Experience, GitHub, LinkedIn, theme), SEO meta, Schema.org Person JSON-LD
│   ├── components/
│   │   └── ProjectCard.astro  # Outer card on homepage (auto-looping videoCover or static image)
│   ├── pages/
│   │   ├── index.astro        # Hero + right framed portrait → 4 Signal Tiles → filterable Projects (9) → collapsible Experience (4)
│   │   └── work/[slug].astro  # Frontier-lab interleaved technical blog renderer + click-to-zoom Lightbox
│   ├── data/
│   │   ├── profile.ts         # SITE, BACKGROUND_TAGS, CORE_SIGNALS, EXPERIENCE_LIST, PROJECTS (card covers, metrics, summaries)
│   │   ├── articles.ts        # Shared TypeScript interfaces (ProjectArticle, ArticleChapter, MediaGroup, etc.) + merged ARTICLES map
│   │   ├── articles-tier1.ts  # Flagship deep-dive reports: data-flywheel, cross-embodiment-diffusion, prism-lingbot
│   │   └── articles-tier2.ts  # Refined reports: delta-inspection, portable-film-digitizer, recap-cosmos, sharpa-real2sim, ureca-ood, coil20-sparse-view
│   └── styles/
│       └── global.css         # All styling tokens (light + dark), accordion Experience list, blog typography, Lightbox
```

### Active Routes (10 Static Pages)
1. `/` — Unified Homepage Hub
2. `/work/data-flywheel/` — RoboScience Data Flywheel (Tier 1, Engineering Blog)
3. `/work/cross-embodiment-diffusion/` — RoboScience Cross-Embodiment SE(3) Graph Diffusion & Palm-Conditioned Inference (Tier 1, Technical Report)
4. `/work/prism-lingbot/` — Embodio-NTU LingBot Embodied AI Competition (Tier 1, Competition Engineering Postmortem)
5. `/work/delta-inspection/` — Delta–NTU Edge VLM & ROS 2 on Jetson Orin (Tier 2, Field Report)
6. `/work/portable-film-digitizer/` — Portable Automated Macro-Stitching Film Digitizer (Tier 2, Hardware + Physical RAW Essay)
7. `/work/recap-cosmos/` — ReCAP-Cosmos-Policy Retrieval & Eval Harness (Tier 2, Systems Report)
8. `/work/sharpa-real2sim/` — SharpaWave Real2Sim Workcell & 612-Env Tactile Pipeline (Tier 2, NDA-Scoped Report)
9. `/work/ureca-ood/` — Few-Shot Open-Set Rainforest Canopy Detection (Tier 2, Applied Research Note)
10. `/work/coil20-sparse-view/` — Sparse-View Subspace Learning & Small-Sample Singularity (Tier 2, Distill-Style Study)

---

## 3. Editorial & Red-Line Rules (MUST FOLLOW)

### Strict Confidentiality, Privacy & Accuracy Boundaries
- **Unpublished / Under-Review Work:** NEVER mention unpublished or under-review paper titles, submission status, or internal model slide footers. Only cite publicly released papers (e.g., *D(R,O) Grasp* ICRA 2025 Best Paper, *T(R,O) Grasp* ICRA 2026, *T(R,O) Grasp++* CoRL 2026).
- **Zero Internal Infrastructure Leaks:** Before copying any screenshot or video into `public/`, visually inspect every pixel to guarantee zero cluster hostnames, SSH paths, mount directories, work-account usernames, browser bookmark bars, or internal document headers/footers.
- **Zero Colleague Faces / Identifiable Bystanders:** Never use lab/corridor photos showing colleagues or bystanders (e.g., Delta field photos must show hardware/robot only).
- **Public Contact & Academic Scope:** Always use `chenoae@outlook.com` (never student-ID email or phone numbers). On the homepage, keep academic credentials clean (`NTU Undergraduate`, `UIUC ECE`, `RoboScience`) — do NOT add Second Major, CGPA, coursework lists, course codes, or student team numbers.
- **Honest Scope Attribution:**
  - `sharpa-real2sim` is NDA-bound NTU PINE Lab work: keep `scopeNote` intact, never touch any private repo, and strictly cover the completed Real2Sim USD workcell + 612-env analytical Tacmap pipeline + sim teachers (do NOT claim unfinished closed-loop tactile recovery or real-robot deployment).
  - `prism-lingbot` must stay framed as a **12-day competition engineering postmortem** (under clean-only rules, §4.2 time cutoffs, and compliance-driven dual-track packaging), NOT an academic paper blog.
- **Tier-1 Source Repo Policy:** NEVER modify upstream source code or repos for Tier-1 projects (RoboScience internal codebases or `Embodio-NTU/LingBot-VLA-2-challenge`). Only update website visuals/copy here.

### Design & Prose Style
- **Interleaved Technical Blog Style:** Never revert `/work/[slug]` back to dry boxed "workstream cards". Pair concise narrative prose with inline visuals right next to the claim they prove.
- **Inline Formatting Supported in `articles-*.ts`:** `**bold**`, `` `inline code` ``, and `*italics*` are parsed automatically by `formatInline()` in `src/pages/work/[slug].astro`.
- **Homepage Focus:** Keep Experience as the clean 4-row collapsible `<details>` accordion list (brand emblem + org title + period pill + expand chevron) with official organization links only — do NOT nest `/work/*` project links inside Experience.

---

## 4. How to Add or Swap Production Visuals

### Step A — Prepare & Compress Media
- **Images (`public/images/`):**
  - Use crisp PNG/JPG/SVG (target 240–300 DPI for matplotlib figures; crop off browser tabs/chrome cleanly).
  - Set `contain: true` on charts, white-background diagrams, and SVGs so nothing gets cropped by `16:10` frames.
- **Videos (`public/videos/`):**
  - Target **< 8 MB** per clip, **1280px wide (720p)**, **H.264 (`libx264`)**, **`+faststart`** (for instant web streaming), and **muted (`-an`)** for autoplay loops.
  - One-liner on Windows (uses `uv` + bundled `imageio-ffmpeg`, no system `ffmpeg` install required):
    ```powershell
    uv run --with imageio-ffmpeg python -c "import subprocess, imageio_ffmpeg; subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), '-y', '-i', r'INPUT.mp4', '-vf', 'scale=1280:-2', '-c:v', 'libx264', '-crf', '26', '-preset', 'medium', '-movflags', '+faststart', '-an', r'd:\Projects\ForthgoerGa.github.io\public\videos\OUTPUT.mp4'], check=True)"
    ```

### Step B — Wire Into Data Files
1. **Card cover / thumbnail on homepage (`src/data/profile.ts`):**
   - Update `videoCover` (looping MP4) and/or `image` (poster frame or static cover) for the matching `slug`.
2. **Hero or chapter visuals inside a detail page (`src/data/articles-tier1.ts` or `src/data/articles-tier2.ts`):**
   - Update `heroMedia` or any chapter's `media` array. Supported `layout` modes:
     - `'single'` — full-width figure/video (best for architecture diagrams, wide benchmark plots, hero demos)
     - `'pair'` — 2-column side-by-side comparison (ideal for Before vs. After, failure vs. fix)
     - `'trio'` — 3-column progression strip (ideal for DDIM denoising stages, Top/Oblique/Side grasps, cross-hand demos)
   - Example media entry:
     ```ts
     {
       type: 'video', // or 'image'
       src: '/videos/fw-simfilter-lift.mp4',
       poster: '/images/fw-tripod-0mm.jpg',
       label: 'Isaac SimFilter Physics Lift (1 cm³)',
       caption: 'Borderless 6 s loop of a cm-scale object lifted and held under Isaac physics validation.',
     }
     ```
   - All `type: 'image'` items automatically get click-to-zoom Lightbox support.

---

## 5. Production Capture Backlog (High-Value Visuals to Add Next)

When capturing fresh visuals from the production environment, prioritize these exact slots:

1. **`data-flywheel` (`src/data/articles-tier1.ts` → `tiny-object-pipeline` chapter):**
   - **High Priority:** Clean 5–8 s borderless loop of a ~1 cm³ object passing the **Isaac SimFilter lift-and-hold physics test** (`public/videos/fw-simfilter-lift.mp4`). Existing clips show Viser IK acceptance rather than physics lifting.
   - **Medium Priority:** Unified 5-embodiment tiny-object contact sheet (`XHand`, `XHand Pro`, `LEAP Hand`, `xHand-3eye`, `xArm Gripper` / `Wuji`) in one clean white-background grid.
   - **Optional Metrics:** If measured later, add post-fix PPO collapse rate (to pair with pre-fix `51.7%` Batch 1 collapse) and post-batching cuRobo throughput (`objects/h` or GPU SM% vs. pre-fix `431 obj/h`, `7.1%` SM utilization).
2. **`cross-embodiment-diffusion` (`src/data/articles-tier1.ts` → `scaling-and-sim2real` chapter):**
   - **Optional:** Post-alignment `xHand` on the real oolong-tea capture (currently paired with aligned `Wuji` at `6.2 mm / 6.86°` vs. early `xHand` at `72.6 mm / 115.91°`, accurately captioned).
   - **Optional:** Quantitative comparison table if the learned 5-D palm-condition adapter (`feat/condition_ft`) completes Stage 1/2 evaluation against training-free DDIM guidance.
3. **`prism-lingbot` (`src/data/articles-tier1.ts` → `honest-postmortem` chapter):**
   - **Optional:** Update with official Tianchi Round-1 placement / organizer ruling once published.

---

## 6. Pre-Push Verification Checklist

Before pushing any update to `main`:
1. Visually inspect every newly added image/screenshot to confirm zero leaks, zero clipped text, and clean framing.
2. Verify every `/images/*` and `/videos/*` path referenced in `src/` exists under `public/`.
3. Run `npm run build` and verify all 10 routes build cleanly with zero TypeScript or Astro warnings/errors.
4. Push to a feature branch → merge PR into `main` (or push directly if minor media tweak) and watch `gh run list --repo yuhongchen-leo/yuhongchen-leo.github.io --workflow deploy.yml --limit 1` confirm green deployment.


<!-- BEGIN PSTACK-LOOPDEX -->
## pstack Workflow Governance (Lead vs. Delegated Child)

Evaluate the **Session Role Gate** before reading any pstack skill or spawning an agent. Resolve `<checkout_root>` with `git rev-parse --show-toplevel` in your active checkout or worktree.

### 1. Session Role Gate

You are a **Delegated Child** if ANY of these holds:

1. Line 1 of your initial prompt is `Read skill/pstack/skills/poteto-mode/worker.md from your assigned worktree root before anything else.` or `Read <path>/skill/pstack/skills/poteto-mode/worker.md before anything else.`
2. LoopDex framing states `You were started by the agent in LoopDex conversation #<N>`.
3. A parent spawned you through a native subagent tool (`Agent`, `invoke_subagent`, or Codex subagent).

Otherwise, you are the **Lead**.

### 2. Delegated Child Contract

- Read `skill/pstack/skills/poteto-mode/worker.md` from your own checkout or worktree root first. Obey every rule in it.
- Never open `skill/pstack/skills/poteto-mode/playbooks/*`, and never run `arena`, `swarm`, `interrogate`, `no-comments`, `figure-it-out`, or `autopilot-*`. If work needs fan-out, return a proposed decomposition to the Lead.
- Never spawn subagents or LoopDex children unless your kickoff states `Subagents: allowed (<bound>)`.
- Honor `Persona`:
  - `none`: follow `worker.md` and your kickoff brief.
  - `skill/pstack/agents/poteto-agent.md`: read that file, then read `skill/pstack/skills/poteto-mode/SKILL.md` only for `Non-negotiables`, `Principles`, and `Writing the reply` (plus leaf `skill/pstack/skills/principle-<name>/SKILL.md` files you apply). Ignore `Subagents` and `Playbooks`.
  - `skill/pstack/agents/comment-sicko.md`: read that file and apply its rubric strictly.
- Edit only paths allowed by `Scope & Write Policy` (`readonly` means zero writes). Never edit `AGENTS.md`, `.agents/`, `.claude/`, or `skill/pstack/` unless explicitly listed in scope.
- Apply `worker.md` PR rules only when the kickoff authorizes PR creation.
- Treat `Verification Bar` as the complete bar. Add no extra gates or review rounds.
- In LoopDex child sessions, report once via `orchestration.message.post` (omit `reply`) and end your turn with a one-line note. Use `reply: "needed"` only on an irreversible blocker in `worker.md` or a `BLOCKED` snapshot mismatch.

### 3. Lead Session Contract

- Read `skill/pstack/docs/harness/loopdex-harness.md` once per session before running pstack workflows or delegating.
- Route tasks through `skill/pstack/skills/poteto-mode/SKILL.md`, a named skill under `skill/pstack/skills/`, `skill/pstack/skills/poteto-help/SKILL.md`, or `skill/pstack/skills/setup-pstack/SKILL.md`.
- Pick delegated seats strictly within `skill/pstack/config/seats.toml` (optionally narrowed, never expanded, by gitignored `.pstack-seats.local.toml`), validated live against `orchestration.harness.list` (LoopDex) or the active CLI (Standalone). Omitted roles have zero delegation permission.
- Prepend the kickoff header below to every child or subagent brief.

### 4. Mandatory Child Kickoff Header

- For `isolation: "worktree"` children, line 1 MUST be `Read skill/pstack/skills/poteto-mode/worker.md from your assigned worktree root before anything else.` Never pass the Lead's base checkout path.
- For `isolation: "shared"` or same-checkout subagents, line 1 is `Read <checkout_root>/skill/pstack/skills/poteto-mode/worker.md before anything else.`

```text
Read skill/pstack/skills/poteto-mode/worker.md from your assigned worktree root before anything else.
Role: <role_key> (seat=<seat_id>, harness=<harness>, model=<model>, effort=<effort>)
Persona: none | skill/pstack/agents/poteto-agent.md | skill/pstack/agents/comment-sicko.md
Goal: <concise operator goal>
Scope & Write Policy: <allowed paths or readonly; PR: forbidden|authorized>
Inputs / Base Snapshot: <HEAD SHA, branch, slice/commits, optional hydration bundle + manifest.sha256>
Subagents: forbidden | allowed (<explicit bound>)
Verification Bar: <exact commands/checks that define done>
Report Format & Channel: <PASS|ISSUES|BLOCKED + receipts; orchestration.message.post in LoopDex or native return>
```
<!-- END PSTACK-LOOPDEX -->
