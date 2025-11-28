const { getDB } = require("../db");

const COLLECTION_NAME = "g_opportunities";

async function createOpportunity(opportunityData) {
  const db = getDB();
  const newOpportunity = {
    ...opportunityData,
    createdAt: new Date(),
  };

  const result = await db.collection(COLLECTION_NAME).insertOne(newOpportunity);
  return result;
}

async function getAllOpportunities() {
  const db = getDB();
  return await db.collection(COLLECTION_NAME).find({}).toArray();
}

module.exports = { createOpportunity, getAllOpportunities };
