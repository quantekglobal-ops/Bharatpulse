-- 2026-12-15: counts taps on ads. The main app sends one row per tap (POST /ads/:id/click); the admin panel's
-- Ads List shows each ad's total. Safe to run again.

CREATE TABLE IF NOT EXISTS tbl_ad_clicks (
  click_id    BIGINT(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  ad_id       INT(11) UNSIGNED NOT NULL,
  -- Where it was tapped. Null when the app did not say.
  position_id INT(11) UNSIGNED NULL,
  -- A one-way hash of the visitor (e.g. of IP and day), to spot repeat taps without storing who they are.
  visitor_hash CHAR(64) NULL,
  clickedOn   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (click_id),
  KEY ix_ad_clicks_ad (ad_id, clickedOn),
  KEY ix_ad_clicks_position (position_id),
  CONSTRAINT fk_ad_clicks_ad FOREIGN KEY (ad_id) REFERENCES tbl_ads (ad_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_ad_clicks_position FOREIGN KEY (position_id) REFERENCES tbl_ad_positions (position_id)
    ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- What the Ads List reads: every ad with its number of clicks, and the last one.
CREATE OR REPLACE VIEW vw_ad_click_totals AS
  SELECT a.ad_id, COUNT(c.click_id) AS clicks, MAX(c.clickedOn) AS last_clickedOn
  FROM tbl_ads a
  LEFT JOIN tbl_ad_clicks c ON c.ad_id = a.ad_id
  GROUP BY a.ad_id;
