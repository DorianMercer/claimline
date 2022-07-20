'use strict';

// Repository for `notes`.
function create(store, data) {
  return store.insert('notes', {
    claim_id: data.claim_id,
    author: data.author,
    body: data.body,
    at: data.at,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('notes', id);
}

function list(store) {
  return store.all('notes');
}

function byClaim(store, claimId) {
  return store.find('notes', (n) => n.claim_id === claimId);
}

function update(store, id, patch) {
  return store.update('notes', id, patch);
}

function remove(store, id) {
  return store.remove('notes', id);
}

module.exports = { create, get, list, byClaim, update, remove };
