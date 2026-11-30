<?php

require __DIR__ . '/../config_backend/db.php';
require __DIR__ . '/../config_backend/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond(['error' => 'Method not allowed'], 405);
}

session_start();

if (!isset($_SESSION['user_id'])) {
    respond(['error' => 'Unauthorized'], 401);
}

try {
    $stmt = getDB()->prepare('SELECT id, day_of_week, start_time, end_time FROM availability WHERE user_id = ? order by day_of_week, start_time');

    $stmt->execute([$_SESSION['user_id']]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        respond(['error' => 'User not found'], 404);
    }
    respond(['user' => $user], 200);

} catch (PDOException $e) {
    respond(['error' => 'Database error'], 500);
}
