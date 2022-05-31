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

module.exports = { create, get };
