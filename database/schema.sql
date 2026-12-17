-- infonow Admin: the structure of the infonewdb tables (MariaDB 10.4), taken from the database on 2026-12-16
-- with mysqldump --no-data, after the migrations in migrations/.
-- Creates empty tables: mysql -u root infonewdb < database/schema.sql   then load seed.sql for sample data.
-- Status columns: 1 / 'active' shown in the app, 0 / 'inactive' hidden. In tbl_prices, stateId 0 means
-- across India and cityId 0 across the state.


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
DROP TABLE IF EXISTS `activity_log`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `activity_log` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `message` varchar(255) NOT NULL,
  `user_id` varchar(64) DEFAULT NULL,
  `actor` varchar(60) NOT NULL,
  `at` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `ix_activity_log_at` (`at`),
  KEY `fk_activity_log_user` (`user_id`),
  CONSTRAINT `fk_activity_log_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `tbl_ad_clicks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_ad_clicks` (
  `click_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `ad_id` int(11) unsigned NOT NULL,
  `position_id` int(11) unsigned DEFAULT NULL,
  `visitor_hash` char(64) DEFAULT NULL,
  `clickedOn` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`click_id`),
  KEY `ix_ad_clicks_ad` (`ad_id`,`clickedOn`),
  KEY `ix_ad_clicks_position` (`position_id`),
  CONSTRAINT `fk_ad_clicks_ad` FOREIGN KEY (`ad_id`) REFERENCES `tbl_ads` (`ad_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_ad_clicks_position` FOREIGN KEY (`position_id`) REFERENCES `tbl_ad_positions` (`position_id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `tbl_ad_placements`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_ad_placements` (
  `placement_id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `ad_id` int(11) unsigned NOT NULL,
  `position_id` int(11) unsigned NOT NULL,
  `ad_type` enum('image','sponsored') NOT NULL,
  `createdOn` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`placement_id`),
  UNIQUE KEY `uq_ad_placements` (`ad_id`,`position_id`),
  KEY `ix_ad_placements_position` (`position_id`,`ad_type`),
  KEY `fk_ad_placements_ad` (`ad_id`,`ad_type`),
  CONSTRAINT `fk_ad_placements_ad` FOREIGN KEY (`ad_id`, `ad_type`) REFERENCES `tbl_ads` (`ad_id`, `ad_type`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_ad_placements_position` FOREIGN KEY (`position_id`, `ad_type`) REFERENCES `tbl_ad_positions` (`position_id`, `ad_type`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `tbl_ad_positions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_ad_positions` (
  `position_id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `position_key` varchar(50) NOT NULL,
  `position_name` varchar(100) NOT NULL,
  `screen_name` varchar(50) NOT NULL,
  `ad_type` enum('image','sponsored') NOT NULL,
  `is_wide` enum('Y','N') NOT NULL DEFAULT 'N',
  `position_status` int(1) NOT NULL DEFAULT 1,
  `updatedOn` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `createdOn` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`position_id`),
  UNIQUE KEY `uq_ad_positions_key` (`position_key`),
  UNIQUE KEY `uq_ad_positions_type` (`position_id`,`ad_type`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `tbl_ads`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_ads` (
  `ad_id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `ad_type` enum('image','sponsored') NOT NULL,
  `ad_title` varchar(150) NOT NULL,
  `ad_badge` varchar(40) DEFAULT NULL,
  `ad_subtitle` varchar(200) DEFAULT NULL,
  `image_path` varchar(255) DEFAULT NULL,
  `mobile_image_path` varchar(255) DEFAULT NULL,
  `alt_text` varchar(255) DEFAULT NULL,
  `catId` int(11) unsigned DEFAULT NULL,
  `link_url` varchar(500) DEFAULT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `sort_order` int(11) NOT NULL DEFAULT 0,
  `ad_status` int(1) NOT NULL DEFAULT 1,
  `createdBy` varchar(64) DEFAULT NULL,
  `updatedOn` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `createdOn` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`ad_id`),
  UNIQUE KEY `uq_ads_type` (`ad_id`,`ad_type`),
  KEY `ix_ads_running` (`ad_status`,`start_date`,`end_date`),
  KEY `ix_ads_category` (`catId`),
  CONSTRAINT `fk_ads_category` FOREIGN KEY (`catId`) REFERENCES `tbl_categories` (`catId`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `chk_ads_image` CHECK (`ad_type` <> 'image' or `image_path` is not null and `alt_text` is not null),
  CONSTRAINT `chk_ads_sponsored` CHECK (`ad_type` <> 'sponsored' or `ad_badge` is not null and `ad_subtitle` is not null),
  CONSTRAINT `chk_ads_link` CHECK (`catId` is not null or `link_url` is not null),
  CONSTRAINT `chk_ads_dates` CHECK (`start_date` is null or `end_date` is null or `end_date` >= `start_date`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `tbl_categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_categories` (
  `catId` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `cat_name` varchar(50) NOT NULL,
  `cat_slug` varchar(50) NOT NULL,
  `cat_icon` varchar(50) NOT NULL,
  `cat_color` varchar(10) NOT NULL,
  `cat_order` int(4) NOT NULL DEFAULT 1,
  `is_subcategory` enum('Y','N') NOT NULL DEFAULT 'Y',
  `is_graph` enum('Y','N') NOT NULL DEFAULT 'Y',
  `description` text NOT NULL,
  `cat_status` int(1) NOT NULL DEFAULT 1,
  `updatedOn` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `createdOn` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`catId`),
  UNIQUE KEY `uq_categories_name` (`cat_name`),
  UNIQUE KEY `uq_categories_slug` (`cat_slug`)
) ENGINE=InnoDB AUTO_INCREMENT=34 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `tbl_cities`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_cities` (
  `cityId` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `stateId` int(11) unsigned NOT NULL,
  `city_name` varchar(50) NOT NULL,
  `city_slug` varchar(50) NOT NULL,
  `city_status` int(1) NOT NULL DEFAULT 1,
  `createdOn` datetime NOT NULL DEFAULT current_timestamp(),
  `updatedOn` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`cityId`),
  UNIQUE KEY `uq_cities_state_name` (`stateId`,`city_name`),
  UNIQUE KEY `uq_cities_slug` (`city_slug`),
  CONSTRAINT `fk_cities_state` FOREIGN KEY (`stateId`) REFERENCES `tbl_states` (`stateId`)
) ENGINE=InnoDB AUTO_INCREMENT=70 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `tbl_news`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_news` (
  `news_id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `catId` int(10) NOT NULL,
  `subcat_id` int(10) NOT NULL,
  `headline` varchar(255) NOT NULL,
  `summary` text NOT NULL,
  `source` varchar(255) NOT NULL,
  `source_url` varchar(255) NOT NULL,
  `published_on` date NOT NULL,
  `news_status` enum('active','inactive') NOT NULL,
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`news_id`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `tbl_prices`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_prices` (
  `item_id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `subcat_id` int(10) NOT NULL,
  `item_name` varchar(100) NOT NULL,
  `unit` varchar(20) NOT NULL DEFAULT '' COMMENT 'e.g. L, Kg, 10 Grams; empty for index points',
  `stateId` int(10) NOT NULL COMMENT '0: the price holds across India',
  `cityId` int(10) NOT NULL COMMENT '0: the price holds across the state',
  `item_price` decimal(12,2) NOT NULL,
  `price_date` date NOT NULL,
  `item_status` enum('active','inactive') NOT NULL,
  `updated_on` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `created_on` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`item_id`),
  KEY `ix_prices_lookup` (`subcat_id`,`stateId`,`cityId`,`price_date`)
) ENGINE=InnoDB AUTO_INCREMENT=236 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `tbl_seo_meta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_seo_meta` (
  `seo_id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `page_key` varchar(40) NOT NULL,
  `path` varchar(200) NOT NULL DEFAULT '',
  `meta_title` varchar(110) NOT NULL,
  `meta_description` varchar(300) NOT NULL,
  `meta_keywords` varchar(255) NOT NULL DEFAULT '',
  `canonical_url` varchar(500) NOT NULL DEFAULT '',
  `og_image` varchar(255) NOT NULL DEFAULT '',
  `robots_index` enum('Y','N') NOT NULL DEFAULT 'Y',
  `robots_follow` enum('Y','N') NOT NULL DEFAULT 'Y',
  `seo_status` int(1) NOT NULL DEFAULT 1,
  `updatedOn` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `createdOn` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`seo_id`),
  UNIQUE KEY `uq_seo_meta_page_path` (`page_key`,`path`),
  KEY `ix_seo_meta_path` (`path`)
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `tbl_states`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_states` (
  `stateId` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `stateName` varchar(50) NOT NULL,
  `state_status` int(1) NOT NULL DEFAULT 1,
  `state_slug` varchar(50) NOT NULL,
  `createdOn` datetime NOT NULL DEFAULT current_timestamp(),
  `updatedOn` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`stateId`),
  UNIQUE KEY `uq_states_name` (`stateName`),
  UNIQUE KEY `uq_states_slug` (`state_slug`)
) ENGINE=InnoDB AUTO_INCREMENT=41 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `tbl_subcategories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_subcategories` (
  `subcat_id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `catId` int(11) unsigned NOT NULL,
  `subcat_name` varchar(50) NOT NULL,
  `subcat_slug` varchar(50) NOT NULL,
  `subcat_order` int(4) NOT NULL DEFAULT 1,
  `subcat_status` int(1) NOT NULL DEFAULT 1,
  `updatedon` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `createdon` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`subcat_id`),
  UNIQUE KEY `uq_subcategories_cat_name` (`catId`,`subcat_name`),
  UNIQUE KEY `uq_subcategories_slug` (`subcat_slug`),
  KEY `ix_subcategories_cat` (`catId`),
  CONSTRAINT `fk_subcategories_category` FOREIGN KEY (`catId`) REFERENCES `tbl_categories` (`catId`)
) ENGINE=InnoDB AUTO_INCREMENT=63 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `tbl_users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tbl_users` (
  `userId` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `fullname` varchar(100) NOT NULL,
  `emailId` varchar(150) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `username` varchar(50) NOT NULL,
  `password_hash` varchar(100) NOT NULL,
  `role` enum('superadmin','admin') NOT NULL DEFAULT 'admin',
  `status` int(1) NOT NULL DEFAULT 1,
  `lastLoginOn` datetime DEFAULT NULL,
  `craetedOn` datetime NOT NULL DEFAULT current_timestamp(),
  `updatedOn` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`userId`),
  UNIQUE KEY `uq_users_email` (`emailId`),
  UNIQUE KEY `uq_users_username` (`username`),
  UNIQUE KEY `uq_users_phone` (`phone`)
) ENGINE=InnoDB AUTO_INCREMENT=315 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
  `id` varchar(64) NOT NULL,
  `name` varchar(60) NOT NULL,
  `email` varchar(254) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `role` enum('admin','editor','user') NOT NULL DEFAULT 'user',
  `password_hash` varchar(255) DEFAULT NULL,
  `status` enum('active','inactive') NOT NULL DEFAULT 'active',
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_email` (`email`),
  UNIQUE KEY `uq_users_phone` (`phone`),
  KEY `ix_users_role_status` (`role`,`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `vw_ad_click_totals`;
/*!50001 DROP VIEW IF EXISTS `vw_ad_click_totals`*/;
SET @saved_cs_client     = @@character_set_client;
SET character_set_client = utf8;
/*!50001 CREATE VIEW `vw_ad_click_totals` AS SELECT
 1 AS `ad_id`,
  1 AS `clicks`,
  1 AS `last_clickedOn` */;
SET character_set_client = @saved_cs_client;
/*!50001 DROP VIEW IF EXISTS `vw_ad_click_totals`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = cp850 */;
/*!50001 SET character_set_results     = cp850 */;
/*!50001 SET collation_connection      = cp850_general_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_ad_click_totals` AS select `a`.`ad_id` AS `ad_id`,count(`c`.`click_id`) AS `clicks`,max(`c`.`clickedOn`) AS `last_clickedOn` from (`tbl_ads` `a` left join `tbl_ad_clicks` `c` on(`c`.`ad_id` = `a`.`ad_id`)) group by `a`.`ad_id` */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

