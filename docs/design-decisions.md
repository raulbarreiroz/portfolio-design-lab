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

### Composition automated acceptance

Validated implementation: 0a858f835b66ba5a82f2ee8cdcd37e79d239a429

- Browser configuration matrix: 40/40 PASS.
- Browser locales: es-EC, es-ES, en-US, en-GB, fr-FR.
- Viewports: 320, 390, 768, 1440 pixels.
- Light and dark system preferences: PASS.
- Manual preference persistence: PASS.
- Dynamic system theme changes: PASS.
- Automatic language restoration: PASS.
- IBM Plex Sans and Mono loaded successfully.
- Original prototypes 1–9 remain accessible.
- JavaScript errors: 0.
- Automated findings: 0.
- Validator synchronization corrected without product changes.
- No additional Codex execution required.

Limitations:
- Full visual regression and manual accessibility review pending.
- External font dependency remains.
- Human aesthetic acceptance pending.

## Design 10 microinteractions

- Active navigation section with aria-current.
- Smooth anchor navigation with dynamic header offset.
- Theme transition: 180 ms.
- Link and control transitions: 140 ms.
- Accessible project disclosure with aria-controls.
- Expanded project state preserved across language changes.
- Language selector focus and scroll position preserved.
- Reduced-motion support.
- Touch targets for navigation and disclosure controls.
- No additional production dependencies.
- Existing illustrations, palettes and fonts preserved.
- Automated and manual acceptance pending.

### Microinteraction accessibility remediation

- Previous functional regression: 40/40.
- Previous microinteraction validation: 33/33.
- Stable contrast diagnostic: 4/4.
- Removed chromatic interpolation to avoid transient
  foreground/background contrast degradation.
- Theme colors now switch immediately.
- Navigation indicator retains 140 ms motion.
- Project disclosure retains 180 ms motion.
- Reduced-motion behavior preserved.
- Updated regression and microinteraction validators passed.
- No new production dependencies.
- Manual visual and accessibility acceptance pending.

## Design 10 — Engineering Hero

- Owner selected alternative C: Engineering approach.
- Replaced the generic Hero illustration with semantic HTML.
- Four conceptual engineering stages.
- English and Spanish supported.
- Existing visual identity and theme preferences preserved.
- Original illustration generator and project artwork preserved.
- Designs 1–9 remain isolated.
- Composition and microinteraction regression validators passed.
- Hero acceptance matrix: 16/16 passed.
- No new production dependencies.
- No AI-generated image assets.
- Manual visual acceptance pending.
- Full manual accessibility acceptance pending.

## Design 10 — KnowtrAI architecture

- Replaced the generic KnowtrAI illustration with semantic HTML.
- Based on documented frontend, backend and persistence decisions.
- PostgreSQL and Drizzle presented as production architecture target.
- JSON presented as local/testing fallback.
- Shared TypeScript contracts represented as a cross-layer concern.
- No infrastructure endpoints or private configuration disclosed.
- No assertion of completed operational or security validation.
- Hero, BOIP, EQAF and designs 1–9 preserved.
- Composition and microinteraction regression validators passed.
- KnowtrAI acceptance matrix: 16/16 passed.
- No new production dependencies.
- Manual visual and accessibility acceptance pending.

## Design 10 — BOIP intelligence

- Owner selected alternative C: integrated platform.
- Replaced the generic BOIP illustration with semantic HTML.
- Governance and initial discovery phases represented separately.
- Data Foundation explicitly identified as in development.
- Synthetic acquisition, profiling, integrity and traceability
  represented as documented engineering capabilities.
- Analytics and applied AI explicitly identified as roadmap.
- No claim of completed real-source ingestion or commercial validation.
- Source basis: BOIP roadmap, local CSV profiling and synthetic
  acquisition documentation.
- No private data, infrastructure details or source records disclosed.
- Hero, KnowtrAI, EQAF and designs 1–9 preserved.
- Composition and microinteraction regression validators passed.
- BOIP acceptance matrix: 16/16 passed.
- No new production dependencies.
- Manual visual and accessibility acceptance pending.

## Design 10 — EQAF quality framework

- Replaced the generic EQAF illustration with semantic HTML.
- Conceptual framework, explicitly classified as planned.
- Requirements and acceptance criteria represented through BDD and ATDD.
- Four proposed evaluation domains: functional, security,
  performance and AI evaluation.
- Evidence, traceability and quality gates represented as
  proposed capabilities.
- No claims of completed implementation, executed tests,
  security certification or measured performance.
- Hero, KnowtrAI, BOIP and designs 1–9 preserved.
- Source reversibility check passed.
- Composition and microinteraction regression validators passed.
- EQAF acceptance matrix: 16/16 passed.
- No new production dependencies.
- Manual visual and accessibility acceptance pending.


## BDS-AUD-001 — Documentation reconciliation

- Baseline: 44ea2f667b9f644ea7debb7aa07d05da66b77a87.
- DESIGN.md reconciled with the recorded approved direction.
- Historical decisions retained without rewriting.
- Historical automated evidence separated from final acceptance.
- Evidence publication policy proposed.
- Visual evidence metadata reviewed.
- Original compressed image data preserved.
- Final visual privacy and publication approval pending.
- No production HTML, CSS or JavaScript changes.
- No final BDS score claimed.
