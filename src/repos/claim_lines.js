'use strict';

// Repository for `claim_lines`.
function create(store, data) {
  return store.insert('claim_lines', {
    claim_id: data.claim_id,
    coverage_id: data.coverage_id,
    description: data.description,
    amount_claimed_cents: data.amount_claimed_cents,
    amount_payable_cents: data.amount_payable_cents,
    status: data.status,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('claim_lines', id);
}

function list(store) {
  return store.all('claim_lines');
}

function byClaim(store, claimId) {
  return store.find('claim_lines', (l) => l.claim_id === claimId);
}

function byCoverage(store, coverageId) {
  return store.find('claim_lines', (l) => l.coverage_id === coverageId);
}

function update(store, id, patch) {
  return store.update('claim_lines', id, patch);
}

function remove(store, id) {
  return store.remove('claim_lines', id);
}

module.exports = { create, get, list, byClaim, byCoverage, update, remove };
