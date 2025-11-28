const { getDB } = require("../db");
const bcrypt = require("bcrypt");

const COLLECTION = "admins";

async function createAdmin({ name, email, password }) {
  const db = getDB();
  const hashedPassword = await bcrypt.hash(password, 10);

  const newAdmin = {
    name,
    email,
    password: hashedPassword,
    createdAt: new Date(),
  };

  const result = await db.collection(COLLECTION).insertOne(newAdmin);
  return result;
}

async function findAdminByEmail(email) {
  const db = getDB();
  return await db.collection(COLLECTION).findOne({ email });
}

module.exports = { createAdmin, findAdminByEmail };
