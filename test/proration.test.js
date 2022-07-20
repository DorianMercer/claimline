'use strict';
const { daysBetween, earnedPremium, unearnedPremium, proratedEndorsement } = require('../src/services/proration');
check(daysBetween('2023-01-01T00:00:00Z', '2023-01-11T00:00:00Z') === 10, '10 days');
// half a 10-day term earned = half the premium
check(earnedPremium(120000, '2023-01-01T00:00:00Z', '2023-01-11T00:00:00Z', '2023-01-06T00:00:00Z') === 60000, 'half term earned');
check(unearnedPremium(120000, '2023-01-01T00:00:00Z', '2023-01-11T00:00:00Z', '2023-01-06T00:00:00Z') === 60000, 'unearned is the rest');
check(earnedPremium(120000, '2023-01-01T00:00:00Z', '2023-01-11T00:00:00Z', '2022-12-01T00:00:00Z') === 0, 'nothing earned before inception');
check(earnedPremium(120000, '2023-01-01T00:00:00Z', '2023-01-11T00:00:00Z', '2024-01-01T00:00:00Z') === 120000, 'fully earned past expiration');
// endorsement for the back half of the term
check(proratedEndorsement(120000, '2023-01-06T00:00:00Z', '2023-01-11T00:00:00Z', 10) === 60000, 'pro-rata endorsement');
