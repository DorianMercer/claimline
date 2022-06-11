'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/policies');

const store = new Store();
const row = repo.create(store, { org_id: 1, policyholder_id: 1, policy_number: 'sample', annual_premium_cents: 1000, effective_date: 'sample', expiration_date: 'sample', status: 'sample' });
check(repo.get(store, row.id).id === row.id, 'policies create/get');
check(repo.list(store).length === 1, 'policies list');
