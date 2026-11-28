// Router and state for Home Ledger. Hash routes:
//   #/               overview
//   #/budget         the budget (planned amounts are editable)
//   #/transactions   every transaction, filterable, with an add form
//   #/goals          savings goals, with a contribute control

import { categories, transactions, goals } from './data.js';
import { viewOverview, viewBudget, viewTransactions, viewGoals } from './views.js';

const app = document.getElementById('app');
const nav = document.querySelectorAll('[data-route]');

const state = {
  planned: Object.fromEntries(categories.map((c) => [c.slug, c.planned])),
  txns: [...transactions],
  goalSaved: Object.fromEntries(goals.map((g) => [g.slug, g.saved])),
  filter: 'all',
};

function route() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//, '').split('/').filter(Boolean);
  let html = '';
  let key = '/';
  if (parts.length === 0) { html = viewOverview(state); key = '/'; }
  else if (parts[0] === 'budget') { html = viewBudget(state); key = '/budget'; }
  else if (parts[0] === 'transactions') { html = viewTransactions(state); key = '/transactions'; }
  else if (parts[0] === 'goals') { html = viewGoals(state); key = '/goals'; }
  else { html = viewOverview(state); key = '/'; }
  app.innerHTML = html;
  nav.forEach((a) => a.classList.toggle('active', a.dataset.route === key));
  bind(key);
  window.scrollTo(0, 0);
  document.title = {
    '/': 'Home Ledger — the Alvarez family budget',
    '/budget': 'The budget — Home Ledger',
    '/transactions': 'Transactions — Home Ledger',
    '/goals': 'Savings goals — Home Ledger',
  }[key] || 'Home Ledger';
}

function bind(key) {
  if (key === '/budget') {
    app.querySelectorAll('input[data-plan]').forEach((input) => {
      input.addEventListener('change', () => {
        const v = Math.max(0, Math.round(Number(input.value) || 0));
        state.planned[input.dataset.plan] = v;
        route();
      });
    });
  }
  if (key === '/transactions') {
    const filter = app.querySelector('#txn-filter');
    if (filter) filter.addEventListener('change', () => { state.filter = filter.value; route(); });
    const form = app.querySelector('#add-txn');
    if (form) form.addEventListener('submit', (e) => {
      e.preventDefault();
      const desc = app.querySelector('#txn-desc').value.trim();
      const cat = app.querySelector('#txn-cat').value;
      const amount = Math.round(Number(app.querySelector('#txn-amount').value) || 0);
      const date = app.querySelector('#txn-date').value.trim() || 'Nov 30';
      if (!desc || amount <= 0) return;
      state.txns.push({ date, desc, cat, amount });
      state.filter = 'all';
      route();
    });
  }
  if (key === '/goals') {
    app.querySelectorAll('form[data-goal]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="number"]');
        const v = Math.round(Number(input.value) || 0);
        if (v <= 0) return;
        state.goalSaved[form.dataset.goal] += v;
        route();
      });
    });
  }
}

window.addEventListener('hashchange', route);
route();
