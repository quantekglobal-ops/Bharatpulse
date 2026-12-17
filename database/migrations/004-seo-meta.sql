-- 2026-12-15: SEO meta data of the main app's pages. One row is a page type's default (path '') or one address's
-- own meta data, which replaces the default there. Titles and descriptions may hold placeholders such as {state},
-- filled in on each page; the admin panel lists which page can fill which (src/constants/seoPages.ts).
-- Safe to run again: the sample rows are added only where missing.

CREATE TABLE IF NOT EXISTS tbl_seo_meta (
  seo_id           INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  -- The page type, e.g. 'stateRates' for /states/:state/:category.
  page_key         VARCHAR(40)  NOT NULL,
  -- '' for the page type's default, else one address, e.g. '/states/telangana/fuel-prices'.
  path             VARCHAR(200) NOT NULL DEFAULT '',
  meta_title       VARCHAR(110) NOT NULL,
  meta_description VARCHAR(300) NOT NULL,
  meta_keywords    VARCHAR(255) NOT NULL DEFAULT '',
  -- '' for the page's own address.
  canonical_url    VARCHAR(500) NOT NULL DEFAULT '',
  -- Picture shown when the page is shared. '' for the site's default.
  og_image         VARCHAR(255) NOT NULL DEFAULT '',
  robots_index     ENUM('Y', 'N') NOT NULL DEFAULT 'Y',
  robots_follow    ENUM('Y', 'N') NOT NULL DEFAULT 'Y',
  seo_status       INT(1) NOT NULL DEFAULT 1,
  updatedOn        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  createdOn        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (seo_id),
  -- One default per page type, one row per address.
  UNIQUE KEY uq_seo_meta_page_path (page_key, path),
  KEY ix_seo_meta_path (path)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT IGNORE INTO tbl_seo_meta
  (page_key, path, meta_title, meta_description, meta_keywords, canonical_url, og_image, robots_index, robots_follow, seo_status)
VALUES
  ('home', '', '{site}: Daily Fuel, Gold, Vegetable & Market Prices in India', 'Today''s petrol, diesel, gold, silver, vegetable, grocery and market prices across Indian states and cities, updated daily.', 'daily prices india, petrol price today, gold rate today, vegetable prices', '', '', 'Y', 'Y', 1),
  ('states', '', 'State Wise Prices Today | {site}', 'Choose a state to see today''s fuel, food, gold and property prices in every city of it.', 'state wise prices, prices by state india', '', '', 'Y', 'Y', 1),
  ('stateRates', '', '{category} Prices in {state} Today, {date} | {site}', '{category} prices in every city of {state} for {date}: today''s rates and the change since yesterday.', '{category} price {state}, {category} rate today {state}', '', '', 'Y', 'Y', 1),
  ('cities', '', 'City Wise Prices Today | {site}', 'Today''s fuel, gold, vegetable and grocery prices in your city, all on one page.', 'city wise prices, prices in my city', '', '', 'Y', 'Y', 1),
  ('cityRates', '', '{category} Prices in {city}, {state} Today | {site}', 'Every {category} price in {city} for {date}, with today''s change and the {state} average.', '{category} price {city}, {category} rate today {city}', '', '', 'Y', 'Y', 1),
  ('trends', '', '{category} Price Trends & Chart | {site}', 'How {category} prices moved over the last week, month and year, with a chart and the highs and lows.', '{category} price trend, {category} price chart', '', '', 'Y', 'Y', 1),
  ('search', '', 'Live Prices, Jobs, Schemes & News | {site}', 'Search live prices, government jobs, schemes, Panchangam and news across every category.', 'live prices, govt jobs, govt schemes', '', '', 'Y', 'Y', 1),
  ('categoryFeed', '', '{category}: Live Data Today | {site}', 'The latest {category} figures and updates, refreshed through the day.', '{category} today, {category} live', '', '', 'Y', 'Y', 1),
  ('emiCalculator', '', 'EMI Calculator: Home, Car & Personal Loan EMI | {site}', 'Work out your monthly EMI, total interest and repayment schedule for any loan amount, rate and term.', 'emi calculator, loan emi calculator', '', '', 'Y', 'Y', 1),
  ('gstCalculator', '', 'GST Calculator: Add or Remove GST | {site}', 'Add GST to a price or take it out, at 5%, 12%, 18% or 28%, with CGST and SGST shown separately.', 'gst calculator, gst inclusive exclusive', '', '', 'Y', 'Y', 1),
  ('favourites', '', 'Your Favourites | {site}', 'The prices and records you saved.', '', '', '', 'N', 'Y', 1),
  ('stateRates', '/states/telangana/fuel-prices', 'Petrol & Diesel Price in Telangana Today, {date} | {site}', 'Today''s petrol, diesel, CNG and LPG cylinder prices in Hyderabad, Warangal and every city of Telangana for {date}.', 'petrol price hyderabad, diesel price telangana, lpg price hyderabad', '', '', 'Y', 'Y', 1);
