const { getDB } = require("../db");
const { ObjectId } = require("mongodb");

const COLLECTION = "users";

async function getAlumni({ schoolId, departmentId, batch }) {
  const db = getDB();

  const query = {};
  if (schoolId) query.schoolId = schoolId;
  if (departmentId) query.departmentId = departmentId;
  if (batch) query.graduationYear = batch;

  const projection = { firstName: 1, lastName: 1, email: 1, linkedin: 1, programme:1 };

  const alumni = await db
    .collection(COLLECTION)
    .find(query)
    .project(projection)
    .toArray();
  return alumni;
}

module.exports = { getAlumni };
