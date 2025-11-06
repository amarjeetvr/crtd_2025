import Membership from "../../models/superAdminModels/membership.model.js";

const getMembershipDetails = async (req, res) => {
  try {
    const membership = await Membership.findOne();
    if (!membership) {
      return res
        .status(404)
        .json({ success: false, message: "Membership details not found" });
    }
    res.json({ success: true, data: membership });
  } catch (error) {
    console.error("Error fetching membership details:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

export { getMembershipDetails };
