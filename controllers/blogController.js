const Post = require("../models/Post");
const { ObjectId } = require("mongodb");

function formatPost(post) {
  return {
    ...post,
    id: post._id.toString(),
    createdAt: post.createdAt ? new Date(post.createdAt).toISOString() : null,
  };
}

const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.getAll();
    const formattedPosts = posts.map(formatPost);
    res.json({ posts: formattedPosts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch posts" });
  }
};

const getPostById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }

    const post = await Post.getById(id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    res.json({ post: {
      ...post,
      id: post._id.toString(),
      createdAt: post.createdAt ? new Date(post.createdAt).toISOString() : null,
    } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch post" });
  }
};


const createPost = async (req, res) => {
  try {
    const { title, excerpt, content, author } = req.body;
    if (!title || !content || !author || !excerpt) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const result = await Post.create({ title, excerpt, content, author });
    res.status(201).json({ message: "Post created", postId: result.insertedId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create post" });
  }
};

module.exports = { getAllPosts, createPost, getPostById };
