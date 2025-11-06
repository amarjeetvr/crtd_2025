import WebUpdates from "../../models/superAdminModels/webUpdatelogo.model.js";
import { BlobServiceClient } from "@azure/storage-blob";

// ✅ Azure setup
const blobServiceClient = BlobServiceClient.fromConnectionString(
  process.env.AZURE_STORAGE_CONNECTION_STRING
);
const containerClient = blobServiceClient.getContainerClient(
  process.env.AZURE_CONTAINER_NAME
);


const addLogo = async (req, res) => {
  try {
    const { companyName, status } = req.body;

    // ✅ Validate required fields
    if (!companyName || !status) {
      return res.status(400).json({
        success: false,
        message: "Company name and status are required",
      });
    }

    if (!req.file || !req.file.buffer) {
      return res.status(400).json({
        success: false,
        message: "Company logo file is required",
      });
    }

    // ✅ Upload file to Azure
    const blobName = `logos/${Date.now()}-${req.file.originalname}`;
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    await blockBlobClient.uploadData(req.file.buffer, {
      blobHTTPHeaders: { blobContentType: req.file.mimetype },
    });

    // ✅ Construct URL (private by default)
    const companyLogoUrl = blockBlobClient.url;

    // ✅ Check if companyName already exists
    const existingCompany = await WebUpdates.findOne({
      companyName: companyName.trim(),
    });
    if (existingCompany) {
      return res.status(409).json({
        success: false,
        message: "Company name already exists. Please use a different name.",
      });
    }

    // ✅ Check if logo URL already exists
    const existingLogo = await WebUpdates.findOne({
      companyLogo: companyLogoUrl,
    });
    if (existingLogo) {
      return res.status(409).json({
        success: false,
        message: "Company logo already exists. Please upload a different logo.",
      });
    }

    // ✅ Save to database
    const addNewLogo = await WebUpdates.create({
      companyName: companyName.trim(),
      companyLogo: companyLogoUrl,
      status,
    });

    return res.status(201).json({
      success: true,
      message: "Company logo added successfully!",
      data: addNewLogo,
    });
  } catch (error) {
    console.error("Error in addLogo:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while adding logo",
      error: error.message,
    });
  }
};
const updateLogo = async (req, res) => {
  try {
    const { id } = req.params;
    const { companyName, status } = req.body;

    // ✅ Find existing record
    const existingEntry = await WebUpdates.findById(id);
    if (!existingEntry) {
      return res.status(404).json({
        success: false,
        message: "Logo entry not found",
      });
    }

    const updatedData = {};

    // ✅ If companyName is provided, check uniqueness
    if (companyName && companyName.trim() !== existingEntry.companyName) {
      const nameExists = await WebUpdates.findOne({
        companyName: companyName.trim(),
        _id: { $ne: id },
      });
      if (nameExists) {
        return res.status(409).json({
          success: false,
          message: "Company name already exists. Please use a different name.",
        });
      }
      updatedData.companyName = companyName.trim();
    }

    // ✅ If status provided
    if (status) updatedData.status = status;

    // ✅ If new file uploaded, upload to Azure and check uniqueness
    if (req.file && req.file.buffer) {
      // Generate blob name
      const blobName = `logos/${Date.now()}-${req.file.originalname}`;
      const blockBlobClient = containerClient.getBlockBlobClient(blobName);

      // Upload file
      await blockBlobClient.uploadData(req.file.buffer, {
        blobHTTPHeaders: { blobContentType: req.file.mimetype },
      });

      const newLogoUrl = blockBlobClient.url;

      // Check if logo URL already exists
      const logoExists = await WebUpdates.findOne({
        companyLogo: newLogoUrl,
        _id: { $ne: id },
      });
      if (logoExists) {
        return res.status(409).json({
          success: false,
          message:
            "This logo is already used for another company. Please upload a different logo.",
        });
      }

      updatedData.companyLogo = newLogoUrl;
    }

    // ✅ Update in DB
    const updatedLogo = await WebUpdates.findByIdAndUpdate(id, updatedData, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({
      success: true,
      message: "Logo entry updated successfully",
      data: updatedLogo,
    });
  } catch (error) {
    console.error("Error in updateLogo:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while updating logo",
      error: error.message,
    });
  }
};
const deleteLogo = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ Check if the entry exists
    const existingEntry = await WebUpdates.findById(id);
    if (!existingEntry) {
      return res.status(404).json({
        success: false,
        message: "Logo entry not found",
      });
    }

    // ✅ Delete logo from Azure Blob (if exists)
    if (existingEntry.companyLogo) {
      const urlParts = existingEntry.companyLogo.split("/");
      const blobName = urlParts.slice(-2).join("/"); // e.g. logos/file.png
      const blockBlobClient = containerClient.getBlockBlobClient(blobName);

      await blockBlobClient.deleteIfExists();
    }

    // ✅ Delete from DB
    await WebUpdates.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Logo entry deleted successfully",
      deletedId: id,
    });
  } catch (error) {
    console.error("Error in deleteLogo:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while deleting logo",
      error: error.message,
    });
  }
};
const getLogo = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ Find the entry by ID and select only necessary fields
    const logoEntry = await WebUpdates.findById(id).select(
      "_id companyName companyLogo status"
    );

    if (!logoEntry) {
      return res.status(404).json({
        success: false,
        message: "Logo entry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Logo entry fetched successfully",
      data: {
        id: logoEntry._id,
        companyName: logoEntry.companyName,
        companyLogo: logoEntry.companyLogo, // Cloudinary URL
        status: logoEntry.status,
      },
    });
  } catch (error) {
    console.error("Error in getLogo:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching logo",
      error: error.message,
    });
  }
};
const getAllLogos = async (req, res) => {
  try {
    // let { page } = req.query;
    // page = parseInt(page) || 1; // Default page = 1
    // const limit = 5; // Show 5 logos per page

    let { page, limit } = req.query;
    page = parseInt(page, 10) || 1;    // Default = 1
    limit = parseInt(limit, 10) || 5;  // Default = 5

    const skip = (page - 1) * limit;

    // ✅ Fetch total count for pagination info
    const totalCount = await WebUpdates.countDocuments();

    // ✅ Fetch paginated logos with selected fields
    const logos = await WebUpdates.find({})
      .select("companyName companyLogo status")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }); // Latest first

    // ✅ Add Serial Number dynamically
    const dataWithSerial = logos.map((logo, index) => ({
      sNo: skip + index + 1, // Serial No = skip + index + 1
      id: logo._id,
      companyName: logo.companyName,
      companyLogo: logo.companyLogo,
      status: logo.status,
    }));

    return res.status(200).json({
      success: true,
      message: "Logos fetched successfully",
      pagination: {
        totalRecords: totalCount,
        currentPage: page,
        totalPages: Math.ceil(totalCount / limit),
        pageSize: limit,
      },
      data: dataWithSerial,
    });
  } catch (error) {
    console.error("Error in getAllLogos:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching logos",
      error: error.message,
    });
  }
};
const getLogoForWebsite = async (req, res) => {
  try {
    // ✅ Find all logos with status = "Active"
    const activeLogos = await WebUpdates.find({ status: "Active" })
      .select("_id companyName companyLogo status")
      .sort({ createdAt: -1 }); // Optional: Latest first

    return res.status(200).json({
      success: true,
      message: "Active logos fetched successfully",
      count: activeLogos.length,
      data: activeLogos.map((logo) => ({
        id: logo._id,
        companyName: logo.companyName,
        companyLogo: logo.companyLogo,
        status: logo.status,
      })),
    });
  } catch (error) {
    console.error("Error in getLogoForWebsite:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching active logos",
      error: error.message,
    });
  }
};



export {
  addLogo,
  updateLogo,
  deleteLogo,
  getLogo,
  getAllLogos,
  getLogoForWebsite
};