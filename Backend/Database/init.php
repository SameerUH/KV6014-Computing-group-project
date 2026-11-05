<?php
$pdo = new PDO('sqlite:' . __DIR__ . '/app.sqlite');
$pdo->exec(file_get_contents(__DIR__ . '/schema.sql'));
echo "Database created.\n";