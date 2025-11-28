const { getDB } = require("../db");

const COLLECTION_NAME = "connect";

async function createConnectEntry(entryData) {
  const db = getDB();

  const newEntry = {
    firstName: entryData.firstName,
    lastName: entryData.lastName,
    email: entryData.email,
    graduationYear: entryData.graduationYear,
    subject: entryData.subject,
    message: entryData.message,
    createdAt: new Date(),
  };

  const result = await db.collection(COLLECTION_NAME).insertOne(newEntry);
  console.log("Inserted connect entry:", result.insertedId);
  return result;
}

module.exports = { createConnectEntry };
