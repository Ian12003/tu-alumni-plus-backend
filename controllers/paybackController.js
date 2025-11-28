const { createPayback, getAllPaybacks } = require("../models/Payback");

async function submitPayback(req, res) {
  try {
    const { fullName, email, amount, message } = req.body;
    const screenshot = req.file ? req.file.path : "";

    if (!fullName || !email || !amount) {
      return res.status(400).json({ message: "Name, email and amount are required" });
    }

    const payback = await createPayback({
      name: fullName,
      email,
      amount,
      message,
      screenshot,
    });

    res.status(201).json({ message: "Contribution submitted successfully", paybackId: payback.insertedId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while submitting contribution" });
  }
}

async function listPaybacks(req, res) {
  try {
    const paybacks = await getAllPaybacks();
    res.status(200).json(paybacks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error fetching contributions" });
  }
}

module.exports = { submitPayback, listPaybacks };
