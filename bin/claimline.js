#!/usr/bin/env node
'use strict';
const { earnedPremium, unearnedPremium } = require('../src/services/proration');
function main(argv) {
  if (argv[0] === 'earned' && argv[4]) {
    const [, premium, eff, exp, asOf] = argv;
    console.log('earned:   $' + (earnedPremium(Number(premium), eff, exp, asOf) / 100).toFixed(2));
    console.log('unearned: $' + (unearnedPremium(Number(premium), eff, exp, asOf) / 100).toFixed(2));
  } else {
    console.log('usage: claimline earned <annualCents> <effIso> <expIso> <asOfIso>');
  }
}
main(process.argv.slice(2));
