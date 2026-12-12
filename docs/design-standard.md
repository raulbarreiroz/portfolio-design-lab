# Barreiro Design Standard (BDS) v1.1.0
Status: proposed for owner adoption. Scope: portfolio design lab and future portfolio. MUST denotes mandatory gate; SHOULD denotes default with documented exceptions.

| ID | Requirement | Verification |
|---|---|---|
| BDS-001 | SHOULD avoid default blue-violet gradients | rendered palette review |
| BDS-002 | SHOULD avoid default Arial/Inter without rationale | actual font specimen and loading check |
| BDS-003 | SHOULD avoid identical project cards | hierarchy review |
| BDS-004 | SHOULD avoid indiscriminate glass effects | surface review |
| BDS-005 | SHOULD use restrained radii | token review |
| BDS-006 | SHOULD avoid decorative floating labels | purpose review |
| BDS-007 | SHOULD avoid purposeless icons | interaction review |
| BDS-008 | MUST not invent metrics | evidence check |
| BDS-009 | SHOULD avoid generic marketing copy | editorial review |
| BDS-010 | SHOULD avoid purposeless continuous animation | motion review; existing illustration exception |
| BDS-011 | MUST preserve current illustrations until individual approval | diff and visual comparison |
| BDS-012 | SHOULD avoid excessive shadows | surface review |
| BDS-013 | SHOULD avoid automatic symmetry | composition review |
| BDS-014 | SHOULD avoid unnecessary nested components | code review |
| BDS-015 | MUST not copy third-party designs or assets without rights | provenance review |
| BDS-016 | MUST preserve truthful statuses and privacy | content and asset review |
| BDS-017 | MUST support keyboard, visible focus, reduced motion and WCAG 2.2 AA applicable contrast | manual and automated tests |
| BDS-018 | MUST preserve bilingual content, theme state and responsive usability | functional tests |
| BDS-019 | MUST preserve other nine prototypes unless approved | regression check |
| BDS-020 | MUST document material visual decisions and actual verification | decision log and evidence |

| BDS-021 | MUST bound context to relevant files and reuse verified unchanged context | review read scope |
| BDS-022 | MUST prefer deterministic tools and bounded output over redundant model analysis | review commands and logs |
| BDS-023 | MUST preserve applicable quality gates despite token constraints | evidence review |
| BDS-024 | SHOULD record available usage and avoid repeated failed attempts without new evidence | usage or explicit unavailable status |

Token efficiency is coequal with design quality; mandatory quality and safety gates remain non-negotiable. Do not infer savings without comparable measurements.

## Acceptance
Score each dimension 0–10: 0 absent, 5 partial, 8 strong with minor issues, 10 fully evidenced. Weighted score = sum(weight × score / 10). Identity 20, avoidance of generic patterns 20, typography 15, composition 15, interactions 10, theme coherence 5, accessibility 5, responsive 5, performance 5. Target 90/100; mandatory failures block acceptance regardless of score. Missing evidence = unassessed, no final score. Owner review required. This is a design-quality rubric, not an AI detector.
Test desktop 1440, tablet 768, mobile 390 and 320 CSS px, both languages and themes; keyboard, focus, contrast (4.5:1 normal text, 3:1 large text and applicable UI), reduced motion, no unintended horizontal overflow, no console errors. Record browser, viewport, revision, results and screenshots. Compare performance before/after under same conditions; justify regressions. No invented test results.
