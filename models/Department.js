// models/Department.js
const { getDB } = require("../db");
const COLLECTION = "departments";

// Create new department under a school
async function createDepartment({ name, schoolId }) {
  const db = getDB();
  const newDept = { name, schoolId, createdAt: new Date() };
  const result = await db.collection(COLLECTION).insertOne(newDept);
  return result.insertedId;
}

async function getDepartmentsBySchool(schoolId) {
  const db = getDB();
  return await db.collection(COLLECTION).find({ schoolId }).toArray();
}

module.exports = { createDepartment, getDepartmentsBySchool };
