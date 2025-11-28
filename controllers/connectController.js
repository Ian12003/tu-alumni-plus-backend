const { getDB } = require("../db");

async function saveMessage(req, res) {
  try {
    const db = getDB();
    const { firstName, lastName, email, graduationYear, subject, message } = req.body;

    if (!firstName || !lastName || !email || !graduationYear || !subject || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const result = await db.collection("connect").insertOne({
      userId: req.user.id, 
      firstName,
      lastName,
      email,
      graduationYear,
      subject,
      message,
      createdAt: new Date(),
    });

    return res.status(201).json({ message: "Message sent successfully", id: result.insertedId });
  } catch (err) {
    console.error("Error saving message:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

module.exports = { saveMessage };
