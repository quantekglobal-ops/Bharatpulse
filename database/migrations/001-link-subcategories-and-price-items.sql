-- 2026-12-14: lets sub categories belong to a category, and prices name their item and unit.
-- price_date held a decimal and item_price a whole number; they become a date and a price with paise.
-- Run once, on the tables while empty or holding valid values.

ALTER TABLE tbl_subcategories
  ADD COLUMN catId INT(11) UNSIGNED NOT NULL AFTER subcat_id,
  ADD KEY ix_subcategories_cat (catId),
  -- The zero-date default is refused in strict mode; the current time, as in the other tables.
  MODIFY updatedon DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

ALTER TABLE tbl_prices
  ADD COLUMN item_name VARCHAR(100) NOT NULL AFTER subcat_id,
  ADD COLUMN unit VARCHAR(20) NOT NULL DEFAULT '' COMMENT 'e.g. L, Kg, 10 Grams; empty for index points' AFTER item_name,
  MODIFY item_price DECIMAL(12,2) NOT NULL,
  MODIFY price_date DATE NOT NULL,
  MODIFY stateId INT(10) NOT NULL COMMENT '0: the price holds across India',
  MODIFY cityId INT(10) NOT NULL COMMENT '0: the price holds across the state',
  ADD KEY ix_prices_lookup (subcat_id, stateId, cityId, price_date);
