<?php
require __DIR__ . '/../config_backend/db.php';
require __DIR__ . '/../config_backend/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['error' => 'Method not allowed'], 405);
}

$in = jsonInput();

if (empty($in['email']) || empty($in['password'])) {
    respond(['error' => 'Missing required fields'], 400);
}
if (!is_string($in['email']) || !is_string($in['password'])) {
    respond(['error' => 'Invalid input types'], 400);
}
try
{
    $statement = getDB()->prepare('SELECT id, password_hash FROM users WHERE email = ?');
    $statement->execute([$in['email']]);
    $user = $statement->fetch();

    if ($user && password_verify($in['password'], $user['password_hash'])) {
        
        session_start();
        session_regenerate_id(true);
        $_SESSION['user_id'] = $user['id'];
        respond(['message' => 'Login successful'], 200);

    }
    respond(['error' => 'Invalid email or password'], 401);
}
catch (PDOException $e) {
    respond(['error' => 'Database error'], 500);
}