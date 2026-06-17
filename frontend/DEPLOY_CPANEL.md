# Deploy to cPanel — https://yubi.co.in/Dairyfarm

## Final structure on server

```
public_html/
  Dairyfarm/
    index.html          ← React app
    .htaccess           ← SPA routing
    static/             ← JS/CSS (CRA build)
    assets/             ← copy of static (optional alias)
    favicon.ico
    api/                ← PHP endpoints (*.php)
    config/             ← blocked by .htaccess
    middleware/
    legacy-api.php      ← legacy router (notifications, employees, …)
    uploads/            ← chmod 755 or 775 (writable)
      animals/
```

**API base:** `https://yubi.co.in/Dairyfarm/api`  
**App URL:** `https://yubi.co.in/Dairyfarm`

---

## Build (on your PC)

```bash
cd frontend
npm install
npm run build:cpanel
```

Output folder: **`Dariy_farm2.0/deploy/Dairyfarm/`**

Upload **everything inside** `deploy/Dairyfarm/` to cPanel **`public_html/Dairyfarm/`**.

---

## Local development

```bash
cd frontend
npm start
```

- App: http://localhost:3000  
- API: http://localhost/Dariy_farm2.0/backend/api (XAMPP must be running)

---

## Test production build locally

```bash
cd frontend
npm run build:cpanel
npm run serve:cpanel
```

Open: http://localhost:5050/Dairyfarm/  
(Ensure XAMPP backend is running for API calls.)

---

## cPanel checklist

| Item | Action |
|------|--------|
| PHP | 8.0+ with mysqli, fileinfo |
| MySQL | Import DB; set credentials in `Dairyfarm/config/environments/production.php` |
| `uploads/` | Writable (755/775) |
| `config/` | Not web-accessible (`.htaccess` deny) |
| SSL | Force HTTPS in cPanel |
| `mod_rewrite` | Enabled for `.htaccess` |

---

## Environment files (frontend)

| File | Use |
|------|-----|
| `.env.development` | `npm start` |
| `.env.production` | `npm run build:prod` / `build:cpanel` |

Production uses **relative** API paths (`/Dairyfarm/api`) — same origin, no CORS issues.

---

## Vite (optional)

`vite.config.js` is included with `base: '/Dairyfarm/'`. Primary build uses **Create React App** (`npm run build:prod`). To use Vite later:

```bash
npm install -D vite @vitejs/plugin-react
npm run build:vite
```

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Blank page | Check browser console; verify `static/` uploaded; open `/Dairyfarm/` not `/Dairyfarm` without slash |
| 404 on refresh | Enable `mod_rewrite`; confirm `.htaccess` in `Dairyfarm/` |
| API 500 | Check PHP error log; verify MySQL credentials in `config/environments/production.php` |
| CORS errors | API should be same-origin `/Dairyfarm/api`; rebuild if old `/backend/api` URLs cached |
| Upload fails | `uploads/animals/` permissions 755+; PHP `upload_max_filesize` |
