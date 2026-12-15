# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.7.6](https://github.com/StephanMeijer/health-mcp/compare/v0.7.5...v0.7.6) - 2026-12-15

### Added

- *(web)* show a workout as the training report does: heart rate with exercise blocks, every set, zones and regions

### Fixed

- *(web)* say a domain is not shared instead of calling it read-only
- *(log)* replace the invite code in logged request paths
- *(deps)* update lettre, serde_json and url past their advisories
- *(tools)* a reading_delete by date range locks only the chunks in that range

### Other

- *(deps)* bump the web group across 1 directory with 18 updates
- *(deps)* bump rust from 1.99.1-slim-bookworm to 1.100.1-slim-bookworm
- *(deps)* bump sqlx from 0.9.0 to 0.9.1
- *(deps)* bump rmcp from 3.9.0 to 3.11.0
- *(deps)* bump docker/login-action from 4.7.0 to 4.8.0
- *(deps)* bump rust-toolchain from 1.99.1 to 1.100.1
- *(deps)* bump jsonwebtoken from 11.1.0 to 12.0.0
- *(deps)* bump actions/setup-node from 7.1.0 to 7.2.0
- *(web)* type sleep_list as SleepList and drop the bare-array fallback
- *(web)* delete the unused coming-soon component, lib index and #lib subpath
- *(gym)* check MUSCLE_GROUPS against the exercise_muscle_groups_check constraint
- *(spec)* name the invite and web login routes that share the request slots
- *(deps)* bump zstd from 0.14.3 to 0.14.5
- *(deps)* bump uuid from 1.29.0 to 1.29.3
- *(deps)* bump EmbarkStudios/cargo-deny-action from 2.1.1 to 2.1.5

## [0.7.5](https://github.com/StephanMeijer/health-mcp/compare/v0.7.4...v0.7.5) - 2026-11-11

### Fixed

- *(web)* prefix the invite login cookie with __Host-
- *(db)* readiness recovers on the first probe after a database restart

### Other

- *(vitals)* define the measurement kinds in one macro table
- *(mcp)* refuse a wrong Host on /mcp
- *(web)* link personal records with typed workout routes
- *(readme)* back up before an upgrade and restore to roll back
- *(readme)* explain how to notice failing phone uploads within hours

## [0.7.4](https://github.com/StephanMeijer/health-mcp/compare/v0.7.3...v0.7.4) - 2026-11-11

### Added

- *(web)* comment on workouts, sets and exercises in threads
- *(web)* zoom into a day of heart rate, ECG and movement on insights
- *(comments)* can_resolve on threads and comment_list by workout_id
- *(web)* see weekly volume, HRV, a training calendar and a body map on insights
- *(gym)* workout_get and body notes per workout for the workout page
- *(web)* log, browse and fix workouts and sets in the browser
- *(web)* chart strength progress and personal records on insights

### Fixed

- *(web)* explain a share without gym data on the volume tab and keep empty weeks in the HRV chart
- *(web)* say when a heart rate window is cut short and keep raw windows under the row cap
- *(web)* exact distances, whole-number fields, refusals and start-minute sets on the workout page
- *(web)* group progress lines by the server's case-insensitive setup key

### Other

- Merge pull request #141 from StephanMeijer/feat/web-volume
- Merge pull request #139 from StephanMeijer/feat/web-charts
- *(comments)* comment_list by workout_id never shows another user's threads

## [0.7.3](https://github.com/StephanMeijer/health-mcp/compare/v0.7.2...v0.7.3) - 2026-11-10

### Added

- *(web)* invite people to your logbook and manage who you share with
- *(web)* edit training settings and body notes in the browser
- *(web)* manage gyms and exercises, and find alternatives, in the web app
- *(web)* see your vitals and sleep, and log, edit or delete your own readings and nights
- *(web)* forms kit, result types and query helpers for the web screens
- *(web)* typed tool client, data layer and app shell
- *(web)* browser login with a server-side session for the web app

### Fixed

- *(web)* send the anti-framing headers on the session routes too

### Other

- *(deps)* bump tailwind-variants from 3.3.1 to 4.0.1 in /web
- *(deps)* bump vitest from 4.1.12 to 5.1.0 in /web
- *(deps)* bump base64 from 0.22.1 to 0.23.1
- *(deps)* bump sha2 from 0.10.9 to 0.11.1
- *(web)* share test cleanup, jest-dom types and a QueryClient wrapper, and fix tabs selectors

## [0.7.2](https://github.com/StephanMeijer/health-mcp/compare/v0.7.1...v0.7.2) - 2026-11-10

### Added

- *(web)* scaffold the Svelte 5 web app and serve it at /app

### Other

- Merge pull request #112 from StephanMeijer/feat/web-scaffold

## [0.7.1](https://github.com/StephanMeijer/health-mcp/compare/v0.7.0...v0.7.1) - 2026-11-10

### Added

- *(gym)* comment threads on workouts, exercises and sets, for the owner and shared users

### Fixed

- *(api)* answer ingest and device data the database refuses for good with 400, transient failures with 503

## [0.7.0](https://github.com/StephanMeijer/health-mcp/compare/v0.6.1...v0.7.0) - 2026-11-10

### Added

- *(share)* [**breaking**] share gym and vitals data with other users, read-only or read-write per domain

### Fixed

- *(api)* replace a stored night when the app re-sends it with changes
- *(tools)* report server-side database faults in typed tools as internal errors, and log them
- *(tools)* cap sleep_list at 1000 sessions and 1000 stage segments, and say when it was cut
- *(api)* count sleep stages towards the per-batch row cap on ingest
- *(docker)* run as numeric user 65532 so runAsNonRoot can verify it

### Other

- pin one Rust version for CI, local builds and the image, with Dependabot updates
- *(db)* classify database errors in one place

## [0.6.1](https://github.com/StephanMeijer/health-mcp/compare/v0.6.0...v0.6.1) - 2026-11-10

### Fixed

- *(mcp)* serve the gym tools again; tool_handler used the vitals router only

## [0.6.0](https://github.com/StephanMeijer/health-mcp/compare/v0.5.1...v0.6.0) - 2026-11-10

### Added

- [**breaking**] merge gym-mcp into vitals-mcp as health-mcp: the gym logbook tools, schema `gym` and per-user gym views for `sql_query`. New crate, image (`ghcr.io/stephanmeijer/health-mcp`) and host; see the README for moving the gym data

### Other

- document the merged health-mcp
- merge gym-mcp history

## [0.5.1](https://github.com/StephanMeijer/vitals-mcp/compare/v0.5.0...v0.5.1) - 2026-11-09

### Other

- run on GitHub-hosted runners (free for public repos) ([#83](https://github.com/StephanMeijer/vitals-mcp/pull/83))
- verify the actions lockfile on the 9xx runners ([#81](https://github.com/StephanMeijer/vitals-mcp/pull/81))

## [0.5.0](https://github.com/StephanMeijer/vitals-mcp/compare/v0.4.3...v0.5.0) - 2026-11-06

Migration 0008 drops the `body` table (after copying it into `measurement`) and the `blood_pressure` table (not copied). Back up before upgrading to this version.

### Added

- *(tools)* [**breaking**] store body measurements one value per row
- *(api)* cap ecg and acc samples per ingest batch
- *(api)* reject ingest frames outside a plausible time window
- *(tools)* cap sql_query output at 1 MiB ([#75](https://github.com/StephanMeijer/vitals-mcp/pull/75))
- *(tools)* [**breaking**] return json objects from the write tools
- *(api)* log every request with method, path, status and latency
- *(api)* add a readiness endpoint that checks the database
- *(api)* bound concurrent requests and time out slow ones
- *(db)* set explicit pool sizes and a connection acquire timeout

### Fixed

- *(tools)* split summary sleep stages over the same 30 days as its nights ([#57](https://github.com/StephanMeijer/vitals-mcp/pull/57))
- *(tools)* take source as an enum, reject unknown values ([#56](https://github.com/StephanMeijer/vitals-mcp/pull/56))

### Other

- run clippy and fmt on the 9xx self-hosted runners
- *(tools)* type the retry and internal tool errors
- *(spec)* record that real Authelia tokens work for both clients ([#70](https://github.com/StephanMeijer/vitals-mcp/pull/70))
- *(tools)* cover reading_update and reading_delete argument errors ([#59](https://github.com/StephanMeijer/vitals-mcp/pull/59))
- *(main)* cover the public url to resource and host derivation ([#58](https://github.com/StephanMeijer/vitals-mcp/pull/58))

## [0.4.3](https://github.com/StephanMeijer/vitals-mcp/compare/v0.4.2...v0.4.3) - 2026-11-06

### Fixed

- *(api)* treat database restarts and overload as retryable ([#48](https://github.com/StephanMeijer/vitals-mcp/pull/48))

### Other

- pin timescaledb to 2.31.0-pg17 ([#51](https://github.com/StephanMeijer/vitals-mcp/pull/51))
- run the advisory audit weekly and update cargo deps with dependabot ([#50](https://github.com/StephanMeijer/vitals-mcp/pull/50))
- *(api)* every listed tool is callable over /api ([#49](https://github.com/StephanMeijer/vitals-mcp/pull/49))
- *(deps)* update rmcp to 3.9 and lockfile patches ([#54](https://github.com/StephanMeijer/vitals-mcp/pull/54))
- *(db)* drop the unused signed user settings from app transactions
- *(auth)* note that the verifier and middleware also guard /api

## [0.4.2](https://github.com/StephanMeijer/vitals-mcp/compare/v0.4.1...v0.4.2) - 2026-11-06

### Added

- *(api)* expose every mcp tool to the app over /api

## [0.4.1](https://github.com/StephanMeijer/vitals-mcp/compare/v0.4.0...v0.4.1) - 2026-11-06

### Other

- *(db)* drop row-level security and compress every hypertable

## [0.4.0](https://github.com/StephanMeijer/vitals-mcp/compare/v0.3.1...v0.4.0) - 2026-11-06

### Added

- *(db)* [**breaking**] move stored ecg and acc frames into per-sample rows
- *(db)* [**breaking**] store ecg and acc as one row per sample

## [0.3.1](https://github.com/StephanMeijer/vitals-mcp/compare/v0.3.0...v0.3.1) - 2026-11-06

### Added

- *(api)* accept delta-encoded ecg and acc arrays on ingest

## [0.3.0](https://github.com/StephanMeijer/vitals-mcp/compare/v0.2.0...v0.3.0) - 2026-11-05

### Added

- *(api)* [**breaking**] ingest Polar Loop skin temperature, sleep and Nightly Recharge

## [0.2.0](https://github.com/StephanMeijer/vitals-mcp/compare/v0.1.4...v0.2.0) - 2026-11-05

### Added

- *(api)* [**breaking**] register devices per user and tag measurements with their numeric id

### Fixed

- *(db)* release reader-pool session state after sql_query

## [0.1.4](https://github.com/StephanMeijer/vitals-mcp/compare/v0.1.3...v0.1.4) - 2026-11-05

### Fixed

- *(tools)* accept sql_query results with a column named t

## [0.1.3](https://github.com/StephanMeijer/vitals-mcp/compare/v0.1.2...v0.1.3) - 2026-11-05

### Fixed

- *(auth)* advertise openid and offline_access in resource metadata
- *(auth)* use the discovered issuer and require an origin public url
- *(tools)* cap reading_aggregate at 1000 buckets and time out app queries

## [0.1.2](https://github.com/StephanMeijer/vitals-mcp/compare/v0.1.1...v0.1.2) - 2026-11-04

### Fixed

- *(tools)* reject unknown keys in tool parameters
- *(auth)* finish a jwks refresh when its caller is cancelled
- *(auth)* accept the bearer scheme case-insensitively

## [0.1.1](https://github.com/StephanMeijer/vitals-mcp/compare/v0.1.0...v0.1.1) - 2026-11-04

### Added

- *(api)* add device ingest api with compressed raw strap storage

### Fixed

- *(auth)* bound jwks refresh and keep valid tokens off its lock
- *(tools)* reject unknown reading fields
- shut down gracefully on sigterm

### Other

- *(auth)* cover bearer middleware and metadata
- *(spec)* note sleep_stage chunk-creation deadlock
- cover sleep_update and sleep_delete
- *(dev)* bind dev database to localhost
