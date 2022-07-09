'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/payments');

const store = new Store();
const row = repo.create(store, { claim_id: 1, coverage_id: 1, payee: 'sample', kind: 'sample', amount_cents: 1000, paid_at: 'sample' });
check(repo.get(store, row.id).id === row.id, 'payments create/get');
check(repo.list(store).length === 1, 'payments list');
