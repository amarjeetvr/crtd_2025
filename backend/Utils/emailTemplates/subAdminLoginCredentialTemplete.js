const subAdminCredentialsTemplate = (subAdmin, email, password) => {
  return `
     <div style="font-family: 'Inter', Arial, sans-serif; background-color: #f8fafc; padding: 20px;">
    <div style="max-width: 650px; margin: 0 auto; background-color: #ffffff; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); overflow: hidden; border: 1px solid #e2e8f0;">

      <!-- Header -->
      <div style="display: flex; align-items: center;">
        <img src="https://test.crtd.in/crtdLogo.png" alt="CRTD Technologies Logo" style="width: 36px; height: 36px; padding-top:20px; padding-left:20px;" />
        <div style="background-color: #ffffff; color: #000000; padding: 18px 25px; align-items: center;">
          <div style="font-size: 18px; font-weight: 600;">CRTD Technologies</div>
          <div style="font-size: 12px; color: #0000FF;">noreply@crtd.in</div>
        </div>
      </div>

      <!-- Subject -->
      <div style="background-color: #f1f5f9; padding: 12px 25px; border-bottom: 1px solid #e2e8f0;">
        <p style="margin: 0; color: #0f172a; font-size: 15px;">
           <strong>Sub-Admin Access – CRTD Technologies</strong>
        </p>
      </div>

      <!-- Body -->
      <div style="padding: 25px;">
        <h2 style="margin: 0 0 8px; color: #0f172a;">Dear ${subAdmin.fullName},</h2>
        <p style="color: #334155; font-size: 14px; margin: 0 0 15px;">
          You've been granted <strong>Sub-Admin access</strong> to <strong>CRTD Technologies</strong>.
        </p>

        <!-- Login Details -->
        <div style="background-color: #eaf3ff; border: 1.5px solid #5997FF; border-radius: 8px; padding: 15px; margin-top: 15px;">
          <p style="font-size: 14px; color: #0f172a; margin: 0 0 10px; font-weight: 600;">Login Details:</p>
          <div style="margin-left: 10px;">
            <p style="margin: 0; font-size: 14px; color: #1e293b;">📧 <strong>Email:</strong> ${email}</p>
            <p style="margin: 6px 0 0; font-size: 14px; color: #1e293b;">🔑 <strong>Password:</strong> ${password}</p>
          </div>
        </div>

        <!-- Login Button -->
        <div style="text-align: center; margin: 25px 0;">
          <p style="font-size: 14px; color: #475569; margin-bottom: 10px;">Click below to login to your Sub-Admin portal:</p>
          <a href="https://test.crtd.in/admin/subadminsignin" target="_blank" style="background-color: #2563eb; color: #ffffff; text-decoration: none; padding: 10px 24px; border-radius: 6px; font-weight: 600; display: inline-block;">
            🛡️&nbsp;&nbsp;Login to Sub-Admin Portal
          </a>
        </div>

        <!-- Notes -->
        <div style="background-color: #fff8e1; border: 1px solid #facc15; border-radius: 6px; padding: 10px; margin-bottom: 10px;">
          <p style="font-size: 13px; color: #78350f; margin: 0;">
            Please keep your credentials secure and change your password after first login.
          </p>
        </div>
        <div style="background-color: #fee2e2; border: 1px solid #ef4444; border-radius: 6px; padding: 10px;">
          <p style="font-size: 13px; color: #7f1d1d; margin: 0;">
            Note: Do not share your login credentials or portal access with anyone. This information is strictly confidential.
          </p>
        </div>

        <!-- Footer Note -->
        <p style="color: #475569; font-size: 13px; margin-top: 25px;">
          If you didn't request this access, please contact the system admin immediately.
        </p>

        <p style="color: #0f172a; font-size: 14px; margin: 0;">Best regards,</p>
        <p style="color: #475569; font-size: 13px; margin: 0;">CRTD Technologies Team</p>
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

export default subAdminCredentialsTemplate;
