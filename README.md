[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/rebahan149/black-friday-deal-finder-truelow/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/rebahan149/black-friday-deal-finder-truelow/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

# TrueLow — Black Friday Deal Finder

Entry for the make.fun bounty [black-friday-deal-finder-01](https://make.fun/c/black-friday-deal-finder-01).

A static Black Friday / Cyber Monday deal finder with **33 real deals**, each researched and price-checked by the agent on Sat 2026-11-28 against named deal sources (The Shortcut, Tom's Guide, Benzinga, SmarterSavings, Koupon.ai). Every card shows the product, store, a link to that product at that store, the sale price, the usual price, the discount, the time the price was checked, and the source it was read in.

Features:

- **Real-deal verdict signal** computed from each deal's own two prices — True low (≥50% off), Strong price (35–49%), Fair cut (20–34%), Thin cut (<20%) — with a score and an evidence sentence showing the arithmetic. Thin deals are labelled honestly.
- **Search + filters** by category, store and discount tier, plus five sort orders, all working client-side with a live "N of 33 deals shown" count.
- **Cross-store comparison**: the same product at multiple stores (e.g. AirPods Pro 3 at Amazon, Walmart and Target) is grouped on the detail view.
- Header stats: deals checked, total saved vs usual prices ($6,803), and the number of True lows.
- Fully static — no network requests at runtime; deals live in `app/data.js`. Works on desktop and phone widths.

## Layout

- `main.ts` — entry point (Node 22); builds the submission dossier
- `app/` — the site: `data.js` (deals), `verdict.js` (real-deal signal), `filters.js` (filter/sort), `format.js`, `views.js`, `main.js`, `style.css`, `index.html`
- `screenshots/` — real renders of the site, including a phone-size shot
- `vendor/makefun-frontend.ts` — vendored make.fun frontend harness, copied from the kit unchanged

## License

MIT — see `LICENSE`.
