<?php
header('Content-Type: application/json');

function jsonInput(): array {
    return json_decode(file_get_contents('php://input'), true) ?? [];
}

function respond($data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data);
    exit;
}