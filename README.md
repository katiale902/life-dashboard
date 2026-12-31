<div align="center">
  <img src="assets/life-logo.svg" alt="Life" width="160" />
  <h1>Life Dashboard</h1>
  <p>A local-first dashboard for daily actions, energy, and long-term goals.</p>
</div>

![Today view with the retro plum palette, energy selector, focus list, and progress overview](assets/dashboard-preview.webp)

*Historical dashboard preview shown with illustrative sample data; new users now start with empty records.*

The Today view brings energy, available focus time, and daily actions into one place. Use Brain dump to capture an idea and turn it into a task. The progress overview shows completion across all saved actions.

Today's focus picks up to three due actions that fit your time. Lower energy plans less of it: half your available minutes at energy 1–3, 80% at 4–6, and all of it at 7–10, and the focus line says when this scaling applies. Life areas only appear once they have a goal. Your name, location, life area names and colors, and backups live on the Settings page. Goal cards show linked action completion when actions are linked, otherwise the saved self-rating. This is a measure of action completion, not proof of achieving the goal.

**Want to help?** [Try the mobile planner and report accessibility issues](https://github.com/katiale902/life-dashboard/issues/18). A short report with fictional tasks and your browser or device details is a useful first contribution.

[More projects by Katia](https://github.com/katiale902)

## Proposed daily timeline

Expand **Proposed daily timeline** under Today’s focus. The suggestion uses the current local time, energy-scaled focus budget, due or undated incomplete actions, and dated appointments. Finish time defaults to 18:00 or the user's saved planning preference and can be changed for the current session. Ten-minute buffers separate flexible actions in a free interval. Unknown appointment durations and overlapping appointments block suggestions rather than guessing. Unscheduled actions remain visible; completing an action recalculates the proposal. The timeline is a suggestion, not a saved calendar or locked plan. Existing records are preserved; fresh users start with empty goals, tasks, projects and events. No personal details are embedded.

## Personal setup

New users can optionally choose a preferred name, daily focus minutes (0–480), and usual finishing time. Skip setup to use neutral defaults, or revisit **Settings → Planning preferences → Edit setup** at any time. Preferences are stored locally and included in validated JSON backups. Today starts from these defaults; temporary adjustments to today's focus and finish time do not change them. Existing users retain their records and can opt in from Settings. No account, external API, or personal information is required. Browser verification and regression execution are pending.

## Capture, goals and weekly review

Capture a note using text or optional browser dictation. Select **Review actions** to split lines into editable suggestions; choose which to save, their estimated minutes, due dates and linked goals. Saving replaces the original inbox entry with selected tasks only after local storage succeeds. Cancel to retain the note. No AI or external parsing service is used. Goal cards calculate linked action completion, falling back to manual ratings when no actions are linked. Insights summarizes the past seven local calendar days using dated completions and recorded energy; missing ratings are not zero and duration is estimated, not tracked time. Regression tests have been added; browser and test execution remain pending.

## Recurring actions and goal horizons

Open **Planner → All actions** to edit, complete, reopen or delete any action, including future and unscheduled ones. Set a due date and optional daily or weekly recurrence. Completing a repeating action creates the next future occurrence on its original cadence; missed dates are skipped, and reopening a completed occurrence retains its already-created successor. Editing or deleting an occurrence affects only that record. Repeating appointments appear on matching calendar days and block the daily agenda; deleting one removes its entire series after confirmation. Individual appointment exceptions are not supported yet. Choose a daily, weekly, monthly or yearly horizon and optional target date when creating a goal. Horizons are labels, not automatically generated milestones. All data remains local. Four recurrence tests are written; execution and browser verification are pending.

## Install and offline use

On a supported browser, open Settings → Install Life or use the browser's Add to Home Screen option. Installation requires HTTPS or localhost. After the first successful online cache setup, the public application shell is designed to work offline; personal records remain in browser storage and are not cached by the service worker. Voice recognition may need connectivity. Export backups regularly. Clearing browser storage or uninstalling may remove local records. Installation, offline reload and narrow-screen behavior have not yet been verified on devices. For each release that changes application shell assets, bump the cache version in `sw.js` and update its asset list; an updated worker activates after old tabs close. Do not use the offline shell for future authenticated responses without reviewing the caching policy.

## Optional weather and local privacy

In Settings → Location, explicitly search for a city, choose a matching result, then request current weather. Search and forecast requests disclose the entered city or rounded city coordinates and connection IP to Open-Meteo. No automatic geolocation, background refresh, account data transfer or persistent forecast storage. Conditions are estimates; suggestions expire after 30 minutes and never automatically reschedule actions. The free API is for non-commercial use only; review [provider terms](https://open-meteo.com/en/terms) before commercial use. Data attribution appears beside weather controls. Daily planning still works without weather. Settings → Data & backups provides a double-confirmed local reset; exported files are not removed. Browser records and backups are still unencrypted.

## Product direction

Open Life each morning to a proposed schedule that connects your commitments, daily actions and long-term goals. Designed for personal use and a small circle of invited friends.

## Development status

| Feature | Status on this branch |
| --- | --- |
| Goals, projects, tasks, energy, backups | Existing functionality |
| Retro plum design, name greeting, responsive navigation | Code added |
| Settings page (profile, location, life areas, backups) | Implemented; optional first-run planning setup integrated; verification pending |
| Editable category names and colors | Code added |
| Brain dump, browser voice capture, daily habits | Implemented; editable multi-action review integrated; verification pending |
| Dated energy and completion history | Seven-day review integrated; verification pending |
| Appointment durations and energy-aware focus selection | Code added |
| Automatic daily scheduling | Proposed timeline integrated into Today; automated and browser verification pending |
| Daily, weekly, monthly and annual goals | Horizon and target date fields integrated; milestone breakdown pending |
| Birthdays, recurring schedules and holidays | Daily/weekly tasks and appointments integrated; birthdays and holidays pending |
| Location and temperature preferences | Optional on-demand weather and planning notes integrated; provider/browser verification pending |
| Astrology-inspired advice | Specified; optional and non-predictive |
| Financial tracking | Planned; manual entry first |
| Private accounts and synchronization | Database and client module prepared; authentication, integration and isolation tests pending |
| Installable PWA | Manifest, offline shell and install controls integrated; device verification pending |

## Run locally

Clone the repository and serve the folder with `python3 -m http.server 8000` and open http://localhost:8000. No build step is required. Serve over HTTP rather than opening the HTML file directly, because the agenda uses JavaScript modules. Voice recognition depends on browser support and may use the browser provider's service.

## Privacy

The running dashboard currently stores data in browser localStorage. Data and JSON backups are not encrypted. Clearing browser data can remove access; keep secure backups. Export and restore backups from Settings → Data & backups. Restore validates and saves before replacing existing state. If saved data can't be read, the app opens in recovery mode, showing only Data & backups so you can export the damaged data before restoring. The website itself is not access-controlled. Private cloud accounts are not operational yet. Do not enter sensitive financial or personal information into an unverified deployment.

## Checks

Run `node --test tests/*.test.js` with Node.js 22. Tests cover backup validation, escaping, cloud-sync mocks and scheduling, including the new agenda adapter. New tests have not yet been executed.

## Browser and accessibility verification

A local Playwright configuration and synthetic browser scenarios cover first-run preferences, action capture and completion, accessibility and offline reload on desktop and mobile Chromium. No new GitHub Actions workflow is required. Review stable versions and advisories for `@playwright/test` and `@axe-core/playwright`, install as pinned development-only dependencies and commit the generated lockfile before running `npx playwright install chromium` and `npx playwright test`. Run `npm audit` after installation. Dependencies and browser binaries have not been installed in the current environment; tests are not verified. See [release and dependency review](docs/RELEASE_VERIFICATION.md) for IndexedDB migration, service-worker, licensing and cloud isolation gates. Backups larger than 10 MiB are rejected on import; keep older backups and verify restore before migrating storage.

## Roadmap

See [daily autoplan](docs/DAILY_AUTOPLANNER.md), [goal periods](docs/GOAL_PERIODS.md), [calendar](docs/PERSONAL_CALENDAR.md), [weather-aware planning](docs/CONTEXT_AWARE_PLANNING.md), [astrology](docs/ASTROLOGY_PERSONALIZATION.md), [categories](docs/CATEGORY_MANAGEMENT.md) and [private sync](docs/PRIVATE_SYNC.md).

## License

MIT. See [LICENSE](LICENSE).

## Design standard

See [DESIGN.md](DESIGN.md) for the project-specific visual contract and [portfolio UI/UX workflow](.agents/skills/portfolio-ui-ux/SKILL.md) for interface changes and review.
