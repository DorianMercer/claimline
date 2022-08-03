'use strict';
function valid(e) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(e)); }
module.exports = { valid };
