ALTER TABLE password_reset_requests
ADD COLUMN browser_token_hash TEXT;

CREATE INDEX password_reset_requests_expiry_idx
ON password_reset_requests(expires_at); 
