const { getDB } = require("../db");
const COLLECTION = "schools";

async function createSchool({ name }) {
  const db = getDB();
  const newSchool = { name, createdAt: new Date() };
  const result = await db.collection(COLLECTION).insertOne(newSchool);
  return result.insertedId;
}

async function getAllSchools() {
  const db = getDB();
  return await db.collection(COLLECTION).find({}).toArray();
}

module.exports = { createSchool, getAllSchools };
