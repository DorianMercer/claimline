'use strict';
function compact(cents) { const d = cents / 100; if (d >= 1e6) return '$' + (d / 1e6).toFixed(1).replace(/\.0$/, '') + 'M'; if (d >= 1e3) return '$' + Math.round(d / 1e3) + 'k'; return '$' + d.toFixed(0); }
module.exports = { compact };
