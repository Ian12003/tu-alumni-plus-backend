const { getDB } = require("../db");

const COLLECTION_NAME = "upcoming_events";

async function createUpcomingEvent(eventData) {
  const db = getDB();

  const newEvent = {
    ...eventData,
    createdAt: new Date(),
  };

  const result = await db.collection(COLLECTION_NAME).insertOne(newEvent);
  return result;
}

async function getAllUpcomingEvents() {
  const db = getDB();
  return await db
    .collection(COLLECTION_NAME)
    .find({})
    .sort({ createdAt: -1 })
    .toArray();
}

module.exports = { createUpcomingEvent, getAllUpcomingEvents };
