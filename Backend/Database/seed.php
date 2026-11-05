<?php
# Sample Data for opportunities 
$pdo = new PDO('sqlite:' . __DIR__ . '/app.sqlite');
$pdo->exec("
  INSERT INTO opportunities (title, organisation, description, location, start_date) VALUES
  ('Food Bank Helper', 'City Food Bank', 'Sort and pack donations', 'Leeds', '2026-12-01'),
  ('Park Clean-up', 'Green Spaces Trust', 'Litter picking in the park', 'Newcastle', '2026-12-05'),
  ('Reading Buddy', 'Local Library', 'Help children practise reading', 'Birmingham', '2026-12-10')
");
echo "Sample data added.\n";