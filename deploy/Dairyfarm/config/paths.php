<?php

/**
 * Public URL helpers when app is deployed under /Dairyfarm on shared hosting.
 */
function appIsHttps(): bool
{
    if (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') {
        return true;
    }
    return (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https');
}

function appRequestOrigin(): string
{
    $scheme = appIsHttps() ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'] ?? 'localhost';
    return $scheme . '://' . $host;
}

/**
 * Web path prefix, e.g. /Dairyfarm or /Dariy_farm2.0 (no trailing slash).
 */
function appBasePath(): string
{
    $script = $_SERVER['SCRIPT_NAME'] ?? '';

    if (preg_match('#^(.*)/api/[^/]+\.php$#', $script, $m)) {
        return rtrim($m[1], '/');
    }

    if (preg_match('#^(.*)/legacy-api\.php$#', $script, $m)) {
        return rtrim($m[1], '/');
    }

    if (preg_match('#^(.*)/index\.php$#', $script, $m) && stripos($m[1], '/api') === false) {
        return rtrim($m[1], '/');
    }

    return '';
}

function appPublicBaseUrl(): string
{
    return appRequestOrigin() . appBasePath();
}

function appUploadsPublicUrl(string $relative = ''): string
{
    $relative = ltrim(str_replace('\\', '/', $relative), '/');
    $base = appPublicBaseUrl() . '/uploads';
    return $relative === '' ? $base : $base . '/' . $relative;
}
