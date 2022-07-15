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

module.exports = { create, get, list };
