# VEX Programming Wiki

A student-facing, local-only wiki for learning VEX V5 programming, built with Astro Starlight.

The wiki, its lessons, planning documents and local preview commands live in [`wiki-pilot/`](wiki-pilot/README.md). Start there to read or run the site.

## How to contribute

- **Branch:** clone the repo and work on a local branch, not `main`. Give each change a brief rationale and link the lesson ID.
- **Install:** from `wiki-pilot/site/`, use Node.js 22.23.4 or newer and run `npm ci --no-audit --no-fund`.
- **New pages:** run `npm run scaffold` (for example `npm run scaffold -- lesson ...`). It creates lesson, troubleshooting, reference or workflow pages and prints any coupled files to update. Start lessons from the [lesson template](wiki-pilot/planning/lesson-template.md).
- **Check:** run `npm run lint:docs` for a quick docs check and `npm run verify` after edits. Use `npm run verify:browser` for UI, CSS or new lessons. `npm run check` builds the site and runs the site checks, and `npm run build` only builds it.
- **Record evidence:** note the VEX platform, language, SDK and library versions, robot configuration, safety steps, and what you tested offline or on the robot. Say which checks are still pending.
- **Review:** ask a second student lead or mentor to review the diff, follow the lesson from its prerequisites and check the links. Record approval before treating the change as supported. See [reviewed contributions](wiki-pilot/planning/pilot-and-contribution-plan.md#reviewed-contributions) for the full flow, including rollback.
- **Rules:** read [`AGENTS.md`](AGENTS.md) first. Lessons under `wiki-pilot/site/src/content/docs/lessons/`, the quiz files and `VEX_Programming_Wiki_Prompt.md` are protected, so change them only when that is the explicit goal. The site stays local-only, with no external fonts, analytics or remote calls.
