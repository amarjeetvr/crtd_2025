import YearAnalytics from '../../models/superAdminModels/year.model.js';
import User from "../../models/LandingPageModels/user.model.js";
import ProjectionYear from '../../models/superAdminModels/projectionYear.model.js';
import Order from "../../models/studentModels/Order.js";
import Membership from "../../models/superAdminModels/membership.model.js";
import Student from '../../models/studentModels/personalDetails.model.js';
import Education from '../../models/studentModels/Education.model.js';

export const getYearlyAnalytics = async (req, res) => {
  try {

    const subAdmin = req.subAdmin || null;

    const currentYear = new Date().getFullYear();
    const membershipPlanPrice = await Membership.findOne({}).select("pricing").lean();

    const analyticsData = [];

    for (let year = 2023; year <= currentYear; year++) {
      const yearData = await YearAnalytics.findOne({ year });
      const targetUsers = yearData?.targetUsers || 20000; // Default target if not set
      const targetRevenueSecond = yearData?.targetRevenueSecond || 1000; // Default multiplier

      const users = await User.find({}, "-password -otp -otpExpiresAt -refreshToken");

      // Enrich users with education data for filtering
      const enrichedUsers = await Promise.all(
        users.map(async (user) => {
          let userEducationData = {
            passingYear: null,
            collegeState: null,
            birthState: null
          };

          try {
            // Get education details for passing year and college state
            const education = await Education.findOne({ userId: user._id });
            if (education) {
              userEducationData.passingYear = education.yearOfPassing || null;
              userEducationData.collegeState = education.collageState || null;
            }

            // Get student details for birth state
            const student = await Student.findOne({ userId: user._id });
            if (student) {
              userEducationData.birthState = student.permanentAddress?.birthState || null;
            }
          } catch (userDataError) {
            console.warn(`Failed to fetch user education data for user ${user._id}:`, userDataError.message);
          }

          return {
            ...user.toObject(),
            ...userEducationData // Add passing year, college state, birth state
          };
        })
      );

      let filteredUsers = enrichedUsers;
      if (subAdmin) {
        const { passingYear, birthPlaceState, collegeStates } = subAdmin;

        filteredUsers = enrichedUsers.filter((u) => {
          // Filter by passing year (now available from user education data)
          const matchPassing = !passingYear?.length || passingYear.includes(String(u.passingYear));
          
          // Filter by birth place state (from user birth state)
          const matchBirth = !birthPlaceState?.length || birthPlaceState.includes(u.birthState);
          
          // Filter by college state (from user education data)
          const matchCollege = !collegeStates?.length || collegeStates.includes(u.collegeState);

          return matchPassing && matchBirth && matchCollege;
        });
      }

      const registeredUsers = [];

      for (let user of filteredUsers) {
        const order = await Order.findOne({
          customer_email: user.email,
          status: "Paid",
          createdAt: {
            $gte: new Date(year, 0, 1),
            $lte: new Date(year, 11, 31, 23, 59, 59, 999),
          },
        }).sort({ createdAt: -1 });

        if (order) {
          registeredUsers.push({
            id: user._id,
            startDate: order.createdAt,
            endDate: order.endDate,
          });
        }
      }

      const projectedRevenue = registeredUsers.length * membershipPlanPrice.pricing;
      const targetedRevenue = targetUsers * targetRevenueSecond; // Use the stored multiplier
      const progressPercentage = ((projectedRevenue / targetedRevenue) * 100).toFixed(0);

      analyticsData.push({
        year,
        registeredUsers: registeredUsers.length,
        targetUsers,
        projectedRevenue,
        targetedRevenue,
        progressPercentage,
        status: 'Active',
        startDate: yearData?.startDate,
        endDate: yearData?.endDate,
        targetRevenueSecond, // Include this in the response
      });

      // Upsert the data into the database
      await YearAnalytics.findOneAndUpdate(
        { year },
        {
          registeredUsers: registeredUsers.length,
          targetUsers,
          projectedRevenue,
          targetedRevenue,
          progressPercentage,
          status: 'Active',
          targetRevenueSecond,
          ...(yearData?.startDate && { startDate: yearData.startDate }),
          ...(yearData?.endDate && { endDate: yearData.endDate }),
        },
        { upsert: true, new: true }
      );
    }

    return res.status(200).json({ success: true, data: analyticsData });
  } catch (error) {
    console.error('Error fetching yearly analytics:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch analytics data' });
  }
};

export const getProjectionYearData = async (req, res) => {
  try {
    const currentYear = new Date().getFullYear();
    const membershipPlanPrice = 1000; // Replace with dynamic value if needed
    const growthRate = 0.1; // Example growth rate (10%)

    const projectionData = [];

    for (let year = 2024; year <= currentYear + 1; year++) {
        
      const previousYearData = await ProjectionYear.findOne({ year: year - 1 });
      const expectedUsers = previousYearData
        ? Math.round(previousYearData.expectedUsers * (1 + growthRate))
        : 15000; // Default starting value

      const yearData = await ProjectionYear.findOne({ year });
      const targetUsers = yearData?.targetUsers || 20000; // Default target if not set
      const projectedRevenue = expectedUsers * membershipPlanPrice;
      const targetedRevenue = targetUsers * membershipPlanPrice;
      const growthPercentage = targetedRevenue > 0 ? Math.round((projectedRevenue / targetedRevenue) * 100) : 0;

      projectionData.push({
        year,
        expectedUsers,
        targetUsers,
        projectedRevenue,
        targetedRevenue,
        growthPercentage,
        type: 'Growth Projections',
        startDate: yearData?.startDate,
        endDate: yearData?.endDate,
      });

      // Upsert the data into the database
      await ProjectionYear.findOneAndUpdate(
        { year },
        {
          expectedUsers,
          targetUsers,
          projectedRevenue,
          targetedRevenue,
          growthPercentage,
          type: 'Growth Projections',
          ...(yearData?.startDate && { startDate: yearData.startDate }),
          ...(yearData?.endDate && { endDate: yearData.endDate }),
        },
        { upsert: true, new: true }
      );
    }

    return res.status(200).json({ success: true, data: projectionData });
  } catch (error) {
    console.error('Error fetching projection year data:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch projection data' });
  }
};

export const updateTargetUsers = async (req, res) => {
  try {
    const { year, targetUsers, startDate, endDate, targetRevenueSecond } = req.body;

    if (!year || !targetUsers) {
      return res.status(400).json({ success: false, message: "Year and targetUsers are required" });
    }

    const revenueMultiplier = targetRevenueSecond || 1000; // Use provided value or default to 1000
    const updateData = { 
      targetUsers, 
      targetRevenueSecond: revenueMultiplier,
      targetedRevenue: targetUsers * revenueMultiplier
    };

    // Add date fields if provided
    if (startDate) {
      updateData.startDate = new Date(startDate);
    }
    if (endDate) {
      updateData.endDate = new Date(endDate);
    }

    const updatedData = await YearAnalytics.findOneAndUpdate(
      { year },
      updateData,
      { new: true }
    );

    if (!updatedData) {
      return res.status(404).json({ success: false, message: "Year not found" });
    }

    return res.status(200).json({ success: true, data: updatedData });
  } catch (error) {
    console.error("Error updating target users:", error);
    return res.status(500).json({ success: false, message: "Failed to update target users" });
  }
};

export const updateProjectionYear = async (req, res) => {
  try {
    const { year, targetUsers, startDate, endDate } = req.body;

    if (!year || !targetUsers) {
      return res.status(400).json({ success: false, message: "Year and targetUsers are required" });
    }

    const updateData = { 
      targetUsers, 
      targetedRevenue: targetUsers * 1000 // Assuming membershipPlanPrice is 1000
    };

    // Add date fields if provided
    if (startDate) {
      updateData.startDate = new Date(startDate);
    }
    if (endDate) {
      updateData.endDate = new Date(endDate);
    }

    const updatedData = await ProjectionYear.findOneAndUpdate(
      { year },
      updateData,
      { new: true }
    );

    if (!updatedData) {
      return res.status(404).json({ success: false, message: "Projection year not found" });
    }

    return res.status(200).json({ success: true, data: updatedData });
  } catch (error) {
    console.error("Error updating projection year:", error);
    return res.status(500).json({ success: false, message: "Failed to update projection year" });
  }
};