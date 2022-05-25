'use strict';

// Repository for `adjusters`.
function create(store, data) {
  return store.insert('adjusters', {
    org_id: data.org_id,
    name: data.name,
    email: data.email,
    license_no: data.license_no,
    active: data.active,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('adjusters', id);
}

function list(store) {
  return store.all('adjusters');
}

function byOrg(store, orgId) {
  return store.find('adjusters', (a) => a.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('adjusters', id, patch);
}

function remove(store, id) {
  return store.remove('adjusters', id);
}

module.exports = { create, get, list, byOrg, update, remove };
