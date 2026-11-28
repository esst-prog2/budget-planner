# SPEC: "Your bank sends you this"

GOAL:    a student who banks in tögrög sees one messy statement turn into a month in forints, and wants to run the app.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps, silent (works without sound: every beat is carried by text and motion).
TIME:    30 s x 30 fps = 900 frames. No music.

LOOK:    the promo page's passport world.
         ground: passport navy #1c2b4a, flat; paper #eef0ea for documents; ink #18202f; label green #4a6352.
         foil gold #c9a85a only for words on navy; stamp violet #5b3f8c (the rate stamp, Going out),
         stamp green #2f6b4f (Food), stamp red #b3322b only for the three circled "which is food?" rows.
         display: Archivo Black 72-96 px, tracking -1%; body: Inter 600, 30-40 px; numbers and code: JetBrains Mono 28-34 px.
         medium: printed paper documents on a navy cover; shadows 0 24px 48px rgba(4,10,24,.55), no grain, no vignette.
OBJECTS: the bank statement (a real spreadsheet: Огноо / Орлого / Зарлага / Гүйлгээний утга headers, grey grid lines, 30 rows from
         demo/sample-statement.xlsx); the app's real "Import a bank statement" panel (assets/import-status.png); the rate stamp
         (violet double-ruled box, rate 0.0937375, 28 Nov 2026, the rate the demo fetched); paper slips, one per transaction,
         carrying its forint amount; the app's real monthly report (assets/report.png).
MOTION:  arrivals expo.out 0.5-0.7 s; camera/scale moves power2.inOut 0.6 s; exits power3.in 0.3 s;
         stamp press: scale 1.25 -> 1 in 0.25 s power4.out with 0.08 s settle; slips 0.6 s flights, 0.19 s apart.
SHOTS:
  1   0-3.7 s    rows of the statement print in (0.04 s apart) on the right 68% of the frame, then the sheet scrolls to its end;
                 left on navy: "Your bank sends you this." (foil, 84 px). First frame already shows the sheet header and rows.
  2   3.7-9.0 s  caption becomes "30 rows, in tögrög, with shop codes." then "Which of it is food, in forints?";
                 three rows get a red ink ring drawn around them (13174303:POS…, the Cyrillic bank fee, EB -qpay…).
  3   9.0-17.8 s the sheet shrinks into the app's real import panel (cropped to the file input and "Read 30 transactions") (carry across); the rate stamp presses;
                 30 slips leave the panel and land in five columns: Food, Going out, Unknown, Other, Not spending
                 (money in and transfers). Each slip turns its tögrög into forints in flight. Totals count up.
                 Caption: "What the import does, slowed down."
  4   17.8-25 s  the columns fold away and the app's real monthly report rises in their place;
                 caption "The real report, month by month, in forints."; push-in (1.35x) on the Food row:
                 "37 767 Ft of food since August. From one Excel file."
  5   25-30 s    navy cover: the Budget Planner stamp presses, then `node server.js --demo` and the page address; hold 2.5 s.
                 Small line: "Sample statement: made up, in a real Mongolian bank's format."
BANNED:  a dark void with small floating elements; glow, particles, gradients, glass cards; three cards in a row;
         title over a dimmed screenshot; everything fading and sliding up; invented UI (the only app screens are the two captures);
         numbers that do not match the app's own report.
QA:      t=0.2 (sheet already visible), 3.9 (sheet scrolled), 7.5 (three rings), 9.5 (panel + stamp), 13 (slips in flight),
         17 (columns full, totals), 20 (report), 23.5 (Food push-in), 28.5 (end card).
