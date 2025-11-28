const { getDB } = require("../db");

const COLLECTION_NAME = "passwordResets";

async function createOrUpdateReset(email, code, expiresAt) {
  const db = getDB();
  return db.collection(COLLECTION_NAME).updateOne(
    { email },
    { $set: { code, expiresAt } },
    { upsert: true }
  );
}

async function findReset(email, code) {
  const db = getDB();
  return db.collection(COLLECTION_NAME).findOne({ email, code: Number(code) });
}

async function deleteReset(email) {
  const db = getDB();
  return db.collection(COLLECTION_NAME).deleteOne({ email });
}

module.exports = { createOrUpdateReset, findReset, deleteReset };
