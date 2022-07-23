'use strict';
const { Store } = require('../src/store');
const organizations = require('../src/repos/organizations');
const policyholders = require('../src/repos/policyholders');
const adjusters = require('../src/repos/adjusters');
const coverages = require('../src/repos/coverages');
const policies = require('../src/repos/policies');
const claims = require('../src/repos/claims');
const claimLines = require('../src/repos/claim_lines');
const reserves = require('../src/repos/reserves');
const payments = require('../src/repos/payments');
const { adjudicateOccurrence } = require('../src/services/adjudication');
const { earnedPremium } = require('../src/services/proration');
const { outstanding, incurred } = require('../src/services/reserving');
const { lossRatio } = require('../src/services/metrics');

const store = new Store();
const org = organizations.create(store, { name: 'Beacon Mutual', slug: 'beacon' });
const ph = policyholders.create(store, { org_id: org.id, name: 'Ada Okafor', state: 'MA' });
const adj = adjusters.create(store, { org_id: org.id, name: 'Rosa Diaz', email: 'rosa@beacon.test', active: true });
const cov = coverages.create(store, { org_id: org.id, code: 'DWELL', name: 'Dwelling', per_occurrence_limit_cents: 25000000, deductible_cents: 100000 });
const pol = policies.create(store, { org_id: org.id, policyholder_id: ph.id, policy_number: 'HO-100045', annual_premium_cents: 120000, effective_date: '2023-01-01T00:00:00Z', expiration_date: '2024-01-01T00:00:00Z', status: 'active' });

// a fire claim with two damage lines under one $1,000 deductible
const claim = claims.create(store, { org_id: org.id, policy_id: pol.id, adjuster_id: adj.id, claim_number: 'CL-2023-0007', cause: 'fire', loss_date: '2023-06-01T00:00:00Z', reported_date: '2023-06-02T00:00:00Z', status: 'open' });
claimLines.create(store, { claim_id: claim.id, coverage_id: cov.id, description: 'Kitchen', amount_claimed_cents: 60000, status: 'pending' });
claimLines.create(store, { claim_id: claim.id, coverage_id: cov.id, description: 'Roof', amount_claimed_cents: 800000, status: 'pending' });
const adj1 = adjudicateOccurrence(claimLines.byClaim(store, claim.id), cov);
// deductible 100000 absorbed: line1 60000 -> ded 60000; line2 800000 -> ded 40000 + pay 760000
check(adj1.totalDeductible === 100000, 'one deductible across both damage lines');
check(adj1.totalPayable === 760000, 'net payable after the shared deductible');

reserves.create(store, { claim_id: claim.id, kind: 'indemnity', amount_cents: adj1.totalPayable });
payments.create(store, { claim_id: claim.id, payee: ph.name, kind: 'indemnity', amount_cents: 500000 });
check(outstanding(store, claim.id) === 260000, 'outstanding reserve after a partial payment');
check(incurred(store, claim.id) === 760000, 'incurred equals the reserved loss');

const earned = earnedPremium(pol.annual_premium_cents, pol.effective_date, pol.expiration_date, '2023-07-02T00:00:00Z');
check(earned > 55000 && earned < 65000, 'about half the annual premium earned by mid-year');
check(lossRatio(incurred(store, claim.id), earned) > 100, 'a large single loss runs a heavy loss ratio');
