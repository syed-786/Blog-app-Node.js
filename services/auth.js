const JWT = require("jsonwebtoken");

const secret = "$@d33b786$";

function generateToken(user) {
  const payload = {
    _id: user._id,
    email: user.email,
    role: user.role,
    profileImageURL: user.profileImageURL,
  };

  const token = JWT.sign(payload, secret, {
    expiresIn: "1d",
  });
  return token;
}

function validateToken(token) {
  try {
    return JWT.verify(token, secret);
  } catch {
    return null;
  }
}

module.exports = {
  generateToken,
  validateToken,
};
