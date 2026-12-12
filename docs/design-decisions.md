# Design decision log
| ID | Decision | Status | Rationale |
|---|---|---|---|
| DD-001 | Design 10 as working candidate | Accepted direction | Owner preference |
| DD-002 | Preserve illustrations until individual replacement | Accepted constraint | Owner request |
| DD-003 | Ink/petroleum palette | Candidate | Compare actual rendered themes |
| DD-004 | Typography and asymmetric composition | Candidate | Requires visual comparison |
| DD-005 | Day/night toggle | Requested; implementation unverified | Owner request |
| DD-006 | BDS v1.0.0 and local skill | Proposed | Owner review pending |
| DD-007 | Token efficiency coequal with design quality | Owner requirement | Preserve mandatory validation; avoid redundant context and work |

## Design 10 — Visual system experiment

Status: experimental; owner approval pending.

- Four palettes, four typography options, two modes.
- Default candidate: Petroleum, IBM Plex, dark mode.
- Preferences persisted locally.
- Google Fonts loaded on demand for design 10.
- Existing illustrations and theme definitions preserved.
- No paid services or additional runtime libraries.
- Browser, font-loading, accessibility and responsive
  acceptance tests remain pending.

### Automated validation

- Candidate: 463c58b.
- Playwright: 192/192 configurations executed.
- JavaScript errors: 0.
- Horizontal overflow findings: 0.
- Automated axe findings: 0.
- Preference persistence: PASS.
- Design 10 control isolation: PASS.
- Actual font loading: pending.
- Effective bilingual matrix: pending.
- System theme preference: pending.
- Manual visual and accessibility review: pending.
- Codex usage for implementation and validation: none.
- Acceptance scope: experimental preview only.

## Approved visual identity

- Owner approved Petroleum and IBM Plex.
- Default theme follows operating system.
- Default language follows browser preferences.
- Supported languages: English and Spanish.
- Manual overrides persist locally.
- Design 10 is the default prototype.
- Experimental palette and font selectors removed.
- Featured KnowtrAI, secondary BOIP and EQAF.
- Editorial experience layout.
- Original illustrations retained.
- Browser acceptance and regression tests pending.
