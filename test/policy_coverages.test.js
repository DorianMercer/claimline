'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/policy_coverages');

const store = new Store();
const row = repo.create(store, { policy_id: 1, coverage_id: 1, limit_cents: 1000, deductible_cents: 1000 });
check(repo.get(store, row.id).id === row.id, 'policy_coverages create/get');
check(repo.list(store).length === 1, 'policy_coverages list');
