-- 008: the REST API now signs in with JWT tokens (see RestApis/app/core/security.py), which are not stored,
-- so the session table from 005 is no longer used. It held no rows when this was written. Safe to run again.
DROP TABLE IF EXISTS `tbl_user_sessions`;
