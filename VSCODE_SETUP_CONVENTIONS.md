# VS Code Setup Conventions

Conventions used when editing the VS Code setup content in `wiki-pilot/site/src/content/docs/lessons/vex-toolchain-and-deploy.mdx` ("Set Up VEXcode and Deploy to the Brain"). Reuse them for any page that covers installing or using the VEX extension.

## Scope of the edit

- Added an `## Install the VEX extension for VS Code` section before `## Safety and setup`.
- Rewrote `## Prerequisites` as a plain list of what to install.
- Updated "Sources and version notes" to say the VS Code steps are untested.
- Left all headings required by the wiki (`## Completion check`, `## Robot-free option`) in place.

## Structure

- Use `##` for the section and numbered `###` subsections in install order:
  1. Install the tools
  2. Create or open a project
  3. Connect the Brain
  4. Build, download and run
- Use numbered lists for steps, one action per step.
- Finish with a symptom/first-check table (`Setup symptom | First check`), matching the existing "Observation | First check" table style.
- Never skip heading levels.

## Phrasing

- Address the reader directly with imperative verbs: "Install", "Select", "Wait", "Reload".
- Write for a person installing it themselves. Do not refer to the school, a school editor or a school-managed computer.
- Name the source plainly: "from the official website (code.visualstudio.com)".
- Bold UI labels the reader will click: **Extensions**, **Install**, **VEX**, **Build**, **Upload**, **Run**, **Stop**.
- Put keyboard shortcuts in backticks with both platforms: `Cmd+Shift+X` on macOS, `Ctrl+Shift+X` on Windows and Linux.
- Put file names, paths and search terms in backticks (`src/main.cpp`, `VEX Robotics`).
- Give the check that proves each stage worked: a clean build means the toolchain is installed, and `"Practice A"` on the Brain means setup works.
- Say what to do when something fails, and the order to try fixes: cable, then port, then power-cycle, then reinstall.
- Keep the 10-minute first-run estimate in Prerequisites.

## Prerequisites format

```md
- A computer with an internet connection (Windows, macOS or Linux).
- [Visual Studio Code](https://code.visualstudio.com/), installed from the official website.
- The **VEX** extension, installed from the Extensions view inside VS Code (steps below).
- A V5 Brain and a USB data cable.

Plan on about 10 extra minutes the first time for the extension and toolchain download.
```

## Honesty rules (from the wiki guardrails)

- Do not claim the steps were tested on a V5 Brain unless they were. The page says the steps come from general extension behavior and that menu names may differ.
- Tell the reader to match what they see on screen, because labels change between extension releases.
- Verify the publisher name (VEX Robotics) before clicking **Install**.
- Ask a mentor before updating firmware.
- Record the VS Code, extension and Brain firmware versions in notes.

## Technical rules

- Internal links end with `/`.
- No backticks inside `<summary>`; use `<code>`.
- No emojis, new visual patterns or raw hex colors.
- No external requests at runtime. The VS Code link is a normal documentation link only.
- Lesson files are protected. Edit them only when the user explicitly asks for content changes.
- After edits, run `cd /Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site && npm run verify`.

## Open items

- The steps are not tested against a real extension install or Brain.
- Other sections (Goal, Safety, firmware step, "approved practice slot") still mention the school or a mentor.
