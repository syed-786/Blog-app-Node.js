const multer = require("multer");
const path = require("path");
const { Blog } = require("../models/blogModel");
const { Comment } = require("../models/commentModel");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/uploads`));
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname}`;
    cb(null, fileName);
  },
});

const upload = multer({ storage: storage });

const renderAddNewBlogPage = (req, res) => {
  if (!req.user) {
    return res.redirect("/");
  }
  res.render("addBlog", {
    user: req.user,
  });
};

const renderAllBlogs = async (req, res) => {
  const blog = await Blog.findById(req.params.id).populate("createdBy");
  const comments = await Comment.find({ blogId: req.params.id }).populate(
    "createdBy",
  );
  console.log(comments);
  res.render("blog", {
    user: req.user,
    blog: blog,
    comments,
  });
};

const addNewBlog = async (req, res) => {
  const { title, body } = req.body;
  console.log(req.body);
  const blog = await Blog.create({
    title,
    body,
    createdBy: req.user._id,
    coverImageURL: `/uploads/${req.file.filename}`,
  });

  return res.redirect(`/blog/${blog._id}`);
};

const addComment = async (req, res) => {
  await Comment.create({
    content: req.body.content,
    blogId: req.params.blogId,
    createdBy: req.user._id,
  });

  return res.redirect(`/blog/${req.params.blogId}`);
};

module.exports = {
  renderAddNewBlogPage,
  addNewBlog,
  renderAllBlogs,
  addComment,
  upload,
};
