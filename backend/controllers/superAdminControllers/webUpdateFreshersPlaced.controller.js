import FreshersPlaced from "../../models/superAdminModels/webUpdateFreshersPlaced.model.js";

// ✅ Create a new FreshersPlaced record
const createFreshersPlaced = async (req, res) => {
  try {
    const { freshersPlaced } = req.body;

    // Validate input
    if (freshersPlaced === undefined || freshersPlaced === null) {
      return res
        .status(400)
        .json({ success: false, message: "freshersPlaced value is required" });
    }

    // If the input is numeric (or numeric string), ensure it's non-negative.
    const numeric = Number(freshersPlaced);
    if (!isNaN(numeric) && numeric < 0) {
      return res
        .status(400)
        .json({ success: false, message: "freshersPlaced must be a non-negative number" });
    }

    // Check if a record already exists (we only allow one record)
    const existingRecord = await FreshersPlaced.findOne();
    if (existingRecord) {
      return res
        .status(400)
        .json({
          success: false,
          message: "FreshersPlaced record already exists. Use update instead.",
        });
    }

    // Store the submitted value as string to preserve formats like '11k'
    const newRecord = await FreshersPlaced.create({
      freshersPlaced: String(freshersPlaced),
    });

    return res.status(201).json({
      success: true,
      message: "FreshersPlaced record created successfully",
      data: newRecord,
    });
  } catch (error) {
    console.error("Error in createFreshersPlaced:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while creating FreshersPlaced",
      error: error.message,
    });
  }
};

// ✅ Update existing FreshersPlaced record
const updateFreshersPlaced = async (req, res) => {
  try {
    const { freshersPlaced } = req.body;

    // Validate input
    if (freshersPlaced === undefined || freshersPlaced === null) {
      return res
        .status(400)
        .json({ success: false, message: "freshersPlaced value is required" });
    }

    // If payload is numeric, ensure non-negative. Otherwise accept string.
    const numericUpdate = Number(freshersPlaced);
    if (!isNaN(numericUpdate) && numericUpdate < 0) {
      return res
        .status(400)
        .json({ success: false, message: "freshersPlaced must be a non-negative number" });
    }

    // Find and update the only record
    const updatedRecord = await FreshersPlaced.findOneAndUpdate(
      {},
      { $set: { freshersPlaced: String(freshersPlaced) } },
      { new: true } // return updated document
    );

    if (!updatedRecord) {
      return res.status(404).json({
        success: false,
        message: "No FreshersPlaced record found. Please create one first.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Freshers Placed updated successfully",
      data: updatedRecord,
    });
  } catch (error) {
    console.error("Error in updateFreshersPlaced:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while updating FreshersPlaced",
      error: error.message,
    });
  }
};

// ✅ Get the current FreshersPlaced value
const getFreshersPlaced = async (req, res) => {
  try {
    const record = await FreshersPlaced.findOne();

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "No FreshersPlaced record found. Please create one first.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "FreshersPlaced fetched successfully",
      data:{
        id: record._id,
        freshersPlaced: record.freshersPlaced,
      }
    });
  } catch (error) {
    console.error("Error in getFreshersPlaced:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching FreshersPlaced",
      error: error.message,
    });
  }
};

export { createFreshersPlaced, updateFreshersPlaced, getFreshersPlaced };
