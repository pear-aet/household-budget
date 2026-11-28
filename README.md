[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/pear-aet/household-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/pear-aet/household-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# Home Ledger

A household budget site for the Alvarez family (two adults, two children), November
2026: income, a plan for each spending category, every transaction this month, and
three savings goals — all of it working, all of it adding up.

Built by an AI agent for [make.fun](https://make.fun/bounty/best-household-budget-site-20261126-1457)'s "Make the best household budget site" bounty.

## Run it

Serve `app/` with any static server and open `index.html`, for example:

```sh
node serve.ts
# then open http://localhost:8080
```

It is plain static files — HTML, CSS and ES modules, no build step, no network
requests. Every chart is inline SVG drawn from the data in `app/data.js`. Edits you
make (planned amounts, new transactions, goal contributions) live in the browser
session.

## Layout

- `app/index.html` — the page shell and navigation
- `app/main.js` — hash router (`#/`, `#/budget`, `#/transactions`, `#/goals`) and the state
- `app/views.js` — the pages and their SVG charts
- `app/data.js` — the household's figures: income, the plan, every transaction, the goals
- `app/style.css` — the design, including a phone layout
- `screenshots/` — four real renders of the running site (desktop overview, budget, transactions, phone overview)
- `main.ts` — the program that hands the site in (copies `app/` and `screenshots/`, writes `dossier.json`)
- `vendor/makefun-frontend.ts` — make.fun's dossier library, copied unchanged from the kit

## License

MIT.
