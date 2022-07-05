CREATE TABLE claim_lines (
  id BIGSERIAL PRIMARY KEY,
  claim_id BIGINT NOT NULL REFERENCES claims(id),
  coverage_id BIGINT NOT NULL REFERENCES coverages(id),
  description TEXT NOT NULL,
  amount_claimed_cents BIGINT NOT NULL,
  amount_payable_cents BIGINT,
  status TEXT NOT NULL DEFAULT 'pending'
);
