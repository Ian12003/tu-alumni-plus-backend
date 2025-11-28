const { ObjectId } = require("mongodb");
const { getDB } = require("../db");

class Post {
  static collection() {
    return getDB().collection("posts");
  }

  static async create(postData) {
    const result = await this.collection().insertOne({
      ...postData,
      createdAt: new Date(),
    });
    return result;
  }

  static async getAll() {
    const posts = await this.collection()
      .find({})
      .sort({ createdAt: -1 }) 
      .toArray();
    return posts;
  }

  static async getById(id) {
    const post = await this.collection().findOne({ _id: new ObjectId(id) });
    return post;
  }
}

module.exports = Post;
