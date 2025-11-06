import Student from "../../models/studentModels/personalDetails.model.js";
import User from "../../models/LandingPageModels/user.model.js";

// ✅ Controller: Add student profile (protected route)
const createStudentProfileDetails = async (req, res) => {
  try {
    const user = req.user; // ✅ From middleware

    // ❌ Prevent duplicate student profiles
    const existingProfile = await Student.findOne({ userId: user._id });
    if (existingProfile) {
      return res.status(400).json({
        success: false,
        message: "Student profile already exists for this user",
      });
    }

    const {
      dob,
      fathersName,
      whatsapp,
      birthState,
      address,
      city,
      state,
      pinCode,
      currentState,
      currentAddress,
      currentCity,
      currentPincode,
      isSameAddress = true, // ✅ Optional flag to check address match
    } = req.body;

    const permanentAddress = {
      birthState,
      address,
      city,
      state,
      pincode: pinCode,
    };

    let finalCurrentAddress;

    if (isSameAddress) {
      // 📍 Use permanent address as current address
      finalCurrentAddress = {
        currentState: state,
        address,
        city,
        pincode: pinCode,
      };
    } else {
      // 📍 Use separately provided current address
      finalCurrentAddress = {
        currentState,
        address: currentAddress,
        city: currentCity,
        pincode: currentPincode,
      };
    }

    const student = new Student({
      userId: user._id,
      fullName: user.fullName,
      dob,
      fathersName,
      whatsAppNumber: whatsapp,
      permanentAddress,
      currentAddress: finalCurrentAddress,
      isCompleted: true,
    });

    await student.save();

    return res.status(201).json({
      success: true,
      message: "Student profile created successfully",
      studentId: student._id,
    });
  } catch (error) {
    console.error("Error saving student profile:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// ✅ Controller: Update student profile (protected route)
const updateStudentProfileDetails = async (req, res) => {
  try {
    const userId = req.userId;

    // Fetch user and student using authenticated user ID (don't include password to avoid validation issues)
    const user = await User.findById(userId);
    const student = await Student.findOne({ userId: user._id });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student profile not found.",
      });
    }

    // Fields from User model
    const { email, phoneNumber, fullName } = req.body;

    if (email) {
      user.email = email;
    }
    if (phoneNumber) {
      user.phone = phoneNumber;
    }
    if (fullName) {
      user.fullName = fullName;
      student.fullName = fullName; // Keep in sync
    }

    // Fields from Student model
    const {
      dob,
      fathersName,
      whatsAppNumber,
      permanentAddress,
      currentAddress,
      sameAsPermament,
    } = req.body;

    if (dob) student.dob = dob;
    if (fathersName) student.fathersName = fathersName;
    if (whatsAppNumber) student.whatsAppNumber = whatsAppNumber;
    if (typeof sameAsPermament !== 'undefined') student.sameAsPermament = sameAsPermament;

    // Address logic
  if (permanentAddress) {
      student.permanentAddress = {
        ...student.permanentAddress?.toObject() || {},
        ...permanentAddress,
      };
    }

    if (sameAsPermament) {
      // Copy permanent address to current address with proper field mapping
      student.currentAddress = {
        currentState: student.permanentAddress.birthState,
        city: student.permanentAddress.city,
        pincode: student.permanentAddress.pincode,
        address: student.permanentAddress.address,
      };
    } else if (currentAddress) {
      student.currentAddress = {
        ...student.currentAddress?.toObject() || {},
        ...currentAddress,
      };
    }

    // Save updates (only save user if we actually modified user fields)
    if (email || phoneNumber || fullName) {
      await user.save({ validateBeforeSave: false }); // Skip validation to avoid password issues
    }
    await student.save();

    // Return the updated data in the format expected by frontend
    const studentWithUser = {
      ...student.toObject(),
      user: {
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
      }
    };

    return res.status(200).json({
      success: true,
      message: "Student and user profile updated successfully.",
      student: studentWithUser,
      user: {
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({
      success: false,
      message: "Error updating profile",
      error: error.message,
    });
  }
};

// ✅ Controller: Get student profile details (protected route)
const getStudentProfileDetails = async (req, res) => {
  try {
    const userId = req.user._id;

    const user = await User.findById(userId).select("fullName email phone");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const student = await Student.findOne({ userId: userId });

    if (!student) {
      // First time user – no student profile yet
      return res.status(200).json({
        success: true,
        user,
        student: null,
      });
    }

    // Return student with user data nested inside for frontend compatibility
    const studentWithUser = {
      ...student.toObject(),
      user: {
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
      }
    };

    return res.status(200).json({
      success: true,
      student: studentWithUser,
      user, // Also keep separate user object for compatibility
    });
  } catch (error) {
    console.error("Error fetching student profile:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// ✅ Controller: Get student profile by ID (protected route)
const getStudentProfileDetailsById = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.findById(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Student profile fetched successfully",
      student,
    });
  } catch (error) {
    console.error("Error fetching student profile by ID:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export {
  createStudentProfileDetails,
  updateStudentProfileDetails,
  getStudentProfileDetails,
  getStudentProfileDetailsById,
};
