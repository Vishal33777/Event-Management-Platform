
const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
  {
    // Event reference
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      index: true,
    },

    // Organization reference
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },

    // Ticket category reference
    ticketCategoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "TicketCategory",
      required: true,
    },

    // Unique registration ID
    registrationId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    // Dynamic registration form responses
    participantData: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
      default: () => ({}),
    },

    // Participant email
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email address",
      ],
    },
  },
  {
    timestamps: true,
  }
);

// Compound indexes for faster queries
registrationSchema.index({
  organizationId: 1,
  eventId: 1,
});

registrationSchema.index({
  eventId: 1,
  createdAt: -1,
});

registrationSchema.index({
  eventId: 1,
  email: 1,
});

// Export Registration model
module.exports = mongoose.model(
  "Registration",
  registrationSchema
);
