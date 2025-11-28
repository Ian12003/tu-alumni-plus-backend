const { MongoClient } = require("mongodb");
require("dotenv").config();

(async () => {
  try {
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    console.log("✅ Connected to MongoDB Atlas!");
    await client.close();
  } catch (err) {
    console.error("❌ Connection failed:", err);
  }
})();
