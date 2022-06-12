'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/claims');

const store = new Store();
const row = repo.create(store, { org_id: 1, policy_id: 1, adjuster_id: 1, claim_number: 'sample', cause: 'sample', loss_date: 'sample', reported_date: 'sample', status: 'sample', closed_date: 'sample' });
check(repo.get(store, row.id).id === row.id, 'claims create/get');
check(repo.list(store).length === 1, 'claims list');
