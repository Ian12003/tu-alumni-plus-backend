const express = require("express");
const router = express.Router();
const { submitAchievement, fetchAchievements } = require("../controllers/achievementController");
const { verifyToken } = require("../middleware/authMiddleware"); 

router.post("/", verifyToken, submitAchievement);

router.get("/", fetchAchievements);

module.exports = router;
