# Backend deployment (cPanel — yubi.co.in)

## Server folder layout

```
yubi.co.in/
├── backend/          ← Upload entire backend folder here
├── Dairyfarm/        ← React build (frontend)
├── public_html/
└── uploads/
```

API base URL on production: `https://yubi.co.in/backend/api/`

## Database (production)

| Setting  | Value |
|----------|--------|
| Host     | `localhost` |
| Database | `bmcjatrn_dairy_farm` |
| User     | `bmcjatrn_admin_dariyfarm` |
| Password | *(see `config/environments/production.php`)* |

Import your SQL dump into `bmcjatrn_dairy_farm` via phpMyAdmin.

## Environment detection

The backend picks credentials automatically:

| Where it runs | Config file |
|---------------|-------------|
| `localhost` / `127.0.0.1` | `config/environments/local.php` |
| Live domain (e.g. yubi.co.in) | `config/environments/production.php` |

Force environment (optional) in cPanel → **MultiPHP INI** or `.htaccess` inside `backend/`:

```apache
SetEnv DAIRYFARM_ENV production
```

## Upload steps

1. Upload the full `backend/` folder to `/backend/` on the server.
2. Ensure `backend/config/environments/production.php` exists with correct DB credentials.
3. Set folder permissions: `uploads/` writable if you use image uploads.
4. Test: `https://yubi.co.in/backend/api/auth.php` (POST login) or open dashboard endpoint with a valid token.

## Frontend build

From `frontend/`:

```bash
# Optional — override API URL explicitly:
# REACT_APP_API_BASE_URL=https://yubi.co.in/backend/api npm run build
npm run build
```

Upload the `build/` contents into `/Dairyfarm/` (or your public app folder).

## Local development

No changes needed — uses `local.php` when host is `localhost`:

- DB: `dairy_farm_saas` / `root` / no password
- API: `http://localhost/Dariy_farm2.0/backend/api`

## Security notes

- Do not commit `config/env.override.php` (gitignored).
- Change `JWT_SECRET` in production after first deploy.
- Keep `APP_DEBUG` => `false` on production.
