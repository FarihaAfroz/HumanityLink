const express = require("express");
const router = express.Router();
const db = require("../config/db");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* =================================
   REGISTER USER
================================= */
router.post("/register", async (req, res) => {

  const {
    firstName,
    lastName,
    gender,
    dob,
    bloodGroup,
    phone,
    email,
    address,
    password
  } = req.body;

  // Required fields check
  if (!firstName || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Required fields missing"
    });
  }

  try {

    // Check duplicate email
    db.query(
      "SELECT * FROM users WHERE email=?",
      [email],
      async (err, results) => {

        if (err) {
          return res.status(500).json(err);
        }

        if (results.length > 0) {
          return res.json({
            success: false,
            message: "Email already registered"
          });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user
        const sql = `
          INSERT INTO users
          (firstName,lastName,gender,dob,bloodGroup,phone,email,address,password)
          VALUES (?,?,?,?,?,?,?,?,?)
        `;

        db.query(
          sql,
          [
            firstName,
            lastName,
            gender,
            dob,
            bloodGroup,
            phone,
            email,
            address,
            hashedPassword
          ],
          (err, result) => {

            if (err) {
              return res.status(500).json(err);
            }

            res.json({
              success: true,
              message: "User registered successfully"
            });

          }
        );

      }
    );

  } catch (error) {
    res.status(500).json(error);
  }

});


/* =================================
   LOGIN USER
================================= */
router.post("/login", (req, res) => {

  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, results) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (results.length === 0) {
        return res.status(401).json({
          success: false,
          message: "User not found"
        });
      }

      const user = results[0];

      // Compare password
      const match = await bcrypt.compare(password, user.password);

      if (!match) {
        return res.status(401).json({
          success: false,
          message: "Invalid password"
        });
      }

      // Create token
      const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET || "humanitylink_secret",
        { expiresIn: "7d" }
      );

      res.json({
        success: true,
        message: "Login successful",
        token,
        user
      });

    }
  );

});


/* =================================
   GET USER PROFILE
================================= */
router.get("/profile/:id", (req, res) => {

  const userId = req.params.id;

  db.query(
    "SELECT id,firstName,lastName,email,phone,gender,bloodGroup,address FROM users WHERE id=?",
    [userId],
    (err, results) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        user: results[0]
      });

    }
  );

});


/* =================================
   LOGOUT
================================= */
router.post("/logout", (req, res) => {

  res.json({
    success: true,
    message: "Logged out successfully"
  });

});


module.exports = router;