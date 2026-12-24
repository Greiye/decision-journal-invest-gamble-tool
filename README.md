# Decision Journal

Practice-money app for logging bets across crypto, forex, stocks, and real estate. Rewards planning and review, not profit.

## Run

    npm install
    npm run dev

## Test and build

    npm test
    npm run build

## Data

- Crypto: CoinGecko simple price API (no key).
- Forex: Frankfurter (ECB rates).
- Stocks: Stooq CSV.
- Real estate: manual marks with date and source.
- All state lives in localStorage under `decision-journal:v1`. No backend.

## Calls made

- Starting cash: 10,000 practice units.
- XP: entry +10, honored stop +20, completed review +15, reviewed loss +15.
- Level n starts at total XP 100 * n * (n - 1) / 2.
- Concentration warning above 40% of portfolio. Cooldown warning for 60 minutes after a losing close.
- Warnings never block an entry.

Design: `../docs/superpowers/specs/2026-12-16-decision-journal-design.md`
Plan: `../docs/superpowers/plans/2026-12-24-decision-journal.md`
