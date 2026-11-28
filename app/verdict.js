// The "is it really a deal?" signal. Every verdict is computed from the deal's own two prices, never stored,
// so the badge, the score and the evidence line can never disagree with the numbers on the card.
//
// The bands are deliberately plain about what a percentage off the usual price is worth:
//   half off or more   -> True low      a genuine deep cut, the kind Black Friday is for
//   35 to 49 percent   -> Strong price  well beyond a routine weekly promotion
//   20 to 34 percent   -> Fair cut      a real saving, of a size stores run often
//   under 20 percent   -> Thin cut      technically on sale; the anchor does most of the work
// A deal's score is its percent off, so sorting by score and sorting by discount agree.

export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savedAmount(deal) {
  return deal.was - deal.price;
}

const BANDS = [
  { min: 50, key: 'true-low', label: 'True low' },
  { min: 35, key: 'strong', label: 'Strong price' },
  { min: 20, key: 'fair', label: 'Fair cut' },
  { min: 0, key: 'thin', label: 'Thin cut' },
];

export function verdictFor(deal) {
  const pct = percentOff(deal);
  const band = BANDS.find((b) => pct >= b.min);
  return { key: band.key, label: band.label, score: pct, pct };
}

// The evidence sentence shown under the verdict: the arithmetic first, then the deal's own note when the
// source that reported the price added one.
export function evidenceFor(deal, usd) {
  const pct = percentOff(deal);
  const base = `${pct}% off the usual ${usd(deal.was)} price, a saving of ${usd(savedAmount(deal))}.`;
  return deal.note ? `${base} ${deal.note}` : base;
}

// Board-wide tallies for the header: how many deals, how much they save together, how many are true lows.
export function boardStats(deals) {
  let saved = 0;
  let trueLows = 0;
  for (const d of deals) {
    saved += savedAmount(d);
    if (verdictFor(d).key === 'true-low') trueLows += 1;
  }
  return { count: deals.length, saved, trueLows };
}
