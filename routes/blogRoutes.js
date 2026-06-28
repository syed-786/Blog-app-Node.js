const { Router } = require("express");
const {
  addNewBlog,
  renderAddNewBlogPage,
  renderAllBlogs,
  addComment,
  upload,
} = require("../controllers/blogController");

const router = Router();

router.get("/add-new", renderAddNewBlogPage);
router.get("/:id", renderAllBlogs);
router.post("/addNewBlog", upload.single("coverImage"), addNewBlog);
router.post("/comment/:blogId", addComment);

module.exports = router;
