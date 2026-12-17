-- 010: two roles, Super Admin ('superadmin') and Admin ('admin'). Both can use the whole Admin Panel, including
-- Manage Users; the role is a label. New accounts default to 'admin'. Matches the change made by hand on
-- 2026-12-16 after 009. Safe to run again; changes no account's role.
ALTER TABLE `tbl_users`
  MODIFY `role` enum('superadmin','admin') NOT NULL DEFAULT 'admin';
