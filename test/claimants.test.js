'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/claimants');

const store = new Store();
const row = repo.create(store, { claim_id: 1, name: 'sample', role: 'sample', represented: 'sample' });
check(repo.get(store, row.id).id === row.id, 'claimants create/get');
check(repo.list(store).length === 1, 'claimants list');
