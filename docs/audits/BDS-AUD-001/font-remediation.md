# Font remediation

## Decision

Use unmodified upstream TTF binaries.

## Evidence

- Original acquisition: 20 verified files.
- Font inspection: 16 binaries.
- Required bilingual character coverage: PASS.
- License: SIL OFL 1.1.
- Reserved Font Name: Plex.
- WOFF2 candidates prepared but not published.
- Sans conversion: 10250 glyph-location checks passed.
- Mono conversion: DSIG removed; glyf and loca differ.
- Converted binaries not selected for redistribution.
- Original font hashes preserved.
- External Google Fonts loader removed.
- Exact source reversibility verified.

## Validation tooling remediation

The initial source reversibility check failed before
writing files. The validator was corrected to reverse
exact edits using recorded positions and fragments.

No acceptance criterion was removed.

## Acceptance

Implementation prepared.
Browser regression and performance comparison pending.
No final BDS acceptance claimed.
