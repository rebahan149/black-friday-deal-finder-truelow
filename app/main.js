// TrueLow's wiring: routes, toolbar state and rendering.
//   #/                     the board: header stats, toolbar, the deal grid
//   #/?q=..&cat=..&store=..&off=..&sort=..   the board with filters preset (a shareable view)
//   #/deal/<id>            one deal, its verdict evidence and the same product at other stores
// The deals live in data.js, so the site needs no network; each card links out to its store.
// window.__shotReady is false while a page renders and true once it is on screen, so a screenshot
// script knows when to capture.

import { deals } from './data.js';
import { categoriesOf, filterDeals, siblingsOf, sortDeals, storesOf } from './filters.js';
import { dealPage, grid, header, howVerdictsWork, missingPage, toolbar } from './views.js';

const app = document.getElementById('app');
const categories = categoriesOf(deals);
const stores = storesOf(deals);

const state = { query: '', category: 'All', store: 'All', minOff: 0, sort: 'score' };

function stateFromHash() {
  const query = new URLSearchParams(location.hash.split('?')[1] ?? '');
  state.query = query.get('q') ?? '';
  state.category = query.get('cat') ?? 'All';
  state.store = query.get('store') ?? 'All';
  state.minOff = Number(query.get('off') ?? 0) || 0;
  state.sort = query.get('sort') ?? 'score';
}

function shownDeals() {
  return sortDeals(filterDeals(deals, state), state.sort);
}

function renderBoard() {
  const shown = shownDeals();
  app.innerHTML =
    header(deals) +
    toolbar(state, categories, stores, shown.length, deals.length) +
    `<div id="board">${grid(shown)}</div>` +
    howVerdictsWork();
  wireToolbar();
}

function refreshBoard() {
  const shown = shownDeals();
  document.getElementById('board').innerHTML = grid(shown);
  document.getElementById('result-count').textContent = `${shown.length} of ${deals.length} deals shown`;
}

function wireToolbar() {
  const on = (id, event, fn) => document.getElementById(id).addEventListener(event, fn);
  on('f-query', 'input', (e) => {
    state.query = e.target.value;
    refreshBoard();
  });
  on('f-category', 'change', (e) => {
    state.category = e.target.value;
    refreshBoard();
  });
  on('f-store', 'change', (e) => {
    state.store = e.target.value;
    refreshBoard();
  });
  on('f-discount', 'change', (e) => {
    state.minOff = Number(e.target.value) || 0;
    refreshBoard();
  });
  on('f-sort', 'change', (e) => {
    state.sort = e.target.value;
    refreshBoard();
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = found ? `${found.title} | TrueLow` : 'Not found | TrueLow';
    app.innerHTML = found ? dealPage(found, siblingsOf(deals, found)) : missingPage();
  } else {
    document.title = 'TrueLow — Black Friday deals, checked by hand';
    stateFromHash();
    renderBoard();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
