<?php
require __DIR__ . '/../config_backend/db.php';
require __DIR__ . '/../config_backend/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['error' => 'Method not allowed'], 405);
}

$in = jsonInput();
if (empty($in['email']) || empty($in['password']) || empty($in['full_name'])) {
    respond(['error' => 'Missing required fields'], 400);
}
if (!filter_var($in['email'], FILTER_VALIDATE_EMAIL)) {
    respond(['error' => 'Invalid email'], 400);
}

try {
    $stmt = getDB()->prepare(
        'INSERT INTO users (email, password_hash, full_name, phone) VALUES (?, ?, ?, ?)'
    );
    $stmt->execute([
        $in['email'],
        password_hash($in['password'], PASSWORD_DEFAULT),
        $in['full_name'],
        $in['phone'] ?? null,
    ]);
    respond(['message' => 'Registered'], 201);
} catch (PDOException $e) {
    respond(['error' => 'Email already registered'], 409);
}