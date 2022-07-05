CREATE TABLE reserves (
  id BIGSERIAL PRIMARY KEY,
  claim_id BIGINT NOT NULL REFERENCES claims(id),
  coverage_id BIGINT REFERENCES coverages(id),
  kind TEXT NOT NULL DEFAULT 'indemnity',
  amount_cents BIGINT NOT NULL,
  set_at TIMESTAMPTZ
);
