
const mongoose = require("mongoose");

// Registration form field schema
const fieldSchema = new mongoose.Schema({
  // Unique field name within the form
  name: {
    type: String,
    required: true,
    trim: true,
  },

  // Field label displayed to participants
  label: {
    type: String,
    required: true,
    trim: true,
  },

  // Supported input types
  type: {
    type: String,
    required: true,
    enum: [
      "text",
      "textarea",
      "email",
      "phone",
      "number",
      "dropdown",
      "radio",
      "checkbox",
      "date",
    ],
  },

  // Required or optional field
  required: {
    type: Boolean,
    default: false,
  },

  // Options for dropdown, radio and checkbox
  options: {
    type: [String],
    default: [],
  },

  // Input placeholder
  placeholder: {
    type: String,
    trim: true,
    default: "",
  },

  // Field display order
  order: {
    type: Number,
    default: 0,
    min: 0,
  },
});

// Registration form schema
const registrationFormSchema = new mongoose.Schema(
  {
    // Event reference
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      unique: true,
    },

    // Dynamic registration form fields
    fields: {
      type: [fieldSchema],
      default: [],
      validate: {
        validator: function (fields) {
          const names = fields.map((field) => field.name);
          return new Set(names).size === names.length;
        },
        message: "Form field names must be unique",
      },
    },
  },
  {
    timestamps: true,
  }
);

// Export RegistrationForm model
module.exports = mongoose.model(
  "RegistrationForm",
  registrationFormSchema
);
