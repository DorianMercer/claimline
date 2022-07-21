CREATE TABLE subrogations (
  id BIGSERIAL PRIMARY KEY,
  claim_id BIGINT NOT NULL REFERENCES claims(id),
  against TEXT NOT NULL,
  demand_cents BIGINT NOT NULL DEFAULT 0,
  recovered_cents BIGINT NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'open'
);
