import User from "../../models/LandingPageModels/user.model.js";
import Student from "../../models/studentModels/personalDetails.model.js";
import Education from "../../models/studentModels/Education.model.js";
import Order from "../../models/studentModels/Order.js";
import { BlobServiceClient } from "@azure/storage-blob";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const AZURE_STORAGE_CONNECTION_STRING =
  process.env.AZURE_STORAGE_CONNECTION_STRING;
const CONTAINER_NAME = process.env.AZURE_CONTAINER_NAME;

// Helper function to generate MS ID from payment ID (same as memberController)
const generateMsIdFromPayment = (paymentId) => {
  const numericHash = paymentId
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  // Ensure the hash is exactly 8 digits to make total MS ID 10 digits (85 + 8 digits)
  const paddedHash = numericHash.toString().padStart(8, "0").slice(-8);
  return `85${paddedHash}`; // Always 10 digits: 85 + 8 digit hash
};
const addUserFeedback = async (req, res) => {
  try {
    const { userFeedback } = req.body;
    const { userId } = req.params; // ✅ admin passes userId in route

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    if (!userFeedback || userFeedback.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Feedback cannot be empty",
      });
    }

    // Find user by ID
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Update feedback
    user.userFeedback = userFeedback;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Feedback added successfully",
      data: { userFeedback: user.userFeedback },
    });
  } catch (error) {
    console.error("addUserFeedback error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
const getUserFeedback = async (req, res) => {
  try {
    const { userId } = req.params; // ✅ userId comes from route

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    // Find user
    const user = await User.findById(userId).select("userFeedback");
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User feedback fetched successfully",
      data: {
        userId: user._id,
        userFeedback: user.userFeedback,
      },
    });
  } catch (error) {
    console.error("getUserFeedback error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
const getUserResume = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    // Find education record for the user
    const education = await Education.findOne({ userId }).select("resume");
    if (!education) {
      return res.status(404).json({
        success: false,
        message: "Education record not found for this user",
      });
    }

    if (!education.resume || education.resume.trim() === "") {
      return res.status(404).json({
        success: false,
        message: "Resume not uploaded yet",
      });
    }

    // Extract blob name from stored URL
    const blobUrl = education.resume;
    const blobName = blobUrl.split("/").pop(); // last part of URL

    // Connect to Azure and get the blob client
    const blobServiceClient = BlobServiceClient.fromConnectionString(
      AZURE_STORAGE_CONNECTION_STRING
    );
    const containerClient =
      blobServiceClient.getContainerClient(CONTAINER_NAME);
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    // Download blob content
    const downloadResponse = await blockBlobClient.download(0);

    // Set headers for download
    res.setHeader(
      "Content-Type",
      downloadResponse.contentType || "application/octet-stream"
    );
    res.setHeader("Content-Disposition", `inline; filename="${blobName}"`);

    // Stream blob to response
    downloadResponse.readableStreamBody.pipe(res);
  } catch (error) {
    console.error("getUserResume error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
// Get complete user profile data using aggregation pipeline
const getCompleteUserProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    // console.log("Fetching complete profile for userId:", userId);

    // Aggregation pipeline to get all user data in one query
    const userProfile = await User.aggregate([
      {
        // Match the specific user
        $match: { _id: new mongoose.Types.ObjectId(userId) },
      },
      {
        // Lookup student personal details
        $lookup: {
          from: "students", // Student collection name
          localField: "_id",
          foreignField: "userId",
          as: "personalDetails",
        },
      },
      {
        // Lookup education details
        $lookup: {
          from: "educations", // Education collection name
          localField: "_id",
          foreignField: "userId",
          as: "educationDetails",
        },
      },
      {
        // Lookup orders to check verification status
        $lookup: {
          from: "orders", // Orders collection name
          localField: "email",
          foreignField: "customer_email",
          as: "orders",
        },
      },
      {
        // Project the final structure
        $project: {
          // Basic user info
          id: "$_id",
          name: "$fullName",
          email: "$email",
          phone: "$phone",
          isVerified: "$isVerified",
          membershipStatus: "$membershipStatus",
          userFeedback: "$userFeedback",
          createdAt: "$createdAt",

          // Check if user has any paid orders
          hasPaidOrder: {
            $gt: [
              {
                $size: {
                  $filter: {
                    input: "$orders",
                    cond: { $eq: ["$$this.status", "Paid"] },
                  },
                },
              },
              0,
            ],
          },

          // Get the first paid order date (verification date)
          verificationDate: {
            $let: {
              vars: {
                paidOrders: {
                  $filter: {
                    input: "$orders",
                    cond: { $eq: ["$$this.status", "Paid"] },
                  },
                },
              },
              in: {
                $cond: {
                  if: { $gt: [{ $size: "$$paidOrders" }, 0] },
                  then: {
                    $arrayElemAt: [
                      {
                        $map: {
                          input: {
                            $slice: [
                              {
                                $sortArray: {
                                  input: "$$paidOrders",
                                  sortBy: { createdAt: 1 },
                                },
                              },
                              1,
                            ],
                          },
                          as: "order",
                          in: "$$order.createdAt",
                        },
                      },
                      0,
                    ],
                  },
                  else: null,
                },
              },
            },
          },

          // Get the payment ID from the first paid order for MS ID generation
          paymentId: {
            $let: {
              vars: {
                paidOrders: {
                  $filter: {
                    input: "$orders",
                    cond: { $eq: ["$$this.status", "Paid"] },
                  },
                },
              },
              in: {
                $cond: {
                  if: { $gt: [{ $size: "$$paidOrders" }, 0] },
                  then: {
                    $arrayElemAt: [
                      {
                        $map: {
                          input: {
                            $slice: [
                              {
                                $sortArray: {
                                  input: "$$paidOrders",
                                  sortBy: { createdAt: 1 },
                                },
                              },
                              1,
                            ],
                          },
                          as: "order",
                          in: "$$order.razorpay_payment_id",
                        },
                      },
                      0,
                    ],
                  },
                  else: null,
                },
              },
            },
          },

          // Personal details from Student model
          personalDetails: {
            $cond: {
              if: { $gt: [{ $size: "$personalDetails" }, 0] },
              then: { $arrayElemAt: ["$personalDetails", 0] },
              else: null,
            },
          },

          // Education details from Education model
          educationDetails: {
            $cond: {
              if: { $gt: [{ $size: "$educationDetails" }, 0] },
              then: { $arrayElemAt: ["$educationDetails", 0] },
              else: null,
            },
          },
        },
      },
    ]);

    // console.log("Aggregation result:", JSON.stringify(userProfile, null, 2));

    if (!userProfile || userProfile.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const user = userProfile[0];

    // console.log("Personal details found:", !!user.personalDetails);
    // console.log("Education details found:", !!user.educationDetails);
    // console.log("Has paid order (verified):", user.hasPaidOrder);
    // console.log("Verification date:", user.verificationDate);

    // if (user.educationDetails) {
      // console.log("Education fields:", Object.keys(user.educationDetails));
      // console.log("Education data:", {
      //   highestQualification: user.educationDetails.highestQualification,
      //   collegeName: user.educationDetails.collegeName,
      //   collageState: user.educationDetails.collageState,
      //   yearOfPassing: user.educationDetails.yearOfPassing,
      //   marksOrCGPA: user.educationDetails.marksOrCGPA,
      //   skills: user.educationDetails.skills,
      //   resume: user.educationDetails.resume,
      // });
    // }

    // Format the complete user data
    const completeUserData = {
      // Basic info
      id: user.id,
      _id: user.id,
      name: user.name,
      misId: user.paymentId ? generateMsIdFromPayment(user.paymentId) : null,
      email: user.email,
      phone: user.phone,
      created: user.createdAt
        ? new Date(user.createdAt).toLocaleDateString()
        : "N/A",
      verified: user.verificationDate
        ? new Date(user.verificationDate).toLocaleDateString()
        : "Not Verified",
      membershipStatus: user.hasPaidOrder ? "Active" : "Inactive", // Based on Orders

      // Personal details
      dob: user.personalDetails?.dob || "N/A",
      fatherName: user.personalDetails?.fathersName || "N/A",
      whatsApp: user.personalDetails?.whatsAppNumber || "N/A",
      gender: "N/A", // Not available in current schema

      // Address information
      state: user.personalDetails?.permanentAddress?.birthState || "N/A",
      city: user.personalDetails?.permanentAddress?.city || "N/A",
      pin: user.personalDetails?.permanentAddress?.pincode || "N/A",
      address: user.personalDetails?.permanentAddress?.address || "N/A",

      currentAddress: {
        currentState:
          user.personalDetails?.currentAddress?.currentState || "N/A",
        city: user.personalDetails?.currentAddress?.city || "N/A",
        pincode: user.personalDetails?.currentAddress?.pincode || "N/A",
        address: user.personalDetails?.currentAddress?.address || "N/A",
      },

      permanentAddress: {
        birthState: user.personalDetails?.permanentAddress?.birthState || "N/A",
        city: user.personalDetails?.permanentAddress?.city || "N/A",
        pincode: user.personalDetails?.permanentAddress?.pincode || "N/A",
        address: user.personalDetails?.permanentAddress?.address || "N/A",
      },

      // Education details
      education: {
        yearOfPassing: user.educationDetails?.yearOfPassing || "N/A",
        college: user.educationDetails?.collegeName || "N/A",
        degree: user.educationDetails?.highestQualification || "N/A",
        branch: "N/A", // Not available in Education model
        percentage: user.educationDetails?.marksOrCGPA || "N/A",
        collageState: user.educationDetails?.collageState || "N/A",
        skills: user.educationDetails?.skills || [],
      },

      // Additional data
      passingYear: user.educationDetails?.yearOfPassing || "N/A",
      collegeState: user.educationDetails?.collageState || "N/A",
      status: user.hasPaidOrder ? "Active" : "Inactive", // Based on Orders

      // Feedback and resume
      feedback: user.userFeedback || "",
      resumeUrl: user.educationDetails?.resume || "",

      // Image placeholder
      image: "",
    };

    return res.status(200).json({
      success: true,
      message: "Complete user profile fetched successfully",
      data: completeUserData,
    });
  } catch (error) {
    console.error("getCompleteUserProfile error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
//getAll Admin user controller
const getAllUsersAdmin = async (req, res) => {
  try {
    // 🔑 If subAdmin is logged in, it will be attached in auth middleware
    const subAdmin = req.subAdmin || null;

    
    

    // Step 1: Fetch all verified users (basic query)
    const users = await User.find(
      { isVerified: true },
      "-password -otp -otpExpiresAt -refreshToken"
    );

    
    

    const userData = await Promise.all(
      users.map(async (user) => {
        const edu = await Education.findOne({ userId: user._id }).select(
          "yearOfPassing collageState"
        );
        const student = await Student.findOne({ userId: user._id }).select(
          "currentAddress.currentState permanentAddress.birthState"
        );

        // 🔍 Latest paid order
        const order = await Order.findOne({
          customer_email: user.email,
          status: "Paid",
        }).sort({ createdAt: -1 });

        // Check expiry
        const currentDate = new Date();
        let userStatus = "Inactive";
        let membershipStatus = "Inactive";

        if (order) {
          const isExpired =
            order.endDate && new Date(order.endDate) < currentDate;
          userStatus = isExpired ? "Expired" : "Active";
          membershipStatus = isExpired ? "Expired" : "Active";
        }

        return {
          id: user._id,
          name: user.fullName,
          email: user.email,
          phone: user.phone,
          passingYear: edu?.yearOfPassing || null,
          collageState: edu?.collageState || "",
          state: student?.permanentAddress?.birthState || null,
          status: userStatus,
          misId: order?.razorpay_payment_id
            ? generateMsIdFromPayment(order.razorpay_payment_id)
            : null,
          membershipStatus: membershipStatus,
          startDate: order?.createdAt || null,
          endDate: order?.endDate || null,
          createdAt: user.createdAt,
          isVerified: user.isVerified || false,
        };
      })
    );

    // Step 2: Apply restriction only if SubAdmin
    let filteredUsers = userData;
    if (subAdmin) {
      const { passingYear, birthPlaceState, collegeStates } = subAdmin;


      filteredUsers = userData.filter((u) => {
        const matchPassing =
          !passingYear?.length || passingYear.includes(String(u.passingYear));
        const matchBirth =
          !birthPlaceState?.length || birthPlaceState.includes(u.state);
        const matchCollege =
          !collegeStates?.length || collegeStates.includes(u.collageState);

        return matchPassing && matchBirth && matchCollege;
      });
    }

    return res.json({ success: true, users: filteredUsers });
  } catch (err) {
    console.error("❌ getAllUsersAdmin error:", err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
};
// Registered Users (membership active and not expired)
const getRegisteredUsers = async (req, res) => {
  try {
    // 🔑 If subAdmin is logged in, it will be attached in auth middleware
    const subAdmin = req.subAdmin || null;

    const users = await User.find(
      {},
      "-password -otp -otpExpiresAt -refreshToken"
    );
    const currentDate = new Date();

    // 🔍 Build user data in parallel
    const userData = await Promise.all(
      users.map(async (user) => {
        const order = await Order.findOne({
          customer_email: user.email,
          status: "Paid",
        }).sort({ createdAt: -1 });

        if (!order) return null; // skip if no paid order

        const isExpired =
          order.endDate && new Date(order.endDate) < currentDate;
        if (isExpired) return null; // skip expired

        const edu = await Education.findOne({ userId: user._id }).select(
          "yearOfPassing collageState"
        );
        const student = await Student.findOne({ userId: user._id }).select(
          "currentAddress.currentState permanentAddress.birthState"
        );

        return {
          id: user._id,
          name: user.fullName,
          email: user.email,
          phone: user.phone,
          passingYear: edu?.yearOfPassing || null,
          collageState: edu?.collageState || "",
          state: student?.permanentAddress?.birthState || null,
          status: "Active",
          misId: order?.razorpay_payment_id
            ? generateMsIdFromPayment(order.razorpay_payment_id)
            : null,
          membershipStatus: "Active",
          startDate: order.createdAt,
          endDate: order.endDate,
          createdAt: user.createdAt,
          isVerified: user.isVerified || false,
        };
      })
    );

    // Remove nulls (users with no active paid order)
    const activeUsers = userData.filter(Boolean);

    // 🔍 Step 2: Apply restriction only if SubAdmin
    let filteredUsers = activeUsers;
    if (subAdmin) {
      const { passingYear, birthPlaceState, collegeStates } = subAdmin;

      filteredUsers = activeUsers.filter((u) => {
        const matchPassing =
          !passingYear?.length || passingYear.includes(String(u.passingYear));
        const matchBirth =
          !birthPlaceState?.length || birthPlaceState.includes(u.state);
        const matchCollege =
          !collegeStates?.length || collegeStates.includes(u.collageState);

        return matchPassing && matchBirth && matchCollege;
      });
    }

    return res.json({ success: true, users: filteredUsers });
  } catch (err) {
    console.error("❌ getRegisteredUsers error:", err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
};
// Non Registered Users (inactive)
const getNonRegisteredUsers = async (req, res) => {
  try {
    // 🔑 If subAdmin is logged in, it will be attached in auth middleware
    const subAdmin = req.subAdmin || null;

    // Build aggregation pipeline to get users without paid orders and apply subAdmin filtering
    const pipeline = [
      { $match: { isVerified: true } },
      
      // Lookup orders to check if user has paid orders
      {
        $lookup: {
          from: "orders",
          localField: "email",
          foreignField: "customer_email",
          as: "orders"
        }
      },
      
      // Filter out users who have paid orders
      {
        $match: {
          "orders": {
            $not: {
              $elemMatch: { status: "Paid" }
            }
          }
        }
      },

      // Lookup education details
      {
        $lookup: {
          from: "educations",
          localField: "_id",
          foreignField: "userId",
          as: "education",
        },
      },
      { $unwind: { path: "$education", preserveNullAndEmptyArrays: true } },

      // Lookup student details  
      {
        $lookup: {
          from: "students",
          localField: "_id",
          foreignField: "userId",
          as: "student",
        },
      },
      { $unwind: { path: "$student", preserveNullAndEmptyArrays: true } }
    ];

    // Apply subAdmin filtering if present
    if (subAdmin) {
      const { passingYear, birthPlaceState, collegeStates } = subAdmin;
      const subAdminFilters = [];

      // Filter by passing year
      if (passingYear && passingYear.length > 0) {
        subAdminFilters.push({
          $expr: {
            $in: [{ $toString: "$education.yearOfPassing" }, passingYear]
          }
        });
      }

      // Filter by birth place state
      if (birthPlaceState && birthPlaceState.length > 0) {
        subAdminFilters.push({
          "student.permanentAddress.birthState": { $in: birthPlaceState }
        });
      }

      // Filter by college state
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

    // Project the final structure
    pipeline.push({
      $project: {
        id: "$_id",
        name: "$fullName",
        email: "$email",
        phone: "$phone",
        passingYear: "$education.yearOfPassing",
        collageState: "$education.collageState",
        state: "$student.permanentAddress.birthState",
        misId: null,
        membershipStatus: "Inactive",
        status: "Inactive",
        isVerified: "$isVerified",
        createdAt: "$createdAt"
      }
    });

    const users = await User.aggregate(pipeline);

    return res.json({ success: true, users });
  } catch (err) {
    console.error("❌ getNonRegisteredUsers error:", err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
};
// Expired Users (users with paid orders whose endDate has passed)
const getExpiredUsers = async (req, res) => {
  try {
    const subAdmin = req.subAdmin || null;
    const currentDate = new Date();

    // Find all paid orders with expired endDate
    const expiredOrders = await Order.find({
      status: "Paid",
      endDate: { $lt: currentDate },
    }).sort({ createdAt: -1 });

    const userData = [];
    const processedEmails = new Set(); // Avoid duplicates

    for (let order of expiredOrders) {
      if (processedEmails.has(order.customer_email)) continue;
      processedEmails.add(order.customer_email);

      const user = await User.findOne({
        email: order.customer_email,
        isVerified: true,
      }).select("-password -otp -otpExpiresAt -refreshToken");

      if (user) {
        const [edu, student] = await Promise.all([
          Education.findOne({ userId: user._id }).select(
            "yearOfPassing collageState"
          ),
          Student.findOne({ userId: user._id }).select(
            "currentAddress.currentState permanentAddress.birthState"
          ),
        ]);

        // 🔍 Apply SubAdmin filters if present
        if (subAdmin) {
          const { passingYear, birthPlaceState, collegeStates } = subAdmin;

          const matchPassing =
            !passingYear?.length ||
            passingYear.includes(String(edu?.yearOfPassing));

          const matchBirth =
            !birthPlaceState?.length ||
            birthPlaceState.includes(student?.permanentAddress?.birthState);

          const matchCollege =
            !collegeStates?.length || collegeStates.includes(edu?.collageState);

          if (!(matchPassing && matchBirth && matchCollege)) {
            continue; // Skip if user doesn't match subAdmin filters
          }
        }

        userData.push({
          id: user._id,
          name: user.fullName,
          email: user.email,
          phone: user.phone,
          passingYear: edu?.yearOfPassing || null,
          collageState: edu?.collageState || "",
          state: student?.currentAddress?.currentState || null,
          status: "Expired",
          misId: order.razorpay_payment_id
            ? generateMsIdFromPayment(order.razorpay_payment_id)
            : null,
          membershipStatus: "Expired",
          startDate: order.createdAt || null,
          endDate: order.endDate || null,
          createdAt: user.createdAt,
          isVerified: user.isVerified || false,
        });
      }
    }

    return res.json({ success: true, users: userData });
  } catch (err) {
    console.error("❌ getExpiredUsers error:", err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
};
const getUsersByState = async (req, res) => {
  try {
    const subAdmin = req.subAdmin || null;

    const students = await Student.find().populate("userId", "email");

    // 🔍 Filter if subAdmin has state restrictions
    let filteredStudents = students;
    if (subAdmin?.birthPlaceState?.length || subAdmin?.collegeStates?.length) {
      filteredStudents = students.filter((st) => {
        const birthMatch =
          !subAdmin.birthPlaceState?.length ||
          subAdmin.birthPlaceState.includes(st.permanentAddress?.birthState);

        const currentMatch =
          !subAdmin.collegeStates?.length ||
          subAdmin.collegeStates.includes(st.currentAddress?.currentState);

        return birthMatch && currentMatch;
      });
    }

    const stateData = {};

    await Promise.all(
      filteredStudents.map(async (st) => {
        const state = st.currentAddress?.currentState || "Unknown";

        if (!stateData[state]) {
          stateData[state] = { total: 0, registered: 0, nonRegistered: 0 };
        }

        stateData[state].total += 1;

        const order = await Order.findOne({
          customer_email: st.userId?.email,
          status: "Paid",
        }).sort({ createdAt: -1 });

        if (order) {
          stateData[state].registered += 1;
        } else {
          stateData[state].nonRegistered += 1;
        }
      })
    );

    return res.json({ success: true, states: stateData });
  } catch (err) {
    console.error("❌ getUsersByState error:", err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
};
const getUsersByCollegeState = async (req, res) => {
  try {
    const subAdmin = req.subAdmin || null;

    const educations = await Education.find().populate({
      path: "userId",
      select: "email",
    });

    // 🔍 Filter if subAdmin has collegeState restrictions
    let filteredEducations = educations;
    if (subAdmin?.collegeStates?.length) {
      filteredEducations = educations.filter((edu) =>
        subAdmin.collegeStates.includes(edu.collageState)
      );
    }

    const collegeStateData = {};

    await Promise.all(
      filteredEducations.map(async (edu) => {
        const collegeState = edu.collageState || "Unknown";

        if (!collegeStateData[collegeState]) {
          collegeStateData[collegeState] = {
            total: 0,
            registered: 0,
            nonRegistered: 0,
          };
        }

        collegeStateData[collegeState].total += 1;

        const order = await Order.findOne({
          customer_email: edu.userId?.email,
          status: "Paid",
        }).sort({ createdAt: -1 });

        if (order) {
          collegeStateData[collegeState].registered += 1;
        } else {
          collegeStateData[collegeState].nonRegistered += 1;
        }
      })
    );

    return res.json({ success: true, collegeStates: collegeStateData });
  } catch (err) {
    console.error("❌ getUsersByCollegeState error:", err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
};
// controller function for cards data with comparison percentage
const getDashboardStatsWithComparison = async (req, res) => {
  try {
    // Current month stats
    const subAdmin = req.subAdmin || null;
    const now = new Date();
    const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const currentMonthEnd = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
      23,
      59,
      59,
      999
    );

    // Previous month stats
    const prevMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const prevMonthEnd = new Date(
      now.getFullYear(),
      now.getMonth(),
      0,
      23,
      59,
      59,
      999
    );

    // Helper function to get user count with subAdmin filtering
    const getUserCountWithFiltering = async (dateFilter = {}) => {
      if (!subAdmin) {
        // No subAdmin filtering needed
        return await User.countDocuments({ 
          isVerified: true,
          ...dateFilter 
        });
      }

      // Build aggregation pipeline for subAdmin filtering
      const pipeline = [
        { $match: { isVerified: true, ...dateFilter } }
      ];

      // Add education lookup for subAdmin filtering
      pipeline.push({
        $lookup: {
          from: "educations",
          localField: "_id",
          foreignField: "userId",
          as: "education",
        },
      });
      pipeline.push({ $unwind: { path: "$education", preserveNullAndEmptyArrays: true } });

      // Add student lookup for birth state filtering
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

      // Filter by passing year
      if (passingYear && passingYear.length > 0) {
        subAdminFilters.push({
          $expr: {
            $in: [{ $toString: "$education.yearOfPassing" }, passingYear]
          }
        });
      }

      // Filter by birth place state
      if (birthPlaceState && birthPlaceState.length > 0) {
        subAdminFilters.push({
          "student.permanentAddress.birthState": { $in: birthPlaceState }
        });
      }

      // Filter by college state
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

      pipeline.push({ $count: "total" });
      
      const result = await User.aggregate(pipeline);
      return result.length > 0 ? result[0].total : 0;
    };

    // Total users (all time) with subAdmin filtering
    const totalUsers = await getUserCountWithFiltering();

    // Current month signups with subAdmin filtering
    const currentMonthSignups = await getUserCountWithFiltering({
      createdAt: { $gte: currentMonthStart, $lte: currentMonthEnd }
    });

    // Previous month signups with subAdmin filtering
    const prevMonthSignups = await getUserCountWithFiltering({
      createdAt: { $gte: prevMonthStart, $lte: prevMonthEnd }
    });

    // Calculate signup percentage change
    const signupPercentageChange =
      prevMonthSignups === 0
        ? currentMonthSignups > 0
          ? 100
          : 0
        : Math.round(
            ((currentMonthSignups - prevMonthSignups) / prevMonthSignups) * 100
          );

    // Helper function to get activation count with subAdmin filtering
    const getActivationCountWithFiltering = async (dateFilter = {}) => {
      if (!subAdmin) {
        // No subAdmin filtering needed
        return await Order.countDocuments({ 
          status: "Paid",
          ...dateFilter 
        });
      }

      // Build aggregation pipeline to get activations from filtered users
      const pipeline = [
        { $match: { status: "Paid", ...dateFilter } },
        {
          $lookup: {
            from: "users",
            localField: "customer_email",
            foreignField: "email",
            as: "user",
          },
        },
        { $unwind: { path: "$user", preserveNullAndEmptyArrays: true } },
        { $match: { "user.isVerified": true } },
        {
          $lookup: {
            from: "educations",
            localField: "user._id",
            foreignField: "userId",
            as: "education",
          },
        },
        { $unwind: { path: "$education", preserveNullAndEmptyArrays: true } },
        {
          $lookup: {
            from: "students",
            localField: "user._id",
            foreignField: "userId",
            as: "student",
          },
        },
        { $unwind: { path: "$student", preserveNullAndEmptyArrays: true } }
      ];

      const { passingYear, birthPlaceState, collegeStates } = subAdmin;
      const subAdminFilters = [];

      if (passingYear && passingYear.length > 0) {
        subAdminFilters.push({
          $expr: {
            $in: [{ $toString: "$education.yearOfPassing" }, passingYear]
          }
        });
      }

      if (birthPlaceState && birthPlaceState.length > 0) {
        subAdminFilters.push({
          "student.permanentAddress.birthState": { $in: birthPlaceState }
        });
      }

      if (collegeStates && collegeStates.length > 0) {
        subAdminFilters.push({
          "education.collageState": { $in: collegeStates }
        });
      }

      if (subAdminFilters.length > 0) {
        pipeline.push({
          $match: {
            $and: subAdminFilters
          }
        });
      }

      pipeline.push({ $count: "total" });
      
      const result = await Order.aggregate(pipeline);
      return result.length > 0 ? result[0].total : 0;
    };

    // Get activation counts with consistent filtering
    const currentMonthActivations = await getActivationCountWithFiltering({
      createdAt: { $gte: currentMonthStart, $lte: currentMonthEnd },
    });

    const prevMonthActivations = await getActivationCountWithFiltering({
      createdAt: { $gte: prevMonthStart, $lte: prevMonthEnd },
    });

    // For registered users count, use the same filtering logic as activations
    let registeredCount = 0;

    if (!subAdmin) {
      // No subAdmin filtering for orders
      const registeredUsers = await Order.distinct("customer_email", {
        status: "Paid",
      });
      registeredCount = registeredUsers.length;
    } else {
      // Apply subAdmin filtering to registered users - count unique users, not orders
      const pipeline = [
        {
          $lookup: {
            from: "orders",
            localField: "email",
            foreignField: "customer_email",
            as: "orders"
          }
        },
        {
          $match: {
            "orders.status": "Paid",
            isVerified: true
          }
        },
        {
          $lookup: {
            from: "educations",
            localField: "_id",
            foreignField: "userId",
            as: "education",
          },
        },
        { $unwind: { path: "$education", preserveNullAndEmptyArrays: true } },
        {
          $lookup: {
            from: "students",
            localField: "_id",
            foreignField: "userId",
            as: "student",
          },
        },
        { $unwind: { path: "$student", preserveNullAndEmptyArrays: true } }
      ];

      const { passingYear, birthPlaceState, collegeStates } = subAdmin;
      const subAdminFilters = [];

      if (passingYear && passingYear.length > 0) {
        subAdminFilters.push({
          $expr: {
            $in: [{ $toString: "$education.yearOfPassing" }, passingYear]
          }
        });
      }

      if (birthPlaceState && birthPlaceState.length > 0) {
        subAdminFilters.push({
          "student.permanentAddress.birthState": { $in: birthPlaceState }
        });
      }

      if (collegeStates && collegeStates.length > 0) {
        subAdminFilters.push({
          "education.collageState": { $in: collegeStates }
        });
      }

      if (subAdminFilters.length > 0) {
        pipeline.push({
          $match: {
            $and: subAdminFilters
          }
        });
      }

      // Count registered users
      pipeline.push({ $count: "total" });
      const registeredResult = await User.aggregate(pipeline);
      registeredCount = registeredResult.length > 0 ? registeredResult[0].total : 0;
    }

    // Calculate activation percentage change
    const activationPercentageChange =
      prevMonthActivations === 0
        ? currentMonthActivations > 0
          ? 100
          : 0
        : Math.round(
            ((currentMonthActivations - prevMonthActivations) /
              prevMonthActivations) *
              100
          );

    // Non registered users (total users minus registered users)
    const nonRegisteredCount = totalUsers - registeredCount;

    // Calculate non-registered users for current and previous months
    // Non-registered = users who signed up but haven't activated (paid)
    const currentMonthNonRegistered = Math.max(0, currentMonthSignups - currentMonthActivations);
    const prevMonthNonRegistered = Math.max(0, prevMonthSignups - prevMonthActivations);
    // Calculate non-registered percentage change
    const nonRegisteredPercentageChange =
      prevMonthNonRegistered === 0
        ? currentMonthNonRegistered > 0
          ? 100
          : 0
        : Math.round(
            ((currentMonthNonRegistered - prevMonthNonRegistered) / prevMonthNonRegistered) * 100
          );

    return res.json({
      success: true,
      stats: {
        totalAccounts: totalUsers,
        registeredUsers: registeredCount,
        nonRegisteredUsers: nonRegisteredCount,
        monthlyComparison: {
          signups: {
            current: currentMonthSignups,
            previous: prevMonthSignups,
            percentageChange: signupPercentageChange,
            increased: signupPercentageChange >= 0,
          },
          activations: {
            current: currentMonthActivations,
            previous: prevMonthActivations,
            percentageChange: activationPercentageChange,
            increased: activationPercentageChange >= 0,
          },
          nonRegistered: {
            current: currentMonthNonRegistered,
            previous: prevMonthNonRegistered,
            percentageChange: nonRegisteredPercentageChange,
            increased: nonRegisteredPercentageChange >= 0,
          },
        },
      },
    });
  } catch (err) {
    console.error("❌ getDashboardStatsWithComparison error:", err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
};
// controller function for highlight cards data for today
const getTodayStats = async (req, res) => {
  try {
    // Get today's date range
    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));
    const endOfDay = new Date(today.setHours(23, 59, 59, 999));

    // Count users created today
    const todaySignups = await User.countDocuments({
      createdAt: { $gte: startOfDay, $lte: endOfDay },
    });

    // Count orders created today with Paid status
    const todayActivations = await Order.countDocuments({
      status: "Paid",
      createdAt: { $gte: startOfDay, $lte: endOfDay },
    });

    return res.json({
      success: true,
      stats: {
        todaySignups,
        todayActivations,
      },
    });
  } catch (err) {
    console.error("❌ getTodayStats error:", err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
};
const getCurrentISTDate = () => {
  const now = new Date();
  // Convert to IST by adding the difference between UTC and IST
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + 5.5 * 60 * 60 * 1000);
};
// Get daily registered users for the last 7 days
const getDailyRegisteredUsers = async (req, res) => {
  try {
    // Calculate 'today' in IST
    const subAdmin = req.subAdmin || null;
    const now = new Date();
    const istOffset = 5.5 * 60 * 60 * 1000;
    const istNow = new Date(now.getTime() + istOffset);
    istNow.setHours(0, 0, 0, 0);
    const today = istNow;
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6); // Last 7 days including today

    // Use MongoDB aggregation to group by IST date with subAdmin filtering
    const pipeline = [
      {
        $match: {
          status: "Paid",
          createdAt: {
            $gte: sevenDaysAgo,
            $lte: new Date(today.getTime() + 24 * 60 * 60 * 1000 - 1), // End of today
          },
        },
      }
    ];

    // Add subAdmin filtering if present
    if (subAdmin) {
      // Lookup user details
      pipeline.push({
        $lookup: {
          from: "users",
          localField: "customer_email",
          foreignField: "email",
          as: "user",
        },
      });
      pipeline.push({ $unwind: { path: "$user", preserveNullAndEmptyArrays: true } });
      pipeline.push({ $match: { "user.isVerified": true } });

      // Lookup education details for passing year and college state filtering
      pipeline.push({
        $lookup: {
          from: "educations",
          localField: "user._id",
          foreignField: "userId",
          as: "education",
        },
      });
      pipeline.push({ $unwind: { path: "$education", preserveNullAndEmptyArrays: true } });

      // Lookup student details for birth state filtering
      pipeline.push({
        $lookup: {
          from: "students",
          localField: "user._id",
          foreignField: "userId",
          as: "student",
        },
      });
      pipeline.push({ $unwind: { path: "$student", preserveNullAndEmptyArrays: true } });

      // Apply subAdmin filters
      const { passingYear, birthPlaceState, collegeStates } = subAdmin;
      const subAdminFilters = [];

      if (passingYear && passingYear.length > 0) {
        subAdminFilters.push({
          $expr: {
            $in: [{ $toString: "$education.yearOfPassing" }, passingYear]
          }
        });
      }

      if (birthPlaceState && birthPlaceState.length > 0) {
        subAdminFilters.push({
          "student.permanentAddress.birthState": { $in: birthPlaceState }
        });
      }

      if (collegeStates && collegeStates.length > 0) {
        subAdminFilters.push({
          "education.collageState": { $in: collegeStates }
        });
      }

      if (subAdminFilters.length > 0) {
        pipeline.push({
          $match: {
            $and: subAdminFilters
          }
        });
      }
    }

    // Group by date and sort
    pipeline.push({
      $group: {
        _id: {
          date: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$createdAt",
              timezone: "+05:30", // IST
            },
          },
        },
        users: { $sum: 1 },
      },
    });
    pipeline.push({
      $sort: { "_id.date": 1 },
    });

    const dailyCountsAgg = await Order.aggregate(pipeline);

    // Fill missing days with 0 users
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const dailyCounts = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      // Convert to IST
      const istDate = new Date(date.getTime() + 5.5 * 60 * 60 * 1000);
      const dateStr = istDate.toISOString().split("T")[0];
      const dayName = dayNames[istDate.getDay()];
      const found = dailyCountsAgg.find((d) => d._id.date === dateStr);
      dailyCounts.push({
        day: dayName,
        date: dateStr,
        users: found ? found.users : 0,
      });
    }

    return res.json({
      success: true,
      data: dailyCounts,
    });
  } catch (err) {
    console.error("❌ getDailyRegisteredUsers error:", err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
};
// Delete User
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Delete user
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    // Optional: also delete student, education, orders linked to this user
    await Student.deleteMany({ userId: id });
    await Education.deleteMany({ userId: id });
    await Order.deleteMany({ customer_email: deletedUser.email });

    return res.json({
      success: true,
      message: "User and related data deleted successfully",
    });
  } catch (err) {
    console.error("❌ deleteUser error:", err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
};

export {
  addUserFeedback,
  getUserFeedback,
  getUserResume,
  getCompleteUserProfile,
  getAllUsersAdmin,
  getRegisteredUsers,
  getNonRegisteredUsers,
  getExpiredUsers,
  getUsersByState,
  getUsersByCollegeState,
  getDashboardStatsWithComparison,
  getTodayStats,
  getDailyRegisteredUsers,
  deleteUser,
};




// All Users
// const getAllUsersAdmin = async (req, res) => {
//   try {
//     const users = await User.find({isVerified: true}, "-password -otp -otpExpiresAt -refreshToken");

//     const userData = await Promise.all(users.map(async (user) => {
//       const edu = await Education.findOne({ userId: user._id }).select("yearOfPassing collageState");
//       const student = await Student.findOne({ userId: user._id }).select("currentAddress.currentState permanentAddress.birthState");

//       // 🔍 Find latest paid order
//       const order = await Order.findOne({ customer_email: user.email, status: "Paid" }).sort({ createdAt: -1 });

//       // Check if order is expired
//       const currentDate = new Date();
//       let userStatus = "Inactive";
//       let membershipStatus = "Inactive";

//       if (order) {
//         const isExpired = order.endDate && new Date(order.endDate) < currentDate;
//         userStatus = isExpired ? "Expired" : "Active";
//         membershipStatus = isExpired ? "Expired" : "Active";
//       }

//       return {
//          id: user._id,
//         name: user.fullName,
//         email: user.email,
//         phone: user.phone,
//         passingYear: edu?.yearOfPassing || null,
//         collageState: edu?.collageState || "",
//         state: student?.permanentAddress?.birthState || null,
//         status: userStatus,
//         misId: order?.razorpay_payment_id ? generateMsIdFromPayment(order.razorpay_payment_id) : null,
//         membershipStatus: membershipStatus,
//         startDate: order?.createdAt || null,
//         endDate: order?.endDate || null,
//         createdAt: user.createdAt,
//         isVerified: user.isVerified || false,
//       };
//     }));

//     return res.json({ success: true, users: userData });
//   } catch (err) {
//     console.error("❌ getAllUsersAdmin error:", err.message);
//     return res.status(500).json({ success: false, message: err.message });
//   }
// };


// const getRegisteredUsers = async (req, res) => {
//   try {
//     const users = await User.find(
//       {},
//       "-password -otp -otpExpiresAt -refreshToken"
//     );
//     const currentDate = new Date();

//     const userData = [];

//     for (let user of users) {
//       const order = await Order.findOne({
//         customer_email: user.email,
//         status: "Paid",
//       }).sort({ createdAt: -1 });

//       // Only include users with paid orders that are NOT expired
//       if (order) {
//         const isExpired =
//           order.endDate && new Date(order.endDate) < currentDate;

//         if (!isExpired) {
//           const edu = await Education.findOne({ userId: user._id }).select(
//             "yearOfPassing collageState"
//           );
//           const student = await Student.findOne({ userId: user._id }).select(
//             "currentAddress.currentState"
//           );

//           userData.push({
//             id: user._id,
//             name: user.fullName,
//             email: user.email,
//             phone: user.phone,
//             passingYear: edu?.yearOfPassing || null,
//             collageState: edu?.collageState || "",
//             state: student?.permanentAddress?.birthState || null,
//             status: "Active",
//             misId: order?.razorpay_payment_id
//               ? generateMsIdFromPayment(order.razorpay_payment_id)
//               : null,
//             membershipStatus: "Active",
//             startDate: order.createdAt,
//             endDate: order.endDate,
//             createdAt: user.createdAt,
//             isVerified: user.isVerified || false,
//           });
//         }
//       }
//     }

//     return res.json({ success: true, users: userData });
//   } catch (err) {
//     console.error("❌ getRegisteredUsers error:", err.message);
//     return res.status(500).json({ success: false, message: err.message });
//   }
// };


// const getExpiredUsers = async (req, res) => {
//   try {
//     const currentDate = new Date();

//     // Find all orders with paid status and expired endDate
//     const expiredOrders = await Order.find({
//       status: "Paid",
//       endDate: { $lt: currentDate },
//     }).sort({ createdAt: -1 });

//     const userData = [];
//     const processedEmails = new Set(); // To avoid duplicates

//     for (let order of expiredOrders) {
//       // Skip if we've already processed this email
//       if (processedEmails.has(order.customer_email)) {
//         continue;
//       }
//       processedEmails.add(order.customer_email);

//       const user = await User.findOne({
//         email: order.customer_email,
//         isVerified: true,
//       }).select("-password -otp -otpExpiresAt -refreshToken");

//       if (user) {
//         const edu = await Education.findOne({ userId: user._id }).select(
//           "yearOfPassing collageState"
//         );
//         const student = await Student.findOne({ userId: user._id }).select(
//           "currentAddress.currentState"
//         );

//         userData.push({
//           id: user._id,
//           name: user.fullName,
//           email: user.email,
//           phone: user.phone,
//           passingYear: edu?.yearOfPassing || null,
//           collageState: edu?.collageState || "",
//           state: student?.currentAddress?.currentState || null,
//           status: "Expired", // Mark as expired
//           misId: order.razorpay_payment_id
//             ? generateMsIdFromPayment(order.razorpay_payment_id)
//             : null,
//           membershipStatus: "Expired",
//           startDate: order.createdAt || null,
//           endDate: order.endDate || null,
//           createdAt: user.createdAt,
//           isVerified: user.isVerified || false,
//         });
//       }
//     }

//     return res.json({ success: true, users: userData });
//   } catch (err) {
//     console.error("❌ getExpiredUsers error:", err.message);
//     return res.status(500).json({ success: false, message: err.message });
//   }
// };


//const getNonRegisteredUsers = async (req, res) => {
//   try {
//     const users = await User.find(
//       { isVerified: true },
//       "-password -otp -otpExpiresAt -refreshToken"
//     );

//     const userData = [];

//     for (let user of users) {
//       const order = await Order.findOne({
//         customer_email: user.email,
//         status: "Paid",
//       }).sort({ createdAt: -1 });

//       if (!order) {
//         const edu = await Education.findOne({ userId: user._id }).select(
//           "yearOfPassing"
//         );
//         const student = await Student.findOne({ userId: user._id }).select(
//           "permanentAddress.birthState"
//         );

//         userData.push({
//           id: user._id,
//           name: user.fullName,
//           email: user.email,
//           phone: user.phone,
//           passingYear: edu?.yearOfPassing || null,
//           state: student?.permanentAddress?.birthState || null,
//           misId: null, // No paid order, so no MS ID
//           membershipStatus: "Inactive",
//           isVerified: user.isVerified || false,
//           createdAt: user.createdAt,
//         });
//       }
//     }

//     return res.json({ success: true, users: userData });
//   } catch (err) {
//     console.error("❌ getNonRegisteredUsers error:", err.message);
//     return res.status(500).json({ success: false, message: err.message });
//   }
// };


// // Users by State
// const getUsersByState = async (req, res) => {
//   try {
//     const students = await Student.find().populate("userId", "email");

//     const stateData = {};

//     for (let st of students) {
//       const state = st.currentAddress?.currentState || "Unknown";

//       if (!stateData[state]) {
//         stateData[state] = { total: 0, registered: 0, nonRegistered: 0 };
//       }

//       stateData[state].total += 1;

//       // 🔍 check active by Order
//       const order = await Order.findOne({
//         customer_email: st.userId?.email,
//         status: "Paid",
//       }).sort({ createdAt: -1 });

//       if (order) {
//         stateData[state].registered += 1;
//       } else {
//         stateData[state].nonRegistered += 1;
//       }
//     }

//     return res.json({ success: true, states: stateData });
//   } catch (err) {
//     console.error("❌ getUsersByState error:", err.message);
//     return res.status(500).json({ success: false, message: err.message });
//   }
// };

// // Users by College State
// const getUsersByCollegeState = async (req, res) => {
//   try {
//     // Get all education records with collegeState
//     const educations = await Education.find().populate({
//       path: "userId",
//       select: "email",
//     });

//     const collegeStateData = {};

//     for (let edu of educations) {
//       const collegeState = edu.collageState || "Unknown";

//       if (!collegeStateData[collegeState]) {
//         collegeStateData[collegeState] = {
//           total: 0,
//           registered: 0,
//           nonRegistered: 0,
//         };
//       }

//       collegeStateData[collegeState].total += 1;

//       // Check if user has active order (registered)
//       const order = await Order.findOne({
//         customer_email: edu.userId?.email,
//         status: "Paid",
//       }).sort({ createdAt: -1 });

//       if (order) {
//         collegeStateData[collegeState].registered += 1;
//       } else {
//         collegeStateData[collegeState].nonRegistered += 1;
//       }
//     }

//     // Calculate total count of college states
//     const totalCollegeStates = Object.keys(collegeStateData).length;

//     return res.json({
//       success: true,
//       collegeStates: collegeStateData,
//       totalCollegeStates: totalCollegeStates,
//     });
//   } catch (err) {
//     console.error("❌ getUsersByCollegeState error:", err.message);
//     return res.status(500).json({ success: false, message: err.message });
//   }
// };