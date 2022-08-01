'use strict';
function days(reportedIso, now) { return Math.max(0, Math.round((Date.parse(now) - Date.parse(reportedIso)) / 86400000)); }
module.exports = { days };
