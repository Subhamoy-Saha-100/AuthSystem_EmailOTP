import nodemailer from "nodemailer";
import dotenv from "dotenv";

// Load the project's .env file. The previous ../.env path resolved outside
// the project when the app was started from its root directory.
dotenv.config();

// Create a transporter using SMTP
export const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

