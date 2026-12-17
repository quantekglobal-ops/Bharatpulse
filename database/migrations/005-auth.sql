-- Sign-in for the Admin Panel: a role and last sign-in time on tbl_users, unique email and username,
-- and tbl_user_sessions for the tokens the REST API hands out.
-- Safe to run more than once: mysql -u root infonewdb < database/migrations/005-auth.sql

ALTER TABLE tbl_users
  ADD COLUMN IF NOT EXISTS role ENUM('admin','editor') NOT NULL DEFAULT 'admin' AFTER password_hash,
  ADD COLUMN IF NOT EXISTS lastLoginOn DATETIME NULL DEFAULT NULL AFTER status,
  ADD UNIQUE KEY IF NOT EXISTS uq_users_email (emailId),
  ADD UNIQUE KEY IF NOT EXISTS uq_users_username (username);

-- One row per sign-in. Only a SHA-256 hash of the token is kept, so a copy of this table cannot be used to sign in.
-- Times are UTC.
CREATE TABLE IF NOT EXISTS tbl_user_sessions (
  sessionId   INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  userId      INT(11) UNSIGNED NOT NULL,
  token_hash  CHAR(64) NOT NULL,
  createdOn   DATETIME NOT NULL,
  expiresOn   DATETIME NOT NULL,
  revokedOn   DATETIME NULL DEFAULT NULL COMMENT 'Set on sign-out',
  ipAddress   VARCHAR(45) NULL DEFAULT NULL,
  userAgent   VARCHAR(255) NULL DEFAULT NULL,
  PRIMARY KEY (sessionId),
  UNIQUE KEY uq_sessions_token (token_hash),
  KEY ix_sessions_user (userId),
  CONSTRAINT fk_sessions_user FOREIGN KEY (userId) REFERENCES tbl_users (userId) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
