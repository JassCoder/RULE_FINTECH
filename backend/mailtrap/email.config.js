import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// Create the transporter using Gmail SMTP
export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

export const sender = "productionproved99@gmail.com";