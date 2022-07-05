'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/claim_lines');

const store = new Store();
const row = repo.create(store, { claim_id: 1, coverage_id: 1, description: 'sample', amount_claimed_cents: 1000, amount_payable_cents: 1000, status: 'sample' });
check(repo.get(store, row.id).id === row.id, 'claim_lines create/get');
check(repo.list(store).length === 1, 'claim_lines list');
