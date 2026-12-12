---
name: barreiro-design
description: Design, implement or audit the portfolio frontend with distinctive visual identity, truthful content, accessible responsive interactions and coherent day/night themes. Use for UI, CSS, typography, layout, animation and visual reviews.
---
# Workflow
1. Use already verified root context; read DESIGN.md, PRODUCT.md and applicable standard sections only if missing or changed. Inspect current code and git status.
2. Identify requested scope and relevant BDS rules. Load only needed references from references/.
3. Preserve approved choices, designs 1–9 and existing illustrations. Treat candidate colors/fonts as experiments, not approvals.
4. Implement minimal changes using semantic tokens and native accessible controls. No new dependency without rationale. Keep both languages and themes consistent.
5. Inspect rendered desktop/mobile, keyboard, contrast, reduced motion and regression behavior. Record actual results; if unavailable mark unverified.
6. Report changed files, rationale, evidence, blockers and owner decisions needed. Update decision log for material changes. Never claim AI detection or acceptance without evidence.

## Token discipline
Use rg and targeted line ranges; avoid full repository dumps, repeated plans and redundant reads. Batch independent checks, summarize passing output, retain actionable failures. Run targeted tests during iteration and all applicable gates before acceptance. Read references/token-efficiency.md only for complex or costly tasks. Stop at verified scope or a genuine blocker; report changes, evidence and blockers briefly.
