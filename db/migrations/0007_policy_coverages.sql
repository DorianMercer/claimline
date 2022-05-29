CREATE TABLE policy_coverages (
  id BIGSERIAL PRIMARY KEY,
  policy_id BIGINT NOT NULL REFERENCES policies(id),
  coverage_id BIGINT NOT NULL REFERENCES coverages(id),
  limit_cents BIGINT NOT NULL,
  deductible_cents BIGINT NOT NULL DEFAULT 0
);
