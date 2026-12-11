# VEX Programming Wiki: Phase 3 continuation prompt

Continue the approved Phase 3 work in this repository on `codex/beginner-progression`. Read the user request and AGENTS.md first. The user explicitly authorized lesson and quiz changes, removal of completion checks and robot-free sections, and localStorage-based gating. Keep Markdown-first, preserve safety information, use the existing visual and accessibility contracts, and make small commits. Do not change every time estimate; adjust only implausible ones encountered.

Already committed: `3f03a93` expands setup guidance; `272a375` introduces drag/connect and removes the first lesson's code comparison and text stack. `npm run verify` passed after each. The first lesson still contains checkpoint and robot-free content and uses text representations in practice instructions; it is not finished. The setup page has two TODOs for publisher and first-build verification.

Remaining:
1. Finish beginner Blocks lessons: remove all text code/pseudocode from the pure Blocks path, add fundamentals, and use visible descriptions of needed real screenshots/block images. Do not invent UI details. Review the first lesson's settings against official VEX documentation.
2. Implement agreed gating: quiz assigns a route and starting lesson; save to localStorage; allow readable locked previews, but only allow marking the active lesson complete and unlocking the next. Preserve or migrate existing progress codes, handle disabled storage/JavaScript, and make the state accessible. Clearly distinguish completion button from assessment. Inspect shared and overlapping routes carefully.
3. Make one canonical track sequence for sidebar, next links, and gating; fix elective next links and path transitions. Label required material and optional references/electives.
4. Remove completion-check and robot-free sections across lessons, update components, quiz, validator, scaffold, home, curriculum and contributor docs. Preserve meaningful next links and safety guidance. Avoid editing the root brief.
5. Verify official installation details including extension publisher; verify C++ as far as possible, label unverified steps. Mark any truly incomplete sections coming soon.
6. Run `npm run check`, `npm run verify:browser`, dev server, browser quiz/unlock tests, and click through every track. Verify GitHub Pages base path. Document actual outcomes, not assumed ones. Produce a complete screenshot capture checklist.

Work well suited to a strong coding model: design and test state migration and gating across overlapping routes, navigate static-site limitations, and audit the 49 lessons and coupled validators without dropping useful navigation. Test no-storage, retake, direct links, reload, old progress and subpath deployment. Avoid claiming a robot test or that read-only preview is secure.

Known screenshot requests so far: labeled VEXcode V5 Blocks window; dragging a block; connected blocks; each motor-stack step and the finished stack. Further screenshots must be inventoried as lessons are rewritten.
