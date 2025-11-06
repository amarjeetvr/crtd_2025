
import FresherJob from "../../models/superAdminModels/webUpdateFresherjob.model.js";

// ✅ Create Job
const createJob = async (req, res) => {
  try {
    let { role, description, openings, clientCompanies,  location,  packageMin, packageMax,  requiredSkills } = req.body;

    // ✅ Validate required fields
    if (
      !role || !description ||!openings || !clientCompanies || !location || !packageMin || !packageMax || !requiredSkills
    ) {
      return res.status(400).json({
        success: false,
        message:
          "All fields (role, description, openings, clientCompanies, location, packageMin, packageMax, requiredSkills) are required",
      });
    }
   if (typeof openings === "string") openings = Number(openings);
    if (typeof clientCompanies === "string") clientCompanies = Number(clientCompanies);
    if (typeof packageMin === "string") packageMin = Number(packageMin);
    if (typeof packageMax === "string") packageMax = Number(packageMax);
   
    if (openings <= 0 || clientCompanies <= 0) {
      return res.status(400).json({
        success: false,
        message: "Openings and clientCompanies must be greater than 0",
      });
    }

    // ✅ Validate package range
    if (packageMin > packageMax) {
      return res.status(400).json({
        success: false,
        message: "packageMin cannot be greater than packageMax",
      });
    }

    // ✅ Validate requiredSkills (must be array with at least 1 skill)
    if (!Array.isArray(requiredSkills) || requiredSkills.length === 0) {
      return res.status(400).json({
        success: false,
        message: "requiredSkills must be a non-empty array",
      });
    }
    // ✅ Create new job
    const newJob = await FresherJob.create({
      role: role.trim(),
      description: description.trim(),
      openings,
      clientCompanies,
      location: location.trim(),
      packageMin,
      packageMax,
      requiredSkills: requiredSkills.map((s) => s.trim()),
    });

    // ✅ Return success response
    return res.status(201).json({
      success: true,
      message: "Job created successfully",
      data: {
        id: newJob._id,
        role: newJob.role,
        description: newJob.description,
        openings: newJob.openings,
        clientCompanies: newJob.clientCompanies,
        location: newJob.location,
        packageMin:newJob.packageMin,
        packageMax:newJob.packageMax,
        requiredSkills: newJob.requiredSkills,
      },
    });
  } catch (error) {
    console.error("Error in createJob:", error);

    // ✅ Handle duplicate key errors explicitly
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Duplicate entry detected",
        error: error.keyValue,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error while creating job",
      error: error.message,
    });
  }
};


// ✅ Update Job (using findByIdAndUpdate)
const updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    let { role, description, openings, clientCompanies,  location,  packageMin, packageMax, status, requiredSkills } = req.body;

    // ✅ Validation for requiredSkills if provided
    if (requiredSkills && (!Array.isArray(requiredSkills) || requiredSkills.length === 0)) {
      return res.status(400).json({
        success: false,
        message: "requiredSkills must be a non-empty array",
      });
    }

    const updateFields = {};

if (role) updateFields.role = role.trim();
if (description) updateFields.description = description.trim();
if (openings) updateFields.openings = openings;
if (clientCompanies) updateFields.clientCompanies = clientCompanies;
if (location) updateFields.location = location.trim();
if (packageMin) updateFields.packageMin = packageMin;
if (packageMax) updateFields.packageMax = packageMax;
if(status) updateFields.status=status;
if (requiredSkills) {
  updateFields.requiredSkills = requiredSkills.map((s) => s.trim());
}


const updatedJob = await FresherJob.findByIdAndUpdate(
  id,
  updateFields,
  { new: true, runValidators: true } 
);

    if (!updatedJob) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Job updated successfully",
      data: updatedJob,
    });
  } catch (error) {
    console.error("Error in updateJob:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while updating job",
      error: error.message,
    });
  }
};


const deleteJob = async(req,res)=>{
    try{
        const {id}=req.params;
        const deletedjob=await FresherJob.findByIdAndDelete(id);
        if(!deletedjob){
            return res.status(404).json({success:false,message:"job not found"});
        }
        return  res.status(200).json({success:true, message: "Job deleted successfully" ,deletedid:id});
    }
    catch(error){
        console.log("error in deleting job",error)
res.status(500).json({success:false, message: "Error deleting job", error: error.message });
    }
}

// ✅ Get all jobs with pagination
const getAllFreshersJobs = async (req, res) => {
  try {
    let { page, pageSize } = req.query;
    page = parseInt(page) || 1;   
    pageSize = parseInt(pageSize) || 5;
    const limit = pageSize;
    const skip = (page - 1) * limit;

    // ✅ Count total jobs for pagination info
    const totalCount = await FresherJob.countDocuments();


    const getalljobs= await FresherJob.find({}).select("openings clientCompanies");
    let totalopenings=0;
    let totalclients=0;
    getalljobs.forEach(job=>{
      totalopenings+=job.openings;
      totalclients+=job.clientCompanies;
    })

    // ✅ Fetch jobs with pagination (latest first)
    const jobs = await FresherJob.find({})
      .select("role description openings clientCompanies location packageMin packageMax requiredSkills createdAt status")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

      //all data 
      const alldata=await FresherJob.find({status:"Active"}).sort({createdAt:-1});


    // ✅ Calculate serial number start
    const serialStart = skip + 1;

    return res.status(200).json({
      success: true,
      message: "Jobs fetched successfully",
      pagination: {
        totalRecords: totalCount,
        currentPage: page,
        totalPages: Math.ceil(totalCount / limit),
        pageSize: limit,
        totalclients:totalclients,
        totalopenings:totalopenings
      },
      data: jobs.map((job, index) => ({
        serialNo: serialStart + index,
        id: job._id,
        role: job.role,
        description: job.description,
        openings: job.openings,
        clientCompanies: job.clientCompanies,
        location: job.location,
         packageMin:job.packageMin,
        packageMax:job.packageMax,
        requiredSkills: job.requiredSkills,
        createdAt: job.createdAt,
        status:job.status,
      })),
      alldata:alldata,
    });
  } catch (error) {
    console.error("Error in getAllJobs:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching jobs",
      error: error.message,
    });
  }
};


export {updateJob,deleteJob,getAllFreshersJobs,createJob};
