const { Router } = require("express");
const {
  userSignUp,
  userLogin,
  userLogout,
} = require("../controllers/userController");
const router = Router();

router.get("/signup", (req, res) => {
  res.render("signup");
});

router.get("/login", (req, res) => {
  res.render("login");
});

router.post("/signup", userSignUp);

router.post("/login", userLogin);
router.get("/logout", userLogout);

module.exports = router;
