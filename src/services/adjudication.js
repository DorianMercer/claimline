'use strict';

// Adjudicate one claim line against coverage terms. `coverage` supplies
// { per_occurrence_limit_cents, deductible_cents }. When a per-occurrence deductible is
// being shared across several lines, pass how much of it is still unmet in
// `deductibleRemainingCents`. Returns the deductible applied and the payable amount.
function adjudicateLine(amountClaimedCents, coverage, deductibleRemainingCents) {
  const claimed = Math.max(0, Number(amountClaimedCents));
  const limit = Number(coverage.per_occurrence_limit_cents);
  const ded = deductibleRemainingCents == null ? Number(coverage.deductible_cents) : deductibleRemainingCents;
  if (claimed === 0) return { covered: false, deductibleApplied: 0, payable: 0, reason: 'no loss' };
  const deductibleApplied = Math.min(ded, claimed);
  const afterDeductible = claimed - deductibleApplied;
  const payable = Math.min(afterDeductible, limit);
  const reason = payable === 0 ? 'below deductible' : payable < afterDeductible ? 'capped at limit' : 'paid in full';
  return { covered: payable > 0, deductibleApplied, payable, reason };
}

// Adjudicate all lines of one occurrence, sharing a single per-occurrence deductible AND
// a single per-occurrence limit across the lines in order.
function adjudicateOccurrence(lines, coverage) {
  let dedRemaining = Number(coverage.deductible_cents);
  let limitRemaining = Number(coverage.per_occurrence_limit_cents);
  let totalPayable = 0;
  let totalDeductible = 0;
  const results = [];
  for (let i = 0; i < lines.length; i++) {
    const claimed = Math.max(0, Number(lines[i].amount_claimed_cents));
    const dedApplied = Math.min(dedRemaining, claimed);
    const afterDed = claimed - dedApplied;
    const payable = Math.min(afterDed, limitRemaining);
    dedRemaining -= dedApplied;
    limitRemaining -= payable;
    totalDeductible += dedApplied;
    totalPayable += payable;
    results.push({ payable, deductibleApplied: dedApplied });
  }
  return { totalPayable, totalDeductible, deductibleExhausted: dedRemaining === 0, results };
}

module.exports = { adjudicateLine, adjudicateOccurrence };
