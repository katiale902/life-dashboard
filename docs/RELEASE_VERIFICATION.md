# Dependency and release review

Keep the shipped app dependency-free for now. Testing dependencies are development-only. Before installing, verify package identity, current stable versions, advisories and license files. Pin reviewed versions in package.json and commit a generated lockfile; use npm ci subsequently. No new GitHub Actions.

| Candidate | Repository metadata license | Decision |
| --- | --- | --- |
| microsoft/playwright | Apache-2.0 | Browser test foundation |
| dequelabs/axe-core | MPL-2.0 | Accessibility checks via @axe-core/playwright |
| dexie/Dexie.js | Apache-2.0 | Evaluate IndexedDB migration; no production dependency yet |
| GoogleChrome/workbox | MIT | Study allowlisted shell caching; retain current service worker until update tests pass |
| elastic/rrule-es | Apache-2.0 | Evaluate recurrence standards only when needed |
| fullcalendar/fullcalendar | MIT | Consider standard plugins only, not premium code |
| supabase/supabase-js | MIT | Existing sync architecture; provision only with approval |
| pulore/supabase-rls-pgtap | Apache-2.0 | Reference only; prefer official Supabase policy testing |
| go-vikunja/vikunja | AGPL-3.0 | Concepts only, no source reuse |
| actualbudget/actual | MIT | Reference only |
| HabitRPG/habitica, laurent22/joplin | Not resolved by metadata | No source reuse |
| johannesjo/super-productivity | Metadata lookup incomplete | No source reuse |

Metadata inspected December 10, 2026. This is not a transitive dependency audit or legal determination. No third-party source copied.

## Storage migration gates
1. Export a validated legacy snapshot and preserve the original localStorage key.
2. Prototype a versioned IndexedDB schema using Dexie only after license/advisory review.
3. Validate all rows, atomically write the snapshot, reread and compare, and mark migration committed only after success.
4. Test quota failure, interrupted upgrade, corrupted legacy state, multiple tabs, rollback and reset. Never delete original data automatically.
5. Do not claim IndexedDB encrypts data. Keep cloud transfer opt-in and account-isolated.

## Local release verification
Use a synthetic browser profile, no personal data. Run existing Node tests, browser tests, accessibility audit, then verify offline updates, backup restore, viewport overflow and keyboard navigation. Generate screenshots only from synthetic data after tests pass. Cloud sync requires separately provisioned database, invite-only authentication, and two-account RLS tests. No deployment before review.
