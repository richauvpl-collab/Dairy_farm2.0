<?php

require_once __DIR__ . '/environment.php';
require_once __DIR__ . '/paths.php';

$appConfig = loadAppConfig();

define('APP_ENV', $appConfig['APP_ENV'] ?? appEnvironmentName());
define('APP_DEBUG', (bool)($appConfig['APP_DEBUG'] ?? false));
define('DB_HOST', $appConfig['DB_HOST']);
define('DB_USER', $appConfig['DB_USER']);
define('DB_PASS', $appConfig['DB_PASS']);
define('DB_NAME', $appConfig['DB_NAME']);
define('JWT_SECRET', $appConfig['JWT_SECRET']);
define('JWT_EXPIRY', (int)($appConfig['JWT_EXPIRY'] ?? 86400));
define('CORS_ORIGIN', $appConfig['CORS_ORIGIN'] ?? '*');

require_once __DIR__ . '/../middleware/cors.php';

function getDB() {
    static $conn = null;
    if ($conn === null) {
        $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
        if ($conn->connect_error) {
            $message = APP_DEBUG
                ? $conn->connect_error
                : 'Database connection failed';
            if (PHP_SAPI === 'cli') {
                fwrite(STDERR, $message . PHP_EOL);
                exit(1);
            }
            http_response_code(500);
            header('Content-Type: application/json');
            echo json_encode(['error' => $message]);
            exit;
        }
        $conn->set_charset('utf8mb4');
    }
    return $conn;
}

function query($sql, $params = []) {
    $db = getDB();
    $stmt = $db->prepare($sql);
    if (!$stmt) {
        throw new Exception($db->error ?: 'Database prepare failed');
    }
    if ($params) {
        $types = str_repeat('s', count($params));
        $stmt->bind_param($types, ...$params);
    }
    if (!$stmt->execute()) {
        throw new Exception($stmt->error ?: 'Database execute failed');
    }
    return $stmt;
}

function fetchAll($sql, $params = []) {
    return query($sql, $params)->get_result()->fetch_all(MYSQLI_ASSOC);
}

function fetchOne($sql, $params = []) {
    return query($sql, $params)->get_result()->fetch_assoc();
}

function insert($sql, $params = []) {
    query($sql, $params);
    return getDB()->insert_id;
}

function execute($sql, $params = []) {
    return query($sql, $params);
}

function json($data, $code = 200) {
    applyApiHeaders();
    http_response_code($code);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit;
}

function validate($fields, $data) {
    $errors = [];
    foreach ($fields as $f) {
        if (!isset($data[$f]) || trim((string)$data[$f]) === '') {
            $errors[] = "$f is required";
        }
    }
    return $errors;
}

function apiErrorResponse(Throwable $e, int $code = 500): void
{
    $payload = ['error' => APP_DEBUG ? $e->getMessage() : 'Server error'];

    if (APP_DEBUG) {
        $payload['file'] = $e->getFile();
        $payload['line'] = $e->getLine();
    }

    json($payload, $code);
}
