import Reference from "../../models/superAdminModels/referenceCode.model.js";
import User from "../../models/LandingPageModels/user.model.js";
import nodemailer from "nodemailer";
import referenceCodeTemplete from "../../Utils/emailTemplates/referenceCodeTemplete.js";


export const createReference = async (req, res) => {
  try {
    const { name, email, phone, refCode } = req.body;

    if (!refCode) {
      return res.status(400).json({
        success: false,
        message: "Reference code is required",
      });
    }

     const existingUser = await User.findOne({ email: email.toLowerCase() });

     if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "User already exists" });
    }

    // Create reference entry in DB
    const reference = new Reference({
      name,
      email,
      phone,
      refCode,
    });

    await reference.save();

    // ✅ Send reference code to email
    const transporter = nodemailer.createTransport({
      service: "gmail", // or use SMTP
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your Reference Code for Signup – CRTD Technologies",
      html: referenceCodeTemplete(name,email,phone,refCode,"https://test.crtd.in/newUserRegistration"),
    };

    console.log(name,email,phone,refCode,"https://test.crtd.in/newUserRegistration");
    

    await transporter.sendMail(mailOptions);

    res.status(201).json({
      success: true,
      message: "Reference code created and sent to email successfully",
      data: reference,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// ✅ Edit reference by ID
export const editReference = async (req, res) => {
  try {
    const { referenceId } = req.params; // refCode
    const { name, email, phone } = req.body;

    // 1. Find the reference first (before update) to capture old email
    const oldReference = await Reference.findOne({ refCode: referenceId });
    if (!oldReference) {
      return res.status(404).json({ success: false, message: "Reference not found" });
    }

    const oldEmail = oldReference.email; // keep old email to find user

    // 2. Update Reference
    const reference = await Reference.findOneAndUpdate(
      { refCode: referenceId },
      { name, email, phone },
      { new: true, runValidators: true }
    );

    
    // 3. Update User using old email
    const user = await User.findOne({ email: oldEmail });
    
    if (user) {
      user.fullName = name || user.fullName;
      user.email = email || user.email;
      user.phone = phone || user.phone;
      await user.save(); // ✅ ensures all validations & middleware (like password hashing) run
    }

    const transporter = nodemailer.createTransport({
      service: "gmail", // or use SMTP
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your Reference Code for Signup – CRTD Technologies",
      html: referenceCodeTemplete(name,email,phone,referenceId,"https://test.crtd.in/newUserRegistration")
    };

    await transporter.sendMail(mailOptions);

    res.json({
      success: true,
      message: "Reference and User details updated successfully",
      data: { reference, user },
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ✅ Delete reference by ID
export const deleteReference = async (req, res) => {
  try {
    const { referenceId } = req.params;

    // find reference by refCode
    const reference = await Reference.findOneAndDelete({ refCode: referenceId });
    if (!reference) {
      return res.status(404).json({ success: false, message: "Reference not found" });
    }

    // delete user using the same email
    const user = await User.findOneAndDelete({ email: reference.email });

    if (!user) {
      return res.status(200).json({
        success: true,
        message: "Reference deleted, but no user found for this reference",
      });
    }

    // ✅ single response
    res.json({
      success: true,
      message: "Reference and user deleted successfully",
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ✅ Get single reference
export const getReference = async (req, res) => {
  try {
    const { referenceId } = req.params;
    
    
    // Find by code instead of _id
    const reference = await Reference.findOne({ refCode: referenceId });

    if (!reference) {
      return res.status(404).json({ success: false, message: "Reference not found" });
    }

    res.json({ success: true, data: reference });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};


// ✅ Get all references
export const getAllReferences = async (req, res) => {
  try {
    const references = await Reference.find();
    res.json({ success: true, data: references });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};


export const getUserCount = async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    res.json({ success: true, totalUsers: userCount });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
