# REVIEW: "Your bank sends you this" (30 s, 1920x1080, 30 fps, silent)

## Creative calls
- Storyline 1 of three offered (statement in, month out). Not built: "The 20th" (before/after split screen) and "500 000 ₮ from home" (one transfer's journey).
- Silent on purpose: the course brief asks for a video that works without sound, so every beat is carried by on-screen text.
- Only real material: the 30 rows are demo/sample-statement.xlsx read by the app's own parser (statement.js); categories are the app's own; forint amounts use the rate the demo fetched (0.0937375, 28 Nov 2026); the import panel and the monthly report are captures of the real app (assets/). The flying slips are a visualisation of the import, labelled "What the import does, slowed down."; the report's card was widened for the capture so all four months show (in the app it scrolls sideways).
- Numbers cross-checked: the Food column total (37 767 Ft) equals the report's Food row (9120.66 + 15696.35 + 8656.66 + 4293.18).

## Measured
- `hyperframes check`: lint, runtime, layout, motion, contrast, craft all pass.
- Frames read from the rendered MP4 at 0.2, 3, 6.8, 11.5, 17.5, 20, 23.5, 28.5 s; the review sheets (beats, seams, phone width) read before render.
- The film was not heard (it has no sound).

## Warnings kept on purpose
- `film_silent`: silent by brief.
- `line_unread` on the slips' tögrög amounts: they turn into forints mid-flight; the tögrög was readable on the sheet just before.
- `line_unread` on one sheet row: the sheet is texture while it scrolls; the three rows that matter are circled and held.
- contrast warnings at 8.3 s on sheet rows clipped by the sheet's own window during its exit (not visible).

## Weakest shot and next step
The 9.0-9.6 s handoff: the cropped import panel arrives alone before the stamp and columns. With more time: build the columns as the panel lands, so the frame is never half empty.

## Render note
Rendering from this folder fails on this machine because the project path contains spaces (`renderSetupWorker.js lint` fails); rendering a copy in a path without spaces works.
