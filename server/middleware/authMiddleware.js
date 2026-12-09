const jwt = require("jsonwebtoken");
const Organization = require("../models/Organization");

const protect = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    if (
      !authorization ||
      !authorization.startsWith("Bearer ")
    ) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is required",
      });
    }

    const token = authorization.split(" ")[1];

    let decoded;

    try {
      decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      );
    } catch {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token",
      });
    }

    const organization = await Organization.findById(
      decoded.id
    );

    if (!organization || !organization.isActive) {
      return res.status(401).json({
        success: false,
        message: "Organization account unavailable",
      });
    }

    req.organization = organization;

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = { protect };