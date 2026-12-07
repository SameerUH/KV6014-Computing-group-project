<?php

require __DIR__ . '/../config_backend/db.php';
require __DIR__ . '/../config_backend/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['error' => 'Method not allowed'], 405);
}
session_start();
if (!isset($_SESSION['user_id'])) {
    respond(['error' => 'Unauthorized'], 401);
}


$in = jsonInput();
// sets the opportunity_id variable to the value of the opportunity_id key
$opportunity_id = $in['opportunity_id'] ?? null;

if (!is_int($opportunity_id) || $opportunity_id <= 0) {
    respond(['error' => 'Invalid opportunity ID'], 400);
}

try { 
$db = getDB();

    
$statement = $db->prepare('SELECT id FROM opportunities WHERE id = ?');
// execute the statement with the provided opportunity_id
$statement->execute([$opportunity_id]);
// looks for ID, 

if ($statement->fetchColumn() === false) {
    respond(['error' => 'no opportunity found'], 404);

}
$statement = $db->prepare('INSERT INTO opportunity_signups (user_id, opportunity_id) VALUES (?,?)');
$statement->execute([$_SESSION['user_id'], $opportunity_id]);
respond(['message' => 'Opportunity signed up for'], 200);

} catch (PDOException $e) {
    respond(['error' => 'Database error'], 500);
}

