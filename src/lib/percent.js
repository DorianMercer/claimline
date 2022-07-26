'use strict';
function pct(part, total) { return total ? Math.round((part / total) * 1000) / 10 : 0; }
module.exports = { pct };
