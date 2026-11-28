// Views for Home Ledger. Charts are inline SVG drawn from the data, so the site
// works with no network and no library. The budget, transactions and goals are
// editable: the controls below really change the numbers on the page.

import { household, income, categories, monthlyTrend, goals, totalIncome, spentByCategory, totalSpent, totalSaved, fmtMoney } from './data.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function barChart(values, { height = 220, format = (v) => v, color = '#1d4ed8' } = {}) {
  const W = 640, H = height, padL = 52, padB = 28, padT = 26;
  const max = Math.max(...values.map((v) => v.value));
  const bw = (W - padL - 12) / values.length;
  const barW = Math.min(46, bw * 0.62);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart" class="chart">`;
  s += `<line x1="${padL}" y1="${H - padB}" x2="${W - 6}" y2="${H - padB}" stroke="#cbd5e1" stroke-width="1"/>`;
  s += `<line x1="${padL}" y1="8" x2="${padL}" y2="${H - padB}" stroke="#cbd5e1" stroke-width="1"/>`;
  values.forEach((v, i) => {
    const h = Math.max(2, ((H - padB - padT) * v.value) / max);
    const x = padL + i * bw + (bw - barW) / 2;
    const y = H - padB - h;
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${color}"/>`;
    s += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="12" fill="#0f172a" font-weight="600">${esc(format(v.value))}</text>`;
    s += `<text x="${(x + barW / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="#475569">${esc(v.label)}</text>`;
  });
  s += '</svg>';
  return s;
}

export function lineChart(points, { height = 220, format = (v) => v, color = '#0e7490' } = {}) {
  const W = 640, H = height, padL = 56, padB = 28, padT = 26, padR = 14;
  const max = Math.max(...points.map((p) => p.value));
  const min = Math.min(...points.map((p) => p.value));
  const lo = Math.min(0, min);
  const span = max - lo || 1;
  const xs = (i) => padL + (i * (W - padL - padR)) / (points.length - 1);
  const ys = (v) => padT + ((max - v) / span) * (H - padB - padT);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart" class="chart">`;
  s += `<line x1="${padL}" y1="${H - padB}" x2="${W - 6}" y2="${H - padB}" stroke="#cbd5e1" stroke-width="1"/>`;
  s += `<line x1="${padL}" y1="8" x2="${padL}" y2="${H - padB}" stroke="#cbd5e1" stroke-width="1"/>`;
  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xs(i).toFixed(1)},${ys(p.value).toFixed(1)}`).join(' ');
  s += `<path d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  points.forEach((p, i) => {
    s += `<circle cx="${xs(i).toFixed(1)}" cy="${ys(p.value).toFixed(1)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2"/>`;
    s += `<text x="${xs(i).toFixed(1)}" y="${(ys(p.value) - 10).toFixed(1)}" text-anchor="middle" font-size="12" fill="#0f172a" font-weight="600">${esc(format(p.value))}</text>`;
    s += `<text x="${xs(i).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="#475569">${esc(p.label)}</text>`;
  });
  s += '</svg>';
  return s;
}

function statCard(label, value, note) {
  return `<div class="card"><div class="card-label">${esc(label)}</div><div class="card-value">${esc(value)}</div><div class="card-note">${esc(note)}</div></div>`;
}

// state: { planned: {slug: number}, txns: [...], goalSaved: {slug: number} }
export function viewOverview(state) {
  const inc = totalIncome();
  const spent = totalSpent();
  const saved = totalSaved();
  const left = inc - spent - saved;
  const rate = Math.round((saved / inc) * 100);
  const spendRows = categories.filter((c) => c.slug !== 'savings')
    .map((c) => ({ label: c.name, value: spentByCategory(c.slug) }))
    .sort((a, b) => b.value - a.value);
  // Short labels so ten bars fit without their names colliding.
  const short = { Housing: 'Housing', Groceries: 'Groceries', 'Childcare & school': 'Childcare', Transport: 'Transport', Health: 'Health', Utilities: 'Utilities', 'Dining out': 'Dining', Miscellaneous: 'Misc', Entertainment: 'Fun', Clothing: 'Clothing' };
  return `
  <section class="hero"><h1>Home Ledger</h1>
  <p class="lede">${esc(household.name)} — ${esc(household.members)}. ${esc(household.month)}:
  ${fmtMoney(inc)} came in, ${fmtMoney(spent)} went out on living costs, ${fmtMoney(saved)} went
  to savings, and ${fmtMoney(left)} is still unspent.</p></section>
  <section class="grid">
    ${statCard('Income', fmtMoney(inc), 'Take-home pay, ' + household.month)}
    ${statCard('Spent', fmtMoney(spent), 'Living costs, savings transfer excluded')}
    ${statCard('Saved', fmtMoney(saved), rate + '% of income')}
    ${statCard('Still unspent', fmtMoney(left), 'Income minus spending and savings')}
  </section>
  <section class="panel"><h2>Where the money went</h2>
    <p>Spending by category this month, savings transfer excluded.</p>
    ${barChart(spendRows.map((r) => ({ label: short[r.label] || r.label, value: r.value })), { format: (v) => '$' + Math.round(v), color: '#1d4ed8' })}
  </section>
  <section class="panel"><h2>Spending, last six months</h2>
    <p>Monthly living costs, June to November 2026.</p>
    ${lineChart(monthlyTrend.map((m) => ({ label: m.month, value: m.spent })), { format: (v) => '$' + v.toLocaleString('en-US'), color: '#0e7490' })}
  </section>
  <section class="panel"><h2>Where to look next</h2>
    <div class="links">
      <a href="#/budget">The budget: plan against what was spent &rarr;</a>
      <a href="#/transactions">Every transaction this month &rarr;</a>
      <a href="#/goals">Savings goals &rarr;</a>
    </div>
  </section>`;
}

export function viewBudget(state) {
  const rows = categories.map((c) => {
    const spent = spentByCategory(c.slug);
    const planned = state.planned[c.slug];
    const remaining = planned - spent;
    const pct = planned > 0 ? Math.min(100, Math.round((spent / planned) * 100)) : 0;
    const over = spent > planned;
    return { c, spent, planned, remaining, pct, over };
  });
  const totPlanned = rows.reduce((s, r) => s + r.planned, 0);
  const totSpent = rows.reduce((s, r) => s + r.spent, 0);
  const totRemaining = totPlanned - totSpent;
  return `
  <section class="hero"><h1>The budget</h1>
  <p class="lede">The plan for ${esc(household.month)}. Change a planned amount and the totals
  update at once; the bars show how much of each plan is already spent.</p></section>
  <section class="panel"><h2>Categories</h2>
  <table class="data"><thead><tr><th>Category</th><th>Planned</th><th>Spent</th><th>Left</th><th>Used</th></tr></thead><tbody>
  ${rows.map((r) => `<tr>
    <td>${esc(r.c.name)}</td>
    <td><label class="money"><span>$</span><input type="number" min="0" step="10" value="${r.planned}" data-plan="${r.c.slug}" aria-label="Planned for ${esc(r.c.name)}"></label></td>
    <td>${fmtMoney(r.spent)}</td>
    <td class="${r.over ? 'over' : ''}">${r.over ? '−' : ''}${fmtMoney(Math.abs(r.remaining))}${r.over ? ' over' : ''}</td>
    <td><div class="bar"><div class="bar-fill ${r.over ? 'over' : ''}" style="width:${r.pct}%"></div></div> ${r.pct}%</td>
  </tr>`).join('')}
  <tr class="total"><td>Total</td><td>${fmtMoney(totPlanned)}</td><td>${fmtMoney(totSpent)}</td><td>${fmtMoney(totRemaining)}</td><td></td></tr>
  </tbody></table>
  <p class="source">Planned amounts are editable — type a new number and the totals recalculate.
  Spent comes from the transactions list, so the books always add up. Income this month is ${fmtMoney(totalIncome())}.</p>
  </section>`;
}

export function viewTransactions(state) {
  const filter = state.filter || 'all';
  const list = state.txns.filter((t) => filter === 'all' || t.cat === filter);
  const total = list.reduce((s, t) => s + t.amount, 0);
  return `
  <section class="hero"><h1>Transactions</h1>
  <p class="lede">Every transaction in ${esc(household.month)}, ${state.txns.length} in all.
  Filter by category, or add one — it joins the list and the totals update.</p></section>
  <section class="panel"><h2>Add a transaction</h2>
  <form id="add-txn" class="form">
    <label>Description <input type="text" id="txn-desc" required maxlength="80" placeholder="e.g. Supermarket — weekly shop"></label>
    <label>Category <select id="txn-cat">${categories.map((c) => `<option value="${c.slug}">${esc(c.name)}</option>`).join('')}</select></label>
    <label>Amount ($) <input type="number" id="txn-amount" required min="1" step="1" placeholder="85"></label>
    <label>Date <input type="text" id="txn-date" value="Nov 30" maxlength="12"></label>
    <button type="submit">Add transaction</button>
  </form></section>
  <section class="panel"><h2>All transactions</h2>
  <label class="filter">Show
    <select id="txn-filter">
      <option value="all">All categories</option>
      ${categories.map((c) => `<option value="${c.slug}" ${filter === c.slug ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
    </select>
  </label>
  <table class="data"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th></tr></thead><tbody>
  ${list.map((t) => `<tr><td>${esc(t.date)}</td><td>${esc(t.desc)}</td><td>${esc((categories.find((c) => c.slug === t.cat) || {}).name || t.cat)}</td><td>${fmtMoney(t.amount)}</td></tr>`).join('')}
  <tr class="total"><td></td><td>${list.length} transactions</td><td></td><td>${fmtMoney(total)}</td></tr>
  </tbody></table></section>`;
}

export function viewGoals(state) {
  return `
  <section class="hero"><h1>Savings goals</h1>
  <p class="lede">Three things the family is saving for. Put money toward a goal and its bar moves.</p></section>
  <section class="goals">
  ${goals.map((g) => {
    const saved = state.goalSaved[g.slug];
    const pct = Math.min(100, Math.round((saved / g.target) * 100));
    const left = g.target - saved;
    return `<div class="panel goal">
      <h2>${esc(g.name)}</h2>
      <p>${esc(g.note)}</p>
      <div class="bar big"><div class="bar-fill" style="width:${pct}%"></div></div>
      <p class="goal-nums"><strong>${fmtMoney(saved)}</strong> of ${fmtMoney(g.target)} saved — ${pct}% · ${fmtMoney(left)} to go</p>
      <form class="form inline" data-goal="${g.slug}">
        <label>Add to this goal ($) <input type="number" min="1" step="10" required placeholder="100"></label>
        <button type="submit">Add</button>
      </form>
    </div>`;
  }).join('')}
  </section>
  <section class="panel"><p class="source">This month's savings transfer was ${fmtMoney(totalSaved())}.
  The emergency fund alone covers about ${Math.round((state.goalSaved.emergency / 1950) * 10) / 10} months of housing costs.</p></section>`;
}
