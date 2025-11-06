import Order from "../../models/studentModels/Order.js";

// ✅ GET /api/user/membership?email=test@example.com
export const checkMembershipStatus = async (req, res) => {
  try {
    const email = req.query.email;

    if (!email) {
      return res.status(400).json({ error: "Email is required." });
    }

    // Find the latest paid order (if any)
    const order = await Order.findOne({
      customer_email: email,
      status: "Paid",
    }).sort({ createdAt: -1 });

    if (!order) {
      return res.json({
        membershipStatus: "inactive"
      });
    }


    return res.json({
      membershipStatus: "active",
      msId: generateMsIdFromPayment(order.razorpay_payment_id),
      createdAt: order.createdAt
    });

  } catch (error) {
    console.error("❌ Error in membership check:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// ✅ Optional: MS.Id derived from payment ID
export const generateMsIdFromPayment = (paymentId) => {
  const numericHash = paymentId
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  // Ensure the hash is exactly 8 digits to make total MS ID 10 digits (85 + 8 digits)
  const paddedHash = numericHash.toString().padStart(8, '0').slice(-8);
  return `85${paddedHash}`; // Always 10 digits: 85 + 8 digit hash
};