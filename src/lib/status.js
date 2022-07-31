'use strict';
const COLORS = { open: '#0f766e', investigating: '#d97706', reserved: '#4f46e5', paid: '#059669', closed: '#64748b', denied: '#dc2626' };
function color(s) { return COLORS[s] || '#64748b'; }
module.exports = { COLORS, color };
