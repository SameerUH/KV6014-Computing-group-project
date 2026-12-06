<?php
require __DIR__ . '/../config_backend/db.php';
require __DIR__ . '/../config_backend/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond(['error' => 'Method not allowed'], 405);
}

try {
// grab the ID so we can use view opportunity button
if (isset($_GET['id'])) {
    $id = $_GET['id'];

    if(!filter_var($id, FILTER_VALIDATE_INT) || $id <= 0) {
        respond(['error' => 'Invalid opportunity ID'], 400);
    }
    $stmt = getDB()->prepare('SELECT * FROM opportunities WHERE id = ?');

    $stmt->execute([$id]);
    $opportunity = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$opportunity) {
        respond(['error' => 'Opportunity not found'], 404);
    }
    respond($opportunity, 200);
    
}
// grabs all opps
$rows = getDB()->query('SELECT * FROM opportunities ORDER BY start_date')->fetchAll();
respond($rows);
}
catch (PDOException $e) {
    respond(['error' => 'Database error'], 500);
}