
const mongoose = require("mongoose");

const landingPageSchema = new mongoose.Schema(
  {
    // Event reference
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      unique: true,
    },

    // Landing page theme
    theme: {
      primaryColor: {
        type: String,
        default: "#4f46e5",
      },

      secondaryColor: {
        type: String,
        default: "#ffffff",
      },

      backgroundColor: {
        type: String,
        default: "#ffffff",
      },

      textColor: {
        type: String,
        default: "#111827",
      },

      font: {
        type: String,
        default: "Arial",
      },
    },

    // Landing page sections
    sections: [
      {
        title: {
          type: String,
          trim: true,
        },

        content: {
          type: String,
          trim: true,
        },

        image: {
          type: String,
          trim: true,
        },

        type: {
          type: String,
          required: true,
          trim: true,
        },

        order: {
          type: Number,
          default: 0,
          min: 0,
        },

        visible: {
          type: Boolean,
          default: true,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Export LandingPage model
module.exports = mongoose.model(
  "LandingPage",
  landingPageSchema
);
