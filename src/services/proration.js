'use strict';

const DAY = 86400000;

function daysBetween(fromIso, toIso) {
  return Math.round((Date.parse(toIso) - Date.parse(fromIso)) / DAY);
}

// Earned premium as of `asOf` over a policy term [effective, expiration], pro-rata by day.
function earnedPremium(annualCents, effIso, expIso, asOfIso) {
  const term = daysBetween(effIso, expIso);
  if (term <= 0) return 0;
  const elapsed = Math.min(term, Math.max(0, daysBetween(effIso, asOfIso)));
  return Math.round(annualCents * (elapsed / term));
}

// Unearned premium (the refundable portion on a mid-term cancellation).
function unearnedPremium(annualCents, effIso, expIso, asOfIso) {
  return annualCents - earnedPremium(annualCents, effIso, expIso, asOfIso);
}

// Pro-rata premium for a mid-term endorsement effective `fromIso` through expiration.
function proratedEndorsement(annualCents, fromIso, expIso, termDays) {
  if (termDays <= 0) return 0;
  const remaining = Math.min(termDays, Math.max(0, daysBetween(fromIso, expIso)));
  return Math.round(annualCents * (remaining / termDays));
}

module.exports = { daysBetween, earnedPremium, unearnedPremium, proratedEndorsement };
