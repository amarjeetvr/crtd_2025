
import ContactInquiry from "../../models/superAdminModels/inquiry.js";
import businessEmailOtp from "../../Utils/emailTemplates/businessEmailOtp.js";
import emitter from '../../Utils/notificationsEmitter.js';
import crypto from "crypto";
import nodemailer from "nodemailer";

// Store OTPs temporarily (in production, use Redis or database)
const otpStore = new Map();

// Configure email transporter
const transporter = nodemailer.createTransport({
  service: 'Gmail', // Or your email service
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Generate OTP
const generateOTP = () => {
  return crypto.randomInt(10000, 99999).toString();
};

// Send OTP email
const sendOTPEmail = async (email, otp ,fullName) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Verify Your Business Email - CRTD',
    html: businessEmailOtp(fullName,otp)
  };

  await transporter.sendMail(mailOptions);
};

// Send OTP
export const sendOTP = async (req, res) => {
  try {
    const { email , fullName } = req.body;

    // Generate OTP
    const otp = generateOTP();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    // Store OTP
    otpStore.set(email, { otp, expiresAt });

    // Send email
    await sendOTPEmail(email, otp ,fullName);

    res.status(200).json({
      success: true,
      message: "OTP sent successfully",
    });
  } catch (error) {
    console.error("Error sending OTP:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send OTP",
    });
  }
};

// Verify OTP
export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Check if OTP exists and is not expired
    const otpData = otpStore.get(email);
    if (!otpData) {
      return res.status(400).json({
        success: false,
        message: "No OTP found for this email",
      });
    }

    if (Date.now() > otpData.expiresAt) {
      otpStore.delete(email);
      return res.status(400).json({
        success: false,
        message: "OTP has expired",
      });
    }

    // Verify OTP
    if (otpData.otp !== otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    // OTP is valid, remove it from store
    otpStore.delete(email);

    res.status(200).json({
      success: true,
      message: "OTP verified successfully",
    });
  } catch (error) {
    console.error("Error verifying OTP:", error);
    res.status(500).json({
      success: false,
      message: "Failed to verify OTP",
    });
  }
};

// Resend OTP
export const resendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    // Generate new OTP
    const otp = generateOTP();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    // Store new OTP
    otpStore.set(email, { otp, expiresAt });

    // Send email
    await sendOTPEmail(email, otp);

    res.status(200).json({
      success: true,
      message: "New OTP sent successfully",
    });
  } catch (error) {
    console.error("Error resending OTP:", error);
    res.status(500).json({
      success: false,
      message: "Failed to resend OTP",
    });
  }
};


// POST Controller: Save new inquiry
export const sendinquiry = async (req, res) => {
  try {
    const { fullName, email, company, services, address, developers, message } = req.body;

    // Create a new document using the schema
    const newInquiry = new ContactInquiry({
      fullName,
      email,
      company,
      services,
      address,
      developers,
      message,
    });

    // Save to MongoDB
    const savedInquiry = await newInquiry.save();

    // Emit SSE notification for real-time UI
    try {
      emitter.emit('notification', {
        type: 'inquiry',
        title: 'New Contact Inquiry',
        summary: `${savedInquiry.fullName} submitted an inquiry`,
        time: savedInquiry.createdAt || new Date(),
        link: '/admin/contact',
        count: 1,
      });
    } catch (e) { /* ignore emitter errors */ }

    res.status(201).json({
      message: "Form submitted successfully",
      data: savedInquiry,
    });
  } catch (error) {
    console.error("Error saving inquiry:", error);
    res.status(500).json({
      message: "Error submitting form",
      error: error.message,
    });
  }
};

// GET Controller: Get all inquiries
export const getall = async (req, res) => {
  try {
    
    const inquiries = await ContactInquiry.find().sort({ createdAt: -1 });


    res.status(200).json({
      message: "GET request success",
      data: inquiries,
    });
  } catch (error) {
    console.error("Error fetching inquiries:", error);
    res.status(500).json({
      message: "Error fetching data",
      error: error.message,
    });
  }
};


export const resolve= async(req,res)=>{
  try{
    const {id}=req.body;
    const updatedInquiry=await ContactInquiry.findByIdAndUpdate(id, {resolved:true,resolvedDate:new Date()}, { new: true });
    
      res.status(200).json({ message: "Inquiry resolved successfully", data: updatedInquiry });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }

}

// Update inquiry status (resolved or pending)
export const updateStatus = async (req, res) => {
  try {
    const { id, resolved } = req.body;
    
    if (!id || typeof resolved !== 'boolean') {
      return res.status(400).json({ message: "Missing or invalid parameters" });
    }

    const updateData = { resolved };
    if (resolved) {
      updateData.resolvedDate = new Date();
    } else {
      updateData.resolvedDate = null;
    }

    const updatedInquiry = await ContactInquiry.findByIdAndUpdate(id, updateData, { new: true });
    
    if (!updatedInquiry) {
      return res.status(404).json({ message: "Inquiry not found" });
    }

    res.status(200).json({ 
      message: `Inquiry ${resolved ? 'resolved' : 'marked as pending'} successfully`, 
      data: updatedInquiry 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Delete inquiry
export const deleteInquiry = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({ message: "Inquiry ID is required" });
    }

    const deletedInquiry = await ContactInquiry.findByIdAndDelete(id);
    
    if (!deletedInquiry) {
      return res.status(404).json({ message: "Inquiry not found" });
    }

    res.status(200).json({ 
      message: "Inquiry deleted successfully", 
      data: deletedInquiry 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// export const updateinquiry = async (req, res) => {
//   try {
//     const { id, fullName, email, company, services, developers, address, message } = req.body;

//     if (!id || !fullName || !email || !company || !services || !developers || !address || !message) {
//       return res.status(400).json({ success: false, message: "Missing credentials" });
//     }

//     const updatedInquiry = await ContactInquiry.findByIdAndUpdate(
//       id,
//       { fullName, email, company, services, developers, address, message },
//       { new: true }
//     );

//     if (!updatedInquiry) {
//       return res.status(404).json({ success: false, message: "Inquiry not found" });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Updated successfully",
//       data: updatedInquiry,
//     });

//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Error while updating",
//       error: error.message,
//     });
//   }
// };


