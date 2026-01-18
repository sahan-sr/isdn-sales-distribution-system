const express = require("express");
const router = express.Router();

router.get("/admin-only", (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  if (req.session.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Access denied" });
  }

  res.json({ message: "Welcome Admin" });
});

module.exports = router;
