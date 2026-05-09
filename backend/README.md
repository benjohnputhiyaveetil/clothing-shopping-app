# 🧵 Suthali Export — Indian Ethnic Clothing Export Website

Full-stack clothing export website with **Node.js + Express backend**, **MongoDB database**, and a complete **Admin Panel**.

---

## 📁 Project Structure

```
suthali-export/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── middleware/
│   │   ├── auth.js            # JWT authentication
│   │   └── upload.js          # Multer image upload
│   ├── models/
│   │   ├── Product.js         # Product schema
│   │   ├── Enquiry.js         # Enquiry/contact schema
│   │   ├── Admin.js           # Admin user schema
│   │   ├── Category.js        # Category schema
│   │   └── Testimonial.js     # Testimonial schema
│   ├── routes/
│   │   ├── auth.js            # Login, register, me
│   │   ├── products.js        # CRUD products
│   │   ├── enquiries.js       # CRUD enquiries
│   │   └── misc.js            # Categories, testimonials, stats
│   ├── .env                   # Environment variables
│   ├── seed.js                # Seed database with sample data
│   ├── server.js              # Main Express server
│   └── package.json
│
└── frontend/
    └── public/
        ├── index.html         # Main website
        ├── admin.html         # Admin panel
        └── images/
            └── products/      # Uploaded product images
```

---

## 🚀 Quick Setup

### Prerequisites
- **Node.js** v16+
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

---

### Step 1 — Install MongoDB

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Ubuntu/Debian:**
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

**Windows:** Download from https://www.mongodb.com/try/download/community

---

### Step 2 — Configure Environment

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/suthali_export
JWT_SECRET=your_super_secret_key_change_this
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
EMAIL_USER=your_gmail_address@gmail.com
EMAIL_PASS=your_gmail_app_password
```

**For MongoDB Atlas (cloud):**
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/suthali_export
```

---

### Step 3 — Install Dependencies

```bash
cd backend
npm install
```

---

### Step 4 — Seed the Database

```bash
npm run seed
```

This creates:
- ✅ **1 Admin** — `admin@suthaliexport.com` / `Admin@1234`
- ✅ **14 Products** across 6 categories
- ✅ **6 Categories**
- ✅ **5 Testimonials**

---

### Step 5 — Start the Server

```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

Server runs at: **http://localhost:5000**

---

### Step 6 — Open the Website

Serve the frontend using any static server. Easiest options:

**Option A — VS Code Live Server:** Open `frontend/public/index.html` with Live Server extension.

**Option B — Python:**
```bash
cd frontend/public
python3 -m http.server 3000
```

**Option C — npx serve:**
```bash
npx serve frontend/public -l 3000
```

Then visit:
- 🌐 **Website:** http://localhost:3000
- 🔧 **Admin Panel:** http://localhost:3000/admin.html

---

## 🔐 Admin Panel

**Login:** http://localhost:3000/admin.html
- Email: `admin@suthaliexport.com`
- Password: `Admin@1234`

### Features:
| Section | Capabilities |
|---------|-------------|
| Dashboard | Stats, recent enquiries overview |
| Products | Add/Edit/Delete products, set badges, featured, pricing |
| Enquiries | View all enquiries, update status, WhatsApp/email links |
| Categories | Manage product categories with images |
| Testimonials | Add/Edit/Delete customer reviews |

---

## 📡 API Endpoints

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List products (filter: `?category=sarees&featured=true`) |
| GET | `/api/products/:id` | Single product |
| POST | `/api/enquiries` | Submit enquiry form |
| GET | `/api/categories` | List categories |
| GET | `/api/testimonials` | List testimonials |
| GET | `/api/health` | Health check |

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Admin login → returns JWT |
| GET | `/api/auth/me` | Get current admin |
| POST | `/api/auth/register` | Register first admin only |

### Admin (requires Bearer JWT)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/products` | Create product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
| GET | `/api/enquiries` | List enquiries |
| PATCH | `/api/enquiries/:id/status` | Update enquiry status |
| DELETE | `/api/enquiries/:id` | Delete enquiry |
| POST | `/api/categories` | Create category |
| PUT | `/api/categories/:id` | Update category |
| DELETE | `/api/categories/:id` | Delete category |
| POST | `/api/testimonials` | Add testimonial |
| PUT | `/api/testimonials/:id` | Update testimonial |
| DELETE | `/api/testimonials/:id` | Delete testimonial |
| GET | `/api/stats` | Dashboard stats |

---

## 🌍 Deployment

### Backend — Railway / Render / Heroku

1. Set environment variables in dashboard
2. Set `MONGODB_URI` to MongoDB Atlas URI
3. Set `NODE_ENV=production`
4. Deploy `backend/` folder

### Frontend — Vercel / Netlify / GitHub Pages

1. Update `API` constant in `index.html` and `admin.html` to your backend URL
2. Deploy `frontend/public/` folder

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JS |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (jsonwebtoken) |
| Images | Multer (local storage) |
| Fonts | Cormorant Garamond + DM Sans |

---

## 📞 Contact

**Suthali Export House**
Ring Road, Textile Market, Surat – 395002, Gujarat, India
📧 info@suthaliexport.com
📱 +91 87146 33455
🌐 suthaliexport.com
