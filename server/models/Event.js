const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    // Organization reference
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },

    // Basic event information
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

    description: {
      type: String,
      trim: true,
    },

    category: {
      type: String,
      trim: true,
    },

    // Event schedule
    eventDate: {
      type: Date,
      required: true,
    },

    startTime: {
      type: String,
    },

    endTime: {
      type: String,
    },

    // Event location and mode
    venue: {
      type: String,
      trim: true,
    },

    eventMode: {
      type: String,
      enum: ["online", "offline"],
    },

    // Organizer information
    organizer: {
      type: String,
      trim: true,
    },

    contact: {
      type: String,
      trim: true,
    },

    // Event media
    banner: {
      type: String,
    },

    logo: {
      type: String,
    },

    // Event status
    status: {
      type: String,
      enum: ["draft", "published", "cancelled"],
      default: "draft",
    },

    // Registration status
    registrationStatus: {
      type: String,
      enum: ["open", "closed"],
      default: "open",
    },

    // Event capacity
    capacity: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "Capacity must be an integer",
      },
    },

    registeredCount: {
      type: Number,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "Registered count must be an integer",
      },
    },

    // Registration period
    registrationStart: {
      type: Date,
    },

    registrationEnd: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Compound indexes for faster queries
eventSchema.index({ organizationId: 1, status: 1 });
eventSchema.index({ organizationId: 1, eventDate: 1 });

// Export Event model
module.exports = mongoose.model("Event", eventSchema);
