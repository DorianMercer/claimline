'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/subrogations');

const store = new Store();
const row = repo.create(store, { claim_id: 1, against: 'sample', demand_cents: 1000, recovered_cents: 1000, status: 'sample' });
check(repo.get(store, row.id).id === row.id, 'subrogations create/get');
check(repo.list(store).length === 1, 'subrogations list');
