-- Add columns to daily_food table for item_id and fodder_count
USE dairy_farm_saas;

ALTER TABLE daily_food
  ADD COLUMN IF NOT EXISTS item_id INT NULL AFTER item_name,
  ADD COLUMN IF NOT EXISTS fodder_count INT NULL AFTER quantity,
  ADD KEY idx_item_id (item_id),
  ADD CONSTRAINT fk_daily_food_item_id 
    FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE SET NULL;
