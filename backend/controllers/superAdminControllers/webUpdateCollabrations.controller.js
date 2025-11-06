import Collaborations from "../../models/superAdminModels/webUpdateCollabrations.model.js";

// ✅ Create Collaborations (Only if not exists)
const createCollaboration = async (req, res) => {
  try {
    const { totalCollaborations } = req.body;

    // Validate input
    if (totalCollaborations === undefined || totalCollaborations === null) {
      return res.status(400).json({ success: false, message: "totalCollaborations value is required" });
    }

    if (isNaN(totalCollaborations) || totalCollaborations < 0) {
      return res.status(400).json({ success: false, message: "totalCollaborations must be a non-negative number" });
    }

    // Check if record already exists
    const existingRecord = await Collaborations.findOne();
    if (existingRecord) {
      return res.status(400).json({ success: false, message: "Collaborations record already exists. Use update instead." });
    }

    // Create new record
    const newRecord = await Collaborations.create({ totalCollaborations: Number(totalCollaborations) });

    return res.status(201).json({
      success: true,
      message: "Collaborations record created successfully",
      data: newRecord
    });

  } catch (error) {
    console.error("Error in createCollaboration:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while creating Collaborations",
      error: error.message
    });
  }
};

// ✅ Update Collaborations (Update the only record)
const updateCollaboration = async (req, res) => {
  try {
    const { totalCollaborations } = req.body;

    // Validate input
    if (totalCollaborations === undefined || totalCollaborations === null) {
      return res.status(400).json({ success: false, message: "totalCollaborations value is required" });
    }

    if (isNaN(totalCollaborations) || totalCollaborations < 0) {
      return res.status(400).json({ success: false, message: "totalCollaborations must be a non-negative number" });
    }

    // Find and update the only record
    const updatedRecord = await Collaborations.findOneAndUpdate(
      {},
      { $set: { totalCollaborations: Number(totalCollaborations) } },
      { new: true } // return updated document
    );

    if (!updatedRecord) {
      return res.status(404).json({
        success: false,
        message: "No Collaborations record found. Please create one first."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Collaborations updated successfully",
      data: updatedRecord
    });

  } catch (error) {
    console.error("Error in updateCollaboration:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while updating Collaborations",
      error: error.message
    });
  }
};

// ✅ Get the Collaborations record
const getAllCollaborations = async (req, res) => {
  try {
    const record = await Collaborations.findOne(); // only one record expected
    if (!record) {
      return res.status(404).json({
        success: false,
        message: "No Collaborations record found. Please create one first."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Collaborations record fetched successfully",
      data: record
    });

  } catch (error) {
    console.error("Error in getAllCollaborations:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching Collaborations",
      error: error.message
    });
  }
};

export {
  createCollaboration,
  updateCollaboration,
  getAllCollaborations
};
