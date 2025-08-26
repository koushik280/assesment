const express = require("express");
const router = express.Router();
const Blog = require("../model/blog");
const upload = require("../middleware/multer");
const auth = require("../middleware/tokenVerify"); // JWT protected
const jwt = require("jsonwebtoken");
const User = require("../model/User");

// Show all user's blogs
router.get("/my-blogs", auth, async (req, res) => {
  const blog = await Blog.find({ author: req.user._id }).sort({
    createdAt: -1,
  });
  res.render("blogs/myBlogs", { blog });
});

// Create blog form
router.get("/blog/create/:id", auth, (req, res) => {
  res.render("blogs/create", { id: req.params.id });
});

// Handle blog post
router.post("/blog/create", auth, upload.single("image"), async (req, res) => {
  const { title, body } = req.body;
  const image = req.file ? req.file.filename : null;

  await Blog.create({ title, body, image, author: req.user.id });
  req.flash("success", "Blog created successfully.");
  res.redirect("/my-blogs");
});

// Edit form
router.get("/edit/:id", auth, async (req, res) => {
  const blog = await Blog.findOne({ _id: req.params.id, author: req.user._id });
  if (!blog) return res.redirect("/blogs/my-blogs");
  res.render("blogs/editBlog", { title: "Edit Blog", blog });
});

// Handle blog update
router.post("/edit/:id", auth, upload.single("image"), async (req, res) => {
  const { title, body } = req.body;
  const updateData = { title, body };

  if (req.file) updateData.image = req.file.filename;

  await Blog.updateOne(
    { _id: req.params.id, author: req.user._id },
    updateData
  );
  req.flash("success", "Blog updated.");
  res.redirect("/blogs/my-blogs");
});

// Delete
router.get("/delete/:id", auth, async (req, res) => {
  await Blog.deleteOne({ _id: req.params.id, author: req.user._id });
  req.flash("error", "Blog deleted.");
  res.redirect("/blogs/my-blogs");
});

module.exports = router;
