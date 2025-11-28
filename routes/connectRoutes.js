const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");
const { saveMessage } = require("../controllers/connectController");

router.post("/", verifyToken, saveMessage);

module.exports = router;
