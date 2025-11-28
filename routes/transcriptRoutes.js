const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");
const { submitTranscriptRequest } = require("../controllers/transcriptController");

router.post("/", verifyToken, submitTranscriptRequest);

module.exports = router;
