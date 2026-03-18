# ✦ SkyLith — E-Commerce Platform

> *Wear the Sky. Fashion that speaks to the sky-bound soul.*

A full-stack e-commerce web application built with **React + Vite** (frontend) and **Node.js + Express + MongoDB** (backend).

---

## 🗂️ Project Structure

```
SkyLith/
├── package.json                   ← Root (runs both servers via concurrently)
│
├── frontend/                      ← React + Vite app
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css              ← Global CSS variables
│       ├── data/
│       │   └── data.js            ← Mock/seed data for frontend
│       └── components/
│           ├── Cursor/            ← Custom animated cursor
│           ├── Navbar/            ← Fixed navigation bar
│           ├── Hero/              ← Full-screen hero section
│           ├── Ticker/            ← Animated gold marquee
│           ├── Category/          ← Category grid with hover effects
│           ├── FeaturedProducts/  ← Filterable product grid
│           ├── ProductCard/       ← Reusable product card
│           ├── PromoBanner/       ← Sale banner with countdown timer
│           ├── BrandValues/       ← Trust signals section
│           ├── Newsletter/        ← Email subscription form
│           └── Footer/            ← Full site footer
│
└── backend/                       ← Express + MongoDB REST API
    ├── server.js                  ← Entry point
    ├── seeder.js                  ← DB seeder script
    ├── .env.example
    ├── config/
    │   └── db.js                  ← MongoDB connection
    ├── middleware/
    │   └── authMiddleware.js      ← JWT protect + adminOnly guards
    ├── models/
    │   ├── User.js                ← User schema (bcrypt, wishlist)
    │   ├── Product.js             ← Product schema (reviews, slug, discount)
    │   ├── Category.js            ← Category schema (virtual productCount)
    │   └── Order.js               ← Order schema (full lifecycle)
    ├── controllers/
    │   ├── authController.js      ← register, login, getMe, updatePassword
    │   ├── productController.js   ← CRUD + reviews + search
    │   ├── categoryController.js  ← CRUD + slug lookup
    │   ├── orderController.js     ← create, list, cancel, admin status
    │   └── userController.js      ← profile, wishlist, admin user mgmt
    └── routes/
        ├── authRoutes.js
        ├── productRoutes.js
        ├── categoryRoutes.js
        ├── orderRoutes.js
        └── userRoutes.js
```

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd SkyLith

# Install all dependencies (root + frontend + backend)
npm run install-all
```

### 2. Configure Environment

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI
```

### 3. Seed the Database

```bash
# From the SkyLith root:
node backend/seeder.js

# To destroy all data:
node backend/seeder.js --destroy
```

Seeded credentials:
| Role  | Email                  | Password   |
|-------|------------------------|------------|
| Admin | admin@skylith.com      | admin123   |
| User  | arjun@example.com      | user1234   |
| User  | priya@example.com      | user1234   |

### 4. Run Development Servers

```bash
# From root — starts both frontend + backend concurrently
npm run dev
```

| Service  | URL                        |
|----------|----------------------------|
| Frontend | http://localhost:3000      |
| Backend  | http://localhost:5000/api  |

---

## 🔌 API Reference

### Auth
| Method | Endpoint                    | Access  | Description           |
|--------|-----------------------------|---------|-----------------------|
| POST   | /api/auth/register          | Public  | Create account        |
| POST   | /api/auth/login             | Public  | Login, get JWT        |
| GET    | /api/auth/me                | Private | Get current user      |
| PUT    | /api/auth/update-password   | Private | Change password       |

### Products
| Method | Endpoint                          | Access  | Description              |
|--------|-----------------------------------|---------|--------------------------|
| GET    | /api/products                     | Public  | List (filter/sort/page)  |
| GET    | /api/products/featured            | Public  | Featured products        |
| GET    | /api/products/:id                 | Public  | Single product           |
| GET    | /api/products/slug/:slug          | Public  | By slug                  |
| POST   | /api/products                     | Admin   | Create product           |
| PUT    | /api/products/:id                 | Admin   | Update product           |
| DELETE | /api/products/:id                 | Admin   | Soft delete              |
| POST   | /api/products/:id/reviews         | Private | Add review               |
| DELETE | /api/products/:id/reviews/:rid    | Private | Delete review            |

### Categories
| Method | Endpoint                      | Access  | Description      |
|--------|-------------------------------|---------|------------------|
| GET    | /api/categories               | Public  | All categories   |
| GET    | /api/categories/:id           | Public  | By ID            |
| GET    | /api/categories/slug/:slug    | Public  | By slug          |
| POST   | /api/categories               | Admin   | Create           |
| PUT    | /api/categories/:id           | Admin   | Update           |
| DELETE | /api/categories/:id           | Admin   | Delete           |

### Orders
| Method | Endpoint                      | Access  | Description          |
|--------|-------------------------------|---------|----------------------|
| POST   | /api/orders                   | Private | Place order          |
| GET    | /api/orders/my                | Private | My orders            |
| GET    | /api/orders/:id               | Private | Order detail         |
| PUT    | /api/orders/:id/cancel        | Private | Cancel order         |
| GET    | /api/orders                   | Admin   | All orders           |
| PUT    | /api/orders/:id/status        | Admin   | Update order status  |

### Users
| Method | Endpoint                         | Access  | Description       |
|--------|----------------------------------|---------|-------------------|
| GET    | /api/users/profile               | Private | Get profile       |
| PUT    | /api/users/profile               | Private | Update profile    |
| GET    | /api/users/wishlist              | Private | Get wishlist      |
| POST   | /api/users/wishlist/:productId   | Private | Toggle wishlist   |
| GET    | /api/users                       | Admin   | All users         |
| GET    | /api/users/:id                   | Admin   | User by ID        |
| PUT    | /api/users/:id                   | Admin   | Update user role  |
| DELETE | /api/users/:id                   | Admin   | Deactivate user   |

---

## 🎨 Design System

| Token             | Value              |
|-------------------|--------------------|
| `--sky`           | `#0a0f1e`          |
| `--gold`          | `#c8a96e`          |
| `--lith`          | `#e8dfd0`          |
| `--mist`          | `#6b7fa3`          |
| `--font-display`  | Bebas Neue         |
| `--font-serif`    | Cormorant Garamond |
| `--font-sans`     | DM Sans            |

---

## 🛠️ Tech Stack

| Layer     | Tech                                        |
|-----------|---------------------------------------------|
| Frontend  | React 18, React Router v6, Vite 5           |
| Styling   | Pure CSS (CSS Variables, no framework)      |
| Backend   | Node.js, Express 4, Mongoose 8              |
| Database  | MongoDB                                     |
| Auth      | JSON Web Tokens (JWT) + bcryptjs            |
| Dev Tools | Nodemon, Concurrently, Morgan               |

---

## 📄 License

MIT © SkyLith 2026
