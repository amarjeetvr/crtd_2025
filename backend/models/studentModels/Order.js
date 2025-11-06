import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    // required: true,
  },
  razorpay_order_id: String,
  razorpay_payment_id: String,
  razorpay_signature: String,
  amount: Number, // in ₹
  status: {
    type: String,
    enum: ["Paid", "Pending", "Failed"],
    default: "Pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
    endDate: {
    type: Date,
    default: function () {
      return new Date(Date.now() + 365 * 24 * 60 * 60 * 1000); // +1 year
    },
  },
  customer_email: String, // optional
  customer_name: String,  // optional
  paymentMethod: String, // e.g., 'card', 'bank', 'upi', etc.
  state: String, // User's state fetched from Student collection
  
  // Enhanced payment details
  paymentDetails: {
    upi_id: String, // For UPI payments
    vpa: String, // Virtual Payment Address for UPI
    utr: String, // UTR (Unique Transaction Reference) for UPI payments from acquirer_data.rrn
    card_last4: String, // Last 4 digits of card
    card_type: String, // visa, mastercard, etc.
    card_network: String, // card network
    bank_name: String, // Bank name for netbanking/UPI
    account_last4: String, // Last 4 digits of bank account
    wallet_name: String, // For wallet payments (paytm, phonepe, etc.)
    payment_id_short: String, // Shortened payment reference (for non-UPI payments)
  }
});

export default mongoose.model("Order", orderSchema);