export const emailWhatsAppNotificationTemplete = (user, message, updateLink) => {
  let content = "";

  // Membership Pending - Special Format
  if (message === "Membership Pending") {
  content = `
    <div style="padding: 25px;">
      <h2>Activate Your Membership to Access Fresher Hiring Opportunities</h2>
      <h3 style="margin: 0 0 10px; color: #0f172a; font-size: 18px;">Dear ${user?.fullName || "Student"},</h3>

      <p style="color: #334155; font-size: 14px; margin: 0 0 15px;">
        We noticed that your <strong>CRTD Technologies</strong> membership is still pending. 
        To become eligible for our <strong>Fresher Bulk Hiring Solutions</strong> on our portal, 
        kindly enroll and activate your account.
      </p>

      <p style="color: #334155; font-size: 14px; margin: 0 20px 20px 0;">
        By activating your membership, you'll gain access to:
      </p>

      <ul style="color: #334155; font-size: 14px; margin: 0 0 20px 20px; line-height: 1.6;">
        <li>Exclusive fresher hiring drives</li>
        <li>Early notifications for bulk recruitment opportunities</li>
        <li>Personalized job recommendations</li>
      </ul>

      <p style="color: #334155; font-size: 14px; margin-bottom: 20px;">
        Don’t miss out! Activate your membership now and take the next step toward exciting career opportunities.
      </p>

      <div style="text-align: center;">
        <a>Click here to enroll and activate</a>
      </div>

      <!-- Action Button -->
      <div style="text-align: center; margin: 15px 0;">
        <a href="${updateLink}" target="_blank"
          style="background-color: #2563eb; color: #ffffff; text-decoration: none;
          padding: 10px 24px; border-radius: 8px; font-weight: 600; display: inline-block;
          box-shadow: 0 1px 4px rgba(37, 99, 235, 0.3);">
           💼&nbsp;&nbsp;Activate Membership
        </a>
      </div>

      <p style="color: #334155; font-size: 13px; margin-top: 20px;">
        Thank you for your prompt action.
      </p>

      <!-- Closing -->
      <div style="margin-top: 25px;">
        <p style="color: #0f172a; font-size: 14px; margin: 0;">Best regards,</p>
        <p style="color: #475569; font-size: 13px; margin: 0;">Team CRTD Technologies</p>
      </div>
    </div>
  `;
}
  
  // Default: Profile or Education Info
  else {
    let description = `
      We noticed that you have successfully created your account with <strong>CRTD Technologies</strong>,
      but some of your personal information is still pending. To proceed to the next step, kindly update your details at the earliest.
    `;
    let followUp = `
      Completing your profile ensures a smooth experience and allows us to provide you with all the necessary resources.
    `;
    let buttonText = "👨‍💼 Update Profile";
    let buttonColor = "#2563eb";

    if (message === "Update Your Education Information") {
      description = `
        We noticed that your education information is still pending in your <strong>CRTD Technologies</strong> account.
        Kindly update your details to proceed to the next step.
      `;
      followUp = `
        Completing your education profile ensures that we can provide you with the right opportunities and resources.
      `;
      buttonText = "🎓 Update Education Info";
    }

    content = `
      <div style="padding: 25px;">
        <h2 style="margin: 0 0 8px; color: #0f172a;">Dear ${user?.fullName},</h2>
        <p style="color: #334155; font-size: 14px; margin: 0 0 15px;">${description}</p>
        <p style="color: #334155; font-size: 14px; margin: 0 0 15px;">${followUp}</p>

        <!-- Action Button -->
        <div style="text-align: center; margin: 25px 0;">
          <p style="font-size: 14px; color: #475569; margin-bottom: 10px;">Click here to proceed:</p>
          <a href="${updateLink}" target="_blank" 
            style="background-color: ${buttonColor}; color: #ffffff; text-decoration: none; 
            padding: 10px 24px; border-radius: 6px; font-weight: 600; display: inline-block;">
            ${buttonText}
          </a>
        </div>

        <!-- Appreciation Note -->
        <div style="margin-top: 25px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px;">
          <p style="font-size: 13px; color: #334155; margin: 0;">
            Thank you for your prompt attention. We look forward to your quick action.
          </p>
        </div>

        <!-- Closing -->
        <div style="margin-top: 25px;">
          <p style="color: #0f172a; font-size: 14px; margin: 0;">Best regards,</p>
          <p style="color: #475569; font-size: 13px; margin: 0;">Team CRTD Technologies</p>
        </div>
      </div>
    `;
  }

  return `
    <div style="font-family: 'Inter', Arial, sans-serif; background-color: #f8fafc; padding: 20px;">
      <div style="max-width: 650px; margin: 0 auto; background-color: #ffffff; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); overflow: hidden; border: 1px solid #e2e8f0;">
        
        <!-- Header -->
        <div style="display: flex; align-items: center;">
          <img src="https://test.crtd.in/crtdLogo.png" alt="CRTD Technologies Logo" style="width: 36px; height: 36px; padding-top:20px; padding-left:20px;" />
          <div style="background-color: #ffffff; color: #000000; padding: 18px 25px;">
            <div style="font-size: 18px; font-weight: 600;">CRTD Technologies</div>
            <div style="font-size: 12px; color: #0000FF;">noreply@crtd.in</div>
          </div>
        </div>

        <!-- Subject -->
        <div style="background-color: #f1f5f9; padding: 12px 25px; border-bottom: 1px solid #e2e8f0;">
          <p style="margin: 0; color: #0f172a; font-size: 14px;">
            🧩 <strong>${message}</strong>
          </p>
        </div>

        <!-- Dynamic Body -->
        ${content}
      </div>

      <!-- Footer -->
      <div style="text-align: center; padding: 12px;">
        <img src="https://test.crtd.in/crtdLogo.png" alt="CRTD Technologies Logo" style="width: 36px; height: 36px;" />
        <p style="color: #334155; font-size: 13px; margin: 0;"><strong>CRTD Technologies</strong></p>
        <p style="color: #64748b; font-size: 12px; margin: 3px 0;">Innovating Tomorrow’s Solutions</p>
        <p style="color: #94a3b8; font-size: 11px; margin: 3px 0;">© 2025 CRTD Technologies. All rights reserved.</p>
      </div>
    </div>
  `;
};

export default emailWhatsAppNotificationTemplete;
