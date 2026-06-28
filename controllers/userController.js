const { User } = require("../models/userModel");
const { generateToken } = require("../services/auth");

const userSignUp = async (req, res) => {
  const { fullName, email, password } = req.body;

  if (!fullName || !email || !password) {
    return res.status(401).json({
      error: "All fields are required",
    });
  }

  await User.create({
    fullName,
    email,
    password,
  });
  return res.redirect("/");
};

const userLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Authenticate user
    const user = await User.matchPassword(email, password);

    // Generate JWT
    const token = generateToken(user);

    // Store JWT in cookie
    return res.cookie("token", token).redirect("/");
  } catch (e) {
    res.render("login", {
      error: "Incorrect Email or Password",
    });
  }
};

const userLogout = (req, res) => {
  res.clearCookie("token").redirect("/");
};

module.exports = {
  userSignUp,
  userLogin,
  userLogout,
};
