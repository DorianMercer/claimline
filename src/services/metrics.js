'use strict';

// Loss ratio = incurred losses / earned premium, as a percentage (one decimal).
function lossRatio(incurredCents, earnedPremiumCents) {
  if (!earnedPremiumCents) return 0;
  return Math.round((incurredCents / earnedPremiumCents) * 1000) / 10;
}

// Combined ratio adds the expense ratio on top of the loss ratio.
function combinedRatio(incurredCents, expenseCents, earnedPremiumCents) {
  if (!earnedPremiumCents) return 0;
  return Math.round(((incurredCents + expenseCents) / earnedPremiumCents) * 1000) / 10;
}

// Average claim severity = total incurred / number of claims.
function severity(totalIncurredCents, claimCount) {
  if (!claimCount) return 0;
  return Math.round(totalIncurredCents / claimCount);
}

module.exports = { lossRatio, combinedRatio, severity };
