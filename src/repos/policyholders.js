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

function byOrg(store, orgId) {
  return store.find('policyholders', (p) => p.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('policyholders', id, patch);
}

function remove(store, id) {
  return store.remove('policyholders', id);
}

module.exports = { create, get, list, byOrg, update, remove };
