import nodemailer from "nodemailer";
import dotenv from "dotenv";
import membershipTemplete from "./emailTemplates/membershipTemplete.js";
import { generateMsIdFromPayment } from "../controllers/studentControllers/memberController.js";
dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.NOTIFY_EMAIL,
    pass: process.env.NOTIFY_EMAIL_PASS
  }
});

export const sendConfirmationEmail = async ({ name, email, amount, orderId, paymentId }) => {

  const msId = generateMsIdFromPayment(paymentId);
  const mailOptions = {
    from: `"CRTD Technologies" <${process.env.NOTIFY_EMAIL}>`,
    to: email,
    subject: "Payment Confirmation – CRTD Technologies",
    html: membershipTemplete(name,msId,"https://test.crtd.in/login")
  };

  await transporter.sendMail(mailOptions);
};

