const express = require("express");
const router = express.Router();

// TEMP: hardcoded admin (OK for assignment prototype)
const ADMIN_EMAIL = "admin@isdn.lk";
const ADMIN_PASSWORD = "admin123";

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Check admin credentials
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    return res.json({
      role: "admin"
    });
  }

  // Invalid login
  return res.status(401).json({
    error: "Invalid credentials"
  });
});

module.exports = router;
