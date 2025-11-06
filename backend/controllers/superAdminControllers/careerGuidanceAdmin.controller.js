import AdminCareerGuidance from "../../models/superAdminModels/careerGuidenceAdmin.model.js";

//Create Controllers

const addSubject = async (req, res) => {
  try {
    let { subjects } = req.body;
    console.log("Received subjects:", subjects);

    // Wrap single subject into array if needed
    if (subjects && !Array.isArray(subjects)) {
      subjects = [subjects];
    }

    if (!subjects || subjects.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one subject with benefits is required",
      });
    }

    // Validate all subjects before saving
    const validSubjects = subjects
      .map((subj) => {
        const title = subj.title || subj.name;
        const benefits = subj.benefits;
        if (!title || !benefits || !Array.isArray(benefits) || benefits.length === 0) {
          return null;
        }
        return { title, benefits };
      })
      .filter(Boolean);

    if (validSubjects.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid subjects found",
      });
    }

    // Find existing admin document
    let adminData = await AdminCareerGuidance.findOne();

    if (!adminData) {
      adminData = new AdminCareerGuidance();
    }

    // 🔥 Replace the whole array instead of merging
    adminData.subject = validSubjects;

    await adminData.save();

    return res.status(201).json({
      success: true,
      message: "Subjects replaced successfully",
      data: { parentId: adminData._id, subject: adminData.subject },
    });
  } catch (error) {
    console.error("Error in adding subjects:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error in adding subjects",
      error: error.message,
    });
  }
};


const addTimeSlot = async (req, res) => {
  try {
    let { slots } = req.body;

    // Wrap single slot into array if needed
    if (slots && !Array.isArray(slots)) {
      slots = [slots];
    }

    if (!slots || slots.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one time slot is required",
      });
    }

    // Validate slots
    const validSlots = slots
      .map((slot) => {
        const shift = slot.label || slot.shift;
        const time = slot.time;
        if (!shift || !time) return null;
        return { shift, time };
      })
      .filter(Boolean);

    if (validSlots.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid time slots found",
      });
    }

    // Find existing admin document
    let adminData = await AdminCareerGuidance.findOne();
    if (!adminData) {
      adminData = new AdminCareerGuidance();
    }

    // 🔥 Replace the entire timeSlots array
    adminData.timeSlots = validSlots;

    await adminData.save();

    return res.status(201).json({
      success: true,
      message: "Time slots replaced successfully",
      data: {
        parentId: adminData._id,
        timeSlots: adminData.timeSlots,
      },
    });
  } catch (error) {
    console.error("Error adding time slots:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while adding time slots",
      error: error.message,
    });
  }
};


const addMentor = async (req, res) => {
  try {
    const { name, role } = req.body;
    let adminData = await AdminCareerGuidance.findOne();

    if (!adminData) {
      adminData = new AdminCareerGuidance();
    }

    // Overwrite the mentors array with the new mentor
    adminData.mentors = [{ name, role }];

    await adminData.save();

    return res.status(201).json({
      success: true,
      message: "Mentor added successfully",
      data: {
        Mentor: adminData.mentors,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error while adding mentor",
    });
  }
};

const addPricing = async (req, res) => {
  try {
    const { pricing } = req.body;

    //Validating comming input
    if (!pricing) {
      return res.status(400).json({
        success: false,
        message: "please provide the details",
      });
    }

    //finding Admin career guidance
    let adminData = await AdminCareerGuidance.findOne();

    if (!adminData) {
      adminData = new AdminCareerGuidance();
    }

    //add pricing in db
    adminData.pricing = pricing;
    await adminData.save();

    //return success response

    return res.status(201).json({
      success: true,
      message: "Priceg added successfully !!",
      data: {
        Price: adminData.pricing,
      },
    });
  } catch (error) {
    console.log("Error in Adding price :", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error in adding Price",
      error: error.message,
    });
  }
};

// Update Controllers
const updateSubject = async (req, res) => {
  try {
    const { subjectId } = req.params;
    const { title, benefits } = req.body;

    let adminData = await AdminCareerGuidance.findOne();
    if (!adminData) {
      return res.status(404).json({ success: false, message: "No data found" });
    }

    const subject = adminData.subject.id(subjectId);
    if (!subject) {
      return res.status(404).json({
        success: false,
        message: `Subject with ID "${subjectId}" not found`,
      });
    }

    // ✅ Check for title uniqueness before updating
    if (title) {
      const exists = adminData.subject.some(
        (subj) =>
          subj.title.toLowerCase() === title.toLowerCase() &&
          subj._id.toString() !== subjectId // ignore the same subject
      );

      if (exists) {
        return res.status(400).json({
          success: false,
          message: `Another subject with title "${title}" already exists`,
        });
      }

      subject.title = title;
    }

    if (benefits && Array.isArray(benefits)) {
      subject.benefits = benefits;
    }

    await adminData.save();

    return res.status(200).json({
      success: true,
      message: "Subject updated successfully",
      data: { subject },
    });
  } catch (error) {
    console.error("Error updating subject:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error in updating subject",
      error: error.message,
    });
  }
};
const updateTimeSlot = async (req, res) => {
  try {
    const { timeSlotId } = req.params;
    const { shift, time } = req.body;

    let adminData = await AdminCareerGuidance.findOne();
    if (!adminData) {
      return res.status(404).json({ success: false, message: "No data found" });
    }

    const slot = adminData.timeSlots.id(timeSlotId);
    if (!slot) {
      return res.status(404).json({
        success: false,
        message: `Time slot with ID "${timeSlotId}" not found`,
      });
    }

    if (shift) slot.shift = shift;
    if (time) slot.time = time;

    await adminData.save();

    return res.status(200).json({
      success: true,
      message: "Time slot updated successfully",
      data: { timeSlot: slot },
    });
  } catch (error) {
    console.error("Error updating time slot:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error in updating time slot",
      error: error.message,
    });
  }
};


const updateMentor = async (req, res) => {
  try {
    const { mentorId } = req.params;
    const { name, role } = req.body;

    let adminData = await AdminCareerGuidance.findOne();
    if (!adminData) {
      return res.status(404).json({ success: false, message: "No data found" });
    }

    const mentor = adminData.mentors.id(mentorId);
    if (!mentor) {
      return res.status(404).json({
        success: false,
        message: `Mentor with ID "${mentorId}" not found`,
      });
    }

    if (name) mentor.name = name;
    if (role) mentor.role = role;

    await adminData.save();

    return res.status(200).json({
      success: true,
      message: "Mentor updated successfully",
      data: { mentor },
    });
  } catch (error) {
    console.error("Error updating mentor:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error in updating mentor",
      error: error.message,
    });
  }
};
const updatePricing = async (req, res) => {
  try {
    const { pricing } = req.body;

    if (!pricing) {
      return res.status(400).json({
        success: false,
        message: "Pricing value is required",
      });
    }

    let adminData = await AdminCareerGuidance.findOne();
    if (!adminData) {
      return res.status(404).json({ success: false, message: "No data found" });
    }

    adminData.pricing = pricing;
    await adminData.save();

    return res.status(200).json({
      success: true,
      message: "Pricing updated successfully",
      data: { pricing: adminData.pricing },
    });
  } catch (error) {
    console.error("Error updating pricing:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error in updating pricing",
      error: error.message,
    });
  }
};

//Delete Controllers
const deleteSubject = async (req, res) => {
  try {
    const { id } = req.params; // subjectId

    const updatedData = await AdminCareerGuidance.findOneAndUpdate(
      { "subject._id": id },
      { $pull: { subject: { _id: id } } },
      { new: true }
    );

    if (!updatedData) {
      return res.status(404).json({
        success: false,
        message: "Subject not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Subject deleted successfully",
      data:{
        deletedDataId: id
      },
    });
  } catch (error) {
    console.log("Error in deleting subject :", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error !!",
      error: error.message,
    });
  }
};
const deleteTimeSlot = async (req, res) => {
  try {
    const { id } = req.params; // timeSlotId

    const updatedData = await AdminCareerGuidance.findOneAndUpdate(
      { "timeSlots._id": id },
      { $pull: { timeSlots: { _id: id } } },
      { new: true }
    );

    if (!updatedData) {
      return res.status(404).json({
        success: false,
        message: "Time slot not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Time slot deleted successfully",
      data:{
        DeletedTimeSlotId:id
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const deleteMentor = async (req, res) => {
  try {
    const { id } = req.params; // mentorId

    const updatedData = await AdminCareerGuidance.findOneAndUpdate(
      { "mentors._id": id },
      { $pull: { mentors: { _id: id } } },
      { new: true }
    );

    if (!updatedData) {
      return res.status(404).json({
        success: false,
        message: "Mentor not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Mentor deleted successfully",
      data:{
        DeletedMentorId:id
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


//Get controllers
const getSubject = async (req, res) => {
  try {
    const adminData = await AdminCareerGuidance.findOne({}, { subject: 1 });

    if (!adminData || !adminData.subject.length) {
      return res.status(404).json({
        success: false,
        message: "No subjects found",
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        subjects: adminData.subject,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching subjects",
      error: error.message,
    });
  }
};

const getTimeSlot = async (req, res) => {
  try {
    const adminData = await AdminCareerGuidance.findOne({}, { timeSlots: 1 });

    if (!adminData || !adminData.timeSlots || adminData.timeSlots.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No time slots found",
      });
    }

    return res.status(200).json({
      success: true,
      data: adminData.timeSlots,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



const getMentor = async (req, res) => {
  try {
    // Find the single AdminCareerGuidance document
    const adminData = await AdminCareerGuidance.findOne({}, { mentors: 1 });

    if (!adminData || !adminData.mentors.length) {
      return res.status(404).json({
        success: false,
        message: "No mentors found",
      });
    }

    return res.status(200).json({
      success: true,
      data: adminData.mentors,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const getPricing = async (req, res) => {
  try {
    const adminData = await AdminCareerGuidance.findOne().select("pricing");

    if (!adminData) {
      return res
        .status(404)
        .json({ success: false, message: "Pricing not found" });
    }

    return res.status(200).json({
      success: true,
      data: adminData.pricing,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//get All Subjects,timeSlot,mentor
const getAllSubject = async (req, res) => {
  try {
    const adminData = await AdminCareerGuidance.findOne();

    if (!adminData || !adminData.subject.length) {
      return res.status(404).json({
        success: false,
        message: "No subjects found",
        data: [],
      });
    }

    return res.status(200).json({
      success: true,
      message: "Subjects fetched successfully",
      data: adminData.subject,
    });
  } catch (error) {
    console.error("Error fetching subjects:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching subjects",
      error: error.message,
    });
  }
};
const getAllTimeSlot = async (req, res) => {
  try {
    const adminData = await AdminCareerGuidance.findOne();

    if (!adminData || !adminData.timeSlots.length) {
      return res.status(404).json({
        success: false,
        message: "No time slots found",
        data: [],
      });
    }

    return res.status(200).json({
      success: true,
      message: "Time slots fetched successfully",
      data: adminData.timeSlots,
    });
  } catch (error) {
    console.error("Error fetching time slots:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching time slots",
      error: error.message,
    });
  }
};
const getAllMentor = async (req, res) => {
  try {
    const adminData = await AdminCareerGuidance.findOne();

    if (!adminData || !adminData.mentors.length) {
      return res.status(404).json({
        success: false,
        message: "No mentors found",
        data: [],
      });
    }

    return res.status(200).json({
      success: true,
      message: "Mentors fetched successfully",
      data: adminData.mentors,
    });
  } catch (error) {
    console.error("Error fetching mentors:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching mentors",
      error: error.message,
    });
  }
};

// Benifites Controller
const addBenifites = async (req, res) => {
  try {
    const { subjectId } = req.params; // subject id
    const { benefits } = req.body; // should be an array of strings

    if (!benefits || !Array.isArray(benefits) || benefits.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one benefit in an array",
      });
    }

    const updatedData = await AdminCareerGuidance.findOneAndUpdate(
      { "subject._id": subjectId },
      { $push: { "subject.$.benefits": { $each: benefits } } }, // add multiple benefits
      { new: true }
    );

    if (!updatedData) {
      return res.status(404).json({
        success: false,
        message: "Subject not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Benefits added successfully",
      data: updatedData.subject.find((s) => s._id.toString() === subjectId),
    });
  } catch (error) {
    console.error("Error in addBenifites:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while adding benefits",
      error: error.message,
    });
  }
};
const deleteBenifites = async (req, res) => {
  try {
    const { subjectId, benefit } = req.params;
    // benefit will be exact string to delete (passed in params)

    const updatedData = await AdminCareerGuidance.findOneAndUpdate(
      { "subject._id": subjectId },
      { $pull: { "subject.$.benefits": benefit } }, // remove matching string
      { new: true }
    );

    if (!updatedData) {
      return res.status(404).json({
        success: false,
        message: "Subject or Benefit not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Benefit deleted successfully",
      data: updatedData.subject.find((s) => s._id.toString() === subjectId),
    });
  } catch (error) {
    console.error("Error in deleteBenifites:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while deleting benefit",
      error: error.message,
    });
  }
};
export {
  addSubject,
  addTimeSlot,
  addMentor,
  addPricing,
  updateSubject,
  updateTimeSlot,
  updateMentor,
  updatePricing,
  deleteSubject,
  deleteTimeSlot,
  deleteMentor,
  getSubject,
  getTimeSlot,
  getMentor,
  getPricing,
  getAllSubject,
  getAllTimeSlot,
  getAllMentor,
  addBenifites,
  deleteBenifites,
};
