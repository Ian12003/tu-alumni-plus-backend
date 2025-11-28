const express = require("express");
const router = express.Router();
const { createReport, getAllReports } = require("../controllers/reportController");

router.post("/", createReport);

router.get("/", getAllReports);

module.exports = router;
