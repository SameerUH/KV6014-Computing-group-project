<?php

require __DIR__ . '/../config_backend/db.php';
require __DIR__ . '/../config_backend/helpers.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method !== 'GET' && $method !== 'POST' && $method !== 'DELETE') {
    respond(['error' => 'Method not allowed'], 405);
}

session_start();
if (!isset($_SESSION['user_id'])) {
    respond(['error' => 'Unauthorized'], 401);
}

try {
    $db = getDB();

    // GET: the ids of every opportunity this user has signed up to
    if ($method === 'GET') {
        $statement = $db->prepare('SELECT opportunity_id FROM opportunity_signups WHERE user_id = ?');
        $statement->execute([$_SESSION['user_id']]);
        $ids = array_map('intval', $statement->fetchAll(PDO::FETCH_COLUMN));
        respond(['signups' => $ids], 200);
    }

    // POST and DELETE both need an opportunity_id in the body
    $in = jsonInput();
    $opportunity_id = $in['opportunity_id'] ?? null;

    if (!is_int($opportunity_id) || $opportunity_id <= 0) {
        respond(['error' => 'Invalid opportunity ID'], 400);
    }

    if ($method === 'POST') {
        $statement = $db->prepare('SELECT id FROM opportunities WHERE id = ?');
        $statement->execute([$opportunity_id]);

        if ($statement->fetchColumn() === false) {
            respond(['error' => 'no opportunity found'], 404);
        }

        // Already signed up? Treat as success instead of hitting the primary key
        $statement = $db->prepare('SELECT 1 FROM opportunity_signups WHERE user_id = ? AND opportunity_id = ?');
        $statement->execute([$_SESSION['user_id'], $opportunity_id]);

        if ($statement->fetchColumn() === false) {
            $statement = $db->prepare('INSERT INTO opportunity_signups (user_id, opportunity_id) VALUES (?, ?)');
            $statement->execute([$_SESSION['user_id'], $opportunity_id]);
        }

        respond(['message' => 'Opportunity signed up for'], 200);
    }

    // DELETE: withdraw
    $statement = $db->prepare('DELETE FROM opportunity_signups WHERE user_id = ? AND opportunity_id = ?');
    $statement->execute([$_SESSION['user_id'], $opportunity_id]);
    respond(['message' => 'Signup withdrawn'], 200);

} catch (PDOException $e) {
    respond(['error' => 'Database error'], 500);
}