'use strict';
const { Store } = require('../src/store');
const organizations = require('../src/repos/organizations');
const coverages = require('../src/repos/coverages');
function seed(store) {
  store = store || new Store();
  const org = organizations.create(store, { name: 'Beacon Mutual', slug: 'beacon' });
  [['DWELL', 'Dwelling', 25000000, 100000], ['CONTENTS', 'Personal Property', 10000000, 50000], ['LIABILITY', 'Personal Liability', 30000000, 0]]
    .forEach(([code, name, limit, ded]) => coverages.create(store, { org_id: org.id, code, name, per_occurrence_limit_cents: limit, deductible_cents: ded }));
  return store;
}
module.exports = { seed };
if (require.main === module) { seed(); console.log('seeded demo carrier'); }
