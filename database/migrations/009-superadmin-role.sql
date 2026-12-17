-- 009: one role only. Admin, Editor and User are replaced by Super Admin ('superadmin'): every account,
-- whatever its role was, becomes a Super Admin and can use the whole Admin Panel, including Manage Users.
-- Accounts keep their passwords and their active/inactive status. Safe to run again.

-- Let the column hold the new value next to the old ones, then move every account to it.
ALTER TABLE `tbl_users`
  MODIFY `role` enum('admin','editor','user','superadmin') NOT NULL DEFAULT 'superadmin';

UPDATE `tbl_users` SET `role` = 'superadmin' WHERE `role` <> 'superadmin';

-- Only the one role is left.
ALTER TABLE `tbl_users`
  MODIFY `role` enum('superadmin') NOT NULL DEFAULT 'superadmin';
