const { createSchool, getAllSchools } = require("../models/School");

async function addSchool(req, res) {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: "School name required" });

    const id = await createSchool({ name });
    res.status(201).json({ message: "School added successfully", id });
  } catch (err) {
    console.error("Error adding school:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}

async function getSchools(req, res) {
  try {
    const schools = await getAllSchools();
    res.status(200).json(schools);
  } catch (err) {
    console.error("Error fetching schools:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = { addSchool, getSchools };
