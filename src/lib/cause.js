'use strict';
const LABEL = { fire: 'Fire', water: 'Water damage', theft: 'Theft', wind: 'Wind/hail', liability: 'Liability', auto: 'Auto', other: 'Other' };
function label(c) { return LABEL[c] || c; }
module.exports = { LABEL, label };
