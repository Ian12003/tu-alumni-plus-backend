const { ObjectId } = require("mongodb");
const { getDB } = require("../db");

class Report {
  static collection() {
    return getDB().collection("reports");
  }

  static async create(reportData) {
    const result = await this.collection().insertOne({
      ...reportData,
      createdAt: new Date(),
    });
    return result;
  }

  static async getAll() {
    return await this.collection()
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
  }
}

module.exports = Report;
