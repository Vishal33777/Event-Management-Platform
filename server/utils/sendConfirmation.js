
const nodemailer = require("nodemailer");

// Send registration confirmation email
const sendConfirmation = async (email, event, id) => {
  // Check SMTP configuration
  if (
    !process.env.SMTP_HOST ||
    !process.env.SMTP_USER ||
    !process.env.SMTP_PASS
  ) {
    console.warn("SMTP configuration is missing");
    return false;
  }

  try {
    const port = Number(process.env.SMTP_PORT || 587);

    // Create SMTP transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: port,
      secure: port === 465,

      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Configure email details
    const mailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,

      to: email,

      subject: "Registration Confirmed | AddonEvent",

      text: `
Dear Participant,

Your registration has been successfully confirmed.

Event Name: ${event}
Registration ID: ${id}
Registration Status: Confirmed

Please keep your registration ID for future reference.

Thank you for registering!

Best Regards,
AddonEvent Team
      `.trim(),
    };

    // Send confirmation email
    await transporter.sendMail(mailOptions);

    console.log("Registration confirmation email sent");

    return true;
  } catch (error) {
    console.error(
      "Confirmation email failed:",
      error.message
    );

    return false;
  }
};

// Export utility
module.exports = sendConfirmation;
