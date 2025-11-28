const { getDB } = require("../db");

const COLLECTION_NAME = "s_transcripts";

async function saveTranscript(transcriptData, userId) {
  const db = getDB();

  const {
    fullName,
    rollNumber,
    graduationYear,
    school,
    department,
    degreeType,
    email,
    phone,
    deliveryAddress,
    transcriptType,
    copies,
    purpose,
    additionalRequirements,
  } = transcriptData;

  if (
    !fullName ||
    !rollNumber ||
    !graduationYear ||
    !school ||
    !department ||
    !degreeType ||
    !email ||
    !phone ||
    !purpose
  ) {
    throw new Error("All required fields must be filled");
  }

  const result = await db.collection(COLLECTION_NAME).insertOne({
    userId,
    fullName,
    rollNumber,
    graduationYear,
    school,
    department,
    degreeType,
    email,
    phone,
    deliveryAddress,
    transcriptType,
    copies,
    purpose,
    additionalRequirements,
    createdAt: new Date(),
  });

  return result;
}

module.exports = { saveTranscript };
