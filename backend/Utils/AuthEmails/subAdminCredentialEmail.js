import nodemailer from "nodemailer";
import subAdminCredentialsTemplate from "../emailTemplates/subAdminLoginCredentialTemplete.js";

const subAdminLoginCredential = async (subAdmin,email,password) =>{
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
      to: subAdmin.email,
      subject: "Credentials for login SubAdmin",
      html: subAdminCredentialsTemplate(subAdmin,email,password) // 👈 use template here
    };

    await transport.sendMail(mailOptions);

    return {
      success: true,
      message: "Credentials for login are send",
    };
  } catch (error) {
    console.error("Error on sending login Credentails:", error);
    return {
      success: false,
      message: "Failed to sending login Credentails",
    };
  }
}


export default subAdminLoginCredential;