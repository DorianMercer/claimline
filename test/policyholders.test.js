'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/policyholders');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', email: 'sample', phone: 'sample', state: 'sample' });
check(repo.get(store, row.id).id === row.id, 'policyholders create/get');
check(repo.list(store).length === 1, 'policyholders list');
