<div align="center">
  <img src="assets/life-logo.svg" alt="Life" width="160" />
  <h1>Life Dashboard</h1>
  <p><strong>Less deciding. More living.</strong></p>
  <p>Personal planning · Pastel color coding · Local-first</p>
</div>

![Illustrative future dashboard concept](assets/dashboard-preview.svg)

*Visual MVP concept with sample data, not a verified screenshot. The automatic timeline, connected goal periods and astrology reflections are planned.*

## Product direction

Open Life each morning to a proposed schedule that connects your commitments, daily actions and long-term goals. Designed for personal use and a small circle of invited friends.

## Development status

| Feature | Status on this branch |
| --- | --- |
| Goals, projects, tasks, energy, backups | Existing functionality |
| Lilac and pink design, retro logo, name greeting | Code added |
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

New code is not yet browser-verified. No release or deployment is claimed.

## Run locally

Clone the repository, switch to `feat/life-dashboard-v2`, then serve the folder with `python3 -m http.server 8000` and open http://localhost:8000. No build step is required. Voice recognition depends on browser support and may use the browser provider's service.

## Privacy

The running dashboard currently stores data in browser localStorage. Data and JSON backups are not encrypted. Clearing browser data can remove access; keep secure backups. Restore validates and saves before replacing existing state; corrupt data enters recovery mode. The website itself is not access-controlled. Private cloud accounts are not operational yet. Do not enter sensitive financial or personal information into an unverified deployment.

## Checks

Run `node --test tests/*.test.js` with Node.js 22. Tests cover backup validation, escaping, cloud-sync mocks and scheduling. Test execution and browser verification remain pending for this branch.

## Roadmap

See [daily autoplan](docs/DAILY_AUTOPLANNER.md), [goal periods](docs/GOAL_PERIODS.md), [calendar](docs/PERSONAL_CALENDAR.md), [weather-aware planning](docs/CONTEXT_AWARE_PLANNING.md), [astrology](docs/ASTROLOGY_PERSONALIZATION.md), [categories](docs/CATEGORY_MANAGEMENT.md) and [private sync](docs/PRIVATE_SYNC.md).

## License

MIT. See [LICENSE](LICENSE).
