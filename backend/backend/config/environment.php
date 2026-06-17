<?php

/**
 * Detect local vs production (cPanel / live domain).
 * Force with Apache/nginx: SetEnv DAIRYFARM_ENV production
 * Or create config/env.override.php (see env.override.example.php).
 */
function appEnvironmentName(): string
{
    $forced = getenv('DAIRYFARM_ENV');
    if ($forced === 'production' || $forced === 'local') {
        return $forced;
    }

    $overrideFile = __DIR__ . '/env.override.php';
    if (is_file($overrideFile)) {
        $override = require $overrideFile;
        if (!empty($override['APP_ENV'])) {
            return $override['APP_ENV'] === 'production' ? 'production' : 'local';
        }
    }

    $host = strtolower($_SERVER['HTTP_HOST'] ?? $_SERVER['SERVER_NAME'] ?? 'localhost');
    $host = preg_replace('/:\d+$/', '', $host);

    if (in_array($host, ['localhost', '127.0.0.1', '::1'], true)) {
        return 'local';
    }

    return 'production';
}

/**
 * @return array<string, mixed>
 */
function loadAppConfig(): array
{
    $env = appEnvironmentName();
    $path = __DIR__ . '/environments/' . $env . '.php';

    if (!is_file($path)) {
        throw new RuntimeException('Missing environment config: ' . $path);
    }

    /** @var array<string, mixed> $config */
    $config = require $path;

    $overrideFile = __DIR__ . '/env.override.php';
    if (is_file($overrideFile)) {
        $override = require $overrideFile;
        if (is_array($override)) {
            $config = array_merge($config, $override);
        }
    }

    return $config;
}
