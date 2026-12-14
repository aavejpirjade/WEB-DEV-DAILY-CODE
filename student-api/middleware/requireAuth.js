const jwt = require("jsonwebtoken");
require("dotenv").config();
function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  // Check if Authorization header exists
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "No token provided" });
  }

  // Extract token
  const token = authHeader.split(" ")[1];
const requireAuth = require("./middleware/requireAuth");

app.get("/profile", requireAuth, (req, res) => {
  res.json({
    message: "Welcome!",
    user: req.user
  });
});
  try {
    // Verify JWT
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // Save user info
    req.user = payload;

    next(); // Continue
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

module.exports = requireAuth;