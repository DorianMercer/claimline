'use strict';

// Repository for `reserves`.
function create(store, data) {
  return store.insert('reserves', {
    claim_id: data.claim_id,
    coverage_id: data.coverage_id,
    kind: data.kind,
    amount_cents: data.amount_cents,
    set_at: data.set_at,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('reserves', id);
}

function list(store) {
  return store.all('reserves');
}

function byClaim(store, claimId) {
  return store.find('reserves', (r) => r.claim_id === claimId);
}

function update(store, id, patch) {
  return store.update('reserves', id, patch);
}

function remove(store, id) {
  return store.remove('reserves', id);
}

module.exports = { create, get, list, byClaim, update, remove };
