# Phase 1 audit and assumptions

The read-only inventory covered the workspace root, hidden entries, and the full `wiki-pilot/` tree. The root brief is the source of requirements. Its baseline SHA-256 is `b4a53fcdaf78ef61af26eaa4c47e590d5ebc4cb87116c796b3fe204d667c6a6d`.

| Existing file | Phase 1 decision |
|---|---|
| `VEX_Programming_Wiki_Prompt.md` | Keep the original brief separate and use it as the requirements reference. |
| `wiki-pilot/README.md` | Reuse its local-only and anonymous-pilot decisions. Treat its site files and preview commands as plans. The referenced `wiki-pilot/site/` directory is absent. |
| `planning/curriculum-map.md` | Expand the four entry paths and six shared stages with practice and evidence. Keep the provisional VEXcode starter. |
| `planning/placement-quiz.md` | Keep the four branches and practical scenarios. Specify independent skill scoring, ordered lesson selection, per-lesson skips, and worked examples. |
| `planning/site-map.md` | Carry the draft navigation and existing sample-lesson slugs forward to Phase 2. |
| `planning/lesson-template.md` | Carry the draft template forward to Phase 2. |

The inventory contained six files and no Git metadata, team robot project, port map, build manifest, dependency pins, or installed-tool inventory. The draft's VEXcode recommendation describes a proposed teaching workflow. School-wide toolchain, team-specific stacks, and exact installed versions remain unverified. For the pilot plan, assume an available VEX V5 training robot, VEXcode V5 Blocks for the first program, and the VEXcode V5 C++ Competition Template for the shared starter. Confirm the current team's known-good project, framework and version, motor and sensor configuration, and competition test setup before adopting a school default.

No platform comparison or price figures were present. The only pricing reference was the README's note that it used no pricing claims. Phase 1 makes no price claims.

The supplied VEX Library Blocks Competition Template URL returned a missing-page message. Use the working official VEXcode tutorial for future lesson authoring. The original URL stays in the source brief. [VEXcode Competition Template tutorial](https://api.vex.com/v5/home/vexcode_tutorials/competition.html)

Phase 1 establishes the curriculum and browser quiz specification. Site authoring, quiz implementation, and local site preview belong to later phases. No robot or rendered-site checks were performed.
