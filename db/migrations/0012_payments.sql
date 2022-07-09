CREATE TABLE payments (
  id BIGSERIAL PRIMARY KEY,
  claim_id BIGINT NOT NULL REFERENCES claims(id),
  coverage_id BIGINT REFERENCES coverages(id),
  payee TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'indemnity',
  amount_cents BIGINT NOT NULL,
  paid_at TIMESTAMPTZ
);
