'use strict';

// Repository for `policy_coverages`.
function create(store, data) {
  return store.insert('policy_coverages', {
    policy_id: data.policy_id,
    coverage_id: data.coverage_id,
    limit_cents: data.limit_cents,
    deductible_cents: data.deductible_cents,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('policy_coverages', id);
}

function list(store) {
  return store.all('policy_coverages');
}

module.exports = { create, get, list };
