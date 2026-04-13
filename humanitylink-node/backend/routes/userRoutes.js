const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/:id", (req, res) => {

  const userId = req.params.id;

  db.query(
    "SELECT * FROM users WHERE id=?",
    [userId],
    (err, results) => {

      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        user: results[0]
      });

    }
  );

});

module.exports = router;