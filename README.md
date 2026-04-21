# ATELIER — Luxury Fashion E-Commerce Platform

A full-stack e-commerce application for a luxury fashion brand, featuring a visitor storefront and an admin back-office.

---

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Frontend | React + Vite | 18.3 / 5.4 |
| Backend | FastAPI (Python) | 0.115 / 3.11 |
| Database | MongoDB | 7.x |
| ODM | Beanie + Motor | 1.27 / 3.6 |
| Auth | JWT (python-jose) + bcrypt | HS256 |
| Container | Docker + Docker Compose | 28.x / 2.40 |
| Security | RBAC, Pydantic v2, CORS, slowapi | — |

---

## Architecture

```
┌─────────────────┐     ┌───────────────────┐     ┌──────────────┐
│  React + Vite   │────▶│   FastAPI (REST)   │────▶│   MongoDB 7  │
│  :5173          │     │   :8000            │     │   :27017      │
│                 │     │                    │     │              │
│ - SPA routing   │     │ - JWT auth         │     │ - 6 colls    │
│ - RBAC guards   │     │ - RBAC middleware  │     │ - Indexes    │
│ - Axios + ctx   │     │ - Pydantic v2      │     │ - Seed data  │
└─────────────────┘     └───────────────────┘     └──────────────┘
         │                       │                        │
         └──── Docker Compose ───┴────────────────────────┘
```

---

## Project Structure

```
E_comm/
├── docker-compose.yml          # All 3 services
├── .env / .env.example         # Environment config
├── README.md
├── INSTRUCTIONS.md
│
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── app/
│       ├── main.py             # FastAPI app factory
│       ├── config.py           # Pydantic settings
│       ├── database.py         # Motor + Beanie init
│       ├── models/             # Beanie document models
│       ├── schemas/            # Pydantic request/response schemas
│       ├── routers/            # API route handlers
│       │   ├── auth.py         # Register / Login / Refresh / Logout
│       │   ├── users.py        # GET/PATCH /users/me
│       │   ├── products.py     # Public product listing
│       │   ├── categories.py   # Public category listing
│       │   ├── cart.py         # Client cart CRUD
│       │   ├── orders.py       # Client order placement
│       │   └── admin/          # Admin-only endpoints
│       │       ├── dashboard.py
│       │       ├── products.py
│       │       └── users.py
│       ├── core/
│       │   ├── security.py     # JWT + bcrypt helpers
│       │   ├── rbac.py         # Role-based dependency factory
│       │   └── dependencies.py # get_current_user, require_admin
│       └── middleware/
│           ├── cors.py         # CORS whitelist
│           └── rate_limit.py   # slowapi limiter
│
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx             # Route definitions
│       ├── index.css           # ATELIER design tokens
│       ├── api/client.js       # Axios instances + interceptors
│       ├── context/
│       │   ├── AuthContext.jsx  # Login state + JWT management
│       │   └── CartContext.jsx  # Cart state management
│       ├── hooks/
│       │   └── useProducts.js  # Product fetching hook
│       ├── pages/
│       │   ├── Home.jsx        # Hero + trending products
│       │   ├── Catalog.jsx     # Filter + product grid
│       │   ├── ProductDetail.jsx
│       │   ├── Cart.jsx        # Bag with qty controls
│       │   ├── Checkout.jsx    # Multi-step checkout form
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── Profile.jsx     # Account + order history
│       │   └── admin/
│       │       ├── Dashboard.jsx  # KPIs + recent orders
│       │       └── Products.jsx   # Product table + search
│       ├── components/
│       │   └── Navbar.jsx      # Sticky nav with RBAC links
│       └── utils/
│           └── ProtectedRoute.jsx # RBAC route guard
│
└── mongo/
    ├── init-scripts/
    │   └── 01_init.js          # Indexes + seed data
    └── mongod.conf
```

---

## MongoDB Collections

### `users`
| Field | Type | Notes |
|---|---|---|
| `email` | string | Unique index |
| `password_hash` | string | bcrypt, 12 rounds |
| `role` | string | `"admin"` or `"client"` |
| `first_name` / `last_name` | string | |
| `is_active` | boolean | For admin deactivation |
| `created_at` / `last_login` | datetime | |

### `products`
| Field | Type | Notes |
|---|---|---|
| `sku` | string | Unique index |
| `name` / `description` | string | Text index for search |
| `price` | float | Positive only (Pydantic) |
| `category_id` | string | Ref → categories |
| `variants[]` | array | `{color, size, stock, sku}` embedded |
| `status` | string | `active` / `low_stock` / `archived` |
| `images[]` | array | URL strings |

### `categories`
| Field | Type | Notes |
|---|---|---|
| `slug` | string | Unique index |
| `parent_id` | string / null | Hierarchical support |

### `carts`
| Field | Type | Notes |
|---|---|---|
| `user_id` | string | Unique — one cart per user |
| `items[]` | array | `{product_id, variant_sku, qty, price_snapshot}` |

### `orders`
| Field | Type | Notes |
|---|---|---|
| `order_number` | int | Auto-increment via counter collection |
| `shipping_address` | embedded | `{full_name, street, city, postal_code, country}` |
| `payment_info` | embedded | `{method, card_last4, transaction_id, status}` |
| `status_history[]` | array | Audit trail of status changes |

### `activity_logs`
| Field | Type | Notes |
|---|---|---|
| `event_type` | string | e.g. `order_status_update` |
| `severity` | string | `info` / `warning` / `critical` |
| `admin_id` | string | Who triggered |

---

## API Endpoints

### Public (no auth)
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/register` | Register (always role=client) |
| `POST` | `/auth/login` | Returns JWT + httpOnly refresh cookie |
| `POST` | `/auth/refresh` | Rotate refresh token |
| `GET` | `/products` | Filter, search, sort, paginate |
| `GET` | `/products/{id}` | Product detail |
| `GET` | `/categories` | All categories |
| `GET` | `/health` | Health check |

### Client (JWT required)
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/logout` | Clear refresh cookie |
| `GET` | `/users/me` | Own profile |
| `PATCH` | `/users/me` | Update name/avatar |
| `GET` | `/cart` | Own cart |
| `POST` | `/cart/items` | Add item |
| `PATCH` | `/cart/items/{sku}` | Update quantity |
| `DELETE` | `/cart/items/{sku}` | Remove item |
| `POST` | `/orders` | Place order |
| `GET` | `/orders` | Order history |
| `GET` | `/orders/{id}` | Order detail |

### Admin (JWT + role=admin)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/admin/dashboard` | KPI aggregations |
| `GET` | `/admin/orders` | All orders |
| `PATCH` | `/admin/orders/{id}` | Update order status |
| `GET` | `/admin/products` | Product table |
| `POST` | `/admin/products` | Create product |
| `PUT` | `/admin/products/{id}` | Update product |
| `DELETE` | `/admin/products/{id}` | Archive product |
| `GET` | `/admin/users` | User list |
| `PATCH` | `/admin/users/{id}` | Activate/deactivate |
| `GET` | `/admin/logs` | Activity log |

---

## Security

### Authentication — JWT
- **Access token**: 15-min expiry, HS256, carries `user_id` + `role`
- **Refresh token**: 7-day expiry, stored as `httpOnly` cookie (XSS-safe)
- Token rotation on every refresh (single-use refresh tokens)

### Authorization — RBAC
- FastAPI `Depends()` chain enforces roles at the route level
- `require_admin` dependency blocks non-admin users with `403 Forbidden`
- Frontend `<ProtectedRoute requiredRole="admin">` prevents client-side access
- Admin accounts can only be created via database seed — not via `/auth/register`

### NoSQL Injection Prevention
- All inputs parsed through **Pydantic v2** with strict field types
- MongoDB queries use Motor's parameterized API (no string interpolation)
- `$where`, `$function`, `eval` operators never used
- Regex validators on SKU (`^[A-Za-z0-9\-]+$`), email (EmailStr), price (`gt=0`)
- Malformed payloads like `{"email": {"$gt": ""}}` return `422` before reaching DB

### Password Security
- `passlib` bcrypt with 12 rounds
- `password_hash` never returned in any API response

### Rate Limiting
- Auth endpoints: 5 requests/minute per IP via `slowapi`

### CORS
- Whitelist-only origins from `.env` — no `*` in production

---

## Docker Services

| Service | Image | Port | Notes |
|---|---|---|---|
| `mongodb` | `mongo:7` | `27017` | Persistent volume, healthcheck |
| `backend` | Python 3.11 | `8000` | Hot-reload in dev |
| `frontend` | Node 22 | `5173` | Vite dev server |

---

## Seed Data

On first boot, `mongo/init-scripts/01_init.js` creates:
- **1 admin user**: `admin@atelier.digital`
- **5 categories**: Apparel, Footwear, Accessories, Objects, Homeware
- **6 products**: Wool Overcoat, Organic Cotton Tee, Leather Ankle Boot, Silk Scarf, Linen Trousers, Ceramic Vase
- All required indexes

---

## Screens → Pages Mapping

| Design Screen | React Page | Route |
|---|---|---|
| `accueil_visiteur` | `Home.jsx` | `/` |
| `catalogue_de_produits` | `Catalog.jsx` | `/catalog` |
| `mon_panier_atelier` | `Cart.jsx` | `/cart` |
| `paiement_s_curis_atelier` | `Checkout.jsx` | `/checkout` |
| `tableau_de_bord_admin` | `admin/Dashboard.jsx` | `/admin` |
| `gestion_des_produits_admin` | `admin/Products.jsx` | `/admin/products` |

---

## License

Private — ATELIER 2026.
"# e-commerce-" 
"# e-commerce-" 
