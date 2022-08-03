'use strict';
function policyNo(line, seq) { return String(line).toUpperCase() + '-' + String(seq).padStart(6, '0'); }
module.exports = { policyNo };
