const express = require("express");
const router = express.Router();
const { fetchAlumni } = require("../controllers/alumniController");

router.get("/", fetchAlumni);

module.exports = router;
