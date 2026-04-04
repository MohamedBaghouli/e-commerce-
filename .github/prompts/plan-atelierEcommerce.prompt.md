# ATELIER — Full E-Commerce Platform: Implementation Plan

## Project Overview
Brand: **ATELIER** — luxury/minimalist fashion e-commerce platform with a visitor storefront and an admin back-office, matching the existing Figma/HTML screens in `stitch_tableau_de_bord_admin/`.

The new project lives entirely **outside** the stitch folder, directly under `E_comm/`.

---

## Tech Stack

| Layer | Technology | Role |
|---|---|---|
| Frontend | React 18 + Vite 5 | SPA, routing, UI |
| Backend | FastAPI (Python 3.11) | REST API, business logic |
| Database | MongoDB 7 | Document store (NoSQL) |
| ODM | Beanie + Motor | Async MongoDB models |
| Auth | JWT (python-jose) + bcrypt | Stateless auth |
| Container | Docker + docker-compose | MongoDB + backend |
| Security | RBAC middleware, Pydantic v2, CORS, slowapi | Zero-injection, role gates |

---

## Project Directory Structure

```
E_comm/
├── README.md
├── INSTRUCTIONS.md
├── docker-compose.yml
├── .env.example
│
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── app/
│       ├── main.py
│       ├── config.py
│       ├── database.py
│       ├── models/
│       │   ├── user.py
│       │   ├── product.py
│       │   ├── category.py
│       │   ├── cart.py
│       │   ├── order.py
│       │   └── activity_log.py
│       ├── schemas/
│       │   ├── user.py
│       │   ├── product.py
│       │   ├── cart.py
│       │   ├── order.py
│       │   └── auth.py
│       ├── routers/
│       │   ├── auth.py
│       │   ├── users.py
│       │   ├── products.py
│       │   ├── categories.py
│       │   ├── cart.py
│       │   ├── orders.py
│       │   └── admin/
│       │       ├── dashboard.py
│       │       ├── products.py
│       │       └── users.py
│       ├── core/
│       │   ├── security.py          ← JWT creation/verify, bcrypt
│       │   ├── rbac.py              ← role dependency guards
│       │   └── dependencies.py      ← get_current_user, require_admin
│       └── middleware/
│           ├── cors.py
│           └── rate_limit.py
│
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── api/                     ← axios instances (authed + public)
│       ├── context/
│       │   ├── AuthContext.jsx
│       │   └── CartContext.jsx
│       ├── hooks/
│       │   ├── useAuth.js
│       │   └── useProducts.js
│       ├── pages/
│       │   ├── Home.jsx             ← accueil_visiteur screens
│       │   ├── Catalog.jsx          ← catalogue_de_produits
│       │   ├── ProductDetail.jsx
│       │   ├── Cart.jsx             ← mon_panier_atelier
│       │   ├── Checkout.jsx         ← paiement_s_curis_atelier
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── Profile.jsx
│       │   └── admin/
│       │       ├── Dashboard.jsx    ← tableau_de_bord_admin
│       │       └── Products.jsx     ← gestion_des_produits_admin
│       ├── components/
│       └── utils/
│           └── ProtectedRoute.jsx   ← RBAC route guard
│
└── mongo/
    ├── init-scripts/
    │   └── 01_init.js               ← indexes, seeding, migration
    └── mongod.conf
```

---

## MongoDB Schema — 6 Collections

### users
```json
{
  "_id": "ObjectId",
  "email": "string (unique index)",
  "password_hash": "string (bcrypt, 12 rounds)",
  "role": "admin | client",
  "first_name": "string",
  "last_name": "string",
  "avatar": "string (URL)",
  "is_active": "boolean",
  "created_at": "datetime",
  "last_login": "datetime"
}
```

### products
```json
{
  "_id": "ObjectId",
  "name": "string",
  "description": "string",
  "sku": "string (unique index)",
  "price": "Decimal128",
  "category_id": "ObjectId (ref → categories)",
  "collection_name": "string",
  "images": ["string (URL)"],
  "variants": [
    {
      "color": "string",
      "size": "string",
      "stock": "int",
      "sku": "string (unique)"
    }
  ],
  "status": "active | low_stock | archived",
  "is_new": "boolean",
  "material": "string",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### categories
```json
{
  "_id": "ObjectId",
  "name": "string",
  "slug": "string (unique index)",
  "parent_id": "ObjectId | null",
  "display_order": "int",
  "image": "string (URL)"
}
```

### carts
```json
{
  "_id": "ObjectId",
  "user_id": "ObjectId (unique index — one cart per user)",
  "items": [
    {
      "product_id": "ObjectId",
      "variant_sku": "string",
      "qty": "int",
      "price_snapshot": "Decimal128"
    }
  ],
  "updated_at": "datetime"
}
```

### orders
```json
{
  "_id": "ObjectId",
  "order_number": "int (auto-increment via counter)",
  "user_id": "ObjectId",
  "items": [
    {
      "product_id": "ObjectId",
      "variant_sku": "string",
      "name": "string",
      "qty": "int",
      "unit_price": "Decimal128",
      "item_total": "Decimal128"
    }
  ],
  "shipping_address": {
    "full_name": "string",
    "street": "string",
    "city": "string",
    "postal_code": "string",
    "country": "string"
  },
  "shipping_method": "standard | priority",
  "shipping_cost": "Decimal128",
  "subtotal": "Decimal128",
  "tax": "Decimal128",
  "total": "Decimal128",
  "payment_info": {
    "method": "credit_card | digital_pay",
    "card_last4": "string",
    "transaction_id": "string",
    "status": "completed | pending | failed"
  },
  "status": "pending | processing | shipped | delivered | cancelled",
  "status_history": [
    { "status": "string", "timestamp": "datetime", "note": "string" }
  ],
  "created_at": "datetime"
}
```

### activity_logs
```json
{
  "_id": "ObjectId",
  "event_type": "string (e.g. inventory_refill, refund_requested, bulk_order)",
  "description": "string",
  "related_id": "ObjectId | null",
  "severity": "info | warning | critical",
  "admin_id": "ObjectId",
  "created_at": "datetime"
}
```

---

## REST API Endpoints

### Public
| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register as client |
| POST | `/auth/login` | Login → JWT access + refresh token |
| POST | `/auth/refresh` | Rotate refresh token |
| GET | `/products` | List/filter/search/sort products |
| GET | `/products/{id}` | Product detail |
| GET | `/categories` | All categories |

### Client (requires valid JWT, role=client or admin)
| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/logout` | Invalidate refresh token |
| GET | `/cart` | Get own cart |
| POST | `/cart/items` | Add item |
| PATCH | `/cart/items/{sku}` | Update qty |
| DELETE | `/cart/items/{sku}` | Remove item |
| POST | `/orders` | Place order (consumes cart) |
| GET | `/orders` | Own order history |
| GET | `/orders/{id}` | Own order detail |
| GET | `/users/me` | Own profile |
| PATCH | `/users/me` | Update own profile |

### Admin only (requires valid JWT, role=admin)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/dashboard` | KPIs + analytics |
| GET | `/admin/orders` | All orders |
| PATCH | `/admin/orders/{id}` | Update order status |
| GET | `/admin/products` | Full product table (with stock) |
| POST | `/admin/products` | Create product |
| PUT | `/admin/products/{id}` | Update product |
| DELETE | `/admin/products/{id}` | Archive/delete product |
| GET | `/admin/users` | All users |
| PATCH | `/admin/users/{id}` | Activate/deactivate user |
| GET | `/admin/logs` | Activity log |

---

## Security Architecture

### JWT Strategy
- **Access token**: 15-minute expiry, signed HS256, contains `user_id` + `role`
- **Refresh token**: 7-day expiry, stored as `httpOnly` cookie (NOT localStorage — prevents XSS theft)
- On refresh: old token is rotated (single-use refresh tokens)

### RBAC Implementation
- FastAPI `Depends()` chain: `get_current_user` → `require_role("admin")`
- Every admin route has `require_role("admin")` as a dependency
- Role stored in JWT payload and verified on every request — no DB lookup needed for role check
- Client routes blocked from accessing any `/admin/*` endpoint (returns `403 Forbidden`)

### Injection Prevention
- All request bodies parsed through **Pydantic v2** models with strict typed fields
- MongoDB queries use **Motor's** parameterized API — never raw string interpolation
- `$where`, `$function`, and `eval` MongoDB operators are never used
- Regex validators on Pydantic fields: email format, positive-only price, SKU alphanumeric pattern
- Attempting `{"email": {"$gt": ""}}` returns Pydantic `422 Unprocessable Entity` before reaching DB

### Password Security
- `passlib` bcrypt with 12 rounds
- Passwords never returned in any response schema (excluded via Pydantic `model_config`)

### CORS
- Whitelist-only: configured origins from `.env` — no wildcard `*` in production

### Rate Limiting
- `slowapi` applied to auth endpoints: max 5 requests/minute per IP
- Prevents brute-force credential stuffing

---

## Docker Setup

### docker-compose.yml services
```
mongodb:
  image: mongo:7
  environment: MONGO_INITDB_ROOT_USERNAME, MONGO_INITDB_ROOT_PASSWORD, MONGO_INITDB_DATABASE
  volumes:
    - mongo_data:/data/db
    - ./mongo/init-scripts:/docker-entrypoint-initdb.d
  ports: [not exposed to host in production]

backend:
  build: ./backend
  depends_on: [mongodb]
  ports: ["8000:8000"]
  environment: loaded from .env
  volumes: hot-reload in dev mode

frontend:
  build: ./frontend
  ports: ["5173:5173"]
  depends_on: [backend]
```

### mongo/init-scripts/01_init.js
Creates the following on first container boot:
- Unique index on `users.email`
- Unique index on `products.sku`
- Unique index on `categories.slug`
- Unique index on `carts.user_id`
- Index on `orders.user_id`
- Index on `orders.status`
- Index on `activity_logs.created_at`
- Seeds: 1 admin user, 3 categories, 6 sample products

---

## Environment Variables (.env.example)

```
MONGO_ROOT_USER=
MONGO_ROOT_PASSWORD=
MONGO_DB_NAME=atelier_db
MONGO_URI=mongodb://user:pass@mongodb:27017/atelier_db

JWT_SECRET_KEY=
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=15
REFRESH_TOKEN_EXPIRE_DAYS=7

ALLOWED_ORIGINS=http://localhost:5173

DEBUG=true
```

---

## Frontend ↔ Backend Screen Mapping

| Existing HTML Screen | React Page | API Endpoints Used |
|---|---|---|
| accueil_visiteur_1/2/3 | `Home.jsx` | `GET /products`, `GET /categories` |
| catalogue_de_produits | `Catalog.jsx` | `GET /products?category=&size=&color=&sort=` |
| mon_panier_atelier | `Cart.jsx` | `GET /cart`, `PATCH /cart/items/{sku}`, `DELETE /cart/items/{sku}` |
| paiement_s_curis_atelier | `Checkout.jsx` | `POST /orders` |
| tableau_de_bord_admin | `admin/Dashboard.jsx` | `GET /admin/dashboard`, `GET /admin/orders` |
| gestion_des_produits_admin | `admin/Products.jsx` | `GET /admin/products`, `POST/PUT/DELETE /admin/products/{id}` |

---

## Verification Checklist

- [ ] `GET /docs` returns Swagger UI with all routes listed
- [ ] `POST /auth/register` + `POST /auth/login` returns a valid JWT pair
- [ ] `GET /admin/dashboard` with a client token returns `403 Forbidden`
- [ ] `docker exec -it mongo mongosh --eval "db.users.getIndexes()"` shows email unique index
- [ ] `npm run dev` in frontend launches at `localhost:5173`
- [ ] Attempting `{"email": {"$gt": ""}}` returns Pydantic `422 Unprocessable Entity`
- [ ] Admin cannot be registered via public `/auth/register` (role always defaults to `client`)

---

## Production Hardening Notes

- Disable FastAPI `/docs` and `/redoc` endpoints (`app = FastAPI(docs_url=None, redoc_url=None)`)
- Set `DEBUG=false` in production `.env`
- Rotate `JWT_SECRET_KEY` periodically — invalidates all active tokens
- MongoDB port must NOT be exposed to the host network in production `docker-compose`
- Use TLS/HTTPS via reverse proxy (nginx or Caddy) in front of FastAPI
- Enable MongoDB authentication (not just root user)
- Store production `.env` in a secrets manager (e.g., AWS Secrets Manager, HashiCorp Vault)
