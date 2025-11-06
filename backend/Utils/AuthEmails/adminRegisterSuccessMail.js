import nodemailer from "nodemailer";

export const sendAdminSuccessEmail = async () => {
  try {
    // 1️⃣ Configure Nodemailer transport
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

    // 2️⃣ Prepare email template
    const mailOptions = {
      from: `"CRTD Technologies" <${process.env.EMAIL_USER}>`,
      to:"crtdotp@gmail.com" , // 📌 fixed company email "crtdotp@gmail.com" 
      subject: "Admin Account Successfully Created",
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:20px;border:1px solid #e0e0e0;border-radius:8px;">
          <h2 style="color:#4CAF50;text-align:center;">🎉 Admin Account Created</h2>
          <p style="font-size:16px;color:#333;">
            Hello Team,<br><br>
            This is to inform you that a new <strong>Admin account</strong> has been successfully created for <strong>CRTD Technologies</strong>.
          </p>
          <p style="font-size:15px;color:#555;">
            Please ensure credentials are secured and do not share them with unauthorized personnel.
          </p>
          <p style="text-align:center;margin-top:20px;">
            ✅ <strong>Account setup completed successfully</strong>
          </p>
        </div>
      `,
    };

    // 3️⃣ Send email
    await transport.sendMail(mailOptions);

    return {
      success: true,
      message: "Admin success email sent to company",
    };
  } catch (error) {
    console.error("Error sending Admin success email:", error);
    return {
      success: false,
      message: "Failed to send Admin success email.",
      error: error.message,
    };
  }
};
