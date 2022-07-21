'use strict';

const reserves = require('../repos/reserves');
const payments = require('../repos/payments');

function sum(rows) {
  return rows.reduce((a, r) => a + Number(r.amount_cents), 0);
}

// Outstanding case reserve for a claim = set reserves - payments made (never below zero).
function outstanding(store, claimId) {
  return Math.max(0, sum(reserves.byClaim(store, claimId)) - sum(payments.byClaim(store, claimId)));
}

// Total incurred = amounts paid + the remaining outstanding reserve.
function incurred(store, claimId) {
  return sum(payments.byClaim(store, claimId)) + outstanding(store, claimId);
}

// Paid-to-date for a claim.
function paid(store, claimId) {
  return sum(payments.byClaim(store, claimId));
}

module.exports = { outstanding, incurred, paid };
