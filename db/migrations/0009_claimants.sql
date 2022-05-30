CREATE TABLE claimants (
  id BIGSERIAL PRIMARY KEY,
  claim_id BIGINT NOT NULL REFERENCES claims(id),
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'insured',
  represented BOOLEAN NOT NULL DEFAULT false
);
