// HTML builders for TrueLow's two pages: the board (header stats, toolbar, deal cards) and one deal's page.
// Every value from the data is escaped before it reaches the page. Cards carry no product photos: each shows a
// monogram tile in a colour band per category, which is the site's own artwork.

import { checkedDay, checkedWhen, escapeHtml, usd, usd0 } from './format.js';
import { boardStats, evidenceFor, percentOff, savedAmount, verdictFor } from './verdict.js';
import { DISCOUNT_TIERS, SORTS } from './filters.js';

const TILE_COLORS = {
  Audio: '#7c4dff',
  TVs: '#0e7c86',
  Gaming: '#c2185b',
  'Phones & Tablets': '#3366cc',
  Computing: '#455a64',
  'Smart Home': '#ef6c00',
  Kitchen: '#b34700',
  Home: '#5d7a1f',
  Toys: '#8e24aa',
  Wearables: '#00695c',
};

function tileFor(deal) {
  const color = TILE_COLORS[deal.category] ?? '#37474f';
  return `<div class="tile" style="background:${color}"><span>${escapeHtml(deal.mark)}</span><em>${escapeHtml(deal.category)}</em></div>`;
}

export function verdictChip(deal) {
  const v = verdictFor(deal);
  return `<span class="chip chip-${v.key}">${escapeHtml(v.label)} · ${v.score}</span>`;
}

export function card(deal) {
  const pct = percentOff(deal);
  return `<article class="card">
  <a class="card-main" href="#/deal/${encodeURIComponent(deal.id)}">
    ${tileFor(deal)}
    <div class="card-body">
      <div class="card-top"><span class="badge">-${pct}%</span>${verdictChip(deal)}</div>
      <h3>${escapeHtml(deal.title)}</h3>
      <p class="store-line"><span class="store">${escapeHtml(deal.store)}</span><span class="cat">${escapeHtml(deal.category)}</span></p>
      <p class="prices"><strong>${usd(deal.price)}</strong> <s>${usd(deal.was)}</s> <span class="save">save ${usd(savedAmount(deal))}</span></p>
      <p class="checked">Checked ${escapeHtml(checkedWhen(deal.checked))} · ${escapeHtml(deal.source)}</p>
    </div>
  </a>
  <a class="store-link" href="${escapeHtml(deal.url)}" rel="noopener" target="_blank">See it at ${escapeHtml(deal.store)} &#8599;</a>
</article>`;
}

export function header(deals) {
  const stats = boardStats(deals);
  const latest = deals.map((d) => d.checked).sort().at(-1);
  return `<section class="hero">
  <p class="hero-kicker">Black Friday &amp; Cyber Monday 2026</p>
  <h1>Real deals, checked by hand.</h1>
  <p class="hero-sub">Every price on this board was read at its store or in a named deals source on ${escapeHtml(checkedDay(latest))}, and every card shows its usual price, its discount and an honest verdict on whether the cut is real.</p>
  <div class="stats">
    <div class="stat"><strong>${stats.count}</strong><span>deals checked</span></div>
    <div class="stat"><strong>${usd0(stats.saved)}</strong><span>saved vs usual prices</span></div>
    <div class="stat"><strong>${stats.trueLows}</strong><span>rated True low</span></div>
  </div>
</section>`;
}

function options(values, current, allLabel) {
  const all = `<option value="All"${current === 'All' ? ' selected' : ''}>${allLabel}</option>`;
  return (
    all +
    values
      .map((v) => `<option value="${escapeHtml(v)}"${current === v ? ' selected' : ''}>${escapeHtml(v)}</option>`)
      .join('')
  );
}

export function toolbar(state, categories, stores, shownCount, totalCount) {
  const tiers = DISCOUNT_TIERS.map(
    (t) => `<option value="${t.min}"${state.minOff === t.min ? ' selected' : ''}>${t.label}</option>`,
  ).join('');
  const sorts = SORTS.map(
    (s) => `<option value="${s.key}"${state.sort === s.key ? ' selected' : ''}>${s.label}</option>`,
  ).join('');
  return `<section class="toolbar" aria-label="Search and filters">
  <label class="search"><span>Search deals</span><input id="f-query" type="search" placeholder="Try &quot;airpods&quot;, &quot;OLED&quot;, &quot;ninja&quot;&hellip;" value="${escapeHtml(state.query)}"></label>
  <div class="filter-row">
    <label><span>Category</span><select id="f-category">${options(categories, state.category, 'All categories')}</select></label>
    <label><span>Store</span><select id="f-store">${options(stores, state.store, 'All stores')}</select></label>
    <label><span>Discount</span><select id="f-discount">${tiers}</select></label>
    <label><span>Sort</span><select id="f-sort">${sorts}</select></label>
  </div>
  <p class="count" id="result-count">${shownCount} of ${totalCount} deals shown</p>
</section>`;
}

export function grid(deals) {
  if (deals.length === 0) {
    return `<section class="empty"><h2>No deal matches that.</h2><p>Loosen a filter or clear the search — every deal on the board is real, so an empty board means the filters are doing it.</p></section>`;
  }
  return `<section class="grid">${deals.map(card).join('')}</section>`;
}

export function howVerdictsWork() {
  return `<section class="method">
  <h2>How the verdicts work</h2>
  <p>Each verdict is computed from the two prices on its card, never written by hand: <strong>True low</strong> is 50% off or more, <strong>Strong price</strong> is 35&ndash;49%, <strong>Fair cut</strong> is 20&ndash;34%, and <strong>Thin cut</strong> is under 20% — on sale, but the usual price is doing most of the work. The number beside the verdict is the percent off, and the line under it shows the arithmetic.</p>
</section>`;
}

export function dealPage(deal, siblings) {
  const v = verdictFor(deal);
  const pct = percentOff(deal);
  const others = siblings.length
    ? `<section class="compare"><h2>Same product, other stores</h2>${siblings
        .map(
          (s) => `<p class="compare-row"><a href="#/deal/${encodeURIComponent(s.id)}">${escapeHtml(s.title)} at ${escapeHtml(s.store)}</a><span>${usd(s.price)} <s>${usd(s.was)}</s> (${percentOff(s)}% off)</span></p>`,
        )
        .join('')}</section>`
    : '';
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  ${tileFor(deal)}
  <div class="detail-body">
    <div class="card-top"><span class="badge">-${pct}%</span>${verdictChip(deal)}</div>
    <h1>${escapeHtml(deal.title)}</h1>
    <p class="store-line"><span class="store">${escapeHtml(deal.store)}</span><span class="cat">${escapeHtml(deal.category)}</span></p>
    <p class="prices big"><strong>${usd(deal.price)}</strong> <s>${usd(deal.was)}</s> <span class="save">save ${usd(savedAmount(deal))}</span></p>
    <div class="verdict-box verdict-${v.key}">
      <h2>Verdict: ${escapeHtml(v.label)}</h2>
      <p>${escapeHtml(evidenceFor(deal, usd))}</p>
    </div>
    <dl class="facts">
      <dt>Store</dt><dd>${escapeHtml(deal.store)}</dd>
      <dt>Category</dt><dd>${escapeHtml(deal.category)}</dd>
      <dt>Price checked</dt><dd>${escapeHtml(checkedWhen(deal.checked))}</dd>
      <dt>Price read in</dt><dd>${escapeHtml(deal.source)}</dd>
    </dl>
    <p><a class="store-link big-link" href="${escapeHtml(deal.url)}" rel="noopener" target="_blank">See it at ${escapeHtml(deal.store)} &#8599;</a></p>
  </div>
</article>
${others}`;
}

export function missingPage() {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<section class="empty"><h2>No deal at this address.</h2><p>The board changes as prices move. <a href="#/">See every deal</a>.</p></section>`;
}
