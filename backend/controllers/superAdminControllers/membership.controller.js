import Membership from "../../models/superAdminModels/membership.model.js";
import Target from "../../models/superAdminModels/Target.js";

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

const updateMembershipDetails = async (req, res) => {
  try {
    const {
      heading,
      subContents,
      highlightContents,
      pricing,
      priceLabel,
      buttonName,
    } = req.body;

    const updatedData = {};
    if (heading !== undefined) updatedData.heading = heading;
    if (subContents !== undefined) updatedData.subContents = subContents;
    if (highlightContents !== undefined)
      updatedData.highlightContents = highlightContents;
    if (pricing !== undefined) updatedData.pricing = pricing;
    if (priceLabel !== undefined) updatedData.priceLabel = priceLabel;
    if (buttonName !== undefined) updatedData.buttonName = buttonName;

    let membership = await Membership.findOne();
    if (!membership) {
      membership = new Membership(updatedData);
      await membership.save();
    } else {
      membership = await Membership.findOneAndUpdate({}, updatedData, {
        new: true,
      });
    }

    res.json({
      success: true,
      message: "Membership details updated",
      data: membership,
    });
  } catch (error) {
    console.error("Error updating membership details:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

const getAllTargets = async (req, res) => {
  try {
    const targets = await Target.find();
    res.json(targets);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch targets" });
  }
};

// Update or create a target
const updateTarget = async (req, res) => {
  const { month, target } = req.body;

  try {
    let updatedTarget = await Target.findOne({ month });

    if (!updatedTarget) {
      updatedTarget = new Target({ month, target: Number(target.split("₹")[1]) });
      await updatedTarget.save(); 
    } else {
      updatedTarget.target = Number(target.split("₹")[1]);
      await updatedTarget.save();
    }

    res.json(updatedTarget);
  } catch (error) {
    console.error("Error updating or creating target:", error);
    res.status(500).json({ error: "Failed to update or create target" });
  }
};

export { getMembershipDetails, updateMembershipDetails, getAllTargets, updateTarget };