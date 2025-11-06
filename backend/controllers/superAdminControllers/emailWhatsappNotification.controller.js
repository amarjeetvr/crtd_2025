import User from "../../models/LandingPageModels/user.model.js";
import Student from "../../models/studentModels/personalDetails.model.js";
import Education from "../../models/studentModels/Education.model.js";
import sendEmailNotification from "../../Utils/AuthEmails/emailNotification.js";
import EmailNotification from "../../models/superAdminModels/emailAndWhatsApp.model.js";



const getVerifiedAndUnverifiedUser = async (req, res) => {
  try {
    const subAdmin = req.subAdmin || null;
    
    // Build aggregation pipeline with subAdmin filtering
    const pipeline = [
      {
        $match: { isVerified: true },
      }
    ];

    // Apply subAdmin filters if subAdmin exists
    if (subAdmin) {
      // Lookup user education details for subAdmin filtering
      pipeline.push({
        $lookup: {
          from: "educations",
          localField: "_id",
          foreignField: "userId",
          as: "education",
        },
      });
      pipeline.push({ $unwind: { path: "$education", preserveNullAndEmptyArrays: true } });

      // Lookup user student details for birth state
      pipeline.push({
        $lookup: {
          from: "students",
          localField: "_id",
          foreignField: "userId",
          as: "student",
        },
      });
      pipeline.push({ $unwind: { path: "$student", preserveNullAndEmptyArrays: true } });

      const { passingYear, birthPlaceState, collegeStates } = subAdmin;
      const subAdminFilters = [];

      // Filter by passing year (from education data)
      if (passingYear && passingYear.length > 0) {
        subAdminFilters.push({
          $expr: {
            $in: [{ $toString: "$education.yearOfPassing" }, passingYear]
          }
        });
      }

      // Filter by birth place state (from student permanent address)
      if (birthPlaceState && birthPlaceState.length > 0) {
        subAdminFilters.push({
          "student.permanentAddress.birthState": { $in: birthPlaceState }
        });
      }

      // Filter by college state (from education data)
      if (collegeStates && collegeStates.length > 0) {
        subAdminFilters.push({
          "education.collageState": { $in: collegeStates }
        });
      }

      // Apply filters if any exist
      if (subAdminFilters.length > 0) {
        pipeline.push({
          $match: {
            $and: subAdminFilters
          }
        });
      }
    }

    // Group by membershipStatus and count
    pipeline.push({
      $group: {
        _id: "$membershipStatus",
        count: { $sum: 1 },
      },
    });

    // Execute aggregation
    const counts = await User.aggregate(pipeline);

    // Initialize counts
    let activeCount = 0;
    let inactiveCount = 0;

    // Map aggregation results
    counts.forEach((item) => {
      if (item._id === "Active") {
        activeCount = item.count;
      } else if (item._id === "Inactive") {
        inactiveCount = item.count;
      }
    });

    return res.status(200).json({
      success: true,
      activeUsers: activeCount,
      inactiveUsers: inactiveCount,
      totalUsers: activeCount + inactiveCount,
    });
  } catch (error) {
    console.error("Error fetching active/inactive users:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
const getUserStateDistributation = async (req, res) => {
  try {
    const subAdmin = req.subAdmin || null;
    
    const pipeline = [
      { $match: { isVerified: true } }, // ✅ only verified users
      {
        $lookup: {
          from: "students",
          localField: "_id",
          foreignField: "userId",
          as: "student",
        },
      },
      {
        $lookup: {
          from: "educations",
          localField: "_id",
          foreignField: "userId",
          as: "education",
        },
      }
    ];

    // Apply subAdmin filters if subAdmin exists
    if (subAdmin) {
      const { passingYear, birthPlaceState, collegeStates } = subAdmin;
      const subAdminFilters = [];

      // Filter by passing year (from education data)
      if (passingYear && passingYear.length > 0) {
        subAdminFilters.push({
          $expr: {
            $in: [
              { $toString: { $arrayElemAt: ["$education.yearOfPassing", 0] } }, 
              passingYear
            ]
          }
        });
      }

      // Filter by birth place state (from student permanent address)
      if (birthPlaceState && birthPlaceState.length > 0) {
        subAdminFilters.push({
          $expr: {
            $in: [
              { $arrayElemAt: ["$student.permanentAddress.birthState", 0] }, 
              birthPlaceState
            ]
          }
        });
      }

      // Filter by college state (from education data)
      if (collegeStates && collegeStates.length > 0) {
        subAdminFilters.push({
          $expr: {
            $in: [
              { $arrayElemAt: ["$education.collageState", 0] }, 
              collegeStates
            ]
          }
        });
      }

      // Apply filters if any exist
      if (subAdminFilters.length > 0) {
        pipeline.push({
          $match: {
            $and: subAdminFilters
          }
        });
      }
    }

    // Continue with the rest of the aggregation pipeline
    pipeline.push(
      {
        $addFields: {
          hasPersonalInfo: { $gt: [{ $size: "$student" }, 0] },
          isPersonalComplete: {
            $cond: [
              { $gt: [{ $size: "$student" }, 0] },
              { $arrayElemAt: ["$student.isCompleted", 0] },
              false,
            ],
          },
          hasEducationInfo: { $gt: [{ $size: "$education" }, 0] },
          isEducationComplete: {
            $cond: [
              { $gt: [{ $size: "$education" }, 0] },
              { $arrayElemAt: ["$education.isCompleted", 0] },
              false,
            ],
          },
        },
      },
      {
        $addFields: {
          stage: {
            $switch: {
              branches: [
                {
                  case: { $not: ["$isPersonalComplete"] },
                  then: "personalInfoPending",
                },
                {
                  case: { $not: ["$isEducationComplete"] },
                  then: "educationInfoPending",
                },
                {
                  case: { $eq: ["$membershipStatus", "Inactive"] },
                  then: "membershipPending",
                },
                {
                  case: { $eq: ["$membershipStatus", "Active"] },
                  then: "membershipDone",
                },
              ],
              default: "unknown",
            },
          },
        },
      },
      {
        $group: {
          _id: "$stage",
          count: { $sum: 1 },
        },
      }
    );

    const result = await User.aggregate(pipeline);

    // Convert aggregation result into object
    const counts = result.reduce(
      (acc, cur) => ({ ...acc, [cur._id]: cur.count }),
      {}
    );

    return res.status(200).json({
      success: true,
      message: "All the details fetched successfully!",
      data: {
        personalInfoPending: counts.personalInfoPending || 0,
        educationInfoPending: counts.educationInfoPending || 0,
        membershipPending: counts.membershipPending || 0,
        membershipDone: counts.membershipDone || 0,
      },
    });
  } catch (error) {
    console.error("Error in fetching userStates:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error !!",
      error: error.message,
    });
  }
};
const getAllStudentAndEducationDetails = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const search = req.query.search || "";
    const selectedStatus = req.query.stat; // status from frontend

    // Fetch all verified users
    const allUsers = await User.find({ isVerified: true })
      .select("fullName email membershipStatus")
      .lean();

    const userIds = allUsers.map((u) => u._id);

    const students = await Student.find({ userId: { $in: userIds } }).lean();
    const educations = await Education.find({ userId: { $in: userIds } }).lean();

    const studentMap = {};
    students.forEach((s) => (studentMap[s.userId.toString()] = s));

    const educationMap = {};
    educations.forEach((e) => (educationMap[e.userId.toString()] = e));

    // Build all data
    let allData = allUsers.map((user) => {
      const student = studentMap[user._id.toString()];
      const education = educationMap[user._id.toString()];

      let status = "";

      if (student && education) {
        if (
          user.membershipStatus === "Active" &&
          student.isCompleted &&
          education.isCompleted
        ) {
          status = "Account Created";
        } else if (!student.isCompleted) {
          status = "Personal Info Pending";
        } else if (!education.isCompleted) {
          status = "Education Info Pending";
        } else if (user.membershipStatus === "Inactive") {
          status = "Membership Pending";
        }
      } else if (student && !education) {
        status = "Education Info Pending";
      } else if (!student) {
        status = "Personal Info Pending";
      }

      return {
        fullName: user.fullName || "",
        email: user.email || "",
        phoneNo: student?.whatsAppNumber || "",
        state: education?.collageState || "",        // Collage State
        birthPlace: student?.permanentAddress?.birthState || "", // Birth State
        passing: education?.yearOfPassing ? String(education.yearOfPassing) : "",
        nextStep: status,
        status,
        userId: user._id.toString(),
      };
    });

    // 🚫 Remove "Account Created" users
    let cleanedData = allData.filter((item) => item.status !== "Account Created");

    // 🔒 Apply SubAdmin filters (if logged in as SubAdmin)
    if (req.subAdmin) {
      const { passingYear = [], birthPlaceState = [], collegeStates = [] } = req.subAdmin;

      cleanedData = cleanedData.filter((item) => {
        const passOk =
          passingYear.length === 0 || passingYear.includes(item.passing);
        const birthOk =
          birthPlaceState.length === 0 || birthPlaceState.includes(item.birthPlace);
        const collegeOk =
          collegeStates.length === 0 || collegeStates.includes(item.state);
        return passOk && birthOk && collegeOk;
      });
    }

    // 🔍 Search by name or email
    let searchedData = cleanedData;
    if (search) {
      const regex = new RegExp(search, "i"); // case-insensitive
      searchedData = cleanedData.filter(
        (item) => regex.test(item.fullName) || regex.test(item.email)
      );
    }

    // Filter by selectedStatus if needed
    let filteredData =
      selectedStatus && selectedStatus !== "All Status"
        ? searchedData.filter((item) => item.status === selectedStatus)
        : searchedData;

    // Pagination
    const totalRecords = filteredData.length;
    const totalPages = Math.ceil(totalRecords / limit);
    const skip = (page - 1) * limit;

    const paginatedData = filteredData.slice(skip, skip + limit).map((item, index) => ({
      id: skip + index + 1,
      ...item,
    }));

    // ✅ Status counts without "Account Created"
    const statusCounts = {
      "Personal Info Pending": cleanedData.filter(
        (item) => item.status === "Personal Info Pending"
      ).length,
      "Education Info Pending": cleanedData.filter(
        (item) => item.status === "Education Info Pending"
      ).length,
      "Membership Pending": cleanedData.filter(
        (item) => item.status === "Membership Pending"
      ).length,
      All: cleanedData.length,
    };

    return res.status(200).json({
      success: true,
      currentPage: page,
      totalPages,
      totalRecords,
      statusCounts,
      data: paginatedData,
    });
  } catch (error) {
    console.error("Error in getting student and education details:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error!",
      error: error.message,
    });
  }
};
// const getAllStudentAndEducationDetails = async (req, res) => {
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 5;
//     const search=req.query.search ||"";
//     const selectedStatus = req.query.stat; // status from frontend

//     // Fetch all verified users
//     const allUsers = await User.find({ isVerified: true })
//       .select("fullName email membershipStatus")
//       .lean();

//     const userIds = allUsers.map((u) => u._id);

//     const students = await Student.find({ userId: { $in: userIds } }).lean();
//     const educations = await Education.find({ userId: { $in: userIds } }).lean();

//     const studentMap = {};
//     students.forEach((s) => (studentMap[s.userId.toString()] = s));

//     const educationMap = {};
//     educations.forEach((e) => (educationMap[e.userId.toString()] = e));

//     // Build all data
//     const allData = allUsers.map((user) => {
//       const student = studentMap[user._id.toString()];
//       const education = educationMap[user._id.toString()];

//       let status = "";

//       if (student && education) {
//         if (
//           user.membershipStatus === "Active" &&
//           student.isCompleted &&
//           education.isCompleted
//         ) {
//           status = "Account Created";
//         } else if (!student.isCompleted) {
//           status = "Personal Info Pending";
//         } else if (!education.isCompleted) {
//           status = "Education Info Pending";
//         } else if (user.membershipStatus === "Inactive") {
//           status = "Membership Pending";
//         }
//       } else if (student && !education) {
//         status = "Education Info Pending";
//       } else if (!student) {
//         status = "Personal Info Pending";
//       }

//       return {
//         fullName: user.fullName || "",
//         email: user.email || "",
//         phoneNo: student?.whatsAppNumber || "",
//         state: education?.collageState|| "",
//         birthPlace: student?.permanentAddress?.birthState || "",
//         passing: education?.yearOfPassing ? String(education.yearOfPassing) : "",
//         nextStep: status,
//         status,
//         userId: user._id.toString(),
//       };
//     });

//     // 🚫 Remove "Account Created" users
//     const cleanedData = allData.filter((item) => item.status !== "Account Created");

//     // 🔍 Search by name or email
// let searchedData = cleanedData;
// if (search) {
//   const regex = new RegExp(search, "i"); // case-insensitive
//   searchedData = cleanedData.filter(
//     (item) => regex.test(item.fullName) || regex.test(item.email)
//   );
// }


//     // Filter by selectedStatus if needed
//     let filteredData =
//   selectedStatus && selectedStatus !== "All Status"
//     ? searchedData.filter((item) => item.status === selectedStatus)
//     : searchedData;


//     // Pagination
//     const totalRecords = filteredData.length;
//     const totalPages = Math.ceil(totalRecords / limit);
//     const skip = (page - 1) * limit;

//     const paginatedData = filteredData.slice(skip, skip + limit).map((item, index) => ({
//       id: skip + index + 1,
//       ...item,
//     }));

//     // ✅ Status counts without "Account Created"
//     const statusCounts = {
//       "Personal Info Pending": cleanedData.filter((item) => item.status === "Personal Info Pending").length,
//       "Education Info Pending": cleanedData.filter((item) => item.status === "Education Info Pending").length,
//       "Membership Pending": cleanedData.filter((item) => item.status === "Membership Pending").length,
//       All: cleanedData.length,
//     };

//     return res.status(200).json({
//       success: true,
//       currentPage: page,
//       totalPages,
//       totalRecords,
//       statusCounts,
//       data: paginatedData,
//     });
//   } catch (error) {
//     console.error("Error in getting student and education details:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Internal server error!",
//       error: error.message,
//     });
//   }
// };

const sendEmailMessageNotification = async (req, res) => {
  try {
    const { emailMessage } = req.body;
    const { id } = req.params;

    // 🛑 Validate inputs
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "User ID is missing",
      });
    }
    if (!emailMessage || emailMessage.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Email message is required",
      });
    }

    // 🔍 Check if user exists
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // 📌 Check if notification already exists
    let notification = await EmailNotification.findOne({ userId: id });

    if (!notification) {
      // ➕ First time → create new record
      notification = new EmailNotification({
        userId: id,
        emailMessage,
      });
    } else {
      // 🔄 Update existing record
      notification.emailMessage = emailMessage;
    }

    await notification.save();

    // 📧 Send email
    const emailResponse = await sendEmailNotification(user, emailMessage);

    if (!emailResponse.success) {
      return res.status(500).json({
        success: false,
        message: "Message saved but email sending failed",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Email notification sent successfully",
      data:{
         userId:notification.userId,
         id:notification._id,
         emailMessage:notification.emailMessage,
         createdAt:notification.createdAt,
         updatedAt:notification.updatedAt
      }
    });

  } catch (error) {
    console.error("Error on sending Email message:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};



export {
  getVerifiedAndUnverifiedUser,
  getUserStateDistributation,
  getAllStudentAndEducationDetails,
  sendEmailMessageNotification
};
