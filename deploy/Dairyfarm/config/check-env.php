<?php

/**
 * Deployment check — delete or protect on production after testing.
 * GET /backend/config/check-env.php
 */
require_once __DIR__ . '/database.php';

applyApiHeaders();
header('Content-Type: application/json');

try {
    getDB()->ping();
    $dbOk = true;
} catch (Throwable $e) {
    $dbOk = false;
}

echo json_encode([
    'environment' => APP_ENV,
    'database' => DB_NAME,
    'host' => DB_HOST,
    'connection' => $dbOk ? 'ok' : 'failed',
    'debug' => APP_DEBUG,
], JSON_PRETTY_PRINT);
