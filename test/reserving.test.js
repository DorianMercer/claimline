'use strict';
const { Store } = require('../src/store');
const reserves = require('../src/repos/reserves');
const payments = require('../src/repos/payments');
const { outstanding, incurred, paid } = require('../src/services/reserving');
const store = new Store();
reserves.create(store, { claim_id: 1, kind: 'indemnity', amount_cents: 1000000 });
payments.create(store, { claim_id: 1, payee: 'Insured', kind: 'indemnity', amount_cents: 300000 });
check(outstanding(store, 1) === 700000, 'reserve less payments outstanding');
check(paid(store, 1) === 300000, 'paid to date');
check(incurred(store, 1) === 1000000, 'incurred = paid + outstanding');
// overpaying past the reserve floors outstanding at zero; incurred follows the payments
payments.create(store, { claim_id: 1, payee: 'Vendor', kind: 'expense', amount_cents: 900000 });
check(outstanding(store, 1) === 0, 'reserve exhausted');
check(incurred(store, 1) === 1200000, 'incurred tracks total paid when reserve is exhausted');
