const express = require("express");
const router = express.Router();
const { addSchool, getSchools } = require("../controllers/schoolController");

router.post("/", addSchool);
router.get("/", getSchools);

module.exports = router;
