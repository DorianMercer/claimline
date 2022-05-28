'use strict';

// Repository for `coverages`.
function create(store, data) {
  return store.insert('coverages', {
    org_id: data.org_id,
    code: data.code,
    name: data.name,
    per_occurrence_limit_cents: data.per_occurrence_limit_cents,
    deductible_cents: data.deductible_cents,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('coverages', id);
}

function list(store) {
  return store.all('coverages');
}

function byOrg(store, orgId) {
  return store.find('coverages', (c) => c.org_id === orgId);
}

function byCode(store, code) {
  return store.findOne('coverages', (c) => c.code === code);
}

function update(store, id, patch) {
  return store.update('coverages', id, patch);
}

function remove(store, id) {
  return store.remove('coverages', id);
}

module.exports = { create, get, list, byOrg, byCode, update, remove };
