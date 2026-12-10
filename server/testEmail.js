
require("dotenv").config();

const nodemailer = require("nodemailer");

// Configure SMTP transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: Number(process.env.SMTP_PORT) === 465,

  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Test SMTP connection
const testEmail = async () => {
  try {
    await transporter.verify();

    console.log("SMTP connected successfully");

    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.SMTP_USER,
      subject: "AddonEvent Email Test",
      text: "Congratulations! Your email configuration is working.",
    });

    console.log("Email sent successfully");
    console.log("Message ID:", info.messageId);

  } catch (error) {
    console.error("Email configuration failed:");
    console.error(error.message);
  }
};

testEmail();
