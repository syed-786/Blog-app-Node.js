const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");

const connectMongoDB = require("./connection");
const userRoute = require("./routes/userRoutes");
const checkForAuthenticationCookie = require("./middlewares/authentication");
const blogRoute = require("./routes/blogRoutes");
const { Blog } = require("./models/blogModel");

const app = express();
const PORT = process.env.port || 3005;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token"));
app.use(express.static(path.resolve("./public"))); // tell express load assets statically that are present inside public folder. This is used to show images on the UI.

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

connectMongoDB("mongodb://127.0.0.1:27017/blog-app").then(() => {
  console.log("MongoDB connected");
});

app.use("/user", userRoute);
app.use("/blog", blogRoute);

app.get("/", async (req, res) => {
  const allBlogs = await Blog.find({});
  res.render("home", {
    user: req.user,
    blogs: allBlogs,
  });
});

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
