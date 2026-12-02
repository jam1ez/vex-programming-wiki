---
title: Git & GitHub for VEX Teams
description: Daily branch workflow, VEX .gitignore rules, pull-request reviews, competition tags, and instant pit rollback.
---

Git prevents lost autonomous code, broken merges on competition morning, and "it worked yesterday" mysteries.

## Daily team workflow

1. **Pull latest `main` before practice:** `git pull origin main`
2. **Create a feature branch per task:** `git switch -c auton/red-2ring` (never edit `main` directly during experiments).
3. **Inspect changes before flashing Slot 1:** run `git status --short` and `git diff`.
4. **Commit small, working steps with clear messages:** `git commit -m "Tune angular kD to 12 on 450rpm chassis"`
5. **Tag competition-ready builds:** `git tag -a comp-nov26-v1 -m "8/10 Red & Blue verified"`

## Essential `.gitignore` for VEX projects

Keep compiled binaries out of Git history so merges stay clean:

```text title="PROS 4 / VEXcode .gitignore"
bin/
build/
*.bin
*.elf
*.o
*.d
.vscode/ipch/
```

## Safe pit rollback when a change breaks

- **Undo uncommitted local edits:** `git restore src/autons.cpp`
- **Revert a bad merged commit cleanly (keeps history):** `git revert <commit-sha>`
- **Flash the last tagged competition build immediately in the pits:**

```sh title="Emergency pit restore"
git switch --detach comp-nov26-v1
pros make && pros upload --slot 1
```

Always run a 10-second stand check after restoring a build to verify motor directions and Brain slot before queuing for a match. See [Coding Standards & Review Guide](/toolchains/coding-standards-and-style/).
