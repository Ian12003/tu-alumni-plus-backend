const { createAchievement, getAllAchievements } = require("../models/Achievement");

async function submitAchievement(req, res) {
  try {
    const { fullName, graduationYear, achievementTitle, category, description, email } = req.body;

    if (!fullName || !graduationYear || !achievementTitle || !category || !description || !email) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const result = await createAchievement({
      fullName,
      graduationYear,
      achievement: achievementTitle,
      category,
      description,
      email,
    });

    res.status(201).json({ message: "Achievement submitted successfully", id: result.insertedId });
  } catch (err) {
    console.error("Error submitting achievement:", err);
    res.status(500).json({ message: "Server error" });
  }
}

async function fetchAchievements(req, res) {
  try {
    const achievements = await getAllAchievements();
    res.status(200).json({ achievements });
  } catch (err) {
    console.error("Error fetching achievements:", err);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { submitAchievement, fetchAchievements };
