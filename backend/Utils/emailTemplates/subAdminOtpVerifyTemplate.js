const subAdminOtpTemplate = (subAdmin, otp) => {
  return `
    <div style="font-family: 'Inter', Arial, sans-serif; background-color: #f8fafc; padding: 20px;">
    <div style="max-width: 650px; margin: 0 auto; background-color: #ffffff; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); overflow: hidden; border: 1px solid #e2e8f0;">
      
      <!-- Header -->
      <div style="display: flex; align-items: center;">
        <img src="https://test.crtd.in/crtdLogo.png" alt="CRTD Technologies Logo" style="width: 36px; height: 36px; padding-top:20px; padding-left:20px;" />
        <div style="background-color: #ffffff; color: #000000; padding: 18px 25px; align-items: center; justify-content: space-between;">
          <div style="font-size: 18px; font-weight: 600;">CRTD Technologies</div>
          <div style="font-size: 12px; color: #2563eb;">security@crtd.in</div>
        </div>
      </div>

      <!-- Subject -->
      <div style="background-color: #f1f5f9; padding: 12px 25px; border-bottom: 1px solid #e2e8f0;">
        <p style="margin: 0; color: #0f172a; font-size: 15px;">
           <strong>OTP Verification for Sub-Admin Login – CRTD Technologies</strong>
        </p>
      </div>

      <!-- Body -->
      <div style="padding: 25px;">
        <h2 style="margin: 0 0 8px; color: #0f172a;">Dear ${subAdmin?.fullName || "Sub-Admin"},</h2>
        <p style="color: #334155; font-size: 14px; margin: 0 0 15px;">
          You are attempting to log in as a <strong>Sub-Admin</strong> on the <strong>CRTD Technologies</strong> portal.
        </p>
        <p style="color: #334155; font-size: 14px; margin-bottom: 20px;">
          Please use the OTP below to complete your login verification:
        </p>

        <!-- OTP Box -->
        <div style="background-color: #e0f2fe; border: 1.5px solid #2563eb; border-radius: 8px; padding: 20px; text-align: center;">
          <p style="margin: 0; font-size: 14px; color: #0f172a;">Your OTP:</p>
          <h1 style="color: #1d4ed8; font-size: 32px; margin: 10px 0; letter-spacing: 3px;">[${otp}]</h1>
        </div>

        <!-- OTP Validity -->
        <div style="background-color: #fff8e1; border: 1px solid #facc15; border-radius: 6px; padding: 12px; margin-top: 20px;">
          <p style="font-size: 13px; color: #78350f; margin: 0;">
            ⏱️ This OTP is valid for the next <strong>10 minutes only</strong>. Do not share it with anyone for security reasons.
          </p>
        </div>

        <!-- Alert Box -->
        <div style="background-color: #fee2e2; border: 1px solid #ef4444; border-radius: 6px; padding: 12px; margin-top: 15px;">
          <p style="font-size: 13px; color: #7f1d1d; margin: 0;">
            ⚠️ If you did not attempt this login, please contact the system administrator immediately.
          </p>
        </div>

        <!-- Footer Note -->
        <p style="color: #475569; font-size: 13px; margin-top: 25px;">Best regards,</p>
        <p style="color: #0f172a; font-size: 14px; margin: 0;">CRTD Technologies Security Team</p>
      </div>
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

export default subAdminOtpTemplate;
