# 🚀 Rahul Kumar — Portfolio Web Application

A production-ready, full-stack portfolio built with the **MERN stack** and **Next.js**. Features a dynamic admin panel, blog, dark mode, animations, contact form with email, SEO optimization, and Cloudinary image uploads.

---

## 📁 Project Structure

```
portfolio/
├── backend/           # Node.js + Express REST API
│   ├── config/        # DB, Cloudinary config
│   ├── controllers/   # MVC controllers
│   ├── middleware/     # Auth, error handling
│   ├── models/        # Mongoose schemas
│   ├── routes/        # Express routers
│   ├── utils/         # Seed script
│   ├── server.js      # App entry point
│   └── .env.example
│
└── frontend/          # Next.js app
    ├── components/
    │   ├── admin/     # Admin layout & UI
    │   ├── common/    # Navbar, Footer, etc.
    │   └── sections/  # Portfolio sections
    ├── context/       # Auth context
    ├── pages/
    │   ├── admin/     # Protected admin pages
    │   ├── blog/      # Blog listing & single post
    │   └── api/       # Sitemap API route
    ├── styles/        # Global CSS + Tailwind
    └── utils/         # API helpers
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier works)
- Cloudinary account (free tier works)
- Gmail account with App Password (for contact emails)

---

### 1️⃣ Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Fill in your `.env` file:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/portfolio
JWT_SECRET=your_32_char_secret_key
ADMIN_EMAIL=admin@rahulkumar.dev
ADMIN_PASSWORD=Admin@123456
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your@gmail.com
EMAIL_PASS=your_app_password
EMAIL_TO=rahul@rahulkumar.dev
FRONTEND_URL=http://localhost:3000
```

Seed the database with initial data:
```bash
npm run seed
```

Start the backend:
```bash
npm run dev   # development (nodemon)
npm start     # production
```

---

### 2️⃣ Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env.local
```

Fill in `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Start the frontend:
```bash
npm run dev   # development
npm run build && npm start  # production
```

---

### 3️⃣ Access the App

| URL | Description |
|-----|-------------|
| `http://localhost:3000` | Portfolio homepage |
| `http://localhost:3000/blog` | Blog listing |
| `http://localhost:3000/admin/login` | Admin login |
| `http://localhost:5000/api/health` | API health check |

**Default Admin Credentials:**
- Email: `admin@rahulkumar.dev`
- Password: `Admin@123456`

> ⚠️ Change these in `.env` before deploying to production!

---

## 🎛️ Admin Panel Features

| Section | Capabilities |
|---------|-------------|
| Dashboard | Visit stats, charts, message count |
| About | Edit bio, social links, avatar |
| Skills | Add/edit/delete skills with proficiency bars |
| Projects | Full CRUD with tech stack, links, featured toggle |
| Experience | Add jobs, internships with bullet points |
| Education | Manage degrees with achievements |
| Blog | Write Markdown posts, publish/draft toggle |
| Messages | View/read/delete contact form submissions |
| Analytics | Page views, top pages, 7-day chart |

---

## 🌐 Deployment

### Frontend → Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Set **Root Directory** to `frontend`
4. Add environment variables:
   ```
   NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api
   NEXT_PUBLIC_SITE_URL=https://yourname.vercel.app
   ```
5. Deploy!

### Backend → Render

1. Go to [render.com](https://render.com) → New Web Service
2. Connect your GitHub repo, set **Root Directory** to `backend`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add all environment variables from `.env`
6. Set `NODE_ENV=production`
7. Deploy!

### Database → MongoDB Atlas

1. Go to [mongodb.com/atlas](https://mongodb.com/atlas) → Create free cluster
2. Create database user with read/write access
3. Whitelist `0.0.0.0/0` in Network Access (or Render's IP)
4. Copy connection string into `MONGODB_URI`

### Cloudinary (Image Uploads)

1. Sign up at [cloudinary.com](https://cloudinary.com) — free tier = 25GB
2. Copy Cloud Name, API Key, API Secret from dashboard
3. Add to backend `.env`

### Gmail App Password (Contact Emails)

1. Enable 2FA on your Gmail account
2. Go to Google Account → Security → App Passwords
3. Create a new app password for "Mail"
4. Use it as `EMAIL_PASS` in `.env`

---

## 🔒 Security Features

- JWT authentication with 7-day expiry
- Rate limiting (100 req/15min globally, 10 req/15min for login)
- Helmet.js security headers
- CORS with whitelist
- Password hashing with bcrypt (12 rounds)
- Admin-only protected routes
- `noindex` on all admin pages

---

## 🎨 Tech Stack

### Frontend
| Package | Purpose |
|---------|---------|
| Next.js 14 | React framework with SSR |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animations |
| React Query | Data fetching & caching |
| next-themes | Dark mode |
| react-hot-toast | Toast notifications |
| react-markdown | Blog content rendering |
| react-icons | Icon library |

### Backend
| Package | Purpose |
|---------|---------|
| Express.js | HTTP server |
| Mongoose | MongoDB ODM |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Helmet | Security headers |
| express-rate-limit | Rate limiting |
| Nodemailer | Email sending |
| Cloudinary | Image storage |
| Multer | File upload handling |
| Slugify | URL slug generation |

---

## 🗺️ SEO Features

- `getServerSideProps` for SSR (great for crawlers)
- Full Open Graph & Twitter Card meta tags
- JSON-LD structured data (Person schema)
- Dynamic sitemap at `/api/sitemap`
- Semantic HTML structure
- Canonical URLs

---

## 📧 Contact

Built with ❤️ by **Rahul Kumar**

- GitHub: [github.com/Rahulraj-9640](https://github.com/Rahulraj-9640)
- LinkedIn: [linkedin.com/in/rahul-ece](https://linkedin.com/in/rahul-ece)
- Email: rahul@rahulkumar.dev
