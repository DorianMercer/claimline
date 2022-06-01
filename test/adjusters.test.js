'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/adjusters');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', email: 'sample', license_no: 'sample', active: true });
check(repo.get(store, row.id).id === row.id, 'adjusters create/get');
check(repo.list(store).length === 1, 'adjusters list');
