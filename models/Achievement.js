const { getDB } = require("../db");

const COLLECTION_NAME = "g_achievements";

async function createAchievement(achievementData) {
  const db = getDB();

  const newAchievement = {
    ...achievementData,
    createdAt: new Date(),
  };

  const result = await db.collection(COLLECTION_NAME).insertOne(newAchievement);
  return result;
}

async function getAllAchievements() {
  const db = getDB();
  return await db.collection(COLLECTION_NAME).find({}).sort({ createdAt: -1 }).toArray();
}

module.exports = { createAchievement, getAllAchievements };
