const { getDB } = require("../db");

const COLLECTION_NAME = "g_mentors";

async function createMentor(mentorData) {
  const db = getDB();
  const newMentor = {
    ...mentorData,
    createdAt: new Date(),
  };

  const result = await db.collection(COLLECTION_NAME).insertOne(newMentor);
  return result;
}

async function getAllMentors() {
  const db = getDB();
  return await db.collection(COLLECTION_NAME).find({}).toArray();
}

module.exports = { createMentor, getAllMentors };
