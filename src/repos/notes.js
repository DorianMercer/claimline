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

module.exports = { create, get };
