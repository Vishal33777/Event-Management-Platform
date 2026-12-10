
// ======================================================
// IMPORTS
// ======================================================

const express = require("express");
const mongoose = require("mongoose");
const { randomUUID } = require("crypto");

// Models
const Event = require("../models/Event");
const LandingPage = require("../models/LandingPage");
const RegistrationForm = require("../models/RegistrationForm");
const TicketCategory = require("../models/TicketCategory");
const Registration = require("../models/Registration");

// Middleware
const { protect } = require("../middleware/authMiddleware");

// Utilities
const sendConfirmation = require("../utils/sendConfirmation");

const router = express.Router();

// ======================================================
// HELPER FUNCTIONS
// ======================================================

// Handle asynchronous route errors
const wrap = (fn) => (req, res, next) =>
  Promise.resolve()
    .then(() => fn(req, res, next))
    .catch(next);

// Generate custom errors
const fail = (message, statusCode = 400) => {
  throw Object.assign(new Error(message), {
    statusCode,
  });
};

// Allowed event fields
const eventFields = [
  "name",
  "description",
  "category",
  "eventDate",
  "startTime",
  "endTime",
  "venue",
  "eventMode",
  "organizer",
  "contact",
  "banner",
  "logo",
  "capacity",
  "registrationStart",
  "registrationEnd",
];

// Supported registration field types
const fieldTypes = [
  "text",
  "textarea",
  "email",
  "phone",
  "number",
  "dropdown",
  "radio",
  "checkbox",
  "date",
];

// Default registration form fields
const defaultFields = [
  {
    name: "fullName",
    label: "Full Name",
    type: "text",
    required: true,
    order: 0,
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    required: true,
    order: 1,
  },
];

// Validate event details
function validateEventDetails(body) {
  const data = Object.fromEntries(
    eventFields
      .filter((key) => Object.hasOwn(body, key))
      .map((key) => [key, body[key]])
  );

  if (
    typeof data.name !== "string" ||
    !data.name.trim() ||
    !Number.isSafeInteger(Number(data.capacity)) ||
    Number(data.capacity) < 1 ||
    !data.eventDate ||
    !data.registrationStart ||
    !data.registrationEnd ||
    !Number.isFinite(Date.parse(data.eventDate)) ||
    !Number.isFinite(Date.parse(data.registrationStart)) ||
    !Number.isFinite(Date.parse(data.registrationEnd)) ||
    Date.parse(data.registrationStart) >=
      Date.parse(data.registrationEnd)
  ) {
    fail("Valid name, capacity and dates are required");
  }

  data.name = data.name.trim();
  data.capacity = Number(data.capacity);

  return data;
}

// Generate a unique event slug
function generateSlug(name) {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `${slug || "event"}-${randomUUID().slice(0, 8)}`;
}

// Get complete event details
async function getEventBundle(event, session = null) {
  const landing = await LandingPage.findOne({
    eventId: event._id,
  }).session(session);

  const form = await RegistrationForm.findOne({
    eventId: event._id,
  }).session(session);

  const tickets = await TicketCategory.find({
    eventId: event._id,
  }).session(session);

  return {
    event,
    landing,
    form,
    tickets,
  };
}

// Validate participant answers
function validateAnswers(fields, input) {
  if (
    !input ||
    typeof input !== "object" ||
    Array.isArray(input)
  ) {
    fail("Invalid registration answers");
  }

  const output = Object.create(null);

  for (const field of fields) {
    let value = Object.hasOwn(input, field.name)
      ? input[field.name]
      : undefined;

    if (typeof value === "string") {
      value = value.trim();
    }

    const isEmpty =
      value === undefined ||
      value === null ||
      value === "" ||
      (Array.isArray(value) && value.length === 0);

    if (isEmpty) {
      if (field.required) {
        fail(`${field.label} is required`);
      }

      continue;
    }

    if (field.type === "checkbox") {
      if (
        !Array.isArray(value) ||
        value.some(
          (option) => !field.options.includes(option)
        )
      ) {
        fail(`Invalid options for ${field.label}`);
      }

      value = [...new Set(value)];
    } else {
      if (
        field.type === "number" &&
        typeof value === "number"
      ) {
        value = String(value);
      }

      if (
        typeof value !== "string" ||
        value.length > 5000
      ) {
        fail(`Invalid value for ${field.label}`);
      }

      // Email validation
      if (
        field.type === "email" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ) {
        fail("Invalid email address");
      }

      // Phone validation
      if (
        field.type === "phone" &&
        !/^\+?\d{10,15}$/.test(value)
      ) {
        fail("Invalid phone number");
      }

      // Number validation
      if (
        field.type === "number" &&
        !Number.isFinite(Number(value))
      ) {
        fail("Invalid number");
      }

      // Date validation
      if (
        field.type === "date" &&
        !Number.isFinite(Date.parse(value))
      ) {
        fail("Invalid date");
      }

      // Dropdown and radio validation
      if (
        ["dropdown", "radio"].includes(field.type) &&
        !field.options.includes(value)
      ) {
        fail(`Invalid option for ${field.label}`);
      }
    }

    output[field.name] = value;
  }

  return output;
}

// ======================================================
// PUBLIC ROUTES
// ======================================================

// GET /api/events/public/:slug
// Get published event details
router.get(
  "/public/:slug",
  wrap(async (req, res) => {
    const event = await Event.findOne({
      slug: req.params.slug,
      status: "published",
    });

    if (!event) {
      fail("Event not found", 404);
    }

    res.json(await getEventBundle(event));
  })
);

// POST /api/events/public/:slug/register
// Register a participant
router.post(
  "/public/:slug/register",
  wrap(async (req, res) => {
    const { ticketCategoryId, answers } = req.body;

    if (!mongoose.isObjectIdOrHexString(ticketCategoryId)) {
      fail("Invalid ticket category ID");
    }

    let registration;
    let event;

    // Transaction prevents inconsistent registration counts
    await mongoose.connection.transaction(async (session) => {
      event = await Event.findOne({
        slug: req.params.slug,
        status: "published",
        registrationStatus: "open",
      }).session(session);

      const now = new Date();

      if (
        !event ||
        !event.registrationStart ||
        !event.registrationEnd ||
        now < event.registrationStart ||
        now > event.registrationEnd
      ) {
        fail("Registration is closed", 409);
      }

      // Get registration form
      const form = await RegistrationForm.findOne({
        eventId: event._id,
      }).session(session);

      if (!form) {
        fail("Registration form not found", 404);
      }

      // Validate participant answers
      const participantData = validateAnswers(
        form.fields,
        answers
      );

      if (
        typeof participantData.email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
          participantData.email
        )
      ) {
        fail("A valid email address is required");
      }

      // Atomically reserve an event seat
      const updatedEvent = await Event.findOneAndUpdate(
        {
          _id: event._id,
          status: "published",
          registrationStatus: "open",
          registrationStart: { $lte: now },
          registrationEnd: { $gte: now },

          $expr: {
            $lt: ["$registeredCount", "$capacity"],
          },
        },
        {
          $inc: {
            registeredCount: 1,
          },
        },
        {
          session,
          new: true,
        }
      );

      if (!updatedEvent) {
        fail("Event is full or registration is closed", 409);
      }

      // Atomically reserve a ticket
      const ticket = await TicketCategory.findOneAndUpdate(
        {
          _id: ticketCategoryId,
          eventId: event._id,

          $expr: {
            $lt: ["$registeredCount", "$quantity"],
          },
        },
        {
          $inc: {
            registeredCount: 1,
          },
        },
        {
          session,
          new: true,
        }
      );

      if (!ticket) {
        fail("Ticket unavailable or sold out", 409);
      }

      // Create participant registration
      [registration] = await Registration.create(
        [
          {
            eventId: event._id,
            organizationId: event.organizationId,
            ticketCategoryId: ticket._id,
            registrationId: `REG-${randomUUID()}`,
            participantData,
            email: participantData.email,
          },
        ],
        { session }
      );
    });

    // Send confirmation after transaction commits
    let emailSent = false;

    try {
      emailSent = Boolean(
        await sendConfirmation(
          registration.email,
          event.name,
          registration.registrationId
        )
      );
    } catch (error) {
      console.error(
        "Confirmation email failed:",
        error.message
      );
    }

    res.status(201).json({
      registrationId: registration.registrationId,
      emailSent,
    });
  })
);

// ======================================================
// PROTECTED ROUTES
// ======================================================

router.use(protect);

// ======================================================
// DASHBOARD ROUTES
// ======================================================

// GET /api/events/dashboard
router.get(
  "/dashboard",
  wrap(async (req, res) => {
    const organizationId = req.organization._id;

    const [events, recent, registrations] =
      await Promise.all([
        Event.find({
          organizationId,
        }).sort({ eventDate: 1 }),

        Registration.find({
          organizationId,
        })
          .sort({ createdAt: -1 })
          .limit(5),

        Registration.countDocuments({
          organizationId,
        }),
      ]);

    const now = new Date();

    const active = events.filter(
      (event) =>
        event.status === "published" &&
        event.eventDate >= now
    ).length;

    const upcoming = events.filter(
      (event) =>
        event.status === "published" &&
        event.eventDate >= now
    );

    const past = events.filter(
      (event) => event.eventDate < now
    );

    res.json({
      events,
      recent,
      total: events.length,
      active,
      registrations,
      upcoming,
      past,
    });
  })
);

// ======================================================
// EVENT MANAGEMENT ROUTES
// ======================================================

// GET /api/events
// Get all organization events
router.get(
  "/",
  wrap(async (req, res) => {
    const events = await Event.find({
      organizationId: req.organization._id,
    }).sort({ createdAt: -1 });

    res.json(events);
  })
);

// POST /api/events
// Create a new event
router.post(
  "/",
  wrap(async (req, res) => {
    const data = validateEventDetails(req.body);

    let event;

    await mongoose.connection.transaction(async (session) => {
      // Create event
      [event] = await Event.create(
        [
          {
            ...data,
            organizationId: req.organization._id,
            slug: generateSlug(data.name),
          },
        ],
        { session }
      );

      // Create default landing page
      await LandingPage.create(
        [
          {
            eventId: event._id,
            sections: [
              {
                title: "About the Event",
                content: data.description || "",
                type: "about",
                order: 0,
                visible: true,
              },
            ],
          },
        ],
        { session }
      );

      // Create default registration form
      await RegistrationForm.create(
        [
          {
            eventId: event._id,
            fields: defaultFields,
          },
        ],
        { session }
      );
    });

    res.status(201).json(event);
  })
);

// ======================================================
// EVENT OWNERSHIP MIDDLEWARE
// ======================================================

router.param("id", (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid event ID",
    });
  }

  Event.findOne({
    _id: id,
    organizationId: req.organization._id,
  })
    .then((event) => {
      if (!event) {
        return res.status(404).json({
          success: false,
          message: "Event not found",
        });
      }

      req.event = event;

      next();
    })
    .catch(next);
});

// GET /api/events/:id
// Get a single event
router.get(
  "/:id",
  wrap(async (req, res) => {
    res.json(await getEventBundle(req.event));
  })
);

// PUT /api/events/:id
// Update event details
router.put(
  "/:id",
  wrap(async (req, res) => {
    const data = validateEventDetails(req.body);

    const event = await Event.findOneAndUpdate(
      {
        _id: req.event._id,
        organizationId: req.organization._id,
        registeredCount: {
          $lte: data.capacity,
        },
      },
      {
        $set: data,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!event) {
      fail("Capacity cannot be below existing registrations");
    }

    res.json(event);
  })
);

// ======================================================
// LANDING PAGE BUILDER
// ======================================================

// PUT /api/events/:id/landing
router.put(
  "/:id/landing",
  wrap(async (req, res) => {
    const { theme, sections } = req.body;

    const allowedFonts = [
      "Arial",
      "Georgia",
      "Verdana",
      "serif",
      "sans-serif",
    ];

    const colorPattern = /^#[0-9a-f]{6}$/i;

    if (
      !theme ||
      !Array.isArray(sections) ||
      sections.length > 40 ||
      !colorPattern.test(theme.primaryColor) ||
      !allowedFonts.includes(theme.font)
    ) {
      fail("Invalid landing page configuration");
    }

    const colorFields = [
      "secondaryColor",
      "backgroundColor",
      "textColor",
    ];

    for (const key of colorFields) {
      if (
        theme[key] !== undefined &&
        !colorPattern.test(theme[key])
      ) {
        fail(`Invalid ${key}`);
      }
    }

    for (const section of sections) {
      if (
        !section ||
        typeof section.title !== "string" ||
        typeof section.content !== "string" ||
        typeof section.type !== "string" ||
        !section.type.trim() ||
        section.content.length > 20000
      ) {
        fail("Invalid landing page section");
      }
    }

    const landing = await LandingPage.findOneAndUpdate(
      {
        eventId: req.event._id,
      },
      {
        $set: {
          theme,
          sections,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!landing) {
      fail("Landing page not found", 404);
    }

    res.json(landing);
  })
);

// ======================================================
// REGISTRATION FORM BUILDER
// ======================================================

// PUT /api/events/:id/form
router.put(
  "/:id/form",
  wrap(async (req, res) => {
    const { fields } = req.body;

    if (!Array.isArray(fields) || fields.length > 60) {
      fail("Invalid registration form fields");
    }

    const fieldNames = new Set();

    for (const field of fields) {
      if (
        !field ||
        typeof field.name !== "string" ||
        !/^[a-zA-Z][a-zA-Z0-9_]{0,63}$/.test(
          field.name
        ) ||
        ["constructor", "prototype", "__proto__"].includes(
          field.name
        ) ||
        typeof field.label !== "string" ||
        !field.label.trim() ||
        !fieldTypes.includes(field.type) ||
        typeof field.required !== "boolean"
      ) {
        fail("Invalid form field");
      }

      // Prevent duplicate field names
      if (fieldNames.has(field.name)) {
        fail("Form field names must be unique");
      }

      fieldNames.add(field.name);

      // Validate choice-based fields
      if (
        ["dropdown", "radio", "checkbox"].includes(
          field.type
        )
      ) {
        if (
          !Array.isArray(field.options) ||
          field.options.length === 0 ||
          field.options.some(
            (option) =>
              typeof option !== "string" ||
              !option.trim()
          )
        ) {
          fail(`Invalid options for ${field.label}`);
        }

        if (
          new Set(field.options).size !==
          field.options.length
        ) {
          fail(`Duplicate options for ${field.label}`);
        }
      }
    }

    // Email is mandatory for confirmation
    const hasEmail = fields.some(
      (field) =>
        field.name === "email" &&
        field.type === "email" &&
        field.required
    );

    if (!hasEmail) {
      fail("A required email field is mandatory");
    }

    const form = await RegistrationForm.findOneAndUpdate(
      {
        eventId: req.event._id,
      },
      {
        $set: {
          fields,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!form) {
      fail("Registration form not found", 404);
    }

    res.json(form);
  })
);

// ======================================================
// TICKET MANAGEMENT
// ======================================================

// Validate ticket details
function validateTicket(name, quantity) {
  if (
    typeof name !== "string" ||
    !name.trim() ||
    !Number.isSafeInteger(Number(quantity)) ||
    Number(quantity) < 1
  ) {
    fail("Invalid ticket name or quantity");
  }
}

// Validate ticket ID
router.param("ticketId", (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid ticket ID",
    });
  }

  next();
});

// POST /api/events/:id/tickets
// Create ticket category
router.post(
  "/:id/tickets",
  wrap(async (req, res) => {
    const { name, quantity } = req.body;

    validateTicket(name, quantity);

    const ticket = await TicketCategory.create({
      eventId: req.event._id,
      name: name.trim(),
      quantity: Number(quantity),
    });

    res.status(201).json(ticket);
  })
);

// PUT /api/events/:id/tickets/:ticketId
// Update ticket category
router.put(
  "/:id/tickets/:ticketId",
  wrap(async (req, res) => {
    const { name, quantity } = req.body;

    validateTicket(name, quantity);

    const ticket = await TicketCategory.findOneAndUpdate(
      {
        _id: req.params.ticketId,
        eventId: req.event._id,
        registeredCount: {
          $lte: Number(quantity),
        },
      },
      {
        $set: {
          name: name.trim(),
          quantity: Number(quantity),
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!ticket) {
      fail("Ticket not found or quantity is too low");
    }

    res.json(ticket);
  })
);

// DELETE /api/events/:id/tickets/:ticketId
// Delete unused ticket category
router.delete(
  "/:id/tickets/:ticketId",
  wrap(async (req, res) => {
    const ticket = await TicketCategory.findOneAndDelete({
      _id: req.params.ticketId,
      eventId: req.event._id,
      registeredCount: 0,
    });

    if (!ticket) {
      fail("Cannot delete a ticket with registrations");
    }

    res.json({
      success: true,
    });
  })
);

// ======================================================
// EVENT PUBLISHING AND STATUS MANAGEMENT
// ======================================================

// PATCH /api/events/:id/status
router.patch(
  "/:id/status",
  wrap(async (req, res) => {
    const { status, registrationStatus } = req.body;

    const update = {};

    if (status !== undefined) {
      if (
        !["draft", "published", "cancelled"].includes(
          status
        )
      ) {
        fail("Invalid event status");
      }

      // At least one ticket is required before publishing
      if (status === "published") {
        const ticketExists = await TicketCategory.exists({
          eventId: req.event._id,
        });

        if (!ticketExists) {
          fail("Add at least one ticket category first");
        }
      }

      update.status = status;
    }

    if (registrationStatus !== undefined) {
      if (
        !["open", "closed"].includes(registrationStatus)
      ) {
        fail("Invalid registration status");
      }

      update.registrationStatus = registrationStatus;
    }

    if (Object.keys(update).length === 0) {
      fail("No status changes provided");
    }

    const event = await Event.findOneAndUpdate(
      {
        _id: req.event._id,
        organizationId: req.organization._id,
      },
      {
        $set: update,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!event) {
      fail("Event not found", 404);
    }

    res.json(event);
  })
);

// ======================================================
// DELETE EVENT
// ======================================================

// DELETE /api/events/:id
router.delete(
  "/:id",
  wrap(async (req, res) => {
    await mongoose.connection.transaction(async (session) => {
      const event = await Event.findOneAndDelete(
        {
          _id: req.event._id,
          organizationId: req.organization._id,
          registeredCount: 0,
        },
        {
          session,
        }
      );

      if (!event) {
        fail("Cancel events with existing registrations instead");
      }

      // Delete associated landing page
      await LandingPage.deleteMany(
        {
          eventId: event._id,
        },
        { session }
      );

      // Delete associated registration form
      await RegistrationForm.deleteMany(
        {
          eventId: event._id,
        },
        { session }
      );

      // Delete associated ticket categories
      await TicketCategory.deleteMany(
        {
          eventId: event._id,
        },
        { session }
      );
    });

    res.json({
      success: true,
    });
  })
);

// ======================================================
// PARTICIPANT MANAGEMENT
// ======================================================

// GET /api/events/:id/participants
router.get(
  "/:id/participants",
  wrap(async (req, res) => {
    const participants = await Registration.find({
      eventId: req.event._id,
      organizationId: req.organization._id,
    })
      .populate("ticketCategoryId", "name")
      .sort({ createdAt: -1 });

    res.json(participants);
  })
);

// ======================================================
// EXPORT ROUTER
// ======================================================

module.exports = router;
