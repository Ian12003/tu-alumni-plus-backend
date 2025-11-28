const Report = require("../models/Report");
const { ObjectId } = require("mongodb");

const createReport = async (req, res) => {
  try {
    const { postId, name, email, reason } = req.body;

    if (!postId || !name || !email || !reason) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const reportData = {
      postId: new ObjectId(postId),
      name,
      email,
      reason,
    };

    const result = await Report.create(reportData);
    res.status(201).json({ message: "Report submitted successfully", reportId: result.insertedId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to submit report" });
  }
};

const getAllReports = async (req, res) => {
  try {
    const reports = await Report.getAll();
    res.json({ reports });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch reports" });
  }
};

module.exports = { createReport, getAllReports };
