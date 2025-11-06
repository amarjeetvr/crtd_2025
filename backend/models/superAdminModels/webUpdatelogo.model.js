import mongoose from "mongoose";

const webUpdateSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
      trim: true,
      unique: true, // Ensure company names are unique
    },
    companyLogo: {
      type: String, //cloudinary url
      required: true,
      default: "",
      unique: true, // Ensure logos are unique
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      required: true,
    }
  },
  { timestamps: true }
);

const WebUpdates = mongoose.model("WebUpdates", webUpdateSchema);
export default WebUpdates;
