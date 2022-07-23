'use strict';
const { lossRatio, combinedRatio, severity } = require('../src/services/metrics');
check(lossRatio(60000, 100000) === 60, 'loss ratio 60%');
check(lossRatio(1, 0) === 0, 'no earned premium -> 0');
check(combinedRatio(60000, 25000, 100000) === 85, 'combined ratio adds expenses');
check(severity(500000, 4) === 125000, 'average severity');
check(severity(500000, 0) === 0, 'no claims -> 0 severity');
