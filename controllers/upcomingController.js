const { createUpcomingEvent, getAllUpcomingEvents } = require("../models/Upcoming");

async function addUpcomingEvent(req, res) {
  try {
    const { title, description, date, time, venue, registrationLink, imageBase64 } = req.body;

    if (!title || !description || !date || !time || !venue || !registrationLink || !imageBase64) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const result = await createUpcomingEvent({
      title,
      description,
      date,
      time,
      venue,
      registrationLink,
      imageBase64, 
    });

    res.status(201).json({ message: "Upcoming event added successfully", id: result.insertedId });
  } catch (err) {
    console.error("Error adding upcoming event:", err);
    res.status(500).json({ message: "Server error" });
  }
}

async function fetchUpcomingEvents(req, res) {
  try {
    const events = await getAllUpcomingEvents();
    res.status(200).json({ events });
  } catch (err) {
    console.error("Error fetching upcoming events:", err);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { addUpcomingEvent, fetchUpcomingEvents };
