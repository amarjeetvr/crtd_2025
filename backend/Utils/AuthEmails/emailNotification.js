import nodemailer from "nodemailer";
import { emailWhatsAppNotificationTemplete } from "../emailTemplates/emailNotificationTemplete.js";

const sendEmailNotification = async (user, message) => {
  try {


    
    // Configure Nodemailer
    const transport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      requireTLS: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    //Prepare email using template
    const mailOptions = {
      from: `"CRTD Technologies" <${process.env.EMAIL_USER}>`,
      to: user.email,
      subject: "Notification from CRTD Technology",
      html: emailWhatsAppNotificationTemplete(user, message,"https://test.crtd.in/login"),
    };


    await transport.sendMail(mailOptions);

    return {
      success: true,
      message: "Notification send !!",
    };
  } catch (error) {
    console.error("Error on sending Notification :", error);
    return {
      success: false,
      message: "Failed to sending Notification",
    };
  }
};

export default sendEmailNotification;
