
const mongoose = require("mongoose");

const ticketCategorySchema = new mongoose.Schema(
  {
    // Event reference
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      index: true,
    },

    // Ticket category name
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // Total available tickets
    quantity: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "Ticket quantity must be an integer",
      },
    },

    // Number of registered participants
    registeredCount: {
      type: Number,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "Registered count must be an integer",
      },
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Calculate remaining tickets
ticketCategorySchema.virtual("remainingTickets").get(function () {
  return Math.max(0, this.quantity - this.registeredCount);
});

// Check whether tickets are sold out
ticketCategorySchema.virtual("isSoldOut").get(function () {
  return this.registeredCount >= this.quantity;
});

// Prevent duplicate ticket category names within an event
ticketCategorySchema.index(
  { eventId: 1, name: 1 },
  { unique: true }
);

// Export TicketCategory model
module.exports = mongoose.model(
  "TicketCategory",
  ticketCategorySchema
);
