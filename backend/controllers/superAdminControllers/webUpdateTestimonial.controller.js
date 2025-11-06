import WebupdateTestimonials from "../../models/superAdminModels/webUpdateTestimonial.model.js";

// ✅ Create Testimonial
const createTestimonial = async (req, res) => {
  try {
    const { userName, companyName, feedback, status, jobTitle } = req.body;

    // ✅ Validate required fields
    if (!userName || !companyName || !feedback || !status || !jobTitle) {
      return res.status(400).json({
        success: false,
        message:
          "All fields (userName, companyName, feedback, status, jobTitle) are required",
      });
    }

    // ✅ Validate status value
    if (!["Active", "Inactive"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status. Allowed values are 'Active' or 'Inactive'",
      });
    }

    // ✅ Create new testimonial
    const newTestimonial = await WebupdateTestimonials.create({
      userName: userName.trim(),
      companyName: companyName.trim(),
      feedback: feedback.trim(),
      status,
      jobTitle: jobTitle.trim(),
    });

    // ✅ Return success response with proper status code (201 for created)
    return res.status(201).json({
      success: true,
      message: "Testimonial created successfully",
      data: {
        id: newTestimonial._id,
        userName: newTestimonial.userName,
        companyName: newTestimonial.companyName,
        feedback: newTestimonial.feedback,
        status: newTestimonial.status,
        jobTitle: newTestimonial.jobTitle,
      },
    });
  } catch (error) {
    console.error("Error in createTestimonial:", error);

    // ✅ Handle duplicate key errors explicitly (if needed later)
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Duplicate entry detected",
        error: error.keyValue,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error while creating testimonial",
      error: error.message,
    });
  }
};
// ✅ Update Testimonial
const updateTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    const { userName, companyName, feedback, status, jobTitle } = req.body;

    // ✅ Find existing testimonial
    const existingTestimonial = await WebupdateTestimonials.findById(id);
    if (!existingTestimonial) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found",
      });
    }

    // ✅ Validate status if provided
    if (status && !["Active", "Inactive"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status. Allowed values are 'Active' or 'Inactive'",
      });
    }

    // ✅ Prepare updated data
    const updatedData = {};
    if (userName) updatedData.userName = userName.trim();
    if (companyName) updatedData.companyName = companyName.trim();
    if (feedback) updatedData.feedback = feedback.trim();
    if (status) updatedData.status = status;
    if (jobTitle) updatedData.jobTitle = jobTitle.trim();

    // ✅ Update and return new document
    const updatedTestimonial = await WebupdateTestimonials.findByIdAndUpdate(
      id,
      updatedData,
      {
        new: true,
        runValidators: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Testimonial updated successfully",
      data: {
        id: updatedTestimonial._id,
        userName: updatedTestimonial.userName,
        companyName: updatedTestimonial.companyName,
        feedback: updatedTestimonial.feedback,
        status: updatedTestimonial.status,
        jobTitle: updatedTestimonial.jobTitle,
      },
    });
  } catch (error) {
    console.error("Error in updateTestimonial:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error while updating testimonial",
      error: error.message,
    });
  }
};
// ✅ Delete Testimonial
const deleteTestimonial = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ Check if testimonial exists
    const existingTestimonial = await WebupdateTestimonials.findById(id);
    if (!existingTestimonial) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found",
      });
    }

    // ✅ Delete the testimonial
    await WebupdateTestimonials.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Testimonial deleted successfully",
      deletedId: id,
    });
  } catch (error) {
    console.error("Error in deleteTestimonial:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error while deleting testimonial",
      error: error.message,
    });
  }
};
// ✅ Get Single Testimonial
const getTestimonial = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ Find testimonial by ID
    const testimonial = await WebupdateTestimonials.findById(id).select(
      "_id userName companyName feedback status jobTitle"
    );

    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Testimonial fetched successfully",
      data: {
        id: testimonial._id,
        userName: testimonial.userName,
        companyName: testimonial.companyName,
        feedback: testimonial.feedback,
        status: testimonial.status,
        jobTitle: testimonial.jobTitle,
      },
    });
  } catch (error) {
    console.error("Error in getTestimonial:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching testimonial",
      error: error.message,
    });
  }
};
// ✅ Get All Testimonials with Pagination + Serial Number
const getAllTestimonials = async (req, res) => {
  try {
    let { page, pageSize } = req.query;
    page = parseInt(page) || 1; // Default page = 1
    pageSize = parseInt(pageSize) || 5; // Default pageSize = 5
    const limit = pageSize;
    const skip = (page - 1) * limit;

    // ✅ Fetch total count for pagination info
    const totalCount = await WebupdateTestimonials.countDocuments();

    // ✅ Fetch testimonials with pagination
    const testimonials = await WebupdateTestimonials.find({})
      .select("userName companyName feedback status jobTitle")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }); // Latest first

    // ✅ Calculate serial number start
    const serialStart = skip + 1;

    return res.status(200).json({
      success: true,
      message: "Testimonials fetched successfully",
      pagination: {
        totalRecords: totalCount,
        currentPage: page,
        totalPages: Math.ceil(totalCount / limit),
        pageSize: limit,
      },
      data: testimonials.map((testimonial, index) => ({
        serialNo: serialStart + index,
        id: testimonial._id,
        userName: testimonial.userName,
        companyName: testimonial.companyName,
        feedback: testimonial.feedback,
        status: testimonial.status,
        jobTitle: testimonial.jobTitle,
      })),
    });
  } catch (error) {
    console.error("Error in getAllTestimonials:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching testimonials",
      error: error.message,
    });
  }
};
// ✅ Get All Active Testimonials
const getAllTestimonialsByStatus = async (req, res) => {
  try {
    // ✅ Find all testimonials with status = "Active"
    const activeTestimonials = await WebupdateTestimonials.find({
      status: "Active",
    })
      .select("_id userName companyName feedback jobTitle status")
      .sort({ createdAt: -1 }); // Optional: Latest first

    return res.status(200).json({
      success: true,
      message: "Active testimonials fetched successfully",
      count: activeTestimonials.length,
      data: activeTestimonials.map((testimonial) => ({
        id: testimonial._id,
        userName: testimonial.userName,
        companyName: testimonial.companyName,
        feedback: testimonial.feedback,
        jobTitle: testimonial.jobTitle,
        status: testimonial.status,
      })),
    });
  } catch (error) {
    console.error("Error in getAllTestimonialsByStatus:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching active testimonials",
      error: error.message,
    });
  }
};

export {
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  getTestimonial,
  getAllTestimonials,
  getAllTestimonialsByStatus,
};
