<?php

/**
 * cPanel production — https://yubi.co.in/Dairyfarm
 * API: https://yubi.co.in/Dairyfarm/api
 * Uploads: https://yubi.co.in/Dairyfarm/uploads
 */
return [
    'APP_ENV' => 'production',
    'APP_DEBUG' => false,

    'DB_HOST' => 'localhost',
    'DB_USER' => 'bmcjatrn_admin_dariyfarm',
    'DB_PASS' => '{5m,~@f%78XfDjPG',
    'DB_NAME' => 'bmcjatrn_dairy_farm',

    'JWT_SECRET' => 'dairy-farm-yubi-production-jwt-2026-change-if-needed',
    'JWT_EXPIRY' => 86400,

    'CORS_ORIGIN' => 'https://yubi.co.in',
    'APP_BASE_PATH' => '/Dairyfarm',
];
