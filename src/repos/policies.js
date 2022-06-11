'use strict';

// Repository for `policies`.
function create(store, data) {
  return store.insert('policies', {
    org_id: data.org_id,
    policyholder_id: data.policyholder_id,
    policy_number: data.policy_number,
    annual_premium_cents: data.annual_premium_cents,
    effective_date: data.effective_date,
    expiration_date: data.expiration_date,
    status: data.status,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('policies', id);
}

function list(store) {
  return store.all('policies');
}

function byOrg(store, orgId) {
  return store.find('policies', (p) => p.org_id === orgId);
}

function byPolicyholder(store, policyholderId) {
  return store.find('policies', (p) => p.policyholder_id === policyholderId);
}

function byNumber(store, number) {
  return store.findOne('policies', (p) => p.policy_number === number);
}

function update(store, id, patch) {
  return store.update('policies', id, patch);
}

function remove(store, id) {
  return store.remove('policies', id);
}

module.exports = { create, get, list, byOrg, byPolicyholder, byNumber, update, remove };
