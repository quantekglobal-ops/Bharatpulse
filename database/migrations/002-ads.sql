-- 2026-12-15: ads. Each ad is an image ad (an uploaded banner picture) or a sponsored ad (a text card), and runs in
-- any number of positions on the main app's screens. A position shows one kind of ad; the keys in
-- tbl_ad_positions are the main app's src/constants/adPositions.ts. Safe to run again.

-- Places on the main app's screens that show ads.
CREATE TABLE IF NOT EXISTS tbl_ad_positions (
  position_id     INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  -- The main app's key, e.g. 'home-banner'.
  position_key    VARCHAR(50)  NOT NULL,
  -- As the admin panel shows it, e.g. 'Home: beside the date'.
  position_name   VARCHAR(100) NOT NULL,
  screen_name     VARCHAR(50)  NOT NULL,
  -- image: banners that slide one at a time. sponsored: text cards scrolling in the Partner Offers strip.
  ad_type         ENUM('image', 'sponsored') NOT NULL,
  -- Image positions across the whole page take taller banners.
  is_wide         ENUM('Y', 'N') NOT NULL DEFAULT 'N',
  position_status INT(1) NOT NULL DEFAULT 1,
  updatedOn       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  createdOn       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (position_id),
  UNIQUE KEY uq_ad_positions_key (position_key),
  -- For the placements' check that an ad and its position are of the same kind.
  UNIQUE KEY uq_ad_positions_type (position_id, ad_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- The ads.
CREATE TABLE IF NOT EXISTS tbl_ads (
  ad_id             INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  ad_type           ENUM('image', 'sponsored') NOT NULL,
  -- Sponsored: the card's title. Image: a name for the admin panel's list.
  ad_title          VARCHAR(150) NOT NULL,
  -- Sponsored ads only.
  ad_badge          VARCHAR(40)  NULL,
  ad_subtitle       VARCHAR(200) NULL,
  -- Image ads only: where the uploaded files are, a path under the uploads folder or a full https address.
  image_path        VARCHAR(255) NULL,
  -- A simpler picture for phones. Optional.
  mobile_image_path VARCHAR(255) NULL,
  -- What the picture says, for screen readers.
  alt_text          VARCHAR(255) NULL,
  -- Where the ad leads: a category of the app, or else a web page.
  catId             INT(11) UNSIGNED NULL,
  link_url          VARCHAR(500) NULL,
  -- First and last day it runs. Null: from now on, or until removed.
  start_date        DATE NULL,
  end_date          DATE NULL,
  -- Lower first, in every position it runs in.
  sort_order        INT(11) NOT NULL DEFAULT 0,
  ad_status         INT(1) NOT NULL DEFAULT 1,
  -- users.id of who added it.
  createdBy         VARCHAR(64) NULL,
  updatedOn         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  createdOn         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (ad_id),
  UNIQUE KEY uq_ads_type (ad_id, ad_type),
  KEY ix_ads_running (ad_status, start_date, end_date),
  KEY ix_ads_category (catId),
  CONSTRAINT chk_ads_image CHECK (ad_type <> 'image' OR (image_path IS NOT NULL AND alt_text IS NOT NULL)),
  CONSTRAINT chk_ads_sponsored CHECK (ad_type <> 'sponsored' OR (ad_badge IS NOT NULL AND ad_subtitle IS NOT NULL)),
  CONSTRAINT chk_ads_link CHECK (catId IS NOT NULL OR link_url IS NOT NULL),
  CONSTRAINT chk_ads_dates CHECK (start_date IS NULL OR end_date IS NULL OR end_date >= start_date),
  CONSTRAINT fk_ads_category FOREIGN KEY (catId) REFERENCES tbl_categories (catId)
    ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Which ads run in which positions. ad_type is repeated so the keys below refuse an ad in a position of the other kind.
CREATE TABLE IF NOT EXISTS tbl_ad_placements (
  placement_id INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  ad_id        INT(11) UNSIGNED NOT NULL,
  position_id  INT(11) UNSIGNED NOT NULL,
  ad_type      ENUM('image', 'sponsored') NOT NULL,
  createdOn    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (placement_id),
  UNIQUE KEY uq_ad_placements (ad_id, position_id),
  KEY ix_ad_placements_position (position_id, ad_type),
  CONSTRAINT fk_ad_placements_ad FOREIGN KEY (ad_id, ad_type) REFERENCES tbl_ads (ad_id, ad_type)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_ad_placements_position FOREIGN KEY (position_id, ad_type) REFERENCES tbl_ad_positions (position_id, ad_type)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
