const { createOpportunity, getAllOpportunities } = require("../models/Opportunity");

async function submitOpportunity(req, res) {
  try {
    const { title, organization, type, description, email } = req.body;

    if (!title || !organization || !type || !description || !email) {
      return res.status(400).json({ message: "All fields are required" });
    }

    let documentPath = null;
    if (req.file) {
      documentPath = `/uploads/${req.file.filename}`;
    }

    const result = await createOpportunity({
      title,
      organization,
      type,
      description,
      email,
      document: documentPath,
    });

    return res.status(201).json({
      message: "Opportunity submitted successfully",
      id: result.insertedId,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error while submitting opportunity" });
  }
}


async function listOpportunities(req, res) {
  try {
    const opportunities = await getAllOpportunities();
    res.json(opportunities);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error fetching opportunities" });
  }
}


module.exports = { submitOpportunity, listOpportunities };
