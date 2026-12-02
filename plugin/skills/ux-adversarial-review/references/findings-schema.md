# Findings schema (schemaVersion 1.0)

The contract between the orchestrator (`SKILL.md`), the reviewer agents, the story agent and the viewer (`review_viewer.html`). Reviewer prompts embed a compact copy of the parts they need; if you change this file, change them too.

All reviewer and story agents return **JSON only** (a single fenced `json` block, no prose before or after). The orchestrator parses, validates (see end) and assembles `review.json`.

## Priority scale

| Value | Meaning | Maps from accessibility severity |
|---|---|---|
| `P0` | Blocks the user from completing the goal, or a clear WCAG A/AA failure on the critical path | Blocker |
| `P1` | Major confusion or extra effort, or a likely WCAG AA failure | High |
| `P2` | Friction or partial loss of information | Medium |
| `P3` | Polish or best-practice improvement | Low |

Rank findings by impact on the reporter's goal, not by how easy they are to spot.

## Journey

```json
{
  "meta": {
    "reporterIssue": "Free text of what the end user reported",
    "persona": "Who the end user is",
    "goal": "What they were trying to accomplish",
    "device": "desktop | tablet | phone",
    "viewport": { "w": 390, "h": 844 },
    "startUrl": "https://dev.example.test/",
    "designMd": "DESIGN.md | generated | null",
    "createdAt": "2026-11-25T10:00:00Z"
  },
  "steps": [
    {
      "n": 1,
      "title": "Open the admin dashboard",
      "intent": "What the user is trying to do at this point",
      "url": "https://dev.example.test/admin",
      "action": "Navigated to start URL",
      "screenshot": "step-01.jpg",
      "snapshotFile": "step-01.snapshot.txt",
      "consoleErrors": [],
      "notes": "Anything the walkthrough agent observed or asked the user"
    }
  ]
}
```

`screenshot` is a path relative to the session directory. The viewer inlines it as a data URL when building `review.html`.

## StepReview (what each reviewer returns)

```json
{
  "stepId": 3,
  "reviewer": "heuristics | accessibility | design",
  "verdict": "solid | issues | significant",
  "summary": "One line.",
  "findings": [ "Finding", "..." ],
  "verificationChecks": [ "string", "..." ],
  "gaps": [ "string", "..." ]
}
```

- `verdict`: `solid` = no meaningful issues, `issues` = several issues to address, `significant` = significant problems. The viewer renders this as a text label, never colour alone.
- `failed` (optional, added by the orchestrator, never by a reviewer): `true` when the reviewer could not produce valid output. Findings are then empty and `summary` says so.
- `findings`: at most 8, ranked highest priority first. Fewer is fine. Empty is fine when the step is genuinely sound.
- `verificationChecks`: accessibility reviewer only. Implementation checks that need code or interaction testing (keyboard, focus order, accessible names, live regions).
- `gaps`: design reviewer only. Things the DESIGN.md does not specify, so no verdict was possible. Never invent a rule to fill a gap.

## Finding

```json
{
  "priority": "P0 | P1 | P2 | P3",
  "title": "Short label, under 80 characters",
  "issue": "What is wrong, specific to this screenshot and this step",
  "fix": "Concrete change a designer or developer can act on",
  "reference": "H4 Consistency and Standards | WCAG 1.4.3 AA | DESIGN.md colors.primary",
  "confidence": "visual | needs-verification",
  "element": "Where it is, in words (and the snapshot uid if known, e.g. uid=1_12)",
  "region": { "x": 0.12, "y": 0.40, "w": 0.30, "h": 0.08 }
}
```

- `reference` is required. Heuristics: `H<n> <name>`. Accessibility: `WCAG <sc> <level>`. Design: `DESIGN.md <token path or section>`.
- `confidence`: `visual` only when the issue is directly visible in the screenshot or stated in the snapshot text. Use `needs-verification` for anything inferred (contrast ratios estimated from pixels, keyboard behaviour, semantics, exact px or hex values).
- `element` is required; `region` is optional. `region` is normalised to the screenshot (0 to 1, origin top-left) so it survives downscaling. Omit it rather than guess.
- Do not include `id`. The orchestrator assigns it.

### IDs (assigned by the orchestrator)

`s<NN>-<r><NN>` where `<r>` is `h`, `a` or `d`, e.g. `s03-a02`. Cross-step findings from synthesis use `g-<NN>`, e.g. `g-01`.

## Synthesis output

```json
{
  "summary": "Two or three sentences on the journey as a whole.",
  "findings": [
    {
      "priority": "P1",
      "title": "...",
      "issue": "...",
      "fix": "...",
      "reference": "...",
      "confidence": "visual | needs-verification",
      "element": "...",
      "stepIds": [2, 3, 5],
      "mergedFrom": ["s02-a01", "s03-a01"],
      "reviewers": ["accessibility"]
    }
  ],
  "adjustments": [
    { "id": "s03-h02", "priority": "P2", "duplicateOf": "g-01" }
  ],
  "verificationChecks": [ "string" ]
}
```

- General findings are cross-step patterns or journey-level problems (missing way back, inconsistent navigation, a flow that needs a step removed). They are not a rehash of per-step findings.
- `reviewers` (optional, values `heuristics`, `accessibility`, `design`) lists whose findings the general finding draws on. The viewer shows those reviewers' avatars on the card. An empty list means journey-wide (no single reviewer). If omitted, the viewer derives it from `mergedFrom`, then from the `reference` prefix.
- `adjustments` may change a per-step finding's `priority` or mark it `duplicateOf` a general finding. Synthesis never deletes or rewrites reviewer findings.

## Story

```json
{
  "findingId": "s03-a02",
  "title": "Story title",
  "priority": "Critical | High | Medium | Low",
  "markdown": "# Title\nPriority: High\n\nStory: As a ..."
}
```

Format and rules are in `story-template.md`. One story per finding. Priority maps `P0` Critical, `P1` High, `P2` Medium, `P3` Low.

## review.json (viewer input)

```json
{
  "schemaVersion": "1.0",
  "meta": { },
  "steps": [ ],
  "reviews": [ "StepReview", "..." ],
  "general": { "summary": "", "findings": [ ], "adjustments": [ ], "verificationChecks": [ ] },
  "stories": [ "Story", "..." ]
}
```

Delivery: the orchestrator writes this object to `review-data.js` as `window.UX_REVIEW_DATA = { ... };` next to a copy of `"${CLAUDE_PLUGIN_ROOT}"/starters/review_viewer.html` (saved as `review.html`) and the screenshots. A classic script loads under `file://` and `http://127.0.0.1` alike, so no server is required. In `review.json`, every finding (per-step and general) carries its assigned `id`, and `meta.sessionId` is optional (the viewer derives one from `startUrl`, `createdAt` and `goal` if absent; it keys saved decisions in `localStorage`). `step.screenshotData` (a `data:` URL) optionally overrides `step.screenshot`. The viewer treats all strings as text, never HTML.

The viewer stores the user's decisions separately (`localStorage` plus exported JSON) as:

```json
{ "sessionId": "...", "decisions": { "s03-a02": "agree", "s03-h01": "dismiss" } }
```

Absent id = undecided.

## Orchestrator validation (before building the viewer)

1. Each reviewer response parses as JSON and matches the shapes above; retry that reviewer once on failure, then record a `reviews` entry with `failed: true`, `verdict: "issues"`, no findings and a `summary` stating the reviewer failed. The viewer shows such a reviewer as "Failed", not as a clean or empty review.
2. Reject or repair: unknown enum values, missing `issue`, `fix`, `reference` or `element`, more than 8 findings (keep the highest priority).
3. Clamp `region` values into 0 to 1; drop `region` if `w` or `h` is 0.
4. Strip any markdown or HTML from `title` and `element` (the viewer renders them as text).
5. Assign ids. Every story's `findingId` must exist.
