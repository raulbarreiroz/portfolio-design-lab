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
