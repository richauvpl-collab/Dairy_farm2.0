<?php

/**
 * Shared CORS + preflight handling for all API endpoints (shared hosting / cPanel).
 * Loaded from config/database.php after app constants are defined.
 */

function applyApiHeaders(): void
{
    if (headers_sent()) {
        return;
    }

    $origin = CORS_ORIGIN;
    $requestOrigin = $_SERVER['HTTP_ORIGIN'] ?? '';

    if ($origin === '*' || (defined('APP_ENV') && APP_ENV === 'local')) {
        header('Access-Control-Allow-Origin: *');
    } elseif ($requestOrigin !== '') {
        $allowedHost = parse_url($origin, PHP_URL_HOST);
        $requestHost = parse_url($requestOrigin, PHP_URL_HOST);
        if ($allowedHost && $requestHost && strcasecmp($allowedHost, $requestHost) === 0) {
            header('Access-Control-Allow-Origin: ' . $requestOrigin);
            header('Vary: Origin');
        } else {
            header('Access-Control-Allow-Origin: ' . $origin);
        }
    } else {
        header('Access-Control-Allow-Origin: ' . $origin);
    }

    header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
    header('Access-Control-Max-Age: 86400');
    header('Content-Type: application/json; charset=utf-8');
}

function handlePreflightRequest(): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
        applyApiHeaders();
        http_response_code(200);
        exit;
    }
}

if (PHP_SAPI !== 'cli') {
    handlePreflightRequest();
}
