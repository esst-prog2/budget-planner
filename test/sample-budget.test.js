// budget-data.sample.csv: the made-up budget committed in place of a real one.
// It must load in the app as it is, so anyone can copy it to budget-data.csv.

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { openApp } = require('../test-support/fake-browser');

test('the sample budget loads without a warning, with October and November', async () => {
  const csv = fs.readFileSync(path.join(__dirname, '..', 'budget-data.sample.csv'), 'utf8');
  const app = await openApp({ today: '2026-11-20', csv });
  assert.strictEqual(app.shown('load-warning'), '');
  const state = app.saved();
  assert.strictEqual(state.month, '2026-11');
  assert.deepStrictEqual(state.pastMonths.map((m) => m.month), ['2026-10']);
  assert.deepStrictEqual(state.incomes.map((i) => [i.label, i.currency]),
    [['Scholarship', 'HUF'], ['Part-time job', 'HUF'], ['Family', 'EUR']]);
});
