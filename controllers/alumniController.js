const { getAlumni } = require("../models/Alumni");

async function fetchAlumni(req, res) {
  try {
    const { school, department, batch } = req.query;

    if (!school || !department || !batch) {
      return res.status(400).json({ message: "school, department, and batch are required" });
    }

    const alumni = await getAlumni({ schoolId: school, departmentId: department, batch });
    res.status(200).json(alumni);
  } catch (err) {
    console.error("Error fetching alumni:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = { fetchAlumni };
