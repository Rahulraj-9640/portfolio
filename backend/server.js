const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

// Optional: use specific DNS servers (e.g. DNS_SERVERS=8.8.8.8,1.1.1.1) when the
// local resolver can't answer SRV lookups needed by mongodb+srv:// URIs.
if (process.env.DNS_SERVERS) {
  require("dns").setServers(process.env.DNS_SERVERS.split(",").map((s) => s.trim()));
}

const app = express();

// ─── Security Middleware ────────────────────────────────────────────────────
app.use(helmet());
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: {
    success: false,
    message: "Too many requests, please try again later.",
  },
});
app.use("/api/", limiter);

// Stricter limit for auth routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    message: "Too many login attempts, please try again later.",
  },
});
app.use("/api/auth/login", authLimiter);

// ─── CORS ───────────────────────────────────────────────────────────────────
// const allowedOrigins = [
//   process.env.FRONTEND_URL,
//   "http://localhost:3000",
//   "https://portfolio-rahulkumar.vercel.app",
// ];

// app.use(cors({
//   origin: (origin, callback) => {
//     // allow requests with no origin (mobile apps, postman, etc.)
//     if (!origin) return callback(null, true);

//     if (allowedOrigins.includes(origin)) {
//       return callback(null, true);
//     }

//     // 👇 IMPORTANT: reject na karo (warna header nahi aata)
//     return callback(null, true);
//   },
//   credentials: true,
// }));

// app.options("*", cors());

app.use(cors({
  origin: true,
  credentials: true
}));

app.options("*", cors());

// ─── Body Parsing ───────────────────────────────────────────────────────────
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// ─── Database Connection ─────────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });

// ─── API Routes ──────────────────────────────────────────────────────────────
app.use("/api/auth", require("./routes/auth"));
app.use("/api/skills", require("./routes/skills"));
app.use("/api/projects", require("./routes/projects"));
app.use("/api/experience", require("./routes/experience"));
app.use("/api/education", require("./routes/education"));
app.use("/api/blog", require("./routes/blog"));
app.use("/api/contact", require("./routes/contact"));
app.use("/api/about", require("./routes/about"));
app.use("/api/upload", require("./routes/upload"));
app.use("/api/analytics", require("./routes/analytics"));

// ─── Health Check ────────────────────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Portfolio API is running 🚀",
    timestamp: new Date(),
  });
});

// ─── 404 Handler ─────────────────────────────────────────────────────────────
app.use("*", (req, res) => {
  res
    .status(404)
    .json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// ─── Global Error Handler ────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("Global Error:", err.stack);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

// ─── Start Server ────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(
    `🚀 Server running on port ${PORT} in ${process.env.NODE_ENV} mode`,
  );
});

module.exports = app;
