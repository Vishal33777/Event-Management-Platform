
const express = require("express");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;

// Authentication middleware
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// ======================================================
// CLOUDINARY CONFIGURATION
// ======================================================

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

// ======================================================
// MULTER CONFIGURATION
// ======================================================

// Store uploaded images temporarily in memory
const storage = multer.memoryStorage();

// Supported image formats
const allowedImageTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

// Validate uploaded file type
const fileFilter = (req, file, cb) => {
  if (allowedImageTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    const error = new Error(
      "Only JPEG, PNG and WebP images are allowed"
    );

    error.statusCode = 400;

    cb(error);
  }
};

// Configure Multer
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // Maximum 5 MB
    files: 1,
  },
  fileFilter,
});

// ======================================================
// CLOUDINARY UPLOAD HELPER
// ======================================================

const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "AddonEvent",
        resource_type: "image",
        allowed_formats: ["jpg", "jpeg", "png", "webp"],
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve(result);
      }
    );

    uploadStream.on("error", reject);
    uploadStream.end(buffer);
  });
};

// ======================================================
// IMAGE UPLOAD ROUTE
// ======================================================

// POST /api/upload
router.post(
  "/",
  protect,

  // Handle Multer errors
  (req, res, next) => {
    upload.single("image")(req, res, (error) => {
      if (error instanceof multer.MulterError) {
        if (error.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({
            success: false,
            message: "Image size must not exceed 5 MB",
          });
        }

        return res.status(400).json({
          success: false,
          message: error.message,
        });
      }

      if (error) {
        return next(error);
      }

      next();
    });
  },

  // Upload image to Cloudinary
  async (req, res, next) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Please select an image",
        });
      }

      // Upload image
      const result = await uploadToCloudinary(
        req.file.buffer
      );

      // Return uploaded image details
      res.status(200).json({
        success: true,
        message: "Image uploaded successfully",
        url: result.secure_url,
        publicId: result.public_id,
      });
    } catch (error) {
      next(error);
    }
  }
);

// ======================================================
// EXPORT ROUTER
// ======================================================

module.exports = router;
