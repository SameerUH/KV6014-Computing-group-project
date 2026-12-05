<?php
require __DIR__ . '/../config_backend/db.php';
require __DIR__ . '/../config_backend/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['error' => 'Method not allowed'], 405);
}

session_start();
setcookie(session_name(), '', time() - 3600, '/');
session_destroy();
$_SESSION = [];
respond(['message' => 'Logout successful'], 200);