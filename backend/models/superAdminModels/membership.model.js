import mongoose from "mongoose";

const membershipSchema = new mongoose.Schema({
  heading: {
    type: String,
    required: true,
    default: "1-Year Premium Membership",
    trim: true,
  },
  subContents: {
    type: [String],
    required: true,
    validate: {
      validator: (arr) => arr.length > 0,
      message: "subContent must contain at least one item.",
    },
  },
  highlightContents: {
    type: [String],
    required: true,
    validate: {
      validator: (arr) => arr.length > 0,
      message: "highlightContent must contain at least one item.",
    },
  },
  pricing: {
    type: Number,
    required: true,
    default: 1000,
    min: [0, "Pricing must be a positive number."],
  },
  priceLabel: {
    type: String,
    required: true,
    default: "per year",
    trim: true,
  },
  buttonName: {
    type: String,
    required: true,
    default: "Pay ₹1000 & Get Access",
    trim: true,
  },
});

const Membership = mongoose.model("Membership", membershipSchema);
export default Membership;
