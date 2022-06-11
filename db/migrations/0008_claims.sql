CREATE TABLE claims (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  policy_id BIGINT NOT NULL REFERENCES policies(id),
  adjuster_id BIGINT REFERENCES adjusters(id),
  claim_number TEXT NOT NULL UNIQUE,
  cause TEXT NOT NULL DEFAULT 'other',
  loss_date TIMESTAMPTZ,
  reported_date TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'open',
  closed_date TIMESTAMPTZ
);
