// Pure filtering and sorting for the deal board. The toolbar state is a plain object:
//   { query, category, store, minOff, sort }
// and every function here takes deals plus that state and returns a new array, so main.js only has to
// re-render. Discount tiers are minimum percents off: 0 (any), 20, 35, 50.

import { percentOff, savedAmount, verdictFor } from './verdict.js';

export const DISCOUNT_TIERS = [
  { min: 0, label: 'Any discount' },
  { min: 20, label: '20% off or more' },
  { min: 35, label: '35% off or more' },
  { min: 50, label: '50% off or more' },
];

export const SORTS = [
  { key: 'score', label: 'Best deal first' },
  { key: 'discount', label: 'Biggest % off' },
  { key: 'saved', label: 'Biggest $ saved' },
  { key: 'price-low', label: 'Price: low to high' },
  { key: 'price-high', label: 'Price: high to low' },
];

export function categoriesOf(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function storesOf(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

function matchesQuery(deal, query) {
  if (!query) return true;
  const haystack = `${deal.title} ${deal.store} ${deal.category}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

export function filterDeals(deals, state) {
  return deals.filter(
    (d) =>
      matchesQuery(d, state.query) &&
      (state.category === 'All' || d.category === state.category) &&
      (state.store === 'All' || d.store === state.store) &&
      percentOff(d) >= state.minOff,
  );
}

const SORTERS = {
  score: (a, b) => verdictFor(b).score - verdictFor(a).score || savedAmount(b) - savedAmount(a),
  discount: (a, b) => percentOff(b) - percentOff(a) || savedAmount(b) - savedAmount(a),
  saved: (a, b) => savedAmount(b) - savedAmount(a),
  'price-low': (a, b) => a.price - b.price,
  'price-high': (a, b) => b.price - a.price,
};

export function sortDeals(deals, sortKey) {
  const sorter = SORTERS[sortKey] ?? SORTERS.score;
  return [...deals].sort(sorter);
}

// The same product at other stores: every deal sharing this deal's product group, cheapest first.
export function siblingsOf(deals, deal) {
  return deals
    .filter((d) => d.product === deal.product && d.id !== deal.id)
    .sort((a, b) => a.price - b.price);
}
