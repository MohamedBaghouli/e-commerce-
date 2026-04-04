# ATELIER — Setup Instructions

Step-by-step guide to run the full platform locally.

---

## Prerequisites

| Tool | Required Version | Check Command |
|---|---|---|
| Docker Desktop | 28+ | `docker --version` |
| Docker Compose | 2.20+ | `docker compose version` |
| Node.js | 22+ | `node --version` |
| Python | 3.11+ | `python --version` |
| npm | 10+ | `npm --version` |

> All verified on this machine: Node 22.14.0, Python 3.11.9, Docker 28.5.2, Compose 2.40.3

---

## 1. Configure Environment

```bash
# From E_comm/ root
cp .env.example .env
```

Edit `.env` and set secure values:
```
MONGO_ROOT_USER=atelier_root
MONGO_ROOT_PASSWORD=<your_strong_password>
JWT_SECRET_KEY=<generate_with: openssl rand -hex 32>
```

---

## 2. Start All Services (Docker)

```bash
# From E_comm/ root
docker compose up --build
```

This starts:
- **MongoDB** on `localhost:27017` (with seed data + indexes)
- **Backend** on `http://localhost:8000` (FastAPI + Swagger)
- **Frontend** on `http://localhost:5173` (Vite + React)

Wait for all three services to show healthy logs before proceeding.

---

## 3. Verify MongoDB Initialization

```bash
docker exec -it atelier-mongo mongosh \
  -u atelier_root -p <your_password> \
  --authenticationDatabase admin \
  atelier_db \
  --eval "db.users.find({role:'admin'}).pretty()"
```

Expected: 1 admin user (`admin@atelier.digital`).

Check indexes:
```bash
docker exec -it atelier-mongo mongosh \
  -u atelier_root -p <your_password> \
  --authenticationDatabase admin \
  atelier_db \
  --eval "db.products.getIndexes()"
```

---

## 4. Access the Application

| Service | URL | Notes |
|---|---|---|
| Frontend | http://localhost:5173 | Main storefront |
| Backend API | http://localhost:8000 | REST API |
| Swagger Docs | http://localhost:8000/docs | Interactive API docs (dev only) |
| ReDoc | http://localhost:8000/redoc | Alternative docs (dev only) |

---

## 5. Seeded Admin Login

> **Note:** The seed admin has a placeholder password hash. You need to create a proper admin via the database or update the hash in `mongo/init-scripts/01_init.js` before first boot.

To create a working admin, register a client first, then promote via mongosh:

```bash
# 1. Register via API
curl -X POST http://localhost:8000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@atelier.digital","password":"Admin@2026!","first_name":"Julian","last_name":"Vane"}'

# 2. Promote to admin via MongoDB
docker exec -it atelier-mongo mongosh \
  -u atelier_root -p <your_password> \
  --authenticationDatabase admin \
  atelier_db \
  --eval 'db.users.updateOne({email:"admin@atelier.digital"},{$set:{role:"admin"}})'
```

Then login at http://localhost:5173/login with:
- **Email:** `admin@atelier.digital`
- **Password:** `Admin@2026!`

---

## 6. Alternative: Run Without Docker

### MongoDB (standalone)
```bash
# If you have MongoDB installed locally
mongod --dbpath ./data
```

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
pip install -r requirements.txt

# Set environment (PowerShell)
$env:MONGO_URI="mongodb://localhost:27017/atelier_db"
$env:MONGO_DB_NAME="atelier_db"
$env:JWT_SECRET_KEY="dev_secret_key_change_in_prod"
$env:JWT_ALGORITHM="HS256"
$env:ACCESS_TOKEN_EXPIRE_MINUTES="15"
$env:REFRESH_TOKEN_EXPIRE_DAYS="7"
$env:ALLOWED_ORIGINS="http://localhost:5173"
$env:DEBUG="true"

uvicorn app.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## 7. API Quick Reference

### Register a Client
```bash
curl -X POST http://localhost:8000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"Test1234!","first_name":"Jane","last_name":"Doe"}'
```

### Login
```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"Test1234!"}' \
  -c cookies.txt
```

### Browse Products
```bash
curl http://localhost:8000/products
curl "http://localhost:8000/products?sort=price_asc&per_page=10"
```

### Add to Cart (authenticated)
```bash
curl -X POST http://localhost:8000/cart/items \
  -H "Authorization: Bearer <access_token>" \
  -H "Content-Type: application/json" \
  -d '{"product_id":"<id>","variant_sku":"ATL-CT-002-WH-M","qty":1}'
```

---

## 8. RBAC Quick Reference

| Role | Can Access | Cannot Access |
|---|---|---|
| **Public** | `/auth/*`, `/products`, `/categories`, `/health` | Everything else |
| **Client** | All public + `/cart/*`, `/orders/*`, `/users/me` | `/admin/*` |
| **Admin** | Everything | — |

A client hitting any `/admin/*` endpoint receives:
```json
{"detail": "Admin access required"}  // 403 Forbidden
```

---

## 9. Security Verification

### Test RBAC enforcement
```bash
# Register a client, get token, try admin endpoint
curl -X GET http://localhost:8000/admin/dashboard \
  -H "Authorization: Bearer <client_token>"
# Expected: 403 Forbidden
```

### Test NoSQL injection prevention
```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":{"$gt":""},"password":"anything"}'
# Expected: 422 Unprocessable Entity (Pydantic rejects)
```

### Test rate limiting
```bash
# Hit login 6 times rapidly
for i in $(seq 1 6); do
  curl -s -o /dev/null -w "%{http_code}\n" \
    -X POST http://localhost:8000/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"x@x.com","password":"wrong"}'
done
# Expected: 5x 401, then 429 Too Many Requests
```

---

## 10. Common Issues

| Issue | Solution |
|---|---|
| MongoDB won't start | Check Docker Desktop is running; check port 27017 is free |
| Backend can't connect to MongoDB | Verify `MONGO_URI` in `.env` matches compose service name (`mongodb`) |
| CORS errors in browser | Verify `ALLOWED_ORIGINS` includes `http://localhost:5173` |
| Frontend proxy 502 | Backend may not be started yet; wait for healthcheck |
| `401 Invalid token` | Access token expired; frontend auto-refreshes, or login again |

---

## 11. Production Checklist

- [ ] Set `DEBUG=false` in `.env`
- [ ] Generate strong `JWT_SECRET_KEY` (`openssl rand -hex 32`)
- [ ] Remove port 27017 mapping from `docker-compose.yml`
- [ ] Disable `/docs` and `/redoc` (auto-disabled when `DEBUG=false`)
- [ ] Add HTTPS via reverse proxy (nginx / Caddy)
- [ ] Set `secure=True` on refresh token cookie
- [ ] Use a secrets manager for `.env` values
- [ ] Enable MongoDB replica set for transactions
- [ ] Add backup strategy for `mongo_data` volume
