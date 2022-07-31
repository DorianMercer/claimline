'use strict';
function claimNo(year, seq) { return 'CL-' + year + '-' + String(seq).padStart(4, '0'); }
module.exports = { claimNo };
