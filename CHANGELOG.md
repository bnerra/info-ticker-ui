# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]
### Added
- NHL shared loading state with spinner, no-games message
### Changed
- NHL tighten live and upcoming team stacks, nudge live clock up
- NHL added spacing between leaders stats lines

## [1.6.0] - 2026-12-28
### Added
- power play indicator on the live game view
- power play details secondary module

## [1.5.0] - 2026-12-26
### Added
- Add label to secondary modules
- Add player headline stat
### Changed
- Set primary modules to change after secondary modules have been shown

## [1.4.0] - 2026-12-26
### Added
- Central Division standings secondary module

## [1.3.0] - 2026-12-25
### Added
- GoalOverlay to display when a team scores a goal with details
- Add flashy animation for stl goal
### Dependencies
- Added `canvas-confetti` (confetti burst in the goal overlay)
- Added `@types/canvas-confetti` (dev)

## [1.2.0] - 2026-12-25
### Added
- add paged scoring summary to NHL cache
### Fixed
- fixed period by period labels to correctly show OT and SO
### Changed
- sizing, 7-second rotation

## [1.1.0] - 2026-12-03

### Added
- Tabs in header bar to switch views between MLB and NHL
- Separate View files for MLB and NHL
- NHL PeriodByPeriod.tsx secondary component to show goals per team for each period
- TeamBadge.tsx as a display component for each NHL team badge
- NHLConcludedGame.tsx, NHLCurrentGame.tsx and NHLUpcomingGameCard.tsx
- nhlFormat.ts as a utility file for formatting NHL data

## [1.0.0] - 2026-10-03

First versioned release. Captures the dashboard as it was running in production
before NFL support was added.

### Added
- Real-time dashboard driven by Server-Sent Events from the Info Ticker API,
  via the `useLiveGames` hook.
- Top status bar with weather, clock, and API connection status.
- MLB primary module that rotates between live, concluded, and upcoming game views
  based on game state.
- Upcoming game preview with game time shown in local time.
- Game status display, including postponed game details.
- Current pitcher display during live games.
- Pagination across multiple games.
- Secondary modules: batting leaders, pitching leaders, NL division standings,
  inning-by-inning line score, player stats, and scoring summary.
- Configurable rotation intervals for secondary modules.
- Fixed-resolution kiosk layout optimized for 1024×600 that scales as a single
  unit to stay viewable on other screens.
- Cloudflare Pages production deployment configuration.

### Fixed
- Error handling when pitcher data is missing.
- Error handling while games are loading.
- Rendering when expected game data is missing.
- Automatic app refresh when the SSE connection goes stale.

[Unreleased]: https://github.com/bnerra/info-ticker-ui/compare/v1.0.0...HEAD
[1.1.0]: https://github.com/bnerra/info-ticker-ui/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/bnerra/info-ticker-ui/releases/tag/v1.0.0