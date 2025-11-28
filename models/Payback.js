const { getDB } = require("../db");

const COLLECTION_NAME = "g_paybacks";

async function createPayback(data) {
  const db = getDB();
  const newPayback = {
    name: data.name,
    email: data.email,
    amount: data.amount,
    message: data.message || "",
    screenshot: data.screenshot || "", 
    createdAt: new Date(),
  };
  const result = await db.collection(COLLECTION_NAME).insertOne(newPayback);
  return result;
}

async function getAllPaybacks() {
  const db = getDB();
  return await db.collection(COLLECTION_NAME).find({}).toArray();
}

module.exports = { createPayback, getAllPaybacks };
