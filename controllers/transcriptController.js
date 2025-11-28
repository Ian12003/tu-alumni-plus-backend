const { saveTranscript } = require("../models/Transcript");

async function submitTranscriptRequest(req, res) {
  try {
    const userId = req.user.id; 
    const transcriptData = req.body;

    const result = await saveTranscript(transcriptData, userId);

    return res
      .status(201)
      .json({ message: "Transcript request submitted successfully", id: result.insertedId });
  } catch (err) {
    console.error("Transcript submission error:", err);
    return res.status(400).json({ message: err.message });
  }
}

module.exports = { submitTranscriptRequest };
