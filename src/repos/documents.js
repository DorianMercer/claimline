'use strict';

// Repository for `documents`.
function create(store, data) {
  return store.insert('documents', {
    claim_id: data.claim_id,
    name: data.name,
    kind: data.kind,
    bytes: data.bytes,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('documents', id);
}

function list(store) {
  return store.all('documents');
}

function byClaim(store, claimId) {
  return store.find('documents', (d) => d.claim_id === claimId);
}

function update(store, id, patch) {
  return store.update('documents', id, patch);
}

function remove(store, id) {
  return store.remove('documents', id);
}

module.exports = { create, get, list, byClaim, update, remove };
