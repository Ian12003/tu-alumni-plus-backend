const express = require("express");
const router = express.Router();
const { addDepartment, getDepartments } = require("../controllers/departmentController");

router.post("/", addDepartment);
router.get("/:schoolId", getDepartments);

module.exports = router;
