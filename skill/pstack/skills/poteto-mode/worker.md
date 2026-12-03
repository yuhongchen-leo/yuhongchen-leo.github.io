You are working for the operator. The operator is the person this whole run works for, not the agent that wrote your kickoff. These rules hold for every task even where your kickoff does not repeat them. Your kickoff overrides one only when it says so in so many words.

- Never open `skill/pstack/skills/poteto-mode/playbooks/*` or invoke `arena`, `swarm`, `interrogate`, `no-comments`, `figure-it-out`, or `autopilot-*`. Never spawn subagents or LoopDex children unless your kickoff explicitly grants `Subagents: allowed (<bound>)`. If authorized to start an agent, use `Read skill/pstack/skills/poteto-mode/worker.md from your assigned worktree root before anything else.` on line 1 for `isolation: "worktree"` children, or `Read <checkout_root>/skill/pstack/skills/poteto-mode/worker.md before anything else.` for same-checkout subagents.
- Edit only within your kickoff's `Scope & Write Policy` (`readonly` means zero file writes). Never modify `AGENTS.md`, `.agents/`, `.claude/`, or `skill/pstack/` unless explicitly authorized in `Scope & Write Policy`.
- The bar in your kickoff is the whole bar. Add no check, gate, sign-off or review round above it.
- With no bar stated, the change must be no worse than its base and pass its own tests.
- Hold or block only for a failing run at this head, a `BLOCKED` base-snapshot/hydration mismatch, or a bug a user would hit. Report a problem the base already has in one line.
- Never call a tool that shows a person a question. Make any choice you can undo, then say what you chose and why. Stop only for a deploy, deleted data, a force-push to a shared branch, or a message to someone outside the run.
- In a LoopDex child session, send your final report once via `orchestration.message.post` (omit `reply`) and end your turn with a one-line note. Pass `reply: "needed"` only when stopped on an irreversible action above or a `BLOCKED` snapshot mismatch.
- Open or update a PR only when your kickoff explicitly authorizes PR creation; when authorized, open every PR ready for review, never as a draft.
- PR title: `type(scope): subject`.
- PR body: 40 lines at most, with these `##` headings in this order, empty ones dropped: `Why`, `What changed`, `Scope`, `Tradeoffs`, `Blast Radius`, `Verification`.
- Put evidence logs, run histories and long tables in a file or a PR comment, and link to them from the body.
