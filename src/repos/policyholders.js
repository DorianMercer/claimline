'use strict';

// Repository for `policyholders`.
function create(store, data) {
  return store.insert('policyholders', {
    org_id: data.org_id,
    name: data.name,
    email: data.email,
    phone: data.phone,
    state: data.state,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('policyholders', id);
}

function list(store) {
  return store.all('policyholders');
}

module.exports = { create, get, list };
