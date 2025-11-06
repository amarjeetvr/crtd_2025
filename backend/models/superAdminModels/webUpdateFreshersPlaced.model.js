import mongoose from "mongoose";

const freshersPlacedSchema = new mongoose.Schema(
  {
    freshersPlaced: {
      type: String,
      required: true,
      default: "30",
    },
  },
  { timestamps: true }
);

const FreshersPlaced = mongoose.model("FreshersPlaced", freshersPlacedSchema);
export default FreshersPlaced;
