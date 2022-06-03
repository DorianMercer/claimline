CREATE TABLE policies (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  policyholder_id BIGINT NOT NULL REFERENCES policyholders(id),
  policy_number TEXT NOT NULL UNIQUE,
  annual_premium_cents BIGINT NOT NULL,
  effective_date TIMESTAMPTZ NOT NULL,
  expiration_date TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL DEFAULT 'active'
);
