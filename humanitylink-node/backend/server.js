require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const db = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const emergencyRoutes = require("./routes/emergencyRoutes");
const postRoutes = require("./routes/postRoutes");
const commentRoutes = require("./routes/commentRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const aiRoutes = require("./routes/aiRoutes");
const userRoutes = require("./routes/userRoutes");
const reactRoutes = require("./routes/reactRoutes");
const shareRoutes = require("./routes/shareRoutes");

const app = express();

/* ===============================
   MIDDLEWARE
================================ */

app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./routes/authRoutes"));
app.use(express.urlencoded({ extended: true }));

/* ===============================
   STATIC FILES (IMAGE UPLOAD)
================================ */

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* ===============================
   API ROUTES
================================ */

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/emergencies", emergencyRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/reacts", reactRoutes);
app.use("/api/shares", shareRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* ===============================
   BASIC ROUTES
================================ */

app.get("/", (req, res) => {
  res.send("🚀 HumanityLink API is running");
});

app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "API working perfectly",
  });
});

app.get("/api/db-test", (req, res) => {
  db.query("SELECT 1 + 1 AS result", (err, results) => {

    if (err) {
      return res.status(500).json({
        success: false,
        message: "Database connection failed",
        error: err,
      });
    }

    res.json({
      success: true,
      message: "Database connected successfully",
      result: results[0].result,
    });

  });
});

/* ===============================
   GLOBAL ERROR HANDLER
================================ */

app.use((err, req, res, next) => {

  console.error(err.stack);

  res.status(500).json({
    success: false,
    message: "Something went wrong",
  });

});

/* ===============================
   SERVER START
================================ */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});