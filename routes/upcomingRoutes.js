const express = require("express");
const router = express.Router();
const { addUpcomingEvent, fetchUpcomingEvents } = require("../controllers/upcomingController");
const { verifyToken } = require("../middleware/authMiddleware"); 

router.post("/", verifyToken, addUpcomingEvent);

router.get("/", fetchUpcomingEvents);

module.exports = router;
