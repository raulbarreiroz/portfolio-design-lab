# Token efficiency
- One bounded task per turn; avoid broad scans unless justified.
- Use git diff, rg, targeted reads and existing test scripts. Do not print entire minified files or successful logs.
- Reuse verified facts within the current context; after compaction recover only relevant decisions and revision.
- Prefer scripts for repeatable checks; no new dependency solely to save tokens without justification.
- Run focused checks during edits; complete applicable acceptance gates before declaring success.
- After repeated identical failures stop and diagnose; do not retry blindly.
- Report concise changed files, evidence, blockers and next decision. Record usage only when available; never estimate actual subscription consumption from token counts alone.
