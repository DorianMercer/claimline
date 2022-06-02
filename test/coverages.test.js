'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/coverages');

const store = new Store();
const row = repo.create(store, { org_id: 1, code: 'sample', name: 'sample', per_occurrence_limit_cents: 1000, deductible_cents: 1000 });
check(repo.get(store, row.id).id === row.id, 'coverages create/get');
check(repo.list(store).length === 1, 'coverages list');
