# VEX Programming Wiki — Design Tokens & Approved Snippets

## CSS Tokens (`src/styles/wiki.css`)

Always use these existing tokens instead of literal colors or radii:

| Token | Purpose |
|---|---|
| `--sl-font`, `--sl-font-mono` | Self-hosted `IBM Plex Sans` and `IBM Plex Mono` |
| `--sl-color-white`, `--sl-color-gray-1` .. `--sl-color-gray-7`, `--sl-color-black` | Ink and neutral gray scale |
| `--sl-color-bg`, `--sl-color-bg-nav`, `--sl-color-bg-sidebar`, `--sl-color-bg-inline-code` | Page, nav, sidebar, and inline-code backgrounds |
| `--sl-color-accent-low`, `--sl-color-accent`, `--sl-color-accent-high` | Blueprint blue accent ramp |
| `--sl-color-hairline-light`, `--sl-color-hairline`, `--sl-color-hairline-shade` | Hairline rules |
| `--wiki-surface`, `--wiki-surface-subtle` | Surface containers and subtle bands |
| `--wiki-border-rule`, `--wiki-border-control` | Hairline rule borders and `>= 3:1` control borders |
| `--wiki-on-accent` | Foreground text placed on `--sl-color-accent` |
| `--wiki-rust`, `--wiki-rust-bg` | Workshop rust highlight and soft callout surface |
| `--wiki-focus` | High-contrast `:focus-visible` outline (`2px solid`, `2px` offset) |
| `--wiki-radius` | `0.25rem` radius for controls/callouts (`0` for ruled rows) |
| `--wiki-dark-canvas` | Dark figure/canvas token |

## 4 Approved Layout Primitives (and Banned Patterns)

1. **Ruled index list:** `.wiki-path-list`, `.wiki-library-list`, `.wiki-bench-links`, `.wiki-path-nav`
2. **Specification box:** `.wiki-lesson-summary`, `[data-recommendation]`
3. **Decision flow:** `LessonFlow` step strip and branch list
4. **Built-in Starlight primitives:** Markdown tables, `<details>` callouts, `:::note` / `:::caution` asides, Expressive Code blocks, `<Tabs>` / `<TabItem>`

**Banned:** `gradient(`, drop shadows, raw `#hex` outside `:root`/`@media print`, symmetrical card grids, dark hero slabs, mono/dash-prefixed eyebrow labels above headings, emoji bullets, marketing slogans, `outline: none` / `outline: 0`.

## Ready-to-Copy Content Snippets

### Graded Practice Drills + `<details>` Checks

Note: Always use `<code>...</code>` (never backticks) inside `<summary>...</summary>`.

```markdown
### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Run one capped move on blocks. | Sensor sign and units match target direction. |
| Match | Add tolerance band and `1,500 ms` timeout. | Settles inside band or stops safely at timeout. |
| Challenge | Log `time_ms,target,actual,error,command` and explain overshoot. | Trace proves stop criteria without runaway oscillation. |

<details>
<summary>Check your work: <code>rotation(degrees)</code> vs <code>heading(degrees)</code></summary>

- Expected behavior: `rotation(degrees)` increases continuously across `360°`, preventing wrap sign flips.

</details>

<details>
<summary>Common mistake: <code>heading(degrees)</code> wrap jump</summary>

- **Symptom:** Turning left from `5°` jumps to `355°` and spins the long way.
- **Fix:** Measure relative turn error with `rotation(degrees)` or wrap delta to `[-180, 180]`.

</details>
```

### Curated Further Reading Table

```markdown
## Further reading

| Resource | Best for |
|---|---|
| [PID Tuning Lab](/lessons/pid-tuning-lab/) | Separating sign bugs from `kP`/`kD` tuning |
| [Control Theory & Math](/toolchains/control-theory-and-math/) | PID formulas, units, and settling logic |
```

### Starlight `<Tabs>` (requires `.mdx` extension)

```mdx
import { Tabs, TabItem } from '@astrojs/starlight/components';

<Tabs syncKey="vexcode-mode">
  <TabItem label="VEXcode C++">
    Content for VEXcode C++.
  </TabItem>
  <TabItem label="PROS 4">
    Content for PROS 4.
  </TabItem>
</Tabs>
```
