'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/documents');

const store = new Store();
const row = repo.create(store, { claim_id: 1, name: 'sample', kind: 'sample', bytes: 'sample' });
check(repo.get(store, row.id).id === row.id, 'documents create/get');
check(repo.list(store).length === 1, 'documents list');
