CREATE TABLE coverages (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  per_occurrence_limit_cents BIGINT NOT NULL,
  deductible_cents BIGINT NOT NULL DEFAULT 0
);
