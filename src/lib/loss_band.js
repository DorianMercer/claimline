'use strict';
function band(ratio) { if (ratio == null) return 'n/a'; if (ratio < 60) return 'healthy'; if (ratio < 80) return 'watch'; if (ratio < 100) return 'elevated'; return 'unprofitable'; }
module.exports = { band };
