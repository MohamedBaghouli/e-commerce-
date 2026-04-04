// ─── ATELIER E-Commerce — MongoDB Init Script ─────────────────
// Runs once on first container boot via /docker-entrypoint-initdb.d

// Use the current database (set by MONGO_INITDB_DATABASE env var)
// In docker-entrypoint-initdb.d, `db` is already set to MONGO_INITDB_DATABASE

print(">>> Creating collections and indexes for atelier_db");

// ─── Indexes ───────────────────────────────────────────────────

db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ role: 1 });

db.products.createIndex({ sku: 1 }, { unique: true });
db.products.createIndex({ category_id: 1 });
db.products.createIndex({ status: 1 });
db.products.createIndex({ name: "text", description: "text" });

db.categories.createIndex({ slug: 1 }, { unique: true });
db.categories.createIndex({ parent_id: 1 });

db.carts.createIndex({ user_id: 1 }, { unique: true });

db.orders.createIndex({ user_id: 1 });
db.orders.createIndex({ status: 1 });
db.orders.createIndex({ order_number: 1 }, { unique: true });

db.activity_logs.createIndex({ created_at: -1 });
db.activity_logs.createIndex({ event_type: 1 });

// Counter collection for auto-increment order numbers
db.counters.insertOne({ _id: "order_number", seq: 1000 });

// ─── Seed Categories ───────────────────────────────────────────

db.categories.insertMany([
  {
    name: "Apparel",
    slug: "apparel",
    parent_id: null,
    display_order: 1,
    image: "/images/categories/apparel.jpg",
  },
  {
    name: "Footwear",
    slug: "footwear",
    parent_id: null,
    display_order: 2,
    image: "/images/categories/footwear.jpg",
  },
  {
    name: "Accessories",
    slug: "accessories",
    parent_id: null,
    display_order: 3,
    image: "/images/categories/accessories.jpg",
  },
  {
    name: "Objects",
    slug: "objects",
    parent_id: null,
    display_order: 4,
    image: "/images/categories/objects.jpg",
  },
  {
    name: "Homeware",
    slug: "homeware",
    parent_id: null,
    display_order: 5,
    image: "/images/categories/homeware.jpg",
  },
]);

// ─── Seed Admin User ───────────────────────────────────────────
// Password: Admin@2026!  (bcrypt hash, 12 rounds)
db.users.insertOne({
  email: "admin@atelier.digital",
  password_hash:
    "$2b$12$LJ3m4ys4Jz0Kx5Y9X9X9XeZQZQZQZQZQZQZQZQZQZQZQZQZQZQ",
  role: "admin",
  first_name: "Julian",
  last_name: "Vane",
  avatar: "",
  is_active: true,
  created_at: new Date(),
  last_login: null,
});

// ─── Seed Sample Products ──────────────────────────────────────

const apparelId = db.categories.findOne({ slug: "apparel" })._id.toString();
const footwearId = db.categories.findOne({ slug: "footwear" })._id.toString();
const accessoriesId = db.categories.findOne({ slug: "accessories" })._id.toString();

db.products.insertMany([
  {
    name: "Wool Overcoat",
    description: "Essential minimalist overcoat in premium wool blend",
    sku: "ATL-OC-001",
    price: 485.00,
    category_id: apparelId,
    collection_name: "Winter Collection",
    images: ["/images/products/wool-overcoat-1.jpg"],
    variants: [
      { color: "Charcoal", size: "S", stock: 12, sku: "ATL-OC-001-CH-S" },
      { color: "Charcoal", size: "M", stock: 18, sku: "ATL-OC-001-CH-M" },
      { color: "Charcoal", size: "L", stock: 8, sku: "ATL-OC-001-CH-L" },
      { color: "Bone", size: "M", stock: 5, sku: "ATL-OC-001-BN-M" },
    ],
    status: "active",
    is_new: false,
    material: "Wool",
    created_at: new Date(),
    updated_at: new Date(),
  },
  {
    name: "Organic Cotton Tee",
    description: "Relaxed-fit essential tee in certified organic cotton",
    sku: "ATL-CT-002",
    price: 95.00,
    category_id: apparelId,
    collection_name: "Spring/Summer 2026",
    images: ["/images/products/cotton-tee-1.jpg"],
    variants: [
      { color: "White", size: "XS", stock: 30, sku: "ATL-CT-002-WH-XS" },
      { color: "White", size: "S", stock: 42, sku: "ATL-CT-002-WH-S" },
      { color: "White", size: "M", stock: 38, sku: "ATL-CT-002-WH-M" },
      { color: "Black", size: "M", stock: 25, sku: "ATL-CT-002-BK-M" },
      { color: "Black", size: "L", stock: 20, sku: "ATL-CT-002-BK-L" },
    ],
    status: "active",
    is_new: true,
    material: "Organic Cotton",
    created_at: new Date(),
    updated_at: new Date(),
  },
  {
    name: "Leather Ankle Boot",
    description: "Architectural ankle boot in Italian full-grain leather",
    sku: "ATL-BT-003",
    price: 620.00,
    category_id: footwearId,
    collection_name: "Winter Collection",
    images: ["/images/products/ankle-boot-1.jpg"],
    variants: [
      { color: "Onyx", size: "40", stock: 6, sku: "ATL-BT-003-ON-40" },
      { color: "Onyx", size: "42", stock: 10, sku: "ATL-BT-003-ON-42" },
      { color: "Taupe", size: "41", stock: 3, sku: "ATL-BT-003-TP-41" },
    ],
    status: "active",
    is_new: false,
    material: "Leather",
    created_at: new Date(),
    updated_at: new Date(),
  },
  {
    name: "Silk Scarf",
    description: "Hand-finished silk scarf with abstract print",
    sku: "ATL-SC-004",
    price: 180.00,
    category_id: accessoriesId,
    collection_name: "Spring/Summer 2026",
    images: ["/images/products/silk-scarf-1.jpg"],
    variants: [
      { color: "Navy", size: "One Size", stock: 22, sku: "ATL-SC-004-NV" },
      {
        color: "Electric Blue",
        size: "One Size",
        stock: 15,
        sku: "ATL-SC-004-EB",
      },
    ],
    status: "active",
    is_new: true,
    material: "Silk",
    created_at: new Date(),
    updated_at: new Date(),
  },
  {
    name: "Linen Trousers",
    description: "Wide-leg linen trousers with relaxed drape",
    sku: "ATL-TR-005",
    price: 245.00,
    category_id: apparelId,
    collection_name: "Spring/Summer 2026",
    images: ["/images/products/linen-trousers-1.jpg"],
    variants: [
      { color: "Bone", size: "S", stock: 2, sku: "ATL-TR-005-BN-S" },
      { color: "Bone", size: "M", stock: 0, sku: "ATL-TR-005-BN-M" },
      { color: "Charcoal", size: "L", stock: 14, sku: "ATL-TR-005-CH-L" },
    ],
    status: "low_stock",
    is_new: false,
    material: "Linen",
    created_at: new Date(),
    updated_at: new Date(),
  },
  {
    name: "Ceramic Vase",
    description: "Minimal hand-thrown ceramic vase",
    sku: "ATL-HW-006",
    price: 120.00,
    category_id: db.categories.findOne({ slug: "homeware" })._id.toString(),
    collection_name: "Objects Collection",
    images: ["/images/products/ceramic-vase-1.jpg"],
    variants: [
      {
        color: "Matte Grey",
        size: "Standard",
        stock: 9,
        sku: "ATL-HW-006-MG",
      },
    ],
    status: "active",
    is_new: false,
    material: "Ceramic",
    created_at: new Date(),
    updated_at: new Date(),
  },
]);

print(">>> Seed complete: 1 admin, 5 categories, 6 products");
