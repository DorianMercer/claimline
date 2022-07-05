'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/reserves');

const store = new Store();
const row = repo.create(store, { claim_id: 1, coverage_id: 1, kind: 'sample', amount_cents: 1000, set_at: 'sample' });
check(repo.get(store, row.id).id === row.id, 'reserves create/get');
check(repo.list(store).length === 1, 'reserves list');
