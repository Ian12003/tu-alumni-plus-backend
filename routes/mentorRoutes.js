const express = require("express");
const router = express.Router();
const { submitMentor, listMentors } = require("../controllers/mentorController");
const { verifyToken } = require("../middleware/authMiddleware"); 

router.post("/",verifyToken,  submitMentor);

router.get("/", listMentors);

module.exports = router;
