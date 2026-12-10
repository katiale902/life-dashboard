<div align="center">
  <img src="assets/life-logo.svg" alt="Life" width="160" />
  <h1>Life Dashboard</h1>
  <p>A local-first dashboard for daily actions, energy, and long-term goals.</p>
</div>

![Today view with the retro plum palette, energy selector, focus list, and progress overview](assets/dashboard-preview.webp)

*Dashboard shown with built-in sample data.*

The Today view brings energy, available focus time, and daily actions into one place. Use Brain dump to capture an idea and turn it into a task. The progress overview shows completion across all saved actions.

Today's focus picks up to three due actions that fit your time. Lower energy plans less of it: half your available minutes at energy 1–3, 80% at 4–6, and all of it at 7–10, and the focus line says when this scaling applies. Life areas only appear once they have a goal. Your name, location, life area names and colors, and backups live on the Settings page. Goal progress is self-rated; it is not calculated from linked actions yet.

## Product direction

Open Life each morning to a proposed schedule that connects your commitments, daily actions and long-term goals. Designed for personal use and a small circle of invited friends.

## Development status

| Feature | Status on this branch |
| --- | --- |
| Goals, projects, tasks, energy, backups | Existing functionality |
| Retro plum design, name greeting, responsive navigation | Code added |
| Settings page (profile, location, life areas, backups) | Code added |
| Editable category names and colors | Code added |
| Brain dump, browser voice capture, daily habits | Code added |
| Dated energy and completion history | Code added |
| Appointment durations and energy-aware focus selection | Code added |
| Automatic daily scheduling | Standalone engine and regression tests written; timeline integration pending |
| Daily, weekly, monthly and annual goals | Specified |
| Birthdays, recurring schedules and holidays | Specified |
| Location and temperature preferences | Code added; live weather pending |
| Astrology-inspired advice | Specified; optional and non-predictive |
| Financial tracking | Planned; manual entry first |
| Private accounts and synchronization | Database and client module prepared; authentication, integration and isolation tests pending |
| Installable PWA | Planned |

## Run locally

Clone the repository and serve the folder with `python3 -m http.server 8000` and open http://localhost:8000. No build step is required. Voice recognition depends on browser support and may use the browser provider's service.

## Privacy

The running dashboard currently stores data in browser localStorage. Data and JSON backups are not encrypted. Clearing browser data can remove access; keep secure backups. Export and restore backups from Settings → Data & backups. Restore validates and saves before replacing existing state. If saved data can't be read, the app opens in recovery mode, showing only Data & backups so you can export the damaged data before restoring. The website itself is not access-controlled. Private cloud accounts are not operational yet. Do not enter sensitive financial or personal information into an unverified deployment.

## Checks

Run `node --test tests/*.test.js` with Node.js 22. Tests cover backup validation, escaping, cloud-sync mocks and scheduling.

## Roadmap

See [daily autoplan](docs/DAILY_AUTOPLANNER.md), [goal periods](docs/GOAL_PERIODS.md), [calendar](docs/PERSONAL_CALENDAR.md), [weather-aware planning](docs/CONTEXT_AWARE_PLANNING.md), [astrology](docs/ASTROLOGY_PERSONALIZATION.md), [categories](docs/CATEGORY_MANAGEMENT.md) and [private sync](docs/PRIVATE_SYNC.md).

## License

MIT. See [LICENSE](LICENSE).
