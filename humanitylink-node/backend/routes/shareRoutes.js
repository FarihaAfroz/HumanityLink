const express = require("express");
const router = express.Router();

const { sharePost } = require("../controllers/shareController");

router.post("/", sharePost);

module.exports = router;