const { createDepartment, getDepartmentsBySchool } = require("../models/Department");

async function addDepartment(req, res) {
  try {
    const { name, schoolId } = req.body;
    if (!name || !schoolId)
      return res.status(400).json({ message: "Department name and school ID required" });

    const id = await createDepartment({ name, schoolId });
    res.status(201).json({ message: "Department added successfully", id });
  } catch (err) {
    console.error("Error adding department:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}

async function getDepartments(req, res) {
  try {
    const { schoolId } = req.params;
    const departments = await getDepartmentsBySchool(schoolId);
    res.status(200).json(departments);
  } catch (err) {
    console.error("Error fetching departments:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = { addDepartment, getDepartments };
