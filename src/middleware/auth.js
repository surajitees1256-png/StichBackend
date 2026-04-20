const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // ❌ no header
    if (!authHeader) {
      return res.status(401).json({
        message: "❌ No token, access denied",
      });
    }

    // ✅ Bearer token
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "❌ Invalid token format",
      });
    }

    const decoded = jwt.verify(token, "secretkey");

    req.user = decoded; // { id, role }

    next();
  } catch (error) {
    return res.status(401).json({
      message: "❌ Invalid or expired token",
    });
  }
};

module.exports = authMiddleware;