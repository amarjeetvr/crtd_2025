export const resetPasswordEmailHTML = (displayName, resetLink) => `
  <div style="font-family: 'Inter', Arial, sans-serif; background-color: #f8fafc; padding: 20px;">
    <div style="max-width: 650px; margin: 0 auto; background-color: #ffffff; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); overflow: hidden; border: 1px solid #e2e8f0;">
      
      <!-- Header -->
      <div style="display: flex; align-items: center;">
        <img src="https://test.crtd.in/crtdLogo.png" alt="CRTD Technologies Logo" style="width: 36px; height: 36px; padding-top:20px; padding-left:20px;" />
        <div style="background-color: #ffffff; color: #000000; padding: 18px 25px; align-items: center; justify-content: space-between;">
          <div style="font-size: 18px; font-weight: 600;">CRTD Technologies</div>
          <div style="font-size: 12px; color: #0000FF;">noreply@crtd.in</div>
        </div>
      </div>

      <!-- Subject Line -->
      <div style="background-color: #f1f5f9; padding: 12px 25px; border-bottom: 1px solid #e2e8f0;">
        <p style="margin: 0; color: #0f172a; font-size: 14px;">
          🔒 <strong>Reset Your CRTD Technologies Password</strong>
        </p>
      </div>

      <!-- Body -->
      <div style="padding: 25px;">
        <h2 style="margin: 0 0 8px; color: #0f172a;">Dear ${displayName},</h2>
        <p style="color: #334155; font-size: 14px; margin: 0 0 15px;">
          We received a request to reset your password for your <strong>CRTD Technologies</strong> account.
        </p>

        <!-- Reset Password Button -->
        <div style="text-align: center; margin: 25px 0;">
          <p style="font-size: 14px; color: #475569; margin-bottom: 10px;">👉 Click below to reset your password:</p>
          <a href="${resetLink}" target="_blank" style="background-color: #2563eb; color: #ffffff; text-decoration: none; padding: 10px 24px; border-radius: 6px; font-weight: 600; display: inline-block;">
            Reset Password
          </a>
        </div>

        <!-- Security Note -->
        <div style="margin-top: 25px;  background-color: #e0f4ff; border: 1.5px solid #5997FF; border-radius: 8px; padding: 15px;">
          <p style="font-size: 13px; color: #334155; margin: 0;">
            If you didn’t request this change, please ignore this email — your account will remain secure.  
            This link will expire in <strong>10 minutes</strong> for your security.
          </p>
        </div>

        <!-- Closing -->
        <div style="margin-top: 25px;">
          <p style="color: #0f172a; font-size: 14px; margin: 0;">Best regards,</p>
          <p style="color: #475569; font-size: 13px; margin: 0;">Team CRTD Technologies</p>
        </div>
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

export const resetPasswordEmailText = (displayName, resetLink) => `
Hello ${displayName},

We received a request to reset your password. Use the link below to do so:

${resetLink}

This link will expire in 1 hour. If you didn’t request this, you can safely ignore this email.

Thanks,
The CRTD Technology Team
`;
