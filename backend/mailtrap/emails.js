import {
  VERIFICATION_EMAIL_TEMPLATE,
  PASSWORD_RESET_SUCCESS_TEMPLATE,
  PASSWORD_RESET_REQUEST_TEMPLATE,
  WELCOME_EMAIL_TEMPLATE,
} from "./emailTemplates.js";
import { transporter, sender } from "./email.config.js";

const ADMIN_EMAIL = "sainijaspreet1999@gmail.com";

export const sendVerificationEmail = async (email, verificationToken) => {
  try {
    const info = await transporter.sendMail({
      from: sender,
      to: email,
      subject: "Verify Your Rule Account",
      html: VERIFICATION_EMAIL_TEMPLATE.replace(
        "{verificationCode}",
        verificationToken,
      ),
    });
    console.log("Verification email sent successfully:", info.messageId);
  } catch (error) {
    console.error("Error sending verification email:", error);
    throw new Error(`Error sending verification email: ${error.message}`);
  }
};

export const sendWelcomeEmail = async (email, name) => {
  try {
    const dashboardURL = "https://your-rule-app.com/dashboard"; 

    const info = await transporter.sendMail({
      from: sender,
      to: email,
      cc: ADMIN_EMAIL,
      subject: "Welcome to Rule Fintech",
      html: WELCOME_EMAIL_TEMPLATE.replace("{name}", name).replace(
        "{dashboardURL}",
        dashboardURL,
      ),
    });
    console.log("Welcome email sent (Successful Verification):", info.messageId);
  } catch (error) {
    console.error(`Error sending welcome email`, error);
    throw new Error(`Error sending welcome email: ${error.message}`);
  }
};

export const sendPasswordResetEmail = async (email, resetURL) => {
  try {
    await transporter.sendMail({
      from: sender,
      to: email,
      subject: "Reset your password",
      html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", resetURL),
    });
    console.log("Password reset email sent successfully");
  } catch (error) {
    console.error(`Error sending password reset email`, error);
    throw new Error(`Error sending password reset email: ${error.message}`);
  }
};

export const sendResetSuccessEmail = async (email) => {
  try {
    const info = await transporter.sendMail({
      from: sender,
      to: email,
      subject: "Password Reset successfully",
      html: PASSWORD_RESET_SUCCESS_TEMPLATE,
    });
    console.log(`Password reset success email sent`, info.messageId);
  } catch (error) {
    console.error(`Error sending email`, error);
    throw new Error(`Error sending email: ${error.message}`);
  }
};