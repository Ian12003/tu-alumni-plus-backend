const { getDB } = require("../db");
const bcrypt = require("bcrypt");

const COLLECTION_NAME = "users";

async function createUser(userData) {
  const db = getDB();
  const { firstName, lastName, email, phone, graduationYear, linkedin,programme, password, schoolId, departmentId } = userData;

  const existingUser = await db.collection(COLLECTION_NAME).findOne({ email });
  if (existingUser) {
    throw new Error("User with this email already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    firstName,
    lastName,
    email,
    phone,
    graduationYear,
    linkedin,
    schoolId,       
    departmentId,   
    programme,
    password: hashedPassword,
    createdAt: new Date(),
  };

  const result = await db.collection(COLLECTION_NAME).insertOne(newUser);
  return result;
}

async function findUserByEmail(email) {
  const db = getDB();
  return await db.collection(COLLECTION_NAME).findOne({ email });
}
module.exports = { createUser , findUserByEmail};
