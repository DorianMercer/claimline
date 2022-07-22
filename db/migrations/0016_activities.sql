CREATE TABLE activities (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT,
  claim_id BIGINT REFERENCES claims(id),
  actor TEXT,
  kind TEXT NOT NULL,
  detail TEXT,
  at TIMESTAMPTZ NOT NULL DEFAULT now()
);
