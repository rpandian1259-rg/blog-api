const express = require("express");
const User = require("../models/User");
const Post = require("../models/Post");
const Comment = require("../models/Comment");


const router = express.Router();

// Route
router.get("/", (req, res) => {
  res.send("Blog API Server Running");
});



// Create user
router.post("/User", async (req, res,next) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.create({
      name,
      email,
      password,
    });
    res.status(201).json({
      message: "user was created successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
});

// Create post
router.post("/Post", async (req, res,next) => {
  try {
    const { title, content, author } = req.body;
    const post = await Post.create({
      title,
      content,
      author,
    });
    res.status(201).json({
      success: true,
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    next(error);
  }
});

// Create comment
router.post("/Comment", async (req, res,next) => {
  try {
    const { text, author, post } = req.body;
    const comment = await Comment.create({
      text,
      author,
      post,
    });
    res.status(201).json({
      success: true,
      message: "Comment created successfully",
      comment,
    });
  } catch (error) {
   next(error);
  }
});

//Get all posts with author details
router.get("/Post", async (req, res,next) => {
  try {
    const posts = await Post.find().populate("author", "name email");

    res.status(200).json({
      success: true,
      posts,
    });
  } catch (error) {
    next(error);
  }
});

// Get Post with Comments
router.get("/Post/:id", async (req, res,next) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      "author",
      "name email",
    );

    if (!post) {
      const error = new Error("Post Not Found");
      error.statusCode = 404;
      return next(error);
    }

    const comment = await Comment.find({
      post: req.params.id,
    }).populate("author", "name email");

    res.status(200).json({
      success: true,
      post,
      comment,
    });
  } catch (error) {
    next(error);
  }
});

//update post
router.put("/Post/:id", async (req, res,next) => {
  try {
    const { title, content } = req.body;
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true, runValidators: true },
    );

    if (!post) {
      const error = new Error("Post not Found");
       error.statusCode = 404;
       return next(error)
    }
    res.status(200).json({
      success: true,
      post,
    });
  } catch (error) {
    next(error);
  }
});

//update comment
router.put("/Comment/:id", async (req, res,next) => {
  try {
    const { text } = req.body;
    const comment = await Comment.findByIdAndUpdate(
      req.params.id,
      { text },
      { new: true, runValidators: true },
    );
    if (!comment) {
     const error = new Error("Comment not Found");
     error.statusCode = 404;
     return next(error)
    }
    res.status(200).json({
      success: true,
      comment,
    });
  } catch (error) {
   next(error);
  }
});

//error test 
router.get("/test-error", (req, res, next) => {
  const error = new Error("Database password exposed");
  next(error);
});

module.exports = router;
