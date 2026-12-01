# Life Dashboard 2.0
Status: initial draft; existing app unchanged.

## Audit findings from source inspection
- Browser localStorage and JSON backups are unencrypted; no cloud sync or accounts.
- Today lists the first six unfinished tasks, regardless of date or energy.
- Recommendations select the first unfinished task.
- Energy is a single current value, not a dated series.
- Existing tests cover backup validation and escaping; browser accessibility and runtime behavior have not been verified.

## Delivery gates
1. Add automated checks for existing tests; audit keyboard navigation, modal focus, contrast, storage failures and backup validation.
2. Add a daily view with explicit priorities, overdue tasks, energy-aware suggestions and focus mode; preserve existing tasks and design.
3. Add editing, subtasks and recurring habits with explicit completion dates and migration tests.
4. Add dated energy and completion history; distinguish estimates from measured time.
5. Add versioned backups, recovery tests and optional encrypted export. Evaluate cloud sync separately; no personal data transfer or new backend without approval.

Use synthetic data in tests. Keep existing backups compatible. Do not merge or deploy until review and browser tests pass.
