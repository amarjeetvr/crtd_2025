import dotenv from "dotenv";
dotenv.config();
import multer from "multer";
import { BlobServiceClient } from "@azure/storage-blob";

const AZURE_STORAGE_CONNECTION_STRING =
  process.env.AZURE_STORAGE_CONNECTION_STRING;
const CONTAINER_NAME = process.env.AZURE_CONTAINER_NAME || "uploads";

// ✅ Multer config with file filter
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  fileFilter: (req, file, cb) => {
    // Allowed MIME types
    const allowedMimeTypes = [
      "application/pdf", // PDF
      "application/msword", // .doc
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
      "image/png", // PNG
      "image/jpeg", // JPG/JPEG
    ];

    if (allowedMimeTypes.includes(file.mimetype)) {
      cb(null, true); // ✅ Accept file
    } else {
      cb(
        new Error(
          "Invalid file type. Only PDF, DOC, DOCX, PNG, and JPG are allowed."
        ),
        false
      );
    }
  },
});

// ✅ Upload function to Azure
const uploadToAzure = async (file) => {
  if (!file) throw new Error("No file uploaded");

  // Connect to Azure storage
  const blobServiceClient = BlobServiceClient.fromConnectionString(
    AZURE_STORAGE_CONNECTION_STRING
  );
  const containerClient = blobServiceClient.getContainerClient(CONTAINER_NAME);

  // Ensure container exists (❌ no public access, just create private)
  await containerClient.createIfNotExists();

  // Unique filename
  const blobName = `${Date.now()}-${file.originalname}`;
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);

  // Upload buffer
  await blockBlobClient.uploadData(file.buffer, {
    blobHTTPHeaders: { blobContentType: file.mimetype },
  });

  // Return blob URL (⚠️ private unless SAS is used)
  return blockBlobClient.url;
};

export { upload, uploadToAzure };


