export const membershipTemplete = ( name, membershipID, link ) => {
    
  return `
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
          🎉 <strong>Your CRTD Membership Has Been Activated Successfully!</strong>
        </p>
      </div>

      <!-- Body -->
      <div style="padding: 25px;">
        <h2 style="margin: 0 0 8px; color: #0f172a;">Dear ${name},</h2>
        <p style="color: #334155; font-size: 14px; margin: 0 0 15px;">
          Thank you for choosing <strong>CRTD Technologies!</strong><br/><br/>
          We’re excited to inform you that your membership plan has been successfully activated. Your account is now active, and you can start exploring all features and benefits available on the CRTD portal.
        </p>

        <!-- Membership Details -->
        <div style="border: 1px solid #cbd5e1; border-radius: 10px; padding: 20px;  background-color: #e0f4ff; border: 1.5px solid #5997FF;">
          <h3 style="color: #0f172a; font-size: 15px; font-weight: 600; margin-bottom: 15px; display: flex; align-items: center; gap: 6px;">
            <img width="20" height="20" src="https://img.icons8.com/ios-filled/50/membership-card.png" alt="membership"/>
            Membership Details:
          </h3>

          <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; margin-bottom: 8px;">
            <p style="margin: 0; font-size: 14px;"><strong>Membership ID:</strong>${membershipID}</p>
          </div>

          <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; margin-bottom: 8px;">
            <p style="margin: 0; font-size: 14px;"><strong>Validity:</strong> 1 Year (from the date of activation)</p>
          </div>

          <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px;">
            <p style="margin: 0; font-size: 14px;"><strong>Status:</strong><span style="color: #15803d; font-weight: 600;" > ✅ Active</span></p>
          </div>
        </div>

        <p style="text-align: center; margin-top: 25px;">You can now log in to your account and continue your journey with CRTD Technologies.</p>

        <!-- Login Button -->
        <div style="text-align: center; margin-top: 25px;">
          <p style="font-size: 14px; color: #475569; margin-bottom: 10px;">👉 Access your account:</p>
          <a href="${link}" target="_blank" style="background-color: #2563eb; color: #ffffff; text-decoration: none; padding: 10px 24px; border-radius: 6px; font-weight: 600; display: inline-block;">
            Login to Portal
          </a>
        </div>

        <!-- Appreciation Note -->
        <div style="margin-top: 25px;  background-color: #e0f4ff; border: 1.5px solid #5997FF; border-radius: 8px; padding: 15px;">
          <p style="font-size: 13px; color: #334155; margin: 0;">
            We truly appreciate your trust in CRTD Technologies and look forward to supporting your growth and success throughout your membership period.
          </p>
        </div>

        <!-- Help Section -->
        <div style="margin-top: 20px;  background-color: #e0f4ff;  border: 1.5px solid #5997FF; border-radius: 8px; padding: 15px;">
          <p style="font-size: 13px; color: #334155; margin: 0 0 6px;"><strong>Need Help?</strong></p>
          <p style="margin: 0; font-size: 13px; color: #334155;">If you have any questions or need assistance, feel free to reach out to us at:</p>
          <a href="mailto:support@crtd.in" style="color: #1d4ed8; font-size: 13px; text-decoration: none;">✉️ support@crtdtechnologies.com</a>
        </div>

        <!-- Closing -->
        <div style="margin-top: 25px;">
          <p style="color: #0f172a; font-size: 14px; margin: 0;">Warm regards,</p>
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
};

export default membershipTemplete;
