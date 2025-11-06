import Education from "../../models/studentModels/Education.model.js";
import { uploadToAzure } from "../../config/azure.js";


// controller to create educationinfo
const createEducationalInformation = async (req, res) => {
  try {
    const {
      highestQualification,
      collegeName,
      collageState,
      yearOfPassing,
      marksOrCGPA,
      skills,
    } = req.body;

    if (
      !highestQualification ||
      !collegeName ||
      !collageState ||
      !yearOfPassing ||
      !marksOrCGPA ||
      !skills
    ) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required." });
    }

    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "Resume file is required." });
    }

    const userId = req.userId;

    // Process skills
    let processedSkills = [];
    if (typeof skills === "string") {
      processedSkills = skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (Array.isArray(skills)) {
      processedSkills = skills.map((s) => s.trim()).filter(Boolean);
    }

    // ✅ Upload to Azure
    const fileUrl = await uploadToAzure(req.file);

    const educationData = new Education({
      userId,
      highestQualification,
      collegeName,
      collageState,
      yearOfPassing,
      marksOrCGPA,
      skills: processedSkills,
      resume: fileUrl, // 👈 Azure blob URL instead of Cloudinary
      isCompleted: true,
    });

    const savedEducation = await educationData.save();

    return res.status(201).json({
      success: true,
      message: "Educational information created successfully.",
      data: savedEducation,
    });
  } catch (error) {
    console.error("Error creating education info:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
      error: error.message,
    });
  }
};
//controller to update educationinfo
const updateEducationalInformation = async (req, res) => {
  try {
    const userId = req.userId; // ✅ Logged-in user ID from middleware

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. User not found.",
      });
    }

    // ✅ Find education record for this user
    const education = await Education.findOne({ userId });

    if (!education) {
      return res.status(404).json({
        success: false,
        message: "Educational information not found.",
      });
    }

    const {
      highestQualification,
      collegeName,
      collageState,
      yearOfPassing,
      marksOrCGPA,
      skills,
    } = req.body;

    // ✅ Update fields if provided
    if (highestQualification)
      education.highestQualification = highestQualification;
    if (collegeName) education.collegeName = collegeName;
    if (collageState) education.collageState = collageState;
    if (yearOfPassing) education.yearOfPassing = yearOfPassing;
    if (marksOrCGPA) education.marksOrCGPA = marksOrCGPA;

    // ✅ Normalize and update skills
    if (skills) {
      education.skills =
        typeof skills === "string"
          ? skills.split(",").map((skill) => skill.trim())
          : Array.isArray(skills)
          ? skills.map((skill) => skill.trim())
          : [];
    }

    // ✅ Replace resume if new one is uploaded
    if (req.file) {
      // Upload new resume to Azure
      const fileUrl = await uploadToAzure(req.file);

      // (Optional) Delete old resume from Azure if you want cleanup
      // You can implement a deleteFromAzure(oldResumeUrl) util function
      // if (education.resume) {
      //   await deleteFromAzure(education.resume);
      // }

      education.resume = fileUrl;
    }

    const updatedEducation = await education.save();

    return res.status(200).json({
      success: true,
      message: "Educational information updated successfully.",
      data: updatedEducation,
    });
  } catch (error) {
    console.error("Error updating education info:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
//controller to get educationinfo
const getEducationalInformation = async (req, res) => {
  try {
    const userId = req.userId; // ✅ Provided by auth middleware

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. User not found.",
      });
    }

    // ✅ Fetch all education records for the user
    const educationRecords = await Education.find(
      { userId },
      {
        highestQualification: 1,
        collegeName: 1,
        collageState: 1,
        yearOfPassing: 1,
        marksOrCGPA: 1,
        skills: 1,
        resume: 1,
        isCompleted: 1,
        createdAt: 1,
        updatedAt: 1,
      }
    ).sort({ createdAt: -1 }); // ✅ Latest first

    if (!educationRecords || educationRecords.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No educational information found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Educational information fetched successfully.",
      data: educationRecords,
    });
  } catch (error) {
    console.error("Error fetching education info:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export {
  createEducationalInformation,
  updateEducationalInformation,
  getEducationalInformation,
};
