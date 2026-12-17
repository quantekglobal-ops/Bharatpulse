-- Sample data from the main app (frontend), built by database/build-seed.mjs. Do not edit by hand: change the
-- script or the main app's data and build it again.
-- Load with:  mysql -u root infonewdb < database/seed.sql
-- Rows already in the tables are left as they are.

SET NAMES utf8mb4;
START TRANSACTION;

-- Categories
INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'Fuel & Gas', 'fuel-prices', 'LocalGasStation', 'orange', 'Y', 'N', 'Petrol, Diesel, CNG, Auto LPG & LPG cylinder rates', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'fuel-prices');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'Chicken & Meat', 'chicken-meat', 'Drumstick', 'rose', 'Y', 'N', 'Broiler Chicken, Mutton & Fish rates', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'chicken-meat');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'Gold & Silver', 'gold-silver', 'WorkspacePremium', 'amber', 'Y', 'N', '24K, 22K, 18K Gold, Silver & Platinum', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'gold-silver');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'Grocery', 'grocery', 'ShoppingBasket', 'green', 'Y', 'N', 'Rice averages, Milk & NECC Egg prices', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'grocery');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'Vegetables', 'vegetable-prices', 'Grass', 'teal', 'Y', 'N', 'Onion, Potato, Tomato, Beans & Gourd', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'vegetable-prices');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'Property', 'property-prices', 'HomeWork', 'indigo', 'Y', 'N', '', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'property-prices');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'Stock Market', 'stock-market', 'TrendingUp', 'indigo', 'Y', 'N', 'Sensex, Nifty 50, Forex & Brent Crude', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'stock-market');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'Vehicles', 'vehicle-prices', 'Commute', 'violet', 'Y', 'N', 'Bikes, Scooters, Electric EVs & Cruisers', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'vehicle-prices');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'Electronics', 'electronics-prices', 'Devices', 'violet', 'Y', 'N', '', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'electronics-prices');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'Panchangam', 'panchangam', 'WbSunny', 'amber', 'N', 'N', 'Tithi, Nakshatram, Amritakalam & Rahu', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'panchangam');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'Loans & Forex', 'loans-forex', 'AccountBalance', 'indigo', 'Y', 'N', 'Home, Personal & Vehicle Loan rates by bank, and currency conversion', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'loans-forex');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'Entertainment', 'entertainment', 'Movie', 'violet', 'Y', 'N', 'OTT & Movie Reviews', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'entertainment');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'Sports', 'sports', 'SportsCricket', 'green', 'Y', 'N', 'Cricket, Volleyball & Football', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'sports');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'Events', 'events', 'Celebration', 'rose', 'Y', 'N', 'Comedy Shows, Movie Pre-Release & Success Meets', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'events');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'Central & State Govt Jobs', 'govt-jobs', 'AssuredWorkload', 'orange', 'Y', 'N', 'UPSC, SSC & State PSC notifications, last dates to apply & exam dates', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'govt-jobs');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'Central & State Govt Schemes', 'govt-schemes', 'VolunteerActivism', 'green', 'Y', 'N', 'Benefits, who can apply & where to apply', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'govt-schemes');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'EMI Calculator', 'emi-calculator', 'Calculate', 'cyan', 'N', 'N', '', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'emi-calculator');

INSERT INTO tbl_categories (cat_name, cat_slug, cat_icon, cat_color, is_subcategory, is_graph, description, cat_status)
  SELECT 'GST Calculator', 'gst-calculator', 'Percent', 'indigo', 'N', 'N', '', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_categories WHERE cat_slug = 'gst-calculator');

-- Sub categories
INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'fuel-prices' LIMIT 1), 'Petrol', 'fuel-prices-petrol', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'fuel-prices' LIMIT 1), 'Diesel', 'fuel-prices-diesel', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'fuel-prices' LIMIT 1), 'CNG', 'fuel-prices-cng', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'fuel-prices' LIMIT 1), 'Auto LPG', 'fuel-prices-auto-lpg', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'fuel-prices' LIMIT 1), 'Domestic LPG', 'fuel-prices-lpg-domestic', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'fuel-prices' LIMIT 1), 'Commercial LPG', 'fuel-prices-lpg-commercial', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'chicken-meat' LIMIT 1), 'Chicken', 'chicken-meat-chicken', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'chicken-meat' LIMIT 1), 'Mutton', 'chicken-meat-mutton', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-mutton');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'chicken-meat' LIMIT 1), 'Fish', 'chicken-meat-fish', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-fish');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'gold-silver' LIMIT 1), 'Gold', 'gold-silver-gold', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-gold');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'gold-silver' LIMIT 1), 'Silver', 'gold-silver-silver', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-silver');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'gold-silver' LIMIT 1), 'Platinum', 'gold-silver-platinum', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-platinum');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'grocery' LIMIT 1), 'Rice', 'grocery-rice', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'grocery' LIMIT 1), 'Dal', 'grocery-dal', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'grocery-dal');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'grocery' LIMIT 1), 'Sugar', 'grocery-sugar', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'grocery-sugar');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'grocery' LIMIT 1), 'Milk', 'grocery-milk', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'grocery-milk');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'grocery' LIMIT 1), 'Eggs', 'grocery-eggs', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'grocery-eggs');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'grocery' LIMIT 1), 'Dairy', 'grocery-dairy', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'grocery-dairy');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'grocery' LIMIT 1), 'Poultry', 'grocery-poultry', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'grocery-poultry');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'vegetable-prices' LIMIT 1), 'Tomato', 'vegetable-prices-tomato', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'vegetable-prices' LIMIT 1), 'Onion', 'vegetable-prices-onion', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'vegetable-prices' LIMIT 1), 'Potato', 'vegetable-prices-potato', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'vegetable-prices' LIMIT 1), 'Cauliflower', 'vegetable-prices-cauliflower', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'vegetable-prices' LIMIT 1), 'Beans', 'vegetable-prices-beans', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'vegetable-prices' LIMIT 1), 'Bitter Gourd', 'vegetable-prices-bitter-gourd', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'property-prices' LIMIT 1), 'Land', 'property-prices-land', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'property-prices-land');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'property-prices' LIMIT 1), 'Flats', 'property-prices-flats', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'property-prices-flats');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'property-prices' LIMIT 1), 'Rent', 'property-prices-rent', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'property-prices-rent');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'stock-market' LIMIT 1), 'Nifty', 'stock-market-nifty', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'stock-market-nifty');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'stock-market' LIMIT 1), 'Sensex', 'stock-market-sensex', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'stock-market-sensex');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'stock-market' LIMIT 1), 'MidCap', 'stock-market-midcap', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'stock-market-midcap');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'vehicle-prices' LIMIT 1), 'Cars', 'vehicle-prices-cars', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-cars');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'vehicle-prices' LIMIT 1), 'Bikes', 'vehicle-prices-bikes', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-bikes');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'vehicle-prices' LIMIT 1), 'EV', 'vehicle-prices-ev', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-ev');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'vehicle-prices' LIMIT 1), 'Petrol', 'vehicle-prices-petrol', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'vehicle-prices' LIMIT 1), 'Electric (EV)', 'vehicle-prices-electric-ev', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-electric-ev');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'electronics-prices' LIMIT 1), 'Mobile', 'electronics-prices-mobile', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'electronics-prices-mobile');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'electronics-prices' LIMIT 1), 'Laptop', 'electronics-prices-laptop', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'electronics-prices-laptop');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'electronics-prices' LIMIT 1), 'TV', 'electronics-prices-tv', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'electronics-prices-tv');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'loans-forex' LIMIT 1), 'Public Banks', 'loans-forex-public', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'loans-forex' LIMIT 1), 'Private Banks', 'loans-forex-private', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-private');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'loans-forex' LIMIT 1), 'Conversion', 'loans-forex-conversion', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'entertainment' LIMIT 1), 'OTT', 'entertainment-ott', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'entertainment-ott');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'entertainment' LIMIT 1), 'Movie Reviews', 'entertainment-movie-reviews', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'entertainment-movie-reviews');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'sports' LIMIT 1), 'Cricket', 'sports-cricket', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'sports-cricket');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'sports' LIMIT 1), 'Volleyball', 'sports-volleyball', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'sports-volleyball');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'sports' LIMIT 1), 'Football', 'sports-football', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'sports-football');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'events' LIMIT 1), 'Comedy Show', 'events-comedy-show', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'events-comedy-show');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'events' LIMIT 1), 'Movie Pre-Release', 'events-movie-pre-release', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'events-movie-pre-release');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'events' LIMIT 1), 'Success Meet', 'events-success-meet', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'events-success-meet');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'govt-jobs' LIMIT 1), 'Central Govt Jobs', 'govt-jobs-central', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'govt-jobs-central');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'govt-jobs' LIMIT 1), 'State Govt Jobs', 'govt-jobs-state', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'govt-jobs-state');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'govt-schemes' LIMIT 1), 'Central Govt Schemes', 'govt-schemes-central', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'govt-schemes-central');

INSERT INTO tbl_subcategories (catId, subcat_name, subcat_slug, subcat_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'govt-schemes' LIMIT 1), 'State Govt Schemes', 'govt-schemes-state', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_subcategories WHERE subcat_slug = 'govt-schemes-state');

-- States
INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Telangana', 'telangana', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'telangana');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Andhra Pradesh', 'andhra-pradesh', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'andhra-pradesh');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Tamil Nadu', 'tamil-nadu', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'tamil-nadu');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Karnataka', 'karnataka', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'karnataka');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Maharashtra', 'maharashtra', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'maharashtra');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Gujarat', 'gujarat', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'gujarat');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Rajasthan', 'rajasthan', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'rajasthan');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Madhya Pradesh', 'madhya-pradesh', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'madhya-pradesh');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Delhi', 'delhi', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'delhi');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Uttar Pradesh', 'uttar-pradesh', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'uttar-pradesh');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'West Bengal', 'west-bengal', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'west-bengal');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Kerala', 'kerala', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'kerala');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Bihar', 'bihar', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'bihar');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Odisha', 'odisha', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'odisha');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Punjab', 'punjab', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'punjab');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Haryana', 'haryana', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'haryana');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Assam', 'assam', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'assam');

INSERT INTO tbl_states (stateName, state_slug, state_status)
  SELECT 'Goa', 'goa', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_states WHERE state_slug = 'goa');

-- Cities
INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 'Hyderabad', 'hyderabad', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'hyderabad');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 'Warangal', 'warangal', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'warangal');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 'Nizamabad', 'nizamabad', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'nizamabad');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 'Karimnagar', 'karimnagar', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'karimnagar');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 'Khammam', 'khammam', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'khammam');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 'Rangareddy', 'rangareddy', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'rangareddy');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 'Mahabubnagar', 'mahabubnagar', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'mahabubnagar');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 'Siddipet', 'siddipet', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'siddipet');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 'Adilabad', 'adilabad', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'adilabad');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 'Jagtial', 'jagtial', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'jagtial');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1), 'Vijayawada', 'vijayawada', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'vijayawada');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1), 'Visakhapatnam', 'visakhapatnam', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'visakhapatnam');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1), 'Guntur', 'guntur', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'guntur');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1), 'Tirupati', 'tirupati', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'tirupati');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1), 'Nellore', 'nellore', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'nellore');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1), 'Kurnool', 'kurnool', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'kurnool');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), 'Chennai', 'chennai', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'chennai');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), 'Coimbatore', 'coimbatore', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'coimbatore');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), 'Madurai', 'madurai', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'madurai');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), 'Salem', 'salem', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'salem');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), 'Tiruchirappalli', 'tiruchirappalli', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'tiruchirappalli');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1), 'Bengaluru', 'bengaluru', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'bengaluru');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1), 'Mysuru', 'mysuru', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'mysuru');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1), 'Mangaluru', 'mangaluru', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'mangaluru');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1), 'Hubballi', 'hubballi', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'hubballi');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1), 'Belagavi', 'belagavi', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'belagavi');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), 'Mumbai', 'mumbai', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'mumbai');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), 'Pune', 'pune', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'pune');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), 'Nagpur', 'nagpur', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'nagpur');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), 'Nashik', 'nashik', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'nashik');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), 'Solapur', 'solapur', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'solapur');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), 'Ahmedabad', 'ahmedabad', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'ahmedabad');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), 'Surat', 'surat', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'surat');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), 'Vadodara', 'vadodara', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'vadodara');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), 'Rajkot', 'rajkot', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'rajkot');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'rajasthan' LIMIT 1), 'Jaipur', 'jaipur', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'jaipur');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'rajasthan' LIMIT 1), 'Jodhpur', 'jodhpur', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'jodhpur');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'rajasthan' LIMIT 1), 'Udaipur', 'udaipur', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'udaipur');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'rajasthan' LIMIT 1), 'Kota', 'kota', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'kota');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1), 'Bhopal', 'bhopal', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'bhopal');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1), 'Indore', 'indore', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'indore');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1), 'Gwalior', 'gwalior', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'gwalior');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1), 'Jabalpur', 'jabalpur', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'jabalpur');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1), 'New Delhi', 'new-delhi', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'new-delhi');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1), 'Dwarka', 'dwarka', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'dwarka');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1), 'Rohini', 'rohini', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'rohini');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), 'Lucknow', 'lucknow', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'lucknow');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), 'Kanpur', 'kanpur', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'kanpur');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), 'Varanasi', 'varanasi', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'varanasi');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), 'Agra', 'agra', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'agra');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), 'Kolkata', 'kolkata', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'kolkata');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), 'Howrah', 'howrah', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'howrah');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), 'Siliguri', 'siliguri', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'siliguri');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), 'Durgapur', 'durgapur', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'durgapur');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'kerala' LIMIT 1), 'Thiruvananthapuram', 'thiruvananthapuram', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'thiruvananthapuram');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'kerala' LIMIT 1), 'Kochi', 'kochi', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'kochi');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'kerala' LIMIT 1), 'Kozhikode', 'kozhikode', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'kozhikode');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'kerala' LIMIT 1), 'Thrissur', 'thrissur', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'thrissur');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'bihar' LIMIT 1), 'Patna', 'patna', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'patna');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'odisha' LIMIT 1), 'Bhubaneswar', 'bhubaneswar', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'bhubaneswar');

INSERT INTO tbl_cities (stateId, city_name, city_slug, city_status)
  SELECT (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1), 'Gurugram', 'gurugram', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_cities WHERE city_slug = 'gurugram');

-- Prices. stateId 0: across India; cityId 0: across the state.
INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1), 'Petrol', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'new-delhi' LIMIT 1), 102.12, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1) AND item_name = 'Petrol' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'new-delhi' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1), 'Diesel', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'new-delhi' LIMIT 1), 95.2, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1) AND item_name = 'Diesel' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'new-delhi' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1), 'CNG', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'new-delhi' LIMIT 1), 86.98, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1) AND item_name = 'CNG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'new-delhi' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1), 'Auto LPG', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'new-delhi' LIMIT 1), 64.8, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1) AND item_name = 'Auto LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'new-delhi' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'new-delhi' LIMIT 1), 942, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'new-delhi' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'new-delhi' LIMIT 1), 2840, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'new-delhi' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1), 'Petrol', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'mumbai' LIMIT 1), 111.21, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1) AND item_name = 'Petrol' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'mumbai' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1), 'Diesel', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'mumbai' LIMIT 1), 97.83, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1) AND item_name = 'Diesel' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'mumbai' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1), 'CNG', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'mumbai' LIMIT 1), 91.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1) AND item_name = 'CNG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'mumbai' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1), 'Auto LPG', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'mumbai' LIMIT 1), 65.38, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1) AND item_name = 'Auto LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'mumbai' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'mumbai' LIMIT 1), 941.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'mumbai' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'mumbai' LIMIT 1), 2775, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'mumbai' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1), 'Petrol', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 107.41, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1) AND item_name = 'Petrol' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1), 'Diesel', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 95.65, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1) AND item_name = 'Diesel' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1), 'CNG', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 93, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1) AND item_name = 'CNG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1), 'Auto LPG', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 66.1, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1) AND item_name = 'Auto LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 994, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 3094, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1), 'Petrol', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'bengaluru' LIMIT 1), 102.86, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1) AND item_name = 'Petrol' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'bengaluru' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1), 'Diesel', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'bengaluru' LIMIT 1), 88.94, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1) AND item_name = 'Diesel' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'bengaluru' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1), 'CNG', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'bengaluru' LIMIT 1), 89.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1) AND item_name = 'CNG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'bengaluru' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1), 'Auto LPG', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'bengaluru' LIMIT 1), 63.4, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1) AND item_name = 'Auto LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'bengaluru' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'bengaluru' LIMIT 1), 944.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'bengaluru' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'bengaluru' LIMIT 1), 2926.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'bengaluru' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1), 'Petrol', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'chennai' LIMIT 1), 100.75, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1) AND item_name = 'Petrol' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'chennai' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1), 'Diesel', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'chennai' LIMIT 1), 92.34, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1) AND item_name = 'Diesel' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'chennai' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1), 'CNG', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'chennai' LIMIT 1), 90.2, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1) AND item_name = 'CNG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'chennai' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1), 'Auto LPG', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'chennai' LIMIT 1), 58.78, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1) AND item_name = 'Auto LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'chennai' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'chennai' LIMIT 1), 957.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'chennai' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'chennai' LIMIT 1), 3012, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'chennai' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1), 'Petrol', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'kolkata' LIMIT 1), 104.95, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1) AND item_name = 'Petrol' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'kolkata' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1), 'Diesel', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'kolkata' LIMIT 1), 91.76, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1) AND item_name = 'Diesel' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'kolkata' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1), 'CNG', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'kolkata' LIMIT 1), 88.4, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1) AND item_name = 'CNG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'kolkata' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1), 'Auto LPG', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'kolkata' LIMIT 1), 57.26, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1) AND item_name = 'Auto LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'kolkata' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'kolkata' LIMIT 1), 968, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'kolkata' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'kolkata' LIMIT 1), 2983, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'kolkata' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1), 'Petrol', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'ahmedabad' LIMIT 1), 94.44, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1) AND item_name = 'Petrol' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'ahmedabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1), 'Diesel', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'ahmedabad' LIMIT 1), 90.11, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1) AND item_name = 'Diesel' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'ahmedabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1), 'CNG', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'ahmedabad' LIMIT 1), 82.15, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1) AND item_name = 'CNG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'ahmedabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1), 'Auto LPG', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'ahmedabad' LIMIT 1), 61.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1) AND item_name = 'Auto LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'ahmedabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'ahmedabad' LIMIT 1), 949.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'ahmedabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'ahmedabad' LIMIT 1), 2899.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'ahmedabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1), 'Petrol', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'rajasthan' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'jaipur' LIMIT 1), 104.88, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1) AND item_name = 'Petrol' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'rajasthan' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'jaipur' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1), 'Diesel', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'rajasthan' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'jaipur' LIMIT 1), 90.36, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1) AND item_name = 'Diesel' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'rajasthan' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'jaipur' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1), 'CNG', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'rajasthan' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'jaipur' LIMIT 1), 91.1, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1) AND item_name = 'CNG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'rajasthan' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'jaipur' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1), 'Auto LPG', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'rajasthan' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'jaipur' LIMIT 1), 63.9, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1) AND item_name = 'Auto LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'rajasthan' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'jaipur' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'rajasthan' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'jaipur' LIMIT 1), 945.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'rajasthan' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'jaipur' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'rajasthan' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'jaipur' LIMIT 1), 2867.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'rajasthan' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'jaipur' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1), 'Petrol', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'lucknow' LIMIT 1), 94.65, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1) AND item_name = 'Petrol' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'lucknow' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1), 'Diesel', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'lucknow' LIMIT 1), 87.76, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1) AND item_name = 'Diesel' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'lucknow' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1), 'CNG', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'lucknow' LIMIT 1), 89.25, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1) AND item_name = 'CNG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'lucknow' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1), 'Auto LPG', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'lucknow' LIMIT 1), 62.4, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1) AND item_name = 'Auto LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'lucknow' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'lucknow' LIMIT 1), 979.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'lucknow' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'lucknow' LIMIT 1), 2962, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'lucknow' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1), 'Petrol', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'bihar' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'patna' LIMIT 1), 105.18, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-petrol' LIMIT 1) AND item_name = 'Petrol' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'bihar' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'patna' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1), 'Diesel', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'bihar' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'patna' LIMIT 1), 92.04, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-diesel' LIMIT 1) AND item_name = 'Diesel' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'bihar' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'patna' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1), 'CNG', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'bihar' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'patna' LIMIT 1), 90.8, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-cng' LIMIT 1) AND item_name = 'CNG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'bihar' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'patna' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1), 'Auto LPG', 'L', (SELECT stateId FROM tbl_states WHERE state_slug = 'bihar' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'patna' LIMIT 1), 64.2, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-auto-lpg' LIMIT 1) AND item_name = 'Auto LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'bihar' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'patna' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'bihar' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'patna' LIMIT 1), 1031.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'bihar' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'patna' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'bihar' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'patna' LIMIT 1), 3129.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'bihar' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'patna' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1), 0, 966.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1), 0, 3031, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'kerala' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'thiruvananthapuram' LIMIT 1), 951, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'kerala' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'thiruvananthapuram' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'kerala' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'thiruvananthapuram' LIMIT 1), 2879, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'kerala' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'thiruvananthapuram' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'odisha' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'bhubaneswar' LIMIT 1), 968, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'odisha' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'bhubaneswar' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'odisha' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'bhubaneswar' LIMIT 1), 3017, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'odisha' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'bhubaneswar' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'punjab' LIMIT 1), 0, 983, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'punjab' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'punjab' LIMIT 1), 0, 2948.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'punjab' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'gurugram' LIMIT 1), 950.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'gurugram' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'gurugram' LIMIT 1), 2858, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'gurugram' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1), 0, 947.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1), 0, 2845, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1), 'Domestic LPG', '14.2 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'assam' LIMIT 1), 0, 991, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-domestic' LIMIT 1) AND item_name = 'Domestic LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'assam' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1), 'Commercial LPG', '19 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'assam' LIMIT 1), 0, 3075.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'fuel-prices-lpg-commercial' LIMIT 1) AND item_name = 'Commercial LPG' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'assam' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1), 'Tomato', 'Kg', 0, 0, 52.39, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1) AND item_name = 'Tomato' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1), 'Onion', 'Kg', 0, 0, 52.12, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1) AND item_name = 'Onion' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1), 'Potato', 'Kg', 0, 0, 32.66, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1) AND item_name = 'Potato' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1), 'Cauliflower', 'Kg', 0, 0, 41.59, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1) AND item_name = 'Cauliflower' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1), 'Beans', 'Kg', 0, 0, 121.92, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1) AND item_name = 'Beans' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1), 'Bitter Gourd', 'Kg', 0, 0, 81.97, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1) AND item_name = 'Bitter Gourd' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1), 'Tomato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1), 0, 41.08, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1) AND item_name = 'Tomato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1), 'Onion', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1), 0, 54.77, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1) AND item_name = 'Onion' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1), 'Potato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1), 0, 46, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1) AND item_name = 'Potato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1), 'Cauliflower', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1), 0, 42, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1) AND item_name = 'Cauliflower' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1), 'Beans', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1), 0, 299.23, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1) AND item_name = 'Beans' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1), 'Bitter Gourd', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1), 0, 40.23, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1) AND item_name = 'Bitter Gourd' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1), 'Tomato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1), 0, 19.7, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1) AND item_name = 'Tomato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1), 'Onion', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1), 0, 72.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1) AND item_name = 'Onion' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1), 'Potato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1), 0, 15.7, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1) AND item_name = 'Potato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1), 'Cauliflower', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1), 0, 19.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1) AND item_name = 'Cauliflower' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1), 'Beans', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1), 0, 88, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1) AND item_name = 'Beans' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1), 'Bitter Gourd', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1), 0, 65, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1) AND item_name = 'Bitter Gourd' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1), 'Tomato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'goa' LIMIT 1), 0, 48, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1) AND item_name = 'Tomato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'goa' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1), 'Onion', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'goa' LIMIT 1), 0, 24.25, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1) AND item_name = 'Onion' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'goa' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1), 'Potato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'goa' LIMIT 1), 0, 34, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1) AND item_name = 'Potato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'goa' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1), 'Cauliflower', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'goa' LIMIT 1), 0, 45, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1) AND item_name = 'Cauliflower' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'goa' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1), 'Beans', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'goa' LIMIT 1), 0, 79.75, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1) AND item_name = 'Beans' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'goa' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1), 'Bitter Gourd', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'goa' LIMIT 1), 0, 78, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1) AND item_name = 'Bitter Gourd' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'goa' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1), 'Tomato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), 0, 44, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1) AND item_name = 'Tomato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1), 'Onion', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), 0, 40.32, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1) AND item_name = 'Onion' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1), 'Potato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), 0, 28.5, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1) AND item_name = 'Potato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1), 'Cauliflower', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), 0, 38, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1) AND item_name = 'Cauliflower' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1), 'Beans', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), 0, 209.97, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1) AND item_name = 'Beans' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1), 'Bitter Gourd', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), 0, 130.68, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1) AND item_name = 'Bitter Gourd' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1), 'Tomato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1), 0, 36, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1) AND item_name = 'Tomato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1), 'Onion', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1), 0, 63.39, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1) AND item_name = 'Onion' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1), 'Potato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1), 0, 22, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1) AND item_name = 'Potato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1), 'Cauliflower', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1), 0, 28, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1) AND item_name = 'Cauliflower' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1), 'Beans', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1), 0, 85.17, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1) AND item_name = 'Beans' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1), 'Bitter Gourd', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1), 0, 72, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1) AND item_name = 'Bitter Gourd' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'haryana' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1), 'Tomato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1), 0, 26.66, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1) AND item_name = 'Tomato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1), 'Onion', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1), 0, 30.04, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1) AND item_name = 'Onion' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1), 'Potato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1), 0, 29.38, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1) AND item_name = 'Potato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1), 'Cauliflower', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1), 0, 25, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1) AND item_name = 'Cauliflower' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1), 'Beans', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1), 0, 80, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1) AND item_name = 'Beans' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1), 'Bitter Gourd', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1), 0, 45, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1) AND item_name = 'Bitter Gourd' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'madhya-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1), 'Tomato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), 0, 49, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1) AND item_name = 'Tomato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1), 'Onion', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), 0, 85.6, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1) AND item_name = 'Onion' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1), 'Potato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), 0, 35, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1) AND item_name = 'Potato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1), 'Cauliflower', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), 0, 40, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1) AND item_name = 'Cauliflower' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1), 'Beans', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), 0, 115, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1) AND item_name = 'Beans' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1), 'Bitter Gourd', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), 0, 84, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1) AND item_name = 'Bitter Gourd' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1), 'Tomato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), 0, 30.7, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1) AND item_name = 'Tomato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1), 'Onion', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), 0, 80.07, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1) AND item_name = 'Onion' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1), 'Potato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), 0, 60.93, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1) AND item_name = 'Potato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1), 'Cauliflower', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), 0, 44, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1) AND item_name = 'Cauliflower' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1), 'Beans', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), 0, 78.92, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1) AND item_name = 'Beans' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1), 'Bitter Gourd', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), 0, 59.75, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1) AND item_name = 'Bitter Gourd' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1), 'Tomato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 0, 45, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1) AND item_name = 'Tomato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1), 'Onion', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 0, 58, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1) AND item_name = 'Onion' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1), 'Potato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 0, 36, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1) AND item_name = 'Potato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1), 'Cauliflower', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 0, 46, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1) AND item_name = 'Cauliflower' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1), 'Beans', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 0, 300.32, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1) AND item_name = 'Beans' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1), 'Bitter Gourd', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 0, 76, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1) AND item_name = 'Bitter Gourd' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1), 'Tomato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), 0, 39.88, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1) AND item_name = 'Tomato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1), 'Onion', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), 0, 39.94, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1) AND item_name = 'Onion' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1), 'Potato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), 0, 25, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1) AND item_name = 'Potato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1), 'Cauliflower', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), 0, 32, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1) AND item_name = 'Cauliflower' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1), 'Beans', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), 0, 70.04, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1) AND item_name = 'Beans' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1), 'Bitter Gourd', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), 0, 104.79, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1) AND item_name = 'Bitter Gourd' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1), 'Tomato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), 0, 114.78, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-tomato' LIMIT 1) AND item_name = 'Tomato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1), 'Onion', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), 0, 80.09, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-onion' LIMIT 1) AND item_name = 'Onion' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1), 'Potato', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), 0, 32.78, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-potato' LIMIT 1) AND item_name = 'Potato' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1), 'Cauliflower', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), 0, 48, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-cauliflower' LIMIT 1) AND item_name = 'Cauliflower' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1), 'Beans', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), 0, 240.3, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-beans' LIMIT 1) AND item_name = 'Beans' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1), 'Bitter Gourd', 'Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), 0, 109.61, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vegetable-prices-bitter-gourd' LIMIT 1) AND item_name = 'Bitter Gourd' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1), 'Broiler Live', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 220, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1) AND item_name = 'Broiler Live' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1), 'Skinless Dressed', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 270, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1) AND item_name = 'Skinless Dressed' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1), 'Boneless', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 405, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1) AND item_name = 'Boneless' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-mutton' LIMIT 1), 'Goat Meat (With Bone)', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 805, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-mutton' LIMIT 1) AND item_name = 'Goat Meat (With Bone)' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-mutton' LIMIT 1), 'Goat Boneless', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 1000, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-mutton' LIMIT 1) AND item_name = 'Goat Boneless' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-fish' LIMIT 1), 'Rohu / Catla', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 175, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-fish' LIMIT 1) AND item_name = 'Rohu / Catla' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-fish' LIMIT 1), 'Pomfret', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 645, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-fish' LIMIT 1) AND item_name = 'Pomfret' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1), 'Broiler Live', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'bengaluru' LIMIT 1), 240, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1) AND item_name = 'Broiler Live' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'bengaluru' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1), 'Broiler Live', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'chennai' LIMIT 1), 210, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1) AND item_name = 'Broiler Live' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'chennai' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1), 'Broiler Live', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'mumbai' LIMIT 1), 250, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1) AND item_name = 'Broiler Live' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'mumbai' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1), 'Broiler Live', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'pune' LIMIT 1), 250, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1) AND item_name = 'Broiler Live' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'maharashtra' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'pune' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1), 'Broiler Live', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'new-delhi' LIMIT 1), 240, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1) AND item_name = 'Broiler Live' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'delhi' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'new-delhi' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1), 'Broiler Live', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'kolkata' LIMIT 1), 200, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1) AND item_name = 'Broiler Live' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'west-bengal' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'kolkata' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1), 'Broiler Live', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'vijayawada' LIMIT 1), 220, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1) AND item_name = 'Broiler Live' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'vijayawada' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1), 'Broiler Live', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'visakhapatnam' LIMIT 1), 220, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1) AND item_name = 'Broiler Live' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'andhra-pradesh' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'visakhapatnam' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1), 'Broiler Live', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'ahmedabad' LIMIT 1), 220, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1) AND item_name = 'Broiler Live' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'ahmedabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1), 'Broiler Live', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'lucknow' LIMIT 1), 230, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'chicken-meat-chicken' LIMIT 1) AND item_name = 'Broiler Live' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'uttar-pradesh' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'lucknow' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-gold' LIMIT 1), '24 Karat (999), All-India Retail (Bullions)', '10 Grams', 0, 0, 130490, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-gold' LIMIT 1) AND item_name = '24 Karat (999), All-India Retail (Bullions)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-gold' LIMIT 1), '22 Karat (916), All-India Retail (Bullions)', '10 Grams', 0, 0, 119616, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-gold' LIMIT 1) AND item_name = '22 Karat (916), All-India Retail (Bullions)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-gold' LIMIT 1), '18 Karat (750), All-India Retail (Bullions)', '10 Grams', 0, 0, 97868, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-gold' LIMIT 1) AND item_name = '18 Karat (750), All-India Retail (Bullions)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-gold' LIMIT 1), '999 Purity, IBJA PM Closing (Excl. GST)', '10 Grams', 0, 0, 128701, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-gold' LIMIT 1) AND item_name = '999 Purity, IBJA PM Closing (Excl. GST)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-gold' LIMIT 1), '916 Purity (22K), IBJA PM Closing (Excl. GST)', '10 Grams', 0, 0, 117890, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-gold' LIMIT 1) AND item_name = '916 Purity (22K), IBJA PM Closing (Excl. GST)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-gold' LIMIT 1), '999 Purity, MCX Futures Benchmark', '10 Grams', 0, 0, 130362, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-gold' LIMIT 1) AND item_name = '999 Purity, MCX Futures Benchmark' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-silver' LIMIT 1), '999 Fine Silver, All-India Retail (Bullions)', '1 Kilogram', 0, 0, 161230, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-silver' LIMIT 1) AND item_name = '999 Fine Silver, All-India Retail (Bullions)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-silver' LIMIT 1), '999 Purity, IBJA PM Closing (Excl. GST)', '1 Kilogram', 0, 0, 155650, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-silver' LIMIT 1) AND item_name = '999 Purity, IBJA PM Closing (Excl. GST)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-silver' LIMIT 1), '999 Purity, MCX Futures Benchmark', '1 Kilogram', 0, 0, 161434, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-silver' LIMIT 1) AND item_name = '999 Purity, MCX Futures Benchmark' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-platinum' LIMIT 1), '999 Purity, IBJA PM Closing (Excl. GST)', '10 Grams', 0, 0, 48050, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'gold-silver-platinum' LIMIT 1) AND item_name = '999 Purity, IBJA PM Closing (Excl. GST)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice' LIMIT 1), 'Common / Medium Rice', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1), 0, 73.64, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice' LIMIT 1) AND item_name = 'Common / Medium Rice' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'karnataka' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice' LIMIT 1), 'Common / Medium Rice', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1), 0, 69.08, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice' LIMIT 1) AND item_name = 'Common / Medium Rice' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'tamil-nadu' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice' LIMIT 1), 'Common / Medium Rice', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'goa' LIMIT 1), 0, 68.1, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice' LIMIT 1) AND item_name = 'Common / Medium Rice' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'goa' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice' LIMIT 1), 'Common / Medium Rice', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), 0, 66.32, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice' LIMIT 1) AND item_name = 'Common / Medium Rice' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice' LIMIT 1), 'Common / Medium Rice', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1), 0, 38.56, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice' LIMIT 1) AND item_name = 'Common / Medium Rice' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'gujarat' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice' LIMIT 1), 'Common / Medium Rice', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'bihar' LIMIT 1), 0, 40.06, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice' LIMIT 1) AND item_name = 'Common / Medium Rice' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'bihar' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice' LIMIT 1), 'Common / Medium Rice', '1 Kg', (SELECT stateId FROM tbl_states WHERE state_slug = 'assam' LIMIT 1), 0, 38.05, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice' LIMIT 1) AND item_name = 'Common / Medium Rice' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'assam' LIMIT 1) AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice' LIMIT 1), 'Basmati / Fine Variety', '1 Quintal (100 Kg)', 0, 0, 10600, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-rice' LIMIT 1) AND item_name = 'Basmati / Fine Variety' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-dairy' LIMIT 1), 'Vijaya Standardised Milk', '1 Litre', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 70, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-dairy' LIMIT 1) AND item_name = 'Vijaya Standardised Milk' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-dairy' LIMIT 1), 'Vijaya Whole Milk', '1 Litre', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 80, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-dairy' LIMIT 1) AND item_name = 'Vijaya Whole Milk' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-dairy' LIMIT 1), 'Heritage Toned Milk', '1 Litre', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 54, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-dairy' LIMIT 1) AND item_name = 'Heritage Toned Milk' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-poultry' LIMIT 1), 'Eggs (NECC Wholesale)', '100 Eggs', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 545, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-poultry' LIMIT 1) AND item_name = 'Eggs (NECC Wholesale)' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-poultry' LIMIT 1), 'Eggs (Retail)', '1 Dozen (12)', (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1), (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1), 65, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'grocery-poultry' LIMIT 1) AND item_name = 'Eggs (Retail)' AND stateId = (SELECT stateId FROM tbl_states WHERE state_slug = 'telangana' LIMIT 1) AND cityId = (SELECT cityId FROM tbl_cities WHERE city_slug = 'hyderabad' LIMIT 1) AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1), 'Hero HF Deluxe', 'Ex-showroom', 0, 0, 59477, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1) AND item_name = 'Hero HF Deluxe' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1), 'Honda Shine 100', 'Ex-showroom', 0, 0, 65643, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1) AND item_name = 'Honda Shine 100' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1), 'Honda SP 125', 'Ex-showroom', 0, 0, 90498, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1) AND item_name = 'Honda SP 125' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1), 'Honda Activa', 'Ex-showroom', 0, 0, 76358, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1) AND item_name = 'Honda Activa' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1), 'Suzuki Access 125', 'Ex-showroom', 0, 0, 83086, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1) AND item_name = 'Suzuki Access 125' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-electric-ev' LIMIT 1), 'Bajaj Chetak', 'Ex-showroom', 0, 0, 119270, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-electric-ev' LIMIT 1) AND item_name = 'Bajaj Chetak' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-electric-ev' LIMIT 1), 'TVS iQube', 'Ex-showroom', 0, 0, 121874, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-electric-ev' LIMIT 1) AND item_name = 'TVS iQube' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-electric-ev' LIMIT 1), 'Ather 450X', 'Ex-showroom', 0, 0, 151046, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-electric-ev' LIMIT 1) AND item_name = 'Ather 450X' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1), 'Bajaj Pulsar NS200', 'Ex-showroom', 0, 0, 138302, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1) AND item_name = 'Bajaj Pulsar NS200' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1), 'Honda CB350', 'Ex-showroom', 0, 0, 195200, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1) AND item_name = 'Honda CB350' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1), 'Royal Enfield Meteor 350', 'Ex-showroom', 0, 0, 201590, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1) AND item_name = 'Royal Enfield Meteor 350' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1), 'KTM 200 Duke', 'Ex-showroom', 0, 0, 207140, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1) AND item_name = 'KTM 200 Duke' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1), 'Royal Enfield Himalayan 450', 'Ex-showroom', 0, 0, 308029, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'vehicle-prices-petrol' LIMIT 1) AND item_name = 'Royal Enfield Himalayan 450' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'stock-market-sensex' LIMIT 1), 'S&P BSE Sensex', '', 0, 0, 84512.45, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'stock-market-sensex' LIMIT 1) AND item_name = 'S&P BSE Sensex' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'stock-market-nifty' LIMIT 1), 'Nifty 50', '', 0, 0, 25963.35, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'stock-market-nifty' LIMIT 1) AND item_name = 'Nifty 50' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'stock-market-midcap' LIMIT 1), 'Nifty MidCap 100', '', 0, 0, 58420.1, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'stock-market-midcap' LIMIT 1) AND item_name = 'Nifty MidCap 100' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'State Bank of India: Home Loan', '% p.a. from', 0, 0, 7.5, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'State Bank of India: Home Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'State Bank of India: Personal Loan', '% p.a. from', 0, 0, 10.3, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'State Bank of India: Personal Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'State Bank of India: Vehicle Loan', '% p.a. from', 0, 0, 8.75, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'State Bank of India: Vehicle Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Bank of Baroda: Home Loan', '% p.a. from', 0, 0, 7.45, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Bank of Baroda: Home Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Bank of Baroda: Personal Loan', '% p.a. from', 0, 0, 10.4, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Bank of Baroda: Personal Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Bank of Baroda: Vehicle Loan', '% p.a. from', 0, 0, 8.65, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Bank of Baroda: Vehicle Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Punjab National Bank: Home Loan', '% p.a. from', 0, 0, 7.45, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Punjab National Bank: Home Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Punjab National Bank: Personal Loan', '% p.a. from', 0, 0, 10.4, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Punjab National Bank: Personal Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Punjab National Bank: Vehicle Loan', '% p.a. from', 0, 0, 8.55, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Punjab National Bank: Vehicle Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Canara Bank: Home Loan', '% p.a. from', 0, 0, 7.4, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Canara Bank: Home Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Canara Bank: Personal Loan', '% p.a. from', 0, 0, 10.2, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Canara Bank: Personal Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Canara Bank: Vehicle Loan', '% p.a. from', 0, 0, 8.7, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Canara Bank: Vehicle Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Union Bank of India: Home Loan', '% p.a. from', 0, 0, 7.35, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Union Bank of India: Home Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Union Bank of India: Personal Loan', '% p.a. from', 0, 0, 10.75, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Union Bank of India: Personal Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Union Bank of India: Vehicle Loan', '% p.a. from', 0, 0, 8.7, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Union Bank of India: Vehicle Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Bank of India: Home Loan', '% p.a. from', 0, 0, 7.35, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Bank of India: Home Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Bank of India: Personal Loan', '% p.a. from', 0, 0, 10.85, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Bank of India: Personal Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Bank of India: Vehicle Loan', '% p.a. from', 0, 0, 8.85, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Bank of India: Vehicle Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Indian Bank: Home Loan', '% p.a. from', 0, 0, 7.25, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Indian Bank: Home Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Indian Bank: Personal Loan', '% p.a. from', 0, 0, 9.95, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Indian Bank: Personal Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1), 'Indian Bank: Vehicle Loan', '% p.a. from', 0, 0, 8.75, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-public' LIMIT 1) AND item_name = 'Indian Bank: Vehicle Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-private' LIMIT 1), 'Major private banks: Home Loan', '% p.a. from', 0, 0, 7.9, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-private' LIMIT 1) AND item_name = 'Major private banks: Home Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-private' LIMIT 1), 'Major private banks: Personal Loan', '% p.a. from', 0, 0, 9.95, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-private' LIMIT 1) AND item_name = 'Major private banks: Personal Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-private' LIMIT 1), 'Major private banks: Vehicle Loan', '% p.a. from', 0, 0, 8.4, '2026-12-11', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-private' LIMIT 1) AND item_name = 'Major private banks: Vehicle Loan' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-11');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1), 'US Dollar (USD)', '1 USD', 0, 0, 92.68, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1) AND item_name = 'US Dollar (USD)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1), 'Euro (EUR)', '1 EUR', 0, 0, 107.51, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1) AND item_name = 'Euro (EUR)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1), 'British Pound (GBP)', '1 GBP', 0, 0, 123.26, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1) AND item_name = 'British Pound (GBP)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1), 'UAE Dirham (AED)', '1 AED', 0, 0, 25.24, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1) AND item_name = 'UAE Dirham (AED)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1), 'Saudi Riyal (SAR)', '1 SAR', 0, 0, 24.71, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1) AND item_name = 'Saudi Riyal (SAR)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1), 'Singapore Dollar (SGD)', '1 SGD', 0, 0, 71.84, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1) AND item_name = 'Singapore Dollar (SGD)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1), 'Australian Dollar (AUD)', '1 AUD', 0, 0, 61.17, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1) AND item_name = 'Australian Dollar (AUD)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1), 'Canadian Dollar (CAD)', '1 CAD', 0, 0, 67.16, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1) AND item_name = 'Canadian Dollar (CAD)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

INSERT INTO tbl_prices (subcat_id, item_name, unit, stateId, cityId, item_price, price_date, item_status)
  SELECT (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1), 'Japanese Yen (JPY)', '1 JPY', 0, 0, 0.618, '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_prices WHERE subcat_id = (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'loans-forex-conversion' LIMIT 1) AND item_name = 'Japanese Yen (JPY)' AND stateId = 0 AND cityId = 0 AND price_date = '2026-12-09');

-- News
INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'entertainment' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'entertainment-ott' LIMIT 1), 'Donga Naa Koduku Comes to Netflix', 'The Telugu crime comedy starts streaming on Netflix on December 11.', 'IWMBuzz', '', '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Donga Naa Koduku Comes to Netflix' AND published_on = '2026-12-09');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'entertainment' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'entertainment-ott' LIMIT 1), 'Itllu Arjuna on JioHotstar from December 11', 'The Telugu film arrives on JioHotstar this Friday, while Dr Hassan has been postponed to early 2027.', 'IWMBuzz', '', '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Itllu Arjuna on JioHotstar from December 11' AND published_on = '2026-12-09');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'entertainment' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'entertainment-ott' LIMIT 1), 'Maxton Hall Season 3 Is Out', 'The new season of Maxton Hall: The World Between Us premiered on December 9. Only Murders in London has been on JioHotstar since December 8.', 'IWMBuzz', '', '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Maxton Hall Season 3 Is Out' AND published_on = '2026-12-09');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'entertainment' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'entertainment-movie-reviews' LIMIT 1), 'Vrushakarma: 3.25/5', 'Naga Chaitanya''s fantasy adventure thriller is praised for its first half, sound design and performances; the second half is rated less effective.', '123telugu', '', '2026-12-04', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Vrushakarma: 3.25/5' AND published_on = '2026-12-04');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'entertainment' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'entertainment-movie-reviews' LIMIT 1), 'Alias Rukmini: 3/5', 'Nithiin''s film takes on a taboo subject with some good moments, but the review says it tries to cover too many themes.', '123telugu', '', '2026-12-04', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Alias Rukmini: 3/5' AND published_on = '2026-12-04');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'entertainment' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'entertainment-movie-reviews' LIMIT 1), 'Srimathi: 2.75/5', 'Nivetha Thomas is praised for a sincere performance in the ZEE5 Telugu remake of The Great Indian Kitchen.', '123telugu', '', '2026-12-04', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Srimathi: 2.75/5' AND published_on = '2026-12-04');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'sports' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'sports-cricket' LIMIT 1), 'Harmanpreet''s Maiden Test Ton Puts India Ahead', 'India Women reached 388/6 at stumps on Day 2 in Gqeberha, leading South Africa by 112 runs. Harmanpreet Kaur is unbeaten on 122; Smriti Mandhana made 95 and Richa Ghosh 88.', 'Outlook India', '', '2026-12-10', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Harmanpreet''s Maiden Test Ton Puts India Ahead' AND published_on = '2026-12-10');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'sports' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'sports-cricket' LIMIT 1), 'India Name White-Ball Squads for Sri Lanka', 'Shubman Gill leads the ODI side and Shreyas Iyer the T20I team. Jasprit Bumrah returns to the ODI squad.', 'ICC', '', '2026-12-04', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'India Name White-Ball Squads for Sri Lanka' AND published_on = '2026-12-04');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'sports' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'sports-cricket' LIMIT 1), 'Sri Lanka Series Starts December 13', 'Three ODIs on December 13, 16 and 19 are followed by T20Is from December 22 to 27.', 'Cricket Times', '', '2026-12-04', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Sri Lanka Series Starts December 13' AND published_on = '2026-12-04');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'sports' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'sports-volleyball' LIMIT 1), 'Mumbai Meteors Beat Delhi Toofans 3-1', 'Kristers Dardzans was Most Valuable Player in the Prime Volleyball League Season 5 match in Ahmedabad.', 'IANS', '', '2026-12-05', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Mumbai Meteors Beat Delhi Toofans 3-1' AND published_on = '2026-12-05');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'sports' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'sports-volleyball' LIMIT 1), 'Haryana Gets a Pro Volleyball League', 'The state''s first franchise-based men''s professional league will have six teams.', 'Webindia123', '', '2026-12-03', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Haryana Gets a Pro Volleyball League' AND published_on = '2026-12-03');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'sports' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'sports-volleyball' LIMIT 1), 'Public Sector Tournament Opens in Bhopal', 'LIC hosted the 2026-27 All India event from December 2 to 5, with about 120 players from 10 organisations.', 'Orient Publication', '', '2026-12-02', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Public Sector Tournament Opens in Bhopal' AND published_on = '2026-12-02');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'sports' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'sports-football' LIMIT 1), 'Real Madrid Win 4-2 at Arsenal', 'The Champions League win takes Real Madrid into the round of 16. Kylian Mbappé opened the scoring in the second minute.', 'Yahoo Sports', '', '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Real Madrid Win 4-2 at Arsenal' AND published_on = '2026-12-09');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'sports' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'sports-football' LIMIT 1), 'Porto Stun Liverpool 2-1 at Anfield', 'Porto came from a goal down to win. Borussia Dortmund also came back to beat Inter 2-1 with a stoppage-time goal.', 'Yahoo Sports', '', '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Porto Stun Liverpool 2-1 at Anfield' AND published_on = '2026-12-09');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'sports' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'sports-football' LIMIT 1), 'Barcelona Beat Manchester City 2-1', 'Fermín López and Raphinha scored for Barcelona in the Champions League. Manchester United drew 1-1 with RB Leipzig.', 'Khel Now', '', '2026-12-08', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Barcelona Beat Manchester City 2-1' AND published_on = '2026-12-08');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'events' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'events-comedy-show' LIMIT 1), 'Gaurav Gupta Live in Mumbai on December 20', 'The comedian''s India tour stops at Shanmukhananda Hall at 7:30 PM.', 'AllEvents', '', '2026-12-10', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Gaurav Gupta Live in Mumbai on December 20' AND published_on = '2026-12-10');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'events' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'events-comedy-show' LIMIT 1), 'Kullu Being Kullu Tour Continues', 'Aaditya Kulshreshth performs in Chandigarh on December 13 and Kanpur on December 19.', 'Artist''s tour page', '', '2026-12-10', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Kullu Being Kullu Tour Continues' AND published_on = '2026-12-10');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'events' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'events-comedy-show' LIMIT 1), 'Cry Daddy: Stand-Up Played Like a Football Match', 'Anirban Dasgupta''s show has yellow cards, half-time pep talks and shirt swaps with the audience.', 'Curly Tales', '', '2026-12-04', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Cry Daddy: Stand-Up Played Like a Football Match' AND published_on = '2026-12-04');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'events' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'events-movie-pre-release' LIMIT 1), 'Idupu Kayitham Pre-Release Event Held', 'The Priyadarshi film had its pre-release event ahead of its worldwide theatrical release on December 11.', 'Telugu360', '', '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Idupu Kayitham Pre-Release Event Held' AND published_on = '2026-12-09');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'events' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'events-movie-pre-release' LIMIT 1), 'Vrushakarma Grand Pre-Release Event', 'The Naga Chaitanya film held its pre-release event before opening in theatres on December 4.', 'Ragalahari', '', '2026-12-02', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Vrushakarma Grand Pre-Release Event' AND published_on = '2026-12-02');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'events' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'events-success-meet' LIMIT 1), 'Nagarjuna Attends Vrushakarma Success Meet', 'The chief guest said he was proud that Vrushakarma is a Telugu film and praised Naga Chaitanya''s choice of scripts.', 'TeluguOne', '', '2026-12-09', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Nagarjuna Attends Vrushakarma Success Meet' AND published_on = '2026-12-09');

INSERT INTO tbl_news (catId, subcat_id, headline, summary, source, source_url, published_on, news_status)
  SELECT (SELECT catId FROM tbl_categories WHERE cat_slug = 'events' LIMIT 1), (SELECT subcat_id FROM tbl_subcategories WHERE subcat_slug = 'events-success-meet' LIMIT 1), 'Nithiin Speaks at Alias Rukmini Success Meet', 'Nithiin said he is proud of the film and asked audiences to watch it in theatres.', 'Telugu Filmnagar', '', '2026-12-05', 'active' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_news WHERE headline = 'Nithiin Speaks at Alias Rukmini Success Meet' AND published_on = '2026-12-05');

-- Ad positions: the places on the main app's screens that show ads.
INSERT INTO tbl_ad_positions (position_key, position_name, screen_name, ad_type, is_wide, position_status)
  SELECT 'home-banner', 'Home: beside the date', 'Home', 'image', 'N', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_positions WHERE position_key = 'home-banner');

INSERT INTO tbl_ad_positions (position_key, position_name, screen_name, ad_type, is_wide, position_status)
  SELECT 'home-strip', 'Home: after the second row of category tiles', 'Home', 'sponsored', 'N', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_positions WHERE position_key = 'home-strip');

INSERT INTO tbl_ad_positions (position_key, position_name, screen_name, ad_type, is_wide, position_status)
  SELECT 'cities-banner', 'City Wise Prices: under the place', 'City Wise Prices', 'image', 'Y', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_positions WHERE position_key = 'cities-banner');

INSERT INTO tbl_ad_positions (position_key, position_name, screen_name, ad_type, is_wide, position_status)
  SELECT 'state-prices-banner', 'State prices of a category: under the place', 'State prices of a category', 'image', 'Y', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_positions WHERE position_key = 'state-prices-banner');

INSERT INTO tbl_ad_positions (position_key, position_name, screen_name, ad_type, is_wide, position_status)
  SELECT 'city-prices-banner', 'City prices of a category: at the top', 'City prices of a category', 'image', 'Y', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_positions WHERE position_key = 'city-prices-banner');

INSERT INTO tbl_ad_positions (position_key, position_name, screen_name, ad_type, is_wide, position_status)
  SELECT 'trends-banner', 'Trends: at the top', 'Trends', 'image', 'Y', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_positions WHERE position_key = 'trends-banner');

INSERT INTO tbl_ad_positions (position_key, position_name, screen_name, ad_type, is_wide, position_status)
  SELECT 'search-strip', 'Search: under the categories', 'Search', 'sponsored', 'N', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_positions WHERE position_key = 'search-strip');

INSERT INTO tbl_ad_positions (position_key, position_name, screen_name, ad_type, is_wide, position_status)
  SELECT 'category-feed-strip', 'Live data of a category: at the top', 'Live data of a category', 'sponsored', 'N', 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_positions WHERE position_key = 'category-feed-strip');

-- Ads. Image paths are files of the main app's public folder until uploads replace them.
INSERT INTO tbl_ads (ad_type, ad_title, ad_badge, ad_subtitle, image_path, mobile_image_path, alt_text, catId, link_url, start_date, end_date, sort_order, ad_status)
  SELECT 'image', 'Daily Gold & Silver Rates', NULL, NULL, 'ads/gold-banner.svg', 'ads/gold-banner-mobile.svg', 'Daily Gold & Silver Rates: 24K, 22K, 18K and silver prices for your city. View today''s rates.', (SELECT catId FROM tbl_categories WHERE cat_slug = 'gold-silver' LIMIT 1), NULL, NULL, NULL, 10, 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ads WHERE ad_title = 'Daily Gold & Silver Rates' AND ad_type = 'image');

INSERT INTO tbl_ads (ad_type, ad_title, ad_badge, ad_subtitle, image_path, mobile_image_path, alt_text, catId, link_url, start_date, end_date, sort_order, ad_status)
  SELECT 'image', 'Petrol, Diesel & LPG Prices', NULL, NULL, 'ads/fuel-banner.svg', 'ads/fuel-banner-mobile.svg', 'Petrol, Diesel & LPG Prices: fuel and gas cylinder rates in your state. Check fuel rates.', (SELECT catId FROM tbl_categories WHERE cat_slug = 'fuel-prices' LIMIT 1), NULL, NULL, NULL, 20, 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ads WHERE ad_title = 'Petrol, Diesel & LPG Prices' AND ad_type = 'image');

INSERT INTO tbl_ads (ad_type, ad_title, ad_badge, ad_subtitle, image_path, mobile_image_path, alt_text, catId, link_url, start_date, end_date, sort_order, ad_status)
  SELECT 'image', 'Govt Job Notifications', NULL, NULL, 'ads/jobs-banner.svg', 'ads/jobs-banner-mobile.svg', 'Govt Job Notifications: UPSC, SSC and State PSC exam dates. See last dates.', (SELECT catId FROM tbl_categories WHERE cat_slug = 'govt-jobs' LIMIT 1), NULL, NULL, NULL, 30, 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ads WHERE ad_title = 'Govt Job Notifications' AND ad_type = 'image');

INSERT INTO tbl_ads (ad_type, ad_title, ad_badge, ad_subtitle, image_path, mobile_image_path, alt_text, catId, link_url, start_date, end_date, sort_order, ad_status)
  SELECT 'sponsored', '24K Gold at ₹1,30,490 / 10g Today', 'Bullion Desk', 'Compare IBJA & MCX live benchmarks • Zero hidden fees', NULL, NULL, NULL, (SELECT catId FROM tbl_categories WHERE cat_slug = 'gold-silver' LIMIT 1), NULL, NULL, NULL, 40, 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ads WHERE ad_title = '24K Gold at ₹1,30,490 / 10g Today' AND ad_type = 'sponsored');

INSERT INTO tbl_ads (ad_type, ad_title, ad_badge, ad_subtitle, image_path, mobile_image_path, alt_text, catId, link_url, start_date, end_date, sort_order, ad_status)
  SELECT 'sponsored', 'Compare Bajaj Chetak, TVS iQube & Ather 450X', 'EV Mobility', 'Ex-showroom prices from ₹1,19,270 • Tap Vehicles icon', NULL, NULL, NULL, (SELECT catId FROM tbl_categories WHERE cat_slug = 'vehicle-prices' LIMIT 1), NULL, NULL, NULL, 50, 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ads WHERE ad_title = 'Compare Bajaj Chetak, TVS iQube & Ather 450X' AND ad_type = 'sponsored');

INSERT INTO tbl_ads (ad_type, ad_title, ad_badge, ad_subtitle, image_path, mobile_image_path, alt_text, catId, link_url, start_date, end_date, sort_order, ad_status)
  SELECT 'sponsored', 'Amritakalam: 11:12 AM – 12:59 PM IST', 'Daily Panchangam', 'Agrahayana Masam • Sukla Paksha • Tap Panchangam icon', NULL, NULL, NULL, (SELECT catId FROM tbl_categories WHERE cat_slug = 'panchangam' LIMIT 1), NULL, NULL, NULL, 60, 1 FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ads WHERE ad_title = 'Amritakalam: 11:12 AM – 12:59 PM IST' AND ad_type = 'sponsored');

-- Where each ad runs.
INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Daily Gold & Silver Rates' AND ad_type = 'image' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'home-banner' LIMIT 1), 'image' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Daily Gold & Silver Rates' AND ad_type = 'image' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'home-banner' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Daily Gold & Silver Rates' AND ad_type = 'image' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'cities-banner' LIMIT 1), 'image' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Daily Gold & Silver Rates' AND ad_type = 'image' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'cities-banner' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Daily Gold & Silver Rates' AND ad_type = 'image' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'state-prices-banner' LIMIT 1), 'image' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Daily Gold & Silver Rates' AND ad_type = 'image' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'state-prices-banner' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Daily Gold & Silver Rates' AND ad_type = 'image' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'city-prices-banner' LIMIT 1), 'image' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Daily Gold & Silver Rates' AND ad_type = 'image' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'city-prices-banner' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Daily Gold & Silver Rates' AND ad_type = 'image' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'trends-banner' LIMIT 1), 'image' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Daily Gold & Silver Rates' AND ad_type = 'image' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'trends-banner' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Petrol, Diesel & LPG Prices' AND ad_type = 'image' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'home-banner' LIMIT 1), 'image' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Petrol, Diesel & LPG Prices' AND ad_type = 'image' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'home-banner' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Petrol, Diesel & LPG Prices' AND ad_type = 'image' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'cities-banner' LIMIT 1), 'image' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Petrol, Diesel & LPG Prices' AND ad_type = 'image' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'cities-banner' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Petrol, Diesel & LPG Prices' AND ad_type = 'image' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'state-prices-banner' LIMIT 1), 'image' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Petrol, Diesel & LPG Prices' AND ad_type = 'image' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'state-prices-banner' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Petrol, Diesel & LPG Prices' AND ad_type = 'image' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'city-prices-banner' LIMIT 1), 'image' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Petrol, Diesel & LPG Prices' AND ad_type = 'image' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'city-prices-banner' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Petrol, Diesel & LPG Prices' AND ad_type = 'image' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'trends-banner' LIMIT 1), 'image' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Petrol, Diesel & LPG Prices' AND ad_type = 'image' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'trends-banner' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Govt Job Notifications' AND ad_type = 'image' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'home-banner' LIMIT 1), 'image' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Govt Job Notifications' AND ad_type = 'image' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'home-banner' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Govt Job Notifications' AND ad_type = 'image' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'cities-banner' LIMIT 1), 'image' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Govt Job Notifications' AND ad_type = 'image' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'cities-banner' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Govt Job Notifications' AND ad_type = 'image' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'state-prices-banner' LIMIT 1), 'image' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Govt Job Notifications' AND ad_type = 'image' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'state-prices-banner' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Govt Job Notifications' AND ad_type = 'image' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'city-prices-banner' LIMIT 1), 'image' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Govt Job Notifications' AND ad_type = 'image' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'city-prices-banner' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Govt Job Notifications' AND ad_type = 'image' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'trends-banner' LIMIT 1), 'image' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Govt Job Notifications' AND ad_type = 'image' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'trends-banner' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = '24K Gold at ₹1,30,490 / 10g Today' AND ad_type = 'sponsored' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'home-strip' LIMIT 1), 'sponsored' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = '24K Gold at ₹1,30,490 / 10g Today' AND ad_type = 'sponsored' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'home-strip' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = '24K Gold at ₹1,30,490 / 10g Today' AND ad_type = 'sponsored' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'search-strip' LIMIT 1), 'sponsored' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = '24K Gold at ₹1,30,490 / 10g Today' AND ad_type = 'sponsored' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'search-strip' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = '24K Gold at ₹1,30,490 / 10g Today' AND ad_type = 'sponsored' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'category-feed-strip' LIMIT 1), 'sponsored' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = '24K Gold at ₹1,30,490 / 10g Today' AND ad_type = 'sponsored' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'category-feed-strip' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Compare Bajaj Chetak, TVS iQube & Ather 450X' AND ad_type = 'sponsored' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'home-strip' LIMIT 1), 'sponsored' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Compare Bajaj Chetak, TVS iQube & Ather 450X' AND ad_type = 'sponsored' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'home-strip' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Compare Bajaj Chetak, TVS iQube & Ather 450X' AND ad_type = 'sponsored' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'search-strip' LIMIT 1), 'sponsored' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Compare Bajaj Chetak, TVS iQube & Ather 450X' AND ad_type = 'sponsored' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'search-strip' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Compare Bajaj Chetak, TVS iQube & Ather 450X' AND ad_type = 'sponsored' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'category-feed-strip' LIMIT 1), 'sponsored' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Compare Bajaj Chetak, TVS iQube & Ather 450X' AND ad_type = 'sponsored' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'category-feed-strip' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Amritakalam: 11:12 AM – 12:59 PM IST' AND ad_type = 'sponsored' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'home-strip' LIMIT 1), 'sponsored' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Amritakalam: 11:12 AM – 12:59 PM IST' AND ad_type = 'sponsored' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'home-strip' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Amritakalam: 11:12 AM – 12:59 PM IST' AND ad_type = 'sponsored' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'search-strip' LIMIT 1), 'sponsored' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Amritakalam: 11:12 AM – 12:59 PM IST' AND ad_type = 'sponsored' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'search-strip' LIMIT 1));

INSERT INTO tbl_ad_placements (ad_id, position_id, ad_type)
  SELECT (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Amritakalam: 11:12 AM – 12:59 PM IST' AND ad_type = 'sponsored' LIMIT 1), (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'category-feed-strip' LIMIT 1), 'sponsored' FROM DUAL
  WHERE NOT EXISTS (SELECT 1 FROM tbl_ad_placements WHERE ad_id = (SELECT ad_id FROM tbl_ads WHERE ad_title = 'Amritakalam: 11:12 AM – 12:59 PM IST' AND ad_type = 'sponsored' LIMIT 1) AND position_id = (SELECT position_id FROM tbl_ad_positions WHERE position_key = 'category-feed-strip' LIMIT 1));

COMMIT;
