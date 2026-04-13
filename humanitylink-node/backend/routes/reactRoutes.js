const express = require("express");
const router = express.Router();

const { reactPost } = require("../controllers/reactController");

router.post("/", reactPost);

module.exports = router;