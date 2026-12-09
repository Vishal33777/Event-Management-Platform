const Organization = require("../models/Organization");
const generateToken = require("../utils/generateToken");

const organizationResponse = (organization) => ({
  _id: organization._id,
  organizationName: organization.organizationName,
  email: organization.email,
  phone: organization.phone,
  logo: organization.logo,
  description: organization.description,
  isActive: organization.isActive,
});

// POST /api/auth/register
const registerOrganization = async (req, res, next) => {
  try {
    const {
      organizationName,
      email,
      phone,
      password,
      logo,
      description,
    } = req.body;

    const existingOrganization =
      await Organization.findOne({
        email: email.toLowerCase().trim(),
      });

    if (existingOrganization) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered",
      });
    }

    const organization = await Organization.create({
      organizationName,
      email,
      phone,
      password,
      logo,
      description,
    });

    return res.status(201).json({
      success: true,
      message: "Organization registered successfully",
      token: generateToken(organization._id),
      organization: organizationResponse(organization),
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login
const loginOrganization = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const organization = await Organization.findOne({
      email: email.toLowerCase().trim(),
    }).select("+password");

    if (
      !organization ||
      !(await organization.comparePassword(password))
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (!organization.isActive) {
      return res.status(403).json({
        success: false,
        message: "Organization account is deactivated",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token: generateToken(organization._id),
      organization: organizationResponse(organization),
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/me
const getOrganizationProfile = async (req, res) => {
  return res.status(200).json({
    success: true,
    organization: organizationResponse(req.organization),
  });
};

module.exports = {
  registerOrganization,
  loginOrganization,
  getOrganizationProfile,
};