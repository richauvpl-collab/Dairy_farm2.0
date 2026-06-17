<?php

/**
 * Local development (XAMPP / php -S).
 * Database name matches local MySQL setup.
 */
return [
    'APP_ENV' => 'local',
    'APP_DEBUG' => true,

    'DB_HOST' => 'localhost',
    'DB_USER' => 'root',
    'DB_PASS' => '',
    'DB_NAME' => 'dairy_farm_saas',

    'JWT_SECRET' => 'dairy-farm-saas-jwt-secret-key-2026-local',
    'JWT_EXPIRY' => 86400,

  /** Allow any origin during local dev */
    'CORS_ORIGIN' => '*',
];
