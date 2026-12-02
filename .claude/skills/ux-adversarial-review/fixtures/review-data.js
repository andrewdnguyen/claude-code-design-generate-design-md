/* FIXTURE DATA for testing review_viewer.html. Not a real review; every finding is invented.
   Real output from the skill is plain JSON assigned to window.UX_REVIEW_DATA (this file uses
   template literals for the story markdown only for readability). */
window.UX_REVIEW_DATA = {
  schemaVersion: "1.0",
  meta: {
    sessionId: "fixture-001",
    reporterIssue: "FIXTURE: the reporter says the filters are hard to use on a phone and the bulk reassign fails without saying why.",
    persona: "Campus maintenance administrator on a phone",
    goal: "Triage the overdue queue and reassign selected issues",
    device: "phone",
    viewport: { w: 390, h: 844 },
    startUrl: "https://dev.example.test/admin",
    designMd: "DESIGN.md",
    createdAt: "2026-11-25T10:00:00Z"
  },
  steps: [
    { n: 1, title: "Open the admin dashboard", intent: "See the maintenance metrics", url: "https://dev.example.test/admin", action: "Navigated to the start URL", screenshot: "step-01.svg", snapshotFile: "step-01.snapshot.txt", consoleErrors: [], notes: "" },
    { n: 2, title: "Filter the queue by building", intent: "Narrow the queue to one building", url: "https://dev.example.test/admin/queue", action: "Tapped Filters, chose a building", screenshot: "step-02.svg", snapshotFile: "step-02.snapshot.txt", consoleErrors: [], notes: "" },
    { n: 3, title: "Select several issues", intent: "Pick the issues to reassign", url: "https://dev.example.test/admin/queue", action: "Tapped the checkboxes on three rows", screenshot: "step-03.svg", snapshotFile: "step-03.snapshot.txt", consoleErrors: [], notes: "" },
    { n: 4, title: "Reassign the selected issues", intent: "Assign them to a technician", url: "https://dev.example.test/admin/queue", action: "Chose Assign from the bulk action menu", screenshot: "step-04.svg", snapshotFile: "step-04.snapshot.txt", consoleErrors: ["Failed to load resource: the server responded with a status of 403 (fixture)"], notes: "The assign request failed." }
  ],
  reviews: [
    { stepId: 1, reviewer: "heuristics", verdict: "issues", summary: "The metrics are visible but their scope and next action are unclear.", findings: [
      { id: "s01-h01", priority: "P1", title: "Metric tiles do not say which period they cover", issue: "The four tiles show numbers with no date range or building, so the user cannot tell what scope the metrics describe.", fix: "Show the active date range and building as a subtitle under the page heading and keep it visible when scrolling.", reference: "H1 Visibility of System Status", confidence: "visual", element: "Four metric tiles under the page title", region: { x: 0.05, y: 0.17, w: 0.9, h: 0.2 } },
      { id: "s01-h02", priority: "P2", title: "The path to the issue queue is an unlabeled arrow", issue: "The only route to the queue is a small arrow icon at the end of the first tile.", fix: "Add a text link or button labelled View issue queue below the tiles.", reference: "H6 Recognition Rather Than Recall", confidence: "visual", element: "Arrow icon at the right edge of the first tile", region: { x: 0.78, y: 0.19, w: 0.14, h: 0.06 } }
    ] },
    { stepId: 1, reviewer: "accessibility", verdict: "issues", summary: "Likely contrast and naming problems on the first screen.", findings: [
      { id: "s01-a01", priority: "P1", title: "Metric labels are small grey text on a light tile", issue: "The label text appears faint against the tile background. Likely below 4.5:1 for small text.", fix: "Raise label text to at least 4.5:1 against the tile and use at least 14px.", reference: "WCAG 1.4.3 AA", confidence: "needs-verification", element: "Labels above each metric number", region: { x: 0.07, y: 0.19, w: 0.4, h: 0.04 } },
      { id: "s01-a02", priority: "P1", title: "Icon-only menu button has no accessible name", issue: "The snapshot lists the top-right menu button with no name, so a screen reader announces only button.", fix: "Add a visible Menu label or an accessible name of Menu.", reference: "WCAG 4.1.2 A", confidence: "visual", element: "Menu button, top right (uid=1_4)", region: { x: 0.85, y: 0.02, w: 0.12, h: 0.05 } }
    ], verificationChecks: ["Keyboard: confirm the menu button can be reached and activated with Enter and Space.", "Semantics: confirm the metric tiles are exposed as a list or group with their labels."] },
    { stepId: 1, reviewer: "design", verdict: "issues", summary: "Mostly on-system with one radius deviation.", findings: [
      { id: "s01-d01", priority: "P2", title: "Metric tiles use a corner radius that looks larger than the design system's", issue: "The tiles appear to have a larger radius than the medium radius the DESIGN.md sets for cards.", fix: "Use the rounded.md token for the tile corners.", reference: "DESIGN.md rounded.md", confidence: "needs-verification", element: "All four metric tiles", region: { x: 0.05, y: 0.17, w: 0.9, h: 0.2 } }
    ], gaps: ["DESIGN.md does not define a metric tile component."] },

    { stepId: 2, reviewer: "heuristics", verdict: "significant", summary: "Filtering works only if the user finds a hidden Apply button.", findings: [
      { id: "s02-h01", priority: "P0", title: "Filters take effect only after an Apply button below the fold", issue: "Choosing a building changes nothing on screen. The Apply button sits below the fold, so the user thinks the filter failed.", fix: "Keep Apply in a sticky footer of the filter panel, or apply filters immediately and show the result count.", reference: "H1 Visibility of System Status", confidence: "visual", element: "Bottom of the filter panel", region: { x: 0.05, y: 0.86, w: 0.9, h: 0.09 } },
      { id: "s02-h02", priority: "P1", title: "No single control to clear all filters", issue: "Each filter has to be cleared separately.", fix: "Add a Clear all filters button next to the active filter summary.", reference: "H3 User Control and Freedom", confidence: "visual", element: "Filter panel header" }
    ] },
    { stepId: 2, reviewer: "accessibility", verdict: "issues", summary: "Form labelling is the main concern.", findings: [
      { id: "s02-a01", priority: "P1", title: "Filter inputs rely on placeholder text instead of labels", issue: "Building and Trade show their names only as placeholders, which disappear once a value is chosen.", fix: "Keep a visible label above each input.", reference: "WCAG 3.3.2 A", confidence: "visual", element: "Building and Trade inputs", region: { x: 0.05, y: 0.3, w: 0.9, h: 0.22 } }
    ] },
    { stepId: 2, reviewer: "design", verdict: "issues", summary: "The primary action uses the wrong button style.", findings: [
      { id: "s02-d01", priority: "P1", title: "Apply uses the secondary button style", issue: "Apply appears as an outlined button although it is the primary action of the panel.", fix: "Use the components.button-primary style for Apply.", reference: "DESIGN.md components.button-primary", confidence: "visual", element: "Apply button", region: { x: 0.05, y: 0.86, w: 0.9, h: 0.09 } }
    ] },

    { stepId: 3, reviewer: "heuristics", verdict: "issues", summary: "Selection feedback is weak.", findings: [
      { id: "s03-h01", priority: "P1", title: "Selected rows look almost the same as unselected rows", issue: "After tapping a checkbox the row changes only slightly, so it is hard to tell what is selected.", fix: "Show a clear selected state and a bar with the selected count and the bulk actions.", reference: "H1 Visibility of System Status", confidence: "visual", element: "Rows 2 to 4 of the queue", region: { x: 0.03, y: 0.28, w: 0.94, h: 0.4 } },
      { id: "s03-h02", priority: "P2", title: "No visible count of selected issues", issue: "Nothing tells the user how many issues are selected.", fix: "Show Selected: N in the bulk action bar.", reference: "H1 Visibility of System Status", confidence: "visual", element: "Top of the queue list" }
    ] },
    { stepId: 3, reviewer: "accessibility", verdict: "issues", summary: "Selection state depends on colour.", findings: [
      { id: "s03-a01", priority: "P1", title: "Row selection is shown only by a pale tint", issue: "The only cue for a selected row is a light background change, which fails for people who cannot distinguish it.", fix: "Add a checked checkbox state and a text label such as Selected in addition to the tint.", reference: "WCAG 1.4.1 A", confidence: "visual", element: "Selected rows", region: { x: 0.03, y: 0.28, w: 0.94, h: 0.4 } }
    ], verificationChecks: ["Name, role, value: confirm each row checkbox exposes the issue title as its accessible name."] },
    { stepId: 3, reviewer: "design", verdict: "solid", summary: "No deviations from the DESIGN.md were found on this step.", findings: [] },

    { stepId: 4, reviewer: "heuristics", verdict: "significant", summary: "The key action fails without help.", findings: [
      { id: "s04-h01", priority: "P0", title: "Bulk assign fails with no explanation", issue: "After Assign the user sees a short red banner with no reason and no next step, and the selection is lost.", fix: "Say what failed and why in plain language, keep the selection, and offer Try again.", reference: "H9 Help Users Recognize, Diagnose, and Recover from Errors", confidence: "visual", element: "Banner at the top of the queue", region: { x: 0.03, y: 0.09, w: 0.94, h: 0.07 } },
      { id: "s04-h02", priority: "P1", title: "No confirmation or undo after reassigning several issues", issue: "A successful reassign of several issues is irreversible from the screen.", fix: "Show a summary of what changed with an Undo action for a short time.", reference: "H5 Error Prevention", confidence: "needs-verification", element: "Bulk action bar" }
    ] },
    { stepId: 4, reviewer: "accessibility", verdict: "issues", summary: "The result is not communicated to assistive technology.", findings: [
      { id: "s04-a01", priority: "P1", title: "The result message may not be announced", issue: "The banner appears without moving focus. It likely needs a live region to be announced.", fix: "Expose the success and error messages as status or alert regions.", reference: "WCAG 4.1.3 AA", confidence: "needs-verification", element: "Banner at the top of the queue", region: { x: 0.03, y: 0.09, w: 0.94, h: 0.07 } },
      { id: "s04-a02", priority: "P2", title: "The error text shows only a code", issue: "The banner reads Error 403 and nothing else.", fix: "Replace the code with a plain sentence that says what to do next.", reference: "WCAG 3.3.3 AA", confidence: "visual", element: "Banner text", region: { x: 0.08, y: 0.1, w: 0.5, h: 0.04 } }
    ], verificationChecks: ["Live region: confirm the success and error messages are announced without moving focus."] },
    { stepId: 4, reviewer: "design", failed: true, verdict: "issues", summary: "Reviewer failed to return valid output after one retry. Re-run this step.", findings: [] }
  ],
  general: {
    summary: "The journey works for a mouse user on a large screen but breaks down on a phone: the queue never shows its own state, and failures are silent.",
    findings: [
      { id: "g-01", priority: "P0", title: "The queue never shows what state it is in", issue: "After filtering and selecting, nothing summarises the active filters or the number of selected issues, so the user cannot trust what a bulk action will affect.", fix: "Add a persistent summary bar showing the active filters, result count and selected count.", reference: "H1 Visibility of System Status", confidence: "visual", element: "Top of the queue, steps 2 to 4", stepIds: [2, 3, 4], mergedFrom: ["s02-h01", "s03-h02"] },
      { id: "g-02", priority: "P1", title: "Errors and results are neither plain nor announced", issue: "The failure on step 4 is shown as a code and is likely not announced to assistive technology.", fix: "Use one shared message pattern: plain sentence, next step, and a status role.", reference: "WCAG 3.3.3 AA", confidence: "needs-verification", element: "Result banner on step 4", stepIds: [4], mergedFrom: ["s04-h01", "s04-a01", "s04-a02"], reviewers: ["heuristics", "accessibility"] },
      { id: "g-03", priority: "P3", title: "Filtering and selecting could share one view", issue: "The user opens a separate panel to filter and then returns to the list to select, which adds steps on a phone.", fix: "Test showing the main filters inline above the list on small screens.", reference: "H7 Flexibility and Efficiency of Use", confidence: "visual", element: "Steps 2 and 3", stepIds: [2, 3], mergedFrom: [], reviewers: [] }
    ],
    adjustments: [
      { id: "s03-h02", duplicateOf: "g-01" },
      { id: "s04-a02", priority: "P2", duplicateOf: "g-02" }
    ],
    verificationChecks: ["Keyboard: confirm the menu button can be reached and activated with Enter and Space.", "Name, role, value: confirm each row checkbox exposes the issue title as its accessible name.", "Live region: confirm the success and error messages are announced without moving focus."]
  },
  stories: [
    { findingId: "s02-h01", title: "Make filter results visible without hunting for Apply", priority: "Critical",
      markdown: `# Make filter results visible without hunting for Apply
Priority: Critical

Story: As a campus maintenance administrator on a phone, I want to see my filters take effect clearly, so that I can narrow the queue without wondering whether it worked.

## Details
1. Where: Step 2 (Filter the queue by building), filter panel on the queue page. Observed on a phone viewport.
2. Evidence: UX heuristics review, H1 Visibility of System Status. The Apply button sits below the fold and nothing changes on screen after choosing a building.
3. Branding follows the DESIGN.md tokens; the layout must be mobile-first and responsive.
4. Open question: should filters apply immediately, or stay explicit with a sticky Apply?

## Acceptance criteria:

1. Given the filter panel is open on a phone, when I choose a building, then I can see the Apply action or the updated result count without scrolling.
2. Given I have applied a filter, when the queue updates, then the active filter and the number of results are shown above the list.
3. Given the filter fails to apply, when the request ends, then I see a plain message and the previous list is kept.
` },
    { findingId: "s04-h01", title: "Explain bulk assign failures and keep the selection", priority: "Critical",
      markdown: `# Explain bulk assign failures and keep the selection
Priority: Critical

Story: As a campus maintenance administrator on a phone, I want a failed reassign to tell me why and keep my selection, so that I can fix the problem and try again.

## Details
1. Where: Step 4 (Reassign the selected issues), result banner on the queue page.
2. Evidence: UX heuristics review, H9. The banner shows a code only and the selection is lost. The console shows a 403 response.
3. The message must meet WCAG 2.1 AA and use the DESIGN.md alert styles.
4. Related to g-02.

## Acceptance criteria:

1. Given I reassign several issues and the request fails, when the response arrives, then I see a plain sentence saying what failed and what to do next.
2. Given the request failed, when I view the queue, then the same issues are still selected.
3. Given a failure message is shown, when I choose Try again, then the same reassign is sent again.
` },
    { findingId: "g-01", title: "Show the queue's filter and selection state at all times", priority: "Critical",
      markdown: `# Show the queue's filter and selection state at all times
Priority: Critical

Story: As a campus maintenance administrator on a phone, I want a persistent summary of my filters and selection, so that I know exactly what a bulk action will affect.

## Details
1. Where: Steps 2 to 4, top of the queue list.
2. Evidence: general recommendation merged from the step 2 and step 3 findings (H1 Visibility of System Status).
3. Mobile-first: the summary must remain visible while scrolling and not hide queue rows.

## Acceptance criteria:

1. Given I have active filters, when I view the queue, then the filters and the result count are shown above the list.
2. Given I select issues, when the selection changes, then the selected count updates immediately.
3. Given I scroll the list, when the summary would leave the screen, then the selected count and bulk actions remain visible.
` },
    { findingId: "s01-a01", title: "Make metric labels readable on the dashboard tiles", priority: "High",
      markdown: `# Make metric labels readable on the dashboard tiles
Priority: High

Story: As a campus maintenance administrator on a phone, I want the metric labels to be easy to read, so that I know what each number means.

## Details
1. Where: Step 1 (Open the admin dashboard), labels above each metric number.
2. Evidence: accessibility review, WCAG 1.4.3 AA. The labels appear faint; the exact ratio needs measuring in the live build.
3. Confirm the issue against the live build before starting work.

## Acceptance criteria:

1. Given the dashboard loads, when I inspect any metric label, then its contrast against the tile is at least 4.5:1.
2. Given I view the dashboard on a phone, when I read the labels, then the text is at least 14px.
` }
  ]
};
