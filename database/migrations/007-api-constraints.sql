-- 007: what the REST API (../../RestApis) relies on for states, cities, categories and sub categories.
-- Only adds columns, unique keys and foreign keys: no table or column is dropped or renamed, no row is changed.
-- Safe to run again. Before running on a copy with other data, check it has no duplicate names or slugs
-- and no city or sub category pointing at a missing state or category: the keys below would refuse them.

-- States: one per name and per slug; when each was last changed.
ALTER TABLE `tbl_states`
  ADD COLUMN IF NOT EXISTS `updatedOn` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() AFTER `createdOn`,
  ADD UNIQUE KEY IF NOT EXISTS `uq_states_name` (`stateName`),
  ADD UNIQUE KEY IF NOT EXISTS `uq_states_slug` (`state_slug`);

-- Cities: stateId takes the same type as tbl_states.stateId, so it can reference it.
ALTER TABLE `tbl_cities`
  MODIFY `stateId` int(11) unsigned NOT NULL,
  ADD COLUMN IF NOT EXISTS `updatedOn` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() AFTER `createdOn`,
  ADD UNIQUE KEY IF NOT EXISTS `uq_cities_state_name` (`stateId`, `city_name`),
  ADD UNIQUE KEY IF NOT EXISTS `uq_cities_slug` (`city_slug`);

ALTER TABLE `tbl_cities`
  ADD CONSTRAINT `fk_cities_state` FOREIGN KEY IF NOT EXISTS (`stateId`) REFERENCES `tbl_states` (`stateId`);

-- Categories: one per name and per slug.
ALTER TABLE `tbl_categories`
  ADD UNIQUE KEY IF NOT EXISTS `uq_categories_name` (`cat_name`),
  ADD UNIQUE KEY IF NOT EXISTS `uq_categories_slug` (`cat_slug`);

-- Sub categories: names are unique within their category, slugs everywhere.
ALTER TABLE `tbl_subcategories`
  ADD UNIQUE KEY IF NOT EXISTS `uq_subcategories_cat_name` (`catId`, `subcat_name`),
  ADD UNIQUE KEY IF NOT EXISTS `uq_subcategories_slug` (`subcat_slug`);

ALTER TABLE `tbl_subcategories`
  ADD CONSTRAINT `fk_subcategories_category` FOREIGN KEY IF NOT EXISTS (`catId`) REFERENCES `tbl_categories` (`catId`);
