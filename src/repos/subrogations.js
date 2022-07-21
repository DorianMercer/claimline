'use strict';

// Repository for `subrogations`.
function create(store, data) {
  return store.insert('subrogations', {
    claim_id: data.claim_id,
    against: data.against,
    demand_cents: data.demand_cents,
    recovered_cents: data.recovered_cents,
    status: data.status,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('subrogations', id);
}

function list(store) {
  return store.all('subrogations');
}

function byClaim(store, claimId) {
  return store.find('subrogations', (s) => s.claim_id === claimId);
}

function update(store, id, patch) {
  return store.update('subrogations', id, patch);
}

function remove(store, id) {
  return store.remove('subrogations', id);
}

module.exports = { create, get, list, byClaim, update, remove };
