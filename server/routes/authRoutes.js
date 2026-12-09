const express = require("express");
const {
  body,
  validationResult,
} = require("express-validator");

const {
  registerOrganization,
  loginOrganization,
  getOrganizationProfile,
} = require("../controllers/authController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors.array()[0].msg,
      errors: errors.array(),
    });
  }

  next();
};

router.post(
  "/register",
  [
    body("organizationName")
      .isString()
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage("Enter a valid organization name"),

    body("email")
      .isEmail()
      .withMessage("Enter a valid email")
      .normalizeEmail({
        gmail_remove_dots: false,
        gmail_remove_subaddress: false,
      }),

    body("phone")
      .isString()
      .matches(/^\+?[0-9]{10,15}$/)
      .withMessage("Enter a valid phone number"),

    body("password")
      .isString()
      .isLength({ min: 8 })
      .withMessage("Password must contain at least 8 characters")
      .custom((value) => Buffer.byteLength(value, "utf8") <= 72)
      .withMessage("Password must not exceed 72 bytes"),

    body("logo")
      .optional({ values: "falsy" })
      .isURL({ protocols: ["http", "https"], require_protocol: true })
      .withMessage("Enter a valid logo URL"),

    body("description")
      .optional()
      .isString()
      .isLength({ max: 1000 }),
  ],
  validate,
  registerOrganization
);

router.post(
  "/login",
  [
    body("email")
      .isEmail()
      .withMessage("Enter a valid email")
      .normalizeEmail({
        gmail_remove_dots: false,
        gmail_remove_subaddress: false,
      }),

    body("password")
      .isString()
      .notEmpty()
      .withMessage("Password is required"),
  ],
  validate,
  loginOrganization
);

router.get("/me", protect, getOrganizationProfile);

module.exports = router;