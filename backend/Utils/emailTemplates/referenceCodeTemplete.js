export const referenceCodeTemplete = ( name, email, phone, referenceCode, link ) => {
    
  return `
 <div style="font-family: 'Inter', Arial, sans-serif; background-color: #f8fafc; padding: 20px;">
    <div style="max-width: 650px; margin: 0 auto; background-color: #ffffff; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); overflow: hidden; border: 1px solid #e2e8f0;">
      
      <!-- Header -->
      <div style= "display: flex; align-items: center ">
        <img src="https://test.crtd.in/crtdLogo.png" alt="CRTD Technologies Logo" style="width: 36px; height: 36px; padding-top:20px; padding-left:20px;"  />
      <div style="background-color: #ffffff; color: #000000; padding: 18px 25px;  align-items: center; justify-content: space-between;">
        <div style="font-size: 18px; font-weight: 600;">CRTD Technologies</div>
        <div style="font-size: 12px; color: #0000FF;">noreply@crtd.in</div>
      </div>
    </div>
      <!-- Subject Line -->
      <div style="background-color: #f1f5f9; padding: 12px 25px; border-bottom: 1px solid #e2e8f0;">
        <p style="margin: 0; color: #0f172a; font-size: 14px;">
          ✉️ <strong> Your Reference Code for CRTD Technologies Account Creation </strong>
        </p>
      </div>

      <!-- Body -->
      <div style="padding: 25px;">
        <h2 style="margin: 0 0 8px; color: #0f172a;">Dear ${name},</h2>
        <p style="color: #334155; font-size: 14px; margin: 0 0 15px;">
          Greetings from <strong>CRTD Technologies!</strong><br/><br/>
         <span style="
            background-color: #e0f4ff; 
            padding: 10px; 
            padding-right: 20px; 
            border-radius: 10px; 
            display: flex; 
            align-items: center; 
            gap: 5px; 
            border: 1.5px solid #5997FF;
          ">
            <img width="24" height="24" src="https://img.icons8.com/material-outlined/24/ok--v1.png" alt="ok--v1"/> 
            &nbsp;Your details have been<strong>&nbsp;verified&nbsp;</strong>and you are now eligible to create your account.

          </span>

        </p>

        <!-- Account Details -->
        <div style="border: 1px solid #cbd5e1; border-radius: 10px;  padding: 20px; background-color: #e0f4ff; border: 1.5px solid #5997FF; ">
          <h3 style="color: black; font-size: 16px; margin-bottom: 15px; display: flex; align-items: center; gap: 6px;">
           
            <img 
                width="24" 
                height="24" 
                src="https://img.icons8.com/material-outlined/24/security-checked.png" 
                alt="security-checked" 
                style="vertical-align: middle;"
            />
            <strong>Account Details</strong>
            

          </h3>

          <p style="margin: 5px 0; font-size: 14px; background-color: #ffff; border-radius: 10px;  padding: 10px; border: 1.5px solid #5997FF;">👤 <strong>Name:</strong> ${name}</p>
          <p style="margin: 5px 0; font-size: 14px; background-color: #ffff; border-radius: 10px;  padding: 10px; border: 1.5px solid #5997FF;">📧 <strong>Email:</strong> ${email}</p>
          <p style="margin: 5px 0; font-size: 14px; background-color: #ffff; border-radius: 10px;  padding: 10px; border: 1.5px solid #5997FF;">📞 <strong>Phone:</strong> ${phone}</p>

          <div style="margin-top: 15px; background-color: #1d4ed8; color: #ffffff; border-radius: 8px; padding: 14px; text-align: center;">
            <p style="margin: 0; font-size: 13px;">🔑 <strong>Reference Code</strong></p>
            <p style="margin: 5px 0 0; font-size: 22px; font-weight: bold; letter-spacing: 1px;">${referenceCode}</p>
          </div>
        </div>

        <!-- Signup Button -->
        <div style="text-align: center; margin-top: 25px;">
          <p style="font-size: 14px; color: #475569; margin-bottom: 10px;">👉 Ready to get started?</p>
          <a href="${link}" target="_blank" style="background-color: #2563eb; color: #ffffff; text-decoration: none; padding: 10px 24px; border-radius: 6px; font-weight: 600; display: inline-block;">
            Signup Here
            
          </a>
        </div>

        <!-- Help Section -->
        <div style="margin-top: 25px; background-color: #e0f4ff; border: 1.5px solid #5997FF;; border-radius: 8px; padding: 15px;">
          <p style="font-size: 13px; color: #334155; margin: 0 0 6px;"><strong>Need Help?</strong></p>
          <p style="margin: 0; font-size: 13px; color: #334155;">If you face any issues, contact us:</p>
             <a href="mailto:support@crtd.in" style="color: #1d4ed8; font-size: 13px; text-decoration: none;">✉️ support@crtd.in</a>
        </div>

       
          <div style="margin-top: 25px; border: 1px solid #e2e8f0; background-color: #f8fafc; border-radius: 8px; padding: 15px; background-color: #e0f4ff; border: 1.5px solid #5997FF;">
          
          <a  style="color:  #334155; font-size: 13px; text-decoration: none; padding-left:20px ">We look forward to having you on board and wish you success with CRTD Technologies.</a>
        </div>

        <!-- Closing -->
        <div style="text-align: center; margin-top: 25px;">
          <p style="color: #0f172a; font-size: 14px; margin: 0;">Best regards,</p>
          <p style="color: #475569; font-size: 13px; margin: 0;">Team CRTD Technologies</p>
        </div>
      </div>

      <!-- Footer -->
     
    </div>

     <div style=" text-align: center; padding: 12px;">
      <img src="https://test.crtd.in/crtdLogo.png" alt="CRTD Technologies Logo" style="width: 36px; height: 36px; " />
        <p style="color: #334155; font-size: 13px; margin: 0;"><strong>CRTD Technologies</strong></p>
        <p style="color: #64748b; font-size: 12px; margin: 3px 0;">Innovating Tomorrow’s Solutions</p>
        <p style="color: #94a3b8; font-size: 11px; margin: 3px 0;">© 2025 CRTD Technologies. All rights reserved.</p>
      </div>
  </div>
  `;
};

export default referenceCodeTemplete;
