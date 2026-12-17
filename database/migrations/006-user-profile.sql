-- Users as the Admin Panel's Manage Users screen keeps them: a phone number, the 'user' role (app users, who cannot
-- open the admin panel) and the time of the last change.
-- Safe to run more than once: mysql -u root infonewdb < database/migrations/006-user-profile.sql

ALTER TABLE tbl_users
  ADD COLUMN IF NOT EXISTS phone VARCHAR(20) NULL DEFAULT NULL AFTER emailId,
  MODIFY role ENUM('admin','editor','user') NOT NULL DEFAULT 'user',
  ADD COLUMN IF NOT EXISTS updatedOn DATETIME NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() AFTER craetedOn,
  ADD UNIQUE KEY IF NOT EXISTS uq_users_phone (phone);
