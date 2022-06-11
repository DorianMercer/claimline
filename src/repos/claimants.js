'use strict';

// Repository for `claimants`.
function create(store, data) {
  return store.insert('claimants', {
    claim_id: data.claim_id,
    name: data.name,
    role: data.role,
    represented: data.represented,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('claimants', id);
}

function list(store) {
  return store.all('claimants');
}

function byClaim(store, claimId) {
  return store.find('claimants', (c) => c.claim_id === claimId);
}

function update(store, id, patch) {
  return store.update('claimants', id, patch);
}

function remove(store, id) {
  return store.remove('claimants', id);
}

module.exports = { create, get, list, byClaim, update, remove };
