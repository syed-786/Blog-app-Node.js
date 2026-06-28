const { validateToken } = require("../services/auth");

function checkForAuthenticationCookie(cookieName) {
  return (req, res, next) => {
    res.user = null;
    const token = req.cookies[cookieName];

    if (!token) {
      return next();
    }

    try {
      const userPayload = validateToken(token);
      req.user = userPayload;
    } catch (error) {
      req.user = null;
    }
    return next();
  };
}

module.exports = checkForAuthenticationCookie;
