// Small formatting helpers shared by every view: money, percents, dates and HTML escaping.
// Nothing here knows about deals; it only turns values into display text.

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

// $1,399.99 — always two decimals when the price has cents, none for whole dollars under $100.
export function usd(n) {
  const hasCents = Math.abs(n % 1) > 0.0001;
  return `$${n.toLocaleString('en-US', {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

// Whole-dollar savings figure for headlines and stats.
export function usd0(n) {
  return `$${Math.round(n).toLocaleString('en-US')}`;
}

// "Sat, Nov 28, 2026, 02:04 UTC" — the moment a price was read.
export function checkedWhen(iso) {
  const d = new Date(iso);
  const day = d.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' });
  const date = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const time = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });
  return `${day} ${date}, ${time} UTC`;
}

// "Sat Nov 28" — the short form used in the header.
export function checkedDay(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
}
