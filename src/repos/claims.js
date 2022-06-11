'use strict';

// Repository for `claims`.
function create(store, data) {
  return store.insert('claims', {
    org_id: data.org_id,
    policy_id: data.policy_id,
    adjuster_id: data.adjuster_id,
    claim_number: data.claim_number,
    cause: data.cause,
    loss_date: data.loss_date,
    reported_date: data.reported_date,
    status: data.status,
    closed_date: data.closed_date,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('claims', id);
}

function list(store) {
  return store.all('claims');
}

function byOrg(store, orgId) {
  return store.find('claims', (c) => c.org_id === orgId);
}

function byPolicy(store, policyId) {
  return store.find('claims', (c) => c.policy_id === policyId);
}

function byAdjuster(store, adjusterId) {
  return store.find('claims', (c) => c.adjuster_id === adjusterId);
}

function open(store, orgId) {
  return store.find('claims', (c) => c.org_id === orgId && c.status !== 'closed');
}

function update(store, id, patch) {
  return store.update('claims', id, patch);
}

function remove(store, id) {
  return store.remove('claims', id);
}

module.exports = { create, get, list, byOrg, byPolicy, byAdjuster, open, update, remove };
