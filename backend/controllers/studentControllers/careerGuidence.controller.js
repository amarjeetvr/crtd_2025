import CareerGuidence from "../../models/studentModels/CareerGuidence.model.js";
import mongoose from "mongoose";
import emitter from '../../Utils/notificationsEmitter.js';
import Order from "../../models/studentModels/Order.js";
import { generateMsIdFromPayment } from "../studentControllers/memberController.js";

// IST Utility Functions (exact same as payment system)
// Convert MongoDB UTC timestamp to IST formatted string (YYYY-MM-DD HH:mm:ss)
const convertUTCToISTString = (utcTimestamp) => {
  const utcDate = new Date(utcTimestamp);
  const istDate = new Date(utcDate.getTime() + (5.5 * 60 * 60 * 1000)); // Add 5.5 hours for IST
  const date = istDate.toISOString().split("T")[0];
  const time = istDate.toISOString().split("T")[1].split(".")[0];
  return `${date} ${time}`;
};

// Function to generate a unique 5-digit ticketId
const generateUniqueTicketId = async () => {
  let ticketId;
  let isUnique = false;

  while (!isUnique) {
    // Generate a random 5-digit number
    ticketId = Math.floor(10000 + Math.random() * 90000).toString();

    // Check if this ticketId already exists in DB
    const existing = await CareerGuidence.findOne({ ticketId });
    if (!existing) {
      isUnique = true;
    }
  }
  return ticketId;
};
const createCareerGuidence = async (req, res) => {
  try {
    const { subject, description, preferredTime, mentor } = req.body;
    const userId = req.userId; // Extracted from JWT middleware
    
    // ✅ Ensure authenticated user
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. User not found.",
      });
    }

    // ✅ Validate required fields
    if (!subject || !description || !preferredTime) {
      return res.status(400).json({
        success: false,
        message: "All the fields are required, please provide them.",
      });
    }

    // ✅ Check if user already has an active career guidance request
    const existingActiveRequest = await CareerGuidence.findOne({
      userId,
      status: { $in: ["Pending", "In Process"] }
    });

    // if (existingActiveRequest) {
    //   return res.status(400).json({
    //     success: false,
    //     message: "You can have only one career guidance at a time. Cancel or complete the previous guidance to request a new one.",
    //   });
    // }

    // ✅ Generate unique ticketId
    const ticketId = await generateUniqueTicketId();

    // ✅ Create new record with updated model
    const careerGuidenceData = new CareerGuidence({
      userId,
      ticketId, // 5-digit unique ticketId
      subject,
      description,
      preferredTime,
      status: "Pending",
      mentor,
    });

    const createdCareerGuidence = await careerGuidenceData.save();

    // Emit SSE event
    try {
      emitter.emit('notification', {
        type: 'ticket',
        title: 'New Ticket Raise',
        summary: `New career guidance ticket (${createdCareerGuidence.ticketId})`,
        time: createdCareerGuidence.createdAt || new Date(),
        link: '/admin/ticket',
        count: 1,
      });
    } catch (e) { /* ignore */ }

    return res.status(201).json({
      success: true,
      message: "Career guidance request created successfully!",
      data: createdCareerGuidence,
    });
  } catch (error) {
    console.error("Career guidance creation error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
const getCareerGuidence = async (req, res) => {
  try {
    const userId = req.userId; // ✅ Extract userId from JWT middleware

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. User not found.",
      });
    }

    // ✅ Fetch all career guidance records for this user, sorted by most recent
    const records = await CareerGuidence.find({ userId }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      message: "Career guidance records fetched successfully.",
      data: records,
    });
  } catch (error) {
    console.error("Error in fetching career guidance records:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
const getAllCareerGuidence = async (req, res) => {
  try {
    // ✅ Pagination setup (default page=1, limit=8)
    const subAdmin = req.subAdmin || null;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const statusFilter = req.query.status; // optional: Pending, "In Process", Completed
    const search = req.query.search ? req.query.search.trim() : null; // optional search across fullName, subject, ticketId
    const startDate = req.query.startDate; // optional start date filter (YYYY-MM-DD)
    const endDate = req.query.endDate; // optional end date filter (YYYY-MM-DD)

    
    // Build aggregation pipeline so we can both filter and get total count after filters
    const pipeline = [];

    // Lookup user to get fullName
    pipeline.push({
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    });
    pipeline.push({ $unwind: { path: "$user", preserveNullAndEmptyArrays: true } });

    // Lookup user education details for subAdmin filtering
    pipeline.push({
      $lookup: {
        from: "educations",
        localField: "userId",
        foreignField: "userId",
        as: "education",
      },
    });
    pipeline.push({ $unwind: { path: "$education", preserveNullAndEmptyArrays: true } });

    // Lookup user student details for birth state
    pipeline.push({
      $lookup: {
        from: "students",
        localField: "userId",
        foreignField: "userId",
        as: "student",
      },
    });
    pipeline.push({ $unwind: { path: "$student", preserveNullAndEmptyArrays: true } });

    // Lookup orders to get msId
    pipeline.push({
      $lookup: {
        from: "orders",
        let: { userEmail: "$user.email" },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  { $eq: ["$customer_email", "$$userEmail"] },
                  { $eq: ["$status", "Paid"] }
                ]
              }
            }
          },
          { $sort: { createdAt: -1 } },
          { $limit: 1 }
        ],
        as: "latestOrder"
      }
    });

    // Lookup career guidance orders to get amount
    pipeline.push({
      $lookup: {
        from: "careerguidanceorders",
        localField: "orderId",
        foreignField: "_id",
        as: "careerGuidanceOrder"
      }
    });
    pipeline.push({ 
      $unwind: { 
        path: "$careerGuidanceOrder", 
        preserveNullAndEmptyArrays: true 
      } 
    });

    // Apply subAdmin filters if subAdmin exists
    if (subAdmin) {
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

    // Apply status filter if provided
    if (statusFilter && statusFilter !== "All") {
      pipeline.push({ $match: { status: statusFilter } });
    }

    // Apply search filter if provided
    let isMsIdSearch = false;
    if (search) {
      // Check if search term looks like MS ID (starts with 85 and is numeric)
      isMsIdSearch = /^85\d+$/.test(search);
      
      if (!isMsIdSearch) {
        // Only apply MongoDB search for non-MS ID searches
        const searchRegex = new RegExp(search, "i");
        pipeline.push({
          $match: {
            $or: [
              { ticketId: { $regex: searchRegex } },
              { subject: { $regex: searchRegex } },
              { "user.fullName": { $regex: searchRegex } }
            ]
          }
        });
      }
      // For MS ID search, we'll get all records and filter after generating MS IDs
    }

    // Apply date range filter if provided - using IST timezone handling
    if (startDate || endDate) {
      const dateMatchConditions = [];
      
      if (startDate) {
        // startDate is in YYYY-MM-DD format from frontend
        const startDateTime = new Date(startDate + "T00:00:00.000Z");
        startDateTime.setTime(startDateTime.getTime() - (5.5 * 60 * 60 * 1000)); // Convert IST to UTC
        
        dateMatchConditions.push({
          createdAt: { $gte: startDateTime }
        });
      }
      
      if (endDate) {
        // endDate is in YYYY-MM-DD format from frontend
        const endDateTime = new Date(endDate + "T23:59:59.999Z");
        endDateTime.setTime(endDateTime.getTime() - (5.5 * 60 * 60 * 1000)); // Convert IST to UTC
        
        dateMatchConditions.push({
          createdAt: { $lte: endDateTime }
        });
      }
      
      // Combine date conditions with $and
      if (dateMatchConditions.length > 0) {
        pipeline.push({ 
          $match: dateMatchConditions.length === 1 ? 
            dateMatchConditions[0] : 
            { $and: dateMatchConditions }
        });
      }
    }

    // Count totalRecords after filters but before pagination
    let countPipeline = [...pipeline];
    countPipeline.push({ $count: "total" });
    
    const countResult = await CareerGuidence.aggregate(countPipeline);
    let totalRecords = countResult.length > 0 ? countResult[0].total : 0;
    
    // For MS ID search, we need to get all records first, then filter and count
    if (isMsIdSearch) {
      // Skip pagination for MS ID search - get all records
      const allRecordsPipeline = [...pipeline];
      allRecordsPipeline.push({ $sort: { createdAt: -1 } });
      allRecordsPipeline.push({
        $project: {
          ticketId: 1,
          subject: 1,
          description: 1,
          status: 1,
          createdAt: 1,
          fullName: "$user.fullName",
          preferredTime: 1,
          email: "$user.email",
          phone: "$user.phone",
          latestOrder: 1,
          amount: "$careerGuidanceOrder.amount",
          mentor: 1,
        },
      });
      
      const allRecords = await CareerGuidence.aggregate(allRecordsPipeline);
      
      // Generate MS IDs and filter
      const searchLower = search.toLowerCase();
      const filteredRecords = allRecords.filter((record) => {
        let msId = null;
        if (record.latestOrder && record.latestOrder.length > 0) {
          const order = record.latestOrder[0];
          if (order.razorpay_payment_id) {
            msId = generateMsIdFromPayment(order.razorpay_payment_id);
          }
        }
        return msId && msId.toLowerCase().includes(searchLower);
      });
      
      // Update total records count for MS ID search
      totalRecords = filteredRecords.length;
      const totalPages = Math.ceil(totalRecords / limit) || 1;
      
      // Apply pagination to filtered results
      const startIndex = (page - 1) * limit;
      const paginatedRecords = filteredRecords.slice(startIndex, startIndex + limit);
      
      // Format the results
      const formattedData = paginatedRecords.map((record) => {
        let msId = null;
        if (record.latestOrder && record.latestOrder.length > 0) {
          const order = record.latestOrder[0];
          if (order.razorpay_payment_id) {
            msId = generateMsIdFromPayment(order.razorpay_payment_id);
          }
        }

        return {
          ticketId: record.ticketId,
          fullName: record.fullName || "Unknown",
          Title: record.subject,
          description: record.description,
          status: record.status,
          createdAt: convertUTCToISTString(record.createdAt),
          preferredTime: record.preferredTime,
          email: record.email || "N/A",
          phone: record.phone || "N/A",
          msId: msId,
          amount: record.amount || null,
          mentor: record.mentor || "Unassigned",
        };
      });
      
      
      
      return res.status(200).json({
        success: true,
        message: "Career guidance records fetched successfully.",
        currentPage: page,
        totalPages,
        totalRecords,
        data: formattedData,
      });
    }
    
    const totalPages = Math.ceil(totalRecords / limit) || 1;

    // Add sorting, skip, limit and projection for the actual data query
    pipeline.push({ $sort: { createdAt: -1 } });
    pipeline.push({ $skip: skip });
    pipeline.push({ $limit: limit });
    pipeline.push({
      $project: {
        ticketId: 1,
        subject: 1,
        description: 1,
        status: 1,
        createdAt: 1,
        fullName: "$user.fullName",
        preferredTime: 1,
        email: "$user.email",
        phone: "$user.phone",
        latestOrder: 1,
        amount: "$careerGuidanceOrder.amount",
        mentor: 1,
      },
    });

    const records = await CareerGuidence.aggregate(pipeline);

    // Transform createdAt into IST YYYY-MM-DD HH:mm:ss string (for pagination)
    const formattedData = records.map((record) => {
      let msId = null;
      if (record.latestOrder && record.latestOrder.length > 0) {
        const order = record.latestOrder[0];
        if (order.razorpay_payment_id) {
          msId = generateMsIdFromPayment(order.razorpay_payment_id);
        }
      }

      return {
        ticketId: record.ticketId,
        fullName: record.fullName || "Unknown",
        Title: record.subject,
        description: record.description,
        status: record.status,
        createdAt: convertUTCToISTString(record.createdAt),
        preferredTime: record.preferredTime,
        email: record.email || "N/A",
        phone: record.phone || "N/A",
        msId: msId,
        amount: record.amount || null,
        mentor: record.mentor || "Unassigned",
      };
    });

    return res.status(200).json({
      success: true,
      message: "Career guidance records fetched successfully.",
      currentPage: page,
      totalPages,
      totalRecords,
      data: formattedData,
    });
  } catch (error) {
    console.error("Error fetching all career guidance records:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
const getTicketHighlights = async (req, res) => {
  try {
    // ✅ 1. Get Current Month date range
    const subAdmin = req.subAdmin || null;
    const now = new Date();
    const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    // ✅ 2. Helper: Get counts for current month with subAdmin filtering
    const getCurrentCounts = async (status = null) => {
      const pipeline = [];

      // Base match for current month
      const baseMatch = {
        createdAt: { $gte: startOfCurrentMonth, $lte: now },
      };
      if (status) baseMatch.status = status;
      
      pipeline.push({ $match: baseMatch });

      // Apply subAdmin filters if subAdmin exists
      if (subAdmin) {
        // Lookup user education details for subAdmin filtering
        pipeline.push({
          $lookup: {
            from: "educations",
            localField: "userId",
            foreignField: "userId",
            as: "education",
          },
        });
        pipeline.push({ $unwind: { path: "$education", preserveNullAndEmptyArrays: true } });

        // Lookup user student details for birth state
        pipeline.push({
          $lookup: {
            from: "students",
            localField: "userId",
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

      pipeline.push({ $count: "total" });
      
      const result = await CareerGuidence.aggregate(pipeline);
      return result.length > 0 ? result[0].total : 0;
    };

    // ✅ 3. Current month counts
    const totalCurrent = await getCurrentCounts();
    const completedCurrent = await getCurrentCounts("Completed");
    const pendingCurrent = await getCurrentCounts("Pending");
    const inProcessCurrent = await getCurrentCounts("In Process");

    // ✅ 4. Get highest month counts for each metric with subAdmin filtering
    const getHighestMonthCount = async (status = null) => {
      const pipeline = [];

      // Base match for status
      const baseMatch = {};
      if (status) baseMatch.status = status;
      
      if (Object.keys(baseMatch).length > 0) {
        pipeline.push({ $match: baseMatch });
      }

      // Apply subAdmin filters if subAdmin exists
      if (subAdmin) {
        // Lookup user education details for subAdmin filtering
        pipeline.push({
          $lookup: {
            from: "educations",
            localField: "userId",
            foreignField: "userId",
            as: "education",
          },
        });
        pipeline.push({ $unwind: { path: "$education", preserveNullAndEmptyArrays: true } });

        // Lookup user student details for birth state
        pipeline.push({
          $lookup: {
            from: "students",
            localField: "userId",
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

      // Group by month and year, then sort by count
      pipeline.push({
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          count: { $sum: 1 },
        },
      });
      pipeline.push({ $sort: { count: -1 } });
      pipeline.push({ $limit: 1 });

      const result = await CareerGuidence.aggregate(pipeline);
      return result.length > 0 ? result[0].count : 0;
    };

    const totalHighest = await getHighestMonthCount();
    const completedHighest = await getHighestMonthCount("Completed");
    const pendingHighest = await getHighestMonthCount("Pending");
    const inProcessHighest = await getHighestMonthCount("In Process");

    // ✅ 5. Comparison formula: current vs highest
    const getComparison = (current, highest) => {
      if (highest === 0 && current > 0) return 100;
      if (highest === 0 && current === 0) return 0;
      return ((current / highest) * 100).toFixed(2);
    };

    // ✅ 6. Prepare Response
    const response = {
      totalTickets: {
        count: totalCurrent,
        highest: totalHighest,
        comparison: getComparison(totalCurrent, totalHighest),
      },
      completedTickets: {
        count: completedCurrent,
        highest: completedHighest,
        comparison: getComparison(completedCurrent, completedHighest),
      },
      pendingTickets: {
        count: pendingCurrent,
        highest: pendingHighest,
        comparison: getComparison(pendingCurrent, pendingHighest),
      },
      inProcessTickets: {
        count: inProcessCurrent,
        highest: inProcessHighest,
        comparison: getComparison(inProcessCurrent, inProcessHighest),
      },
    };

    // ✅ 7. Send response
    return res.status(200).json({
      success: true,
      message:
        "Ticket highlights with highest month comparison fetched successfully",
      data: response,
    });
  } catch (error) {
    console.error("Error fetching ticket highlights:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
const updateStatus = async (req, res) => {
  try {
    const { ticketId, status } = req.body;

    // Validate inputs
    if (!ticketId || !status) {
      return res.status(400).json({
        success: false,
        message: "ticketId and status are required",
      });
    }

    // Check if status is valid as per schema enum
    const validStatuses = ["Pending", "In Process", "Completed"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    // Find record by ticketId and update status
    const updatedRecord = await CareerGuidence.findOneAndUpdate(
      { ticketId },
      { status },
      { new: true } // return updated document
    );

    if (!updatedRecord) {
      return res.status(404).json({
        success: false,
        message: "Career guidance record not found with this ticketId",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Status updated successfully",
      data: updatedRecord,
    });
  } catch (error) {
    console.error("Error updating status:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const getDashboardData = async (req, res) => {
  try {
    const subAdmin = req.subAdmin || null;
    
    // Build aggregation pipeline for all data (no pagination)
    const pipeline = [];

    // Lookup user to get fullName
    pipeline.push({
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    });
    pipeline.push({ $unwind: { path: "$user", preserveNullAndEmptyArrays: true } });

    // Lookup user education details for subAdmin filtering
    pipeline.push({
      $lookup: {
        from: "educations",
        localField: "userId",
        foreignField: "userId",
        as: "education",
      },
    });
    pipeline.push({ $unwind: { path: "$education", preserveNullAndEmptyArrays: true } });

    // Lookup user student details for birth state
    pipeline.push({
      $lookup: {
        from: "students",
        localField: "userId",
        foreignField: "userId",
        as: "student",
      },
    });
    pipeline.push({ $unwind: { path: "$student", preserveNullAndEmptyArrays: true } });

    // Lookup orders to get msId
    pipeline.push({
      $lookup: {
        from: "orders",
        let: { userEmail: "$user.email" },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  { $eq: ["$customer_email", "$$userEmail"] },
                  { $eq: ["$status", "Paid"] }
                ]
              }
            }
          },
          { $sort: { createdAt: -1 } },
          { $limit: 1 }
        ],
        as: "latestOrder"
      }
    });

    // Lookup career guidance orders to get amount
    pipeline.push({
      $lookup: {
        from: "careerguidanceorders",
        localField: "orderId",
        foreignField: "_id",
        as: "careerGuidanceOrder"
      }
    });
    pipeline.push({ 
      $unwind: { 
        path: "$careerGuidanceOrder", 
        preserveNullAndEmptyArrays: true 
      } 
    });

    // Apply subAdmin filters if subAdmin exists
    if (subAdmin) {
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

    // Add sorting and projection (NO pagination limits)
    pipeline.push({ $sort: { createdAt: -1 } });
    pipeline.push({
      $project: {
        ticketId: 1,
        subject: 1,
        description: 1,
        status: 1,
        createdAt: 1,
        fullName: "$user.fullName",
        preferredTime: 1,
        email: "$user.email",
        phone: "$user.phone",
        latestOrder: 1,
        amount: "$careerGuidanceOrder.amount",
        mentor: 1,
      },
    });

    const records = await CareerGuidence.aggregate(pipeline);

    // Transform createdAt into IST YYYY-MM-DD HH:mm:ss string (for dashboard)
    const formattedData = records.map((record) => {
      let msId = null;
      if (record.latestOrder && record.latestOrder.length > 0) {
        const order = record.latestOrder[0];
        if (order.razorpay_payment_id) {
          msId = generateMsIdFromPayment(order.razorpay_payment_id);
        }
      }

      return {
        ticketId: record.ticketId,
        fullName: record.fullName || "Unknown",
        Title: record.subject,
        description: record.description,
        status: record.status,
        createdAt: convertUTCToISTString(record.createdAt),
        preferredTime: record.preferredTime,
        email: record.email || "N/A",
        phone: record.phone || "N/A",
        msId: msId,
        amount: record.amount || null,
        mentor: record.mentor || "Unassigned",
      };
    });

    return res.status(200).json({
      success: true,
      message: "Dashboard data fetched successfully.",
      data: formattedData,
    });
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const deleteCareerGuidence = async (req, res) => {
  try {
    const { id } = req.params; // ticket ID from URL params
    const userId = req.userId.toString(); // extracted from JWT middleware
    
    // ✅ Ensure authenticated user
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. User not found.",
      });
    }

    // ✅ Find the career guidance request
    const careerGuidence = await CareerGuidence.findById(id);

    if (!careerGuidence) {
      return res.status(404).json({
        success: false,
        message: "Career guidance request not found.",
      });
    }

    // ✅ Ensure user owns this request
    if (careerGuidence.userId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this request.",
      });
    }

    // ✅ Delete the request
    await CareerGuidence.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Career guidance request deleted successfully.",
    });
  } catch (error) {
    console.error("Career guidance deletion error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};


export {
  createCareerGuidence,
  getCareerGuidence,
  getAllCareerGuidence,
  getDashboardData,
  getTicketHighlights,
  updateStatus,
  deleteCareerGuidence
};
