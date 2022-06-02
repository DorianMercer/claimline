CREATE TABLE adjusters (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  license_no TEXT,
  active BOOLEAN NOT NULL DEFAULT true
);
