'use strict';
const { adjudicateLine, adjudicateOccurrence } = require('../src/services/adjudication');
const cov = { per_occurrence_limit_cents: 5000000, deductible_cents: 50000 };
// $1,000 loss, $500 deductible, $50k limit -> pay $500
let r = adjudicateLine(100000, cov);
check(r.payable === 50000 && r.deductibleApplied === 50000 && r.reason === 'paid in full', 'deductible applied, paid in full');
// $400 loss below the $500 deductible -> nothing payable
r = adjudicateLine(40000, cov);
check(r.payable === 0 && r.covered === false && r.reason === 'below deductible', 'below deductible');
// $100k loss capped at the $50k limit (after deductible)
r = adjudicateLine(10000000, cov);
check(r.payable === 5000000 && r.reason === 'capped at limit', 'capped at per-occurrence limit');
// occurrence: one deductible shared across two lines
const occ = adjudicateOccurrence([{ amount_claimed_cents: 40000 }, { amount_claimed_cents: 80000 }], cov);
check(occ.totalDeductible === 50000, 'single deductible shared across lines');
check(occ.totalPayable === 70000, 'first line absorbs deductible, second pays the rest');
check(occ.deductibleExhausted === true, 'deductible fully met');
// shared limit across lines
const occ2 = adjudicateOccurrence([{ amount_claimed_cents: 4000000 }, { amount_claimed_cents: 4000000 }], { per_occurrence_limit_cents: 5000000, deductible_cents: 0 });
check(occ2.totalPayable === 5000000, 'per-occurrence limit shared across lines');
