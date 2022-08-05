'use strict';
const _c = {};
function inc(n, by) { _c[n] = (_c[n] || 0) + (by || 1); }
function snapshot() { return Object.assign({}, _c); }
module.exports = { inc, snapshot };
