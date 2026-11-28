# budget-planner
## What is this project?
Helps to manage student's budget and expenses
They can insert the incomes and the app shows must pay expenses(rent, phone, transport) first, then the user plans the additional expenses (food, clothes, gym, subscriptions, going out, other, unknown). Importantly, whenever the actual expense exceeds the plan, the app shows a warning inside the app.

## Who is it for?
Whoever wants to track their expenses, but mostly aiming for the international students across world.

## What problem does it solve?
Sometimes I forgot important events that I need to expense little bit lot. If I can adjust it in my budget planner already, I won't have any problem.

## Questions I needed to answer

Answered so far (details in PLANNING_LOG.md):

Should the budget reset automatically every month? Yes, and the leftover is carried over to the next month.
Should users be able to create their own expense categories? Not this term; seven fixed categories (the seventh, Unknown, holds imported purchases whose shop is not recognised).
What is the simplest way to display spending so that it is easy to understand? Plan vs. actual with a progress bar per category.
Should the application support multiple currencies? Partly: the budget is in HUF, and expenses in MNT, EUR or USD are converted with today's rates, fetched online (the user can type their own). Each month keeps its own rates.
Should users be able to set savings goals? Not this term.

## The Size
First version does:
Enter each income of the month in its own currency (HUF, MNT, EUR or USD), e.g. a scholarship or salary in forints and family aid in tögrög; each is converted to HUF at the month's rate and added up
Enter fixed must-pay expenses: rent, phone, transport
Show what's left after must-pays
Plan amounts for a fixed set of flexible categories (food, clothes, gym, subscriptions, going out, other, unknown)
Record actual expenses against a category
Show a warning when a category's actual spending passes its plan
Start a fresh month (automatically)
Import a bank deposit statement (.xlsx); each purchase is saved in the history of its month, and this month's purchases and fees are added to the actual spending
Keep a history of every expense (typed or imported) with date and time; a wrong entry can be deleted
Keep every finished month and show one monthly report: actual / plan per category, income and must-pays
Convert expenses in MNT, EUR or USD into HUF with today's exchange rates, fetched when the app opens (open.er-api.com, free, no key; only the code HUF is sent) or typed by the user; the bank statement's MNT amounts are converted too. A finished month keeps the rates it ended with; offline, the last rates saved are used

Explicitly not this term:

Must-pays and plans in other currencies; counting money in from an imported statement as income (it is listed apart, so nothing is counted twice); historical rates for past months (a month first seen in an imported statement gets the rates of the day it is imported)
Savings goals
Custom categories
Push notifications (a warning shown inside the app is enough for December; phone notifications are a whole project of their own)
Planning for future one-off events (your original problem; see the note at the end)

## How we would know it works
Use the format given X, the program does Y, with real numbers:

Given income 1,200 and must-pays of rent 650, phone 20, and transport 49, the app shows 481 left to plan.
Given a food plan of 200 and recorded food spending of 190, adding an expense of 25 shows "Food: 15 over plan."
An edge case. Pick one and decide the answer:
End of month: on October 1, The app resets automatically, and the money left from September is carried over and added to October's income.
No category: the user puts it in "Other" (custom categories are not built this term).
Income entered twice: 1,200 entered twice on the same day. The app ask if it is correct or not? (backlog, not built yet)

## Demo
I start the app with `node server.js --demo` and open http://127.0.0.1:8766: the demo always starts from an empty budget, saved in its own `demo/demo-budget.csv`, so my real `budget-data.csv` is not touched. I add my October income, a 300,000 HUF scholarship, and type my rent, phone and transport, 130,000 together, and the screen shows 170000 left to plan. I plan food at 80,000, record a 90,000 grocery shop, and a red warning appears: "Food: 10000 over plan". Under "Exchange rates" today's MNT rate is already filled in, and I import the sample statement, `demo/sample-statement.xlsx`: the app reads 30 transactions, and the Monthly report fills with one column per month from August, tögrög converted to forints and sorted into Food, Going out and Unknown. In History, among the imported purchases, I find the 90,000 shop I typed by hand, delete it, and the Food warning disappears and the report updates at once. The sample statement is made up, in my bank's real format with tögrög amounts from August to November (`node demo/make-sample-statement.js` writes it), so anyone can repeat the demo from a clone; with my real statement only the file name and the number of transactions (215) differ.

## Run it
Start the server with `node server.js` (Node.js 18 or newer, no dependencies, no build step) and open http://127.0.0.1:8765. Opening `index.html` directly no longer saves anything. For the demo, `node server.js --demo` (see Demo above).

All data — every month's income, must-pays, plans, expenses, imported purchases and the exchange rates — is saved in `budget-data.csv` next to the app, one value per row, so it opens in Excel. Every change is written at once. The file stays on your computer: it is not in this repository (`.gitignore`), so a fresh clone starts with an empty budget. To try the app with made-up numbers instead, copy `budget-data.sample.csv` (October and November 2026, a scholarship, family money in tögrög and euros, a part-time job) to `budget-data.csv` before starting the server. The first time the app runs without the file, the budget saved earlier in the browser's localStorage is moved into it. A file the app cannot read is kept as `budget-data.unreadable-<date>.csv` before a new one is started.

To import a statement, pick the .xlsx file under "Import a bank statement". It is read in the browser only, and only date, category and amount of each purchase are saved. Shops are sorted by name (the list is `CATEGORY_KEYWORDS` in `statement.js`); purchases whose shop is not recognised go to Unknown, bank fees to Other. Keep real statements out of Git: `*.xlsx` is ignored, except the made-up `demo/sample-statement.xlsx`.

Tests (Node.js 18 or newer, no dependencies): `node --test`
