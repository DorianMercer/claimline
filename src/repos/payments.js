'use strict';

// Repository for `payments`.
function create(store, data) {
  return store.insert('payments', {
    claim_id: data.claim_id,
    coverage_id: data.coverage_id,
    payee: data.payee,
    kind: data.kind,
    amount_cents: data.amount_cents,
    paid_at: data.paid_at,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('payments', id);
}

function list(store) {
  return store.all('payments');
}

function byClaim(store, claimId) {
  return store.find('payments', (p) => p.claim_id === claimId);
}

function update(store, id, patch) {
  return store.update('payments', id, patch);
}

function remove(store, id) {
  return store.remove('payments', id);
}

module.exports = { create, get, list, byClaim, update, remove };
