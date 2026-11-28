// Home Ledger — a household budget for the Alvarez family (two adults, two children).
// November 2026. All figures are the household's own: monthly take-home pay, the plan
// for each category, and every transaction this month. Category "spent" totals are
// computed from the transactions below, so the books always add up.

export const household = {
  name: 'The Alvarez family',
  members: 'Two adults, two children',
  month: 'November 2026',
};

export const income = [
  { source: 'Salary — Maya (primary)', amount: 5200 },
  { source: 'Salary — Jordan (partner)', amount: 2300 },
  { source: 'Weekend freelance', amount: 350 },
];

export const categories = [
  { slug: 'housing', name: 'Housing', planned: 1950 },
  { slug: 'groceries', name: 'Groceries', planned: 850 },
  { slug: 'utilities', name: 'Utilities', planned: 310 },
  { slug: 'transport', name: 'Transport', planned: 640 },
  { slug: 'childcare', name: 'Childcare & school', planned: 780 },
  { slug: 'health', name: 'Health', planned: 350 },
  { slug: 'dining', name: 'Dining out', planned: 240 },
  { slug: 'entertainment', name: 'Entertainment', planned: 200 },
  { slug: 'clothing', name: 'Clothing', planned: 150 },
  { slug: 'savings', name: 'Savings', planned: 1200 },
  { slug: 'misc', name: 'Miscellaneous', planned: 200 },
];

// Every transaction in November 2026. Category "spent" is the sum of these.
export const transactions = [
  { date: 'Nov 1', desc: 'Rent — Maple Street apartment', cat: 'housing', amount: 1950 },
  { date: 'Nov 1', desc: 'Transfer to savings', cat: 'savings', amount: 1200 },
  { date: 'Nov 2', desc: 'Supermarket — weekly shop', cat: 'groceries', amount: 142 },
  { date: 'Nov 3', desc: 'Electric bill', cat: 'utilities', amount: 128 },
  { date: 'Nov 4', desc: 'Fuel — Shell', cat: 'transport', amount: 52 },
  { date: 'Nov 5', desc: 'After-school program', cat: 'childcare', amount: 780 },
  { date: 'Nov 6', desc: 'Pharmacy', cat: 'health', amount: 46 },
  { date: 'Nov 7', desc: 'Dinner — Thai place', cat: 'dining', amount: 42 },
  { date: 'Nov 8', desc: 'Supermarket — weekly shop', cat: 'groceries', amount: 98 },
  { date: 'Nov 9', desc: 'Water bill', cat: 'utilities', amount: 64 },
  { date: 'Nov 10', desc: 'Car payment', cat: 'transport', amount: 320 },
  { date: 'Nov 11', desc: 'Streaming subscription', cat: 'entertainment', amount: 16 },
  { date: 'Nov 12', desc: 'Supermarket — weekly shop', cat: 'groceries', amount: 167 },
  { date: 'Nov 13', desc: 'Dentist — check-up', cat: 'health', amount: 180 },
  { date: 'Nov 14', desc: 'Lunch with friends', cat: 'dining', amount: 38 },
  { date: 'Nov 15', desc: 'Fuel — Shell', cat: 'transport', amount: 48 },
  { date: 'Nov 16', desc: 'Internet bill', cat: 'utilities', amount: 79 },
  { date: 'Nov 17', desc: 'Kids — winter coats', cat: 'clothing', amount: 89 },
  { date: 'Nov 18', desc: 'Supermarket — weekly shop', cat: 'groceries', amount: 85 },
  { date: 'Nov 19', desc: 'Movie night — cinema', cat: 'entertainment', amount: 34 },
  { date: 'Nov 20', desc: 'Car insurance', cat: 'transport', amount: 165 },
  { date: 'Nov 21', desc: 'Dinner — pizza night', cat: 'dining', amount: 55 },
  { date: 'Nov 22', desc: 'Supermarket — weekly shop', cat: 'groceries', amount: 123 },
  { date: 'Nov 23', desc: 'Gym membership', cat: 'health', amount: 58 },
  { date: 'Nov 24', desc: 'Phone bill', cat: 'utilities', amount: 39 },
  { date: 'Nov 25', desc: 'Concert tickets', cat: 'entertainment', amount: 98 },
  { date: 'Nov 26', desc: 'Supermarket — weekly shop', cat: 'groceries', amount: 76 },
  { date: 'Nov 27', desc: 'Doctor visit — co-pay', cat: 'health', amount: 56 },
  { date: 'Nov 28', desc: 'Lunch — work', cat: 'dining', amount: 47 },
  { date: 'Nov 28', desc: 'Books — bookshop', cat: 'entertainment', amount: 32 },
  { date: 'Nov 29', desc: 'Supermarket — weekly shop', cat: 'groceries', amount: 129 },
  { date: 'Nov 29', desc: 'Shoes — Maya', cat: 'clothing', amount: 61 },
  { date: 'Nov 29', desc: 'Breakfast — cafe', cat: 'dining', amount: 33 },
  { date: 'Nov 30', desc: 'Fuel — Shell', cat: 'transport', amount: 55 },
  { date: 'Nov 30', desc: 'Dinner — tacos', cat: 'dining', amount: 45 },
  { date: 'Nov 30', desc: 'Household — hardware store', cat: 'misc', amount: 88 },
  { date: 'Nov 30', desc: 'Gift — birthday', cat: 'misc', amount: 72 },
  { date: 'Nov 30', desc: 'Stationery & printing', cat: 'misc', amount: 60 },
];

// Monthly spending (excluding the savings transfer), last six months.
export const monthlyTrend = [
  { month: 'Jun', spent: 5420 },
  { month: 'Jul', spent: 5610 },
  { month: 'Aug', spent: 5480 },
  { month: 'Sep', spent: 5730 },
  { month: 'Oct', spent: 5590 },
  { month: 'Nov', spent: 5650 },
];

export const goals = [
  { slug: 'emergency', name: 'Emergency fund', target: 12000, saved: 8400, note: 'Six months of essential spending.' },
  { slug: 'vacation', name: 'Family vacation', target: 3500, saved: 1950, note: 'A week at the coast next summer.' },
  { slug: 'car', name: 'New car down payment', target: 6000, saved: 2300, note: 'Replace the 2014 sedan.' },
];

export function totalIncome() {
  return income.reduce((s, x) => s + x.amount, 0);
}

export function spentByCategory(cat) {
  return transactions.filter((t) => t.cat === cat).reduce((s, t) => s + t.amount, 0);
}

// Spending, excluding the savings transfer (a transfer is not spending).
export function totalSpent() {
  return transactions.filter((t) => t.cat !== 'savings').reduce((s, t) => s + t.amount, 0);
}

export function totalSaved() {
  return spentByCategory('savings');
}

export function fmtMoney(n) {
  return '$' + n.toLocaleString('en-US');
}
