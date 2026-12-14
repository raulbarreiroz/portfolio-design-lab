# Portfolio CI

Run `npm ci`, `npx playwright install chromium`, and `npm test` from this directory; run `python3 validate-integrity.py` independently. Node 22 and Python 3.9+ are required. Reports identify the checked-out commit and HTML hash. On pull requests GitHub normally checks a synthetic merge commit. Local uncommitted changes are not represented by the commit SHA alone.

Browser checks cover 16 viewport/locale/theme combinations, nine lab switches, keyboard disclosure, language/theme persistence, navigation, fonts, network failures and automated axe checks. Automated checks do not establish full WCAG compliance. Prototype checks cover switching, not full accessibility of every prototype. Historical audit evidence remains unchanged. Future edits to audited files require updating their manifest. The approved HTML hash is checked by the installation script, not frozen permanently in CI.

After a successful PR run, configure main protection to require `portfolio-quality` and verify the rule before merging. The workflow itself does not configure branch protection. Action references use major-version tags; immutable action SHA pinning is not implemented in this increment.
