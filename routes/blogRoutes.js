const express = require("express");
const router = express.Router();
const { getAllPosts, createPost, getPostById } = require("../controllers/blogController");
const { verifyToken } = require("../middleware/authMiddleware"); 

router.get("/", getAllPosts);
router.get("/:id", getPostById);

router.post("/",verifyToken, createPost);

module.exports = router;
