'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/activities');

const store = new Store();
const row = repo.create(store, { org_id: 1, claim_id: 1, actor: 'sample', kind: 'sample', detail: 'sample' });
check(repo.get(store, row.id).id === row.id, 'activities create/get');
check(repo.list(store).length === 1, 'activities list');
