import SubAdmin from "../../models/subAdminModels/subAdmin.model.js";
import Admin from "../../models/superAdminModels/admin.model.js";
import subAdminLoginCredential from "../../Utils/AuthEmails/subAdminCredentialEmail.js";

const addSubAdmin = async (req, res) => {
  try {
    let {
      fullName,
      email,
      mobileNumber,
      whatsAppNumber,
      password,
      role,
      status,
      roleDescription,
      loginStartTime,
      loginEndTime,
      accessStartDate,
      accessEndDate,
      passingYear,
      birthPlaceState,
      collegeStates,
      permissionExcess,
    } = req.body;

    // ✅ Required fields check
    const requiredFields = [
      "fullName",
      "email",
      "mobileNumber",
      "whatsAppNumber",
      "password",
      "role",
      "status",
      "roleDescription",
      "loginStartTime",
      "loginEndTime",
      "accessStartDate",
      "accessEndDate",
      "passingYear",
      "birthPlaceState",
      "collegeStates",
    ];
    for (const field of requiredFields) {
      if (!req.body[field]) {
        return res.status(400).json({
          success: false,
          message: `${field} is required`,
        });
      }
    }

    // ✅ Email & Mobile Validations
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobileRegex = /^[6-9]\d{9}$/;

    if (!emailRegex.test(email)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email format" });
    }
    if (!mobileRegex.test(mobileNumber)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Mobile Number" });
    }
    if (whatsAppNumber && !mobileRegex.test(whatsAppNumber)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid WhatsApp Number" });
    }

    // ✅ Check if email already exists
    const existingSubAdmin = await SubAdmin.findOne({ email });
    if (existingSubAdmin) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered",
      });
    }

    // ✅ Ensure permissionExcess has correct structure
    const formattedPermissions = {};
    if (permissionExcess && typeof permissionExcess === "object") {
      for (const [page, perms] of Object.entries(permissionExcess)) {
        formattedPermissions[page] = {
          view: Boolean(perms?.view),
          edit: Boolean(perms?.edit),
        };
      }
    }

    // ✅ Convert single → array where needed
    const normalizeToArray = (val) =>
      Array.isArray(val) ? val : val ? [val] : [];

    const newSubAdmin = await SubAdmin.create({
      fullName,
      email,
      mobileNumber,
      whatsAppNumber,
      password, // raw, pre-save hook will hash
      role,
      status,
      roleDescription,
      loginStartTime,
      loginEndTime,
      accessStartDate,
      accessEndDate,
      passingYear: normalizeToArray(passingYear),
      birthPlaceState: normalizeToArray(birthPlaceState),
      collegeStates: normalizeToArray(collegeStates),
      permissionExcess: formattedPermissions,
    });

    const subAdmin = await SubAdmin.findById(newSubAdmin._id).select(
      "-password -refreshToken"
    );

    // ✅ Send credentials via email
    const response = await subAdminLoginCredential(
      newSubAdmin,
      email,
      password
    );
    if (!response) {
      return res.status(500).json({
        success: false,
        message: "SubAdmin created but failed to send credentials via email",
      });
    }

    return res.status(201).json({
      success: true,
      message: "SubAdmin registered successfully and credentials sent",
      subAdmin,
    });
  } catch (error) {
    console.error("Error in addSubAdmin:", error);
    return res.status(500).json({
      success: false,
      message: "Error creating SubAdmin",
      error: error.message,
    });
  }
};
const updateSubAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body };

    let subAdmin = await SubAdmin.findById(id);
    if (!subAdmin) {
      return res.status(404).json({
        success: false,
        message: "SubAdmin not found",
      });
    }

    // ✅ Handle permissions update
    if (
      updates.permissionExcess &&
      typeof updates.permissionExcess === "object"
    ) {
      const formattedPermissions = { ...subAdmin.permissionExcess.toObject() };

      for (const [page, perms] of Object.entries(updates.permissionExcess)) {
        formattedPermissions[page] = {
          view: perms?.view ?? formattedPermissions[page]?.view ?? false,
          edit: perms?.edit ?? formattedPermissions[page]?.edit ?? false,
        };
      }
      updates.permissionExcess = formattedPermissions;
    }

    // ✅ Normalize array fields
    const normalizeToArray = (val) =>
      Array.isArray(val) ? val : val ? [val] : [];

    if (updates.passingYear)
      updates.passingYear = normalizeToArray(updates.passingYear);
    if (updates.birthPlaceState)
      updates.birthPlaceState = normalizeToArray(updates.birthPlaceState);
    if (updates.collegeStates)
      updates.collegeStates = normalizeToArray(updates.collegeStates);

    subAdmin = await SubAdmin.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    }).select("-password -refreshToken -otp -otpExpiresAt");

    return res.status(200).json({
      success: true,
      message: "SubAdmin updated successfully",
      subAdmin,
    });
  } catch (error) {
    console.error("Error in updateSubAdmin:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating SubAdmin",
      error: error.message,
    });
  }
};
const getSubAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "SubAdmin ID is required",
      });
    }

    const subAdmin = await SubAdmin.findById(id)
      .select("-password -refreshToken -otp -otpExpiresAt")
      .lean();

    if (!subAdmin) {
      return res.status(404).json({
        success: false,
        message: "SubAdmin not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "SubAdmin details retrieved successfully",
      data: subAdmin,
    });
  } catch (error) {
    console.error("Error in getSubAdmin:", error);
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid SubAdmin ID format",
      });
    }
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// Controller: getAllSubAdmin
const getAllSubAdmin = async (req, res) => {
  try {
    let { page = 1, limit = 10, search = "", filterType = "all" } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    const query = { role: "Sub-Admin" };

    if (search) {
      query.fullName = { $regex: search, $options: "i" };
    }

    const now = new Date();
    switch (filterType) {
      case "active":
        query.status = "Active";
        query.accessEndDate = { $gte: now };
        break;
      case "inactive":
        query.status = "Inactive";
        break;
      case "expired":
        query.accessEndDate = { $lt: now };
        break;
      case "sub":
        query.role = "Sub-Admin";
        break;
      case "super":
        query.role = "SuperAdmin";
        break;
      default:
        break;
    }

    const totalSubAdmins = await SubAdmin.countDocuments(query);
    const subAdmins = await SubAdmin.find(query)
      .skip((page - 1) * limit)
      .limit(limit)
      .select("-password -refreshToken")
      .sort({ createdAt: 1 });

    return res.json({
      success: true,
      subAdmins,
      totalPages: Math.ceil(totalSubAdmins / limit),
      totalSubAdmins,
    });
  } catch (error) {
    console.error("Error in getAllSubAdmin:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch SubAdmins",
      error: error.message,
    });
  }
};
const getSuperAdmin = async (req, res) => {
  try {
    const { id } = req.params; // Get the super-admin ID from URL parameters

    // Validate if the ID is provided
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "SuperAdmin ID is required",
      });
    }

    // Find the super-admin by ID and include all relevant fields for view/details
    const superAdmin = await Admin.findById(id)
      .select("_id fullName email designation accountType createdAt updatedAt")
      .lean();

    // Check if super-admin exists and is actually a Super Admin type
    if (!superAdmin) {
      return res.status(404).json({
        success: false,
        message: "SuperAdmin not found",
      });
    }

    // Additional check to ensure it's a Super Admin (not a Sub-Admin)
    if (superAdmin.accountType !== "Super Admin") {
      return res.status(404).json({
        success: false,
        message: "SuperAdmin not found (account is not a Super Admin type)",
      });
    }

    return res.status(200).json({
      success: true,
      message: "SuperAdmin details retrieved successfully",
      data: {
        id: superAdmin._id,
        fullName: superAdmin.fullName,
        email: superAdmin.email,
        designation: superAdmin.designation,
        accountType: superAdmin.accountType,
        createdAt: superAdmin.createdAt,
        updatedAt: superAdmin.updatedAt,
      },
    });
  } catch (error) {
    console.error("Error in getSuperAdmin:", error);

    // Handle invalid ID format
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid SuperAdmin ID format",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error !!",
      error: error.message,
    });
  }
};
const getAllSuperAdmin = async (req, res) => {
  try {
    // Get page from query (default = 1)
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    //Count total Super Admin documents
    const totalSuperAdmins = await Admin.countDocuments({});

    // etch Super Admins with selected fields
    const superAdmins = await Admin.find({})
      .select("_id fullName email designation accountType createdAt updatedAt")
      .skip(skip)
      .limit(limit)
      .lean();

    // Calculate total pages
    const totalPages = Math.ceil(totalSuperAdmins / limit);

    return res.status(200).json({
      success: true,
      currentPage: page,
      totalPages,
      totalSuperAdmins,
      superAdmins,
    });
  } catch (error) {
    console.error("Error in getAllSuperAdmin:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error !!",
      error: error.message,
    });
  }
};
const activeSubAdminCount = async (req, res) => {
  try {
    //Count active sub-admins (status: Active AND accessEndDate not expired)
    const activeCount = await SubAdmin.countDocuments({
      status: "Active",
      accessEndDate: { $gte: new Date() }, // Not expired
    });

    return res.status(200).json({
      success: true,
      activeSubAdminCount: activeCount,
    });
  } catch (error) {
    console.error("Error in activeSubAdminCount:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error !!",
      error: error.message,
    });
  }
};
const inactiveSubAdminCount = async (req, res) => {
  try {
    // Count inactive sub-admins (status: Inactive)
    const inactiveCount = await SubAdmin.countDocuments({
      status: "Inactive",
    });

    return res.status(200).json({
      success: true,
      inactiveSubAdminCount: inactiveCount,
    });
  } catch (error) {
    console.error("Error in inactiveSubAdminCount:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error !!",
      error: error.message,
    });
  }
};
const expiredSubAdminCount = async (req, res) => {
  try {
    //count expired sub-admins (accessEndDate is in the past)
    const expiredCount = await SubAdmin.countDocuments({
      accessEndDate: { $lt: new Date() },
    });

    return res.status(200).json({
      success: true,
      expiredSubAdminCount: expiredCount,
    });
  } catch (error) {
    console.error("Error in expiredSubAdminCount:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error !!",
      error: error.message,
    });
  }
};
const getTotalAdminCounts = async (req, res) => {
  try {
    //Get total count of all sub-admins
    const totalSubAdmins = await SubAdmin.countDocuments();

    //Get total count of all super-admins
    const totalSuperAdmins = await Admin.countDocuments({});

    //Get total count of all admins (sub-admins + super-admins)
    const totalAdmins = totalSubAdmins + totalSuperAdmins;

    return res.status(200).json({
      success: true,
      totalSubAdmins,
      totalSuperAdmins,
      totalAdmins,
    });
  } catch (error) {
    console.error("Error in getTotalAdminCounts:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error !!",
      error: error.message,
    });
  }
};
const deleteSubAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "SubAdmin ID is required",
      });
    }

    // ✅ Check existence
    const subAdmin = await SubAdmin.findById(id);
    if (!subAdmin) {
      return res.status(404).json({
        success: false,
        message: "SubAdmin not found",
      });
    }

    // ✅ Clear refreshToken before deleting
    subAdmin.refreshToken = null;
    await subAdmin.save({ validateBeforeSave: false });

    // ✅ Hard delete
    await SubAdmin.deleteOne({ _id: id });

    return res.status(200).json({
      success: true,
      message: "SubAdmin deleted successfully !!",
      deleted: {
        id: subAdmin._id,
        fullName: subAdmin.fullName,
        email: subAdmin.email,
      },
    });
  } catch (error) {
    console.error("Error in deleteSubAdmin:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid SubAdmin ID format",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error !!",
      error: error.message,
    });
  }
};

export {
  addSubAdmin,
  updateSubAdmin,
  getSubAdmin,
  getAllSubAdmin,
  getSuperAdmin,
  getAllSuperAdmin,
  activeSubAdminCount,
  inactiveSubAdminCount,
  expiredSubAdminCount,
  getTotalAdminCounts, //it also has count of super-admins, sub-admins with total admins
  deleteSubAdmin,
};
