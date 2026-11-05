<?php
require __DIR__ . '/../config_backend/db.php';
require __DIR__ . '/../config_backend/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond(['error' => 'Method not allowed'], 405);
}

$rows = getDB()->query('SELECT * FROM opportunities ORDER BY start_date')->fetchAll();
respond($rows);