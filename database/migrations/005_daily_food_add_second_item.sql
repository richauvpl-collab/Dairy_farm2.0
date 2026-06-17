-- Add columns for second fodder item to daily_food table
USE dairy_farm_saas;

ALTER TABLE daily_food
  ADD COLUMN IF NOT EXISTS item_id_2 INT NULL AFTER item_id,
  ADD COLUMN IF NOT EXISTS item_name_2 VARCHAR(100) NULL AFTER item_id_2,
  ADD COLUMN IF NOT EXISTS quantity_2 DECIMAL(10,2) NULL AFTER fodder_count,
  ADD COLUMN IF NOT EXISTS unit_2 VARCHAR(50) NULL AFTER quantity_2,
  ADD KEY idx_item_id_2 (item_id_2),
  ADD CONSTRAINT fk_daily_food_item_id_2 
    FOREIGN KEY (item_id_2) REFERENCES items(id) ON DELETE SET NULL;
