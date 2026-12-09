<?php

require __DIR__ . '/../config_backend/db.php';
require __DIR__ . '/../config_backend/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET' && $_SERVER['REQUEST_METHOD'] !== 'PUT') {
    respond(['error' => 'Method not allowed'], 405);
}

session_start();

if (!isset($_SESSION['user_id'])) {
    respond(['error' => 'Unauthorized'], 401);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
try {
    $stmt = getDB()->prepare('SELECT id, full_name, email, phone, bio, skills, interests FROM users WHERE id = ?');

    $stmt->execute([$_SESSION['user_id']]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        respond(['error' => 'User not found'], 404);
    }
    respond(['user' => $user], 200);

} catch (PDOException $e) {
    respond(['error' => 'Database error'], 500);
}
}

if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $in = jsonInput();

    if (empty($in['full_name']) || empty($in['email'])) {
        respond(['error' => 'Fields need to be filled'], 400);
    }

    if (!is_string($in['full_name']) || !is_string($in['email'])) {
        respond(['error' => 'Full name and email arent valid '], 400);
    }

    if (!filter_var($in['email'], FILTER_VALIDATE_EMAIL)) {
        respond(['error' => 'Invalid email format'], 400);
    }
    $phone = $in['phone'] ?? null;
    if ($phone !== null && !is_string($phone)) {
        respond(['error' => 'Phone number must be string'], 400);
    }
    $bio = $in['bio'] ?? null;
    if ($bio !== null && !is_string($bio)) {
        respond(['error' => 'Bio must be string'], 400);
    }
    $skills = $in['skills'] ?? null;
    if ($skills !== null && !is_string($skills)) {
        respond(['error' => 'Skills must be string'], 400);
    }
    $interests = $in['interests'] ?? null;
    if ($interests !== null && !is_string($interests)) {
        respond(['error' => 'interests must be string'], 400);
    }
    try {
        $stmt = getDB()->prepare('UPDATE users SET full_name = ?, email = ?, phone = ?, bio = ?, skills = ?, interests = ? WHERE id = ?');
        
        $stmt->execute([$in['full_name'], $in['email'], $phone, $bio, $skills, $interests, $_SESSION['user_id']]);
        respond(['message' => 'Profile updated'], 200);
    } catch (PDOException $e) {
        respond(['error' => 'Database error'], 500);
    }
}