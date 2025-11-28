const { createMentor, getAllMentors } = require("../models/Mentor");

async function submitMentor(req, res) {
  try {
    const { fullName, graduationYear, expertise, eligibility, category, description, email } = req.body;

    if (!fullName || !email || !expertise) {
      return res.status(400).json({ message: "Full name, email, and expertise are required." });
    }

    const result = await createMentor({
      fullName,
      graduationYear,
      expertise,
      eligibility,
      category,
      description,
      email,
    });

    res.status(201).json({ message: "Mentor profile submitted successfully!", id: result.insertedId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to submit mentor profile." });
  }
}

async function listMentors(req, res) {
  try {
    const mentors = await getAllMentors();
    res.status(200).json(mentors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch mentors." });
  }
}

module.exports = { submitMentor, listMentors };
