'use strict';

// Repository for `activities`.
function create(store, data) {
  return store.insert('activities', {
    org_id: data.org_id,
    claim_id: data.claim_id,
    actor: data.actor,
    kind: data.kind,
    detail: data.detail,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('activities', id);
}

function list(store) {
  return store.all('activities');
}

function byClaim(store, claimId) {
  return store.find('activities', (a) => a.claim_id === claimId);
}

function update(store, id, patch) {
  return store.update('activities', id, patch);
}

function remove(store, id) {
  return store.remove('activities', id);
}

module.exports = { create, get, list, byClaim, update, remove };
