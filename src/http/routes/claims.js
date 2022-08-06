'use strict';
const express = require('express');
const claimLines = require('../../repos/claim_lines');
const coverages = require('../../repos/coverages');
const { adjudicateOccurrence } = require('../../services/adjudication');
module.exports = function (store) {
  const router = express.Router();
  router.get('/:id/adjudicate/:coverageId', (req, res) => {
    const lines = claimLines.byClaim(store, Number(req.params.id)).filter((l) => l.coverage_id === Number(req.params.coverageId));
    const cov = coverages.get(store, Number(req.params.coverageId));
    if (!cov) return res.status(404).json({ error: 'no coverage' });
    res.json(adjudicateOccurrence(lines, cov));
  });
  return router;
};
