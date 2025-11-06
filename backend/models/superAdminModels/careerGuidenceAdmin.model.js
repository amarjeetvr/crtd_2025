import mongoose from "mongoose";

// Sub schema for subject
const subjectSchema = new mongoose.Schema({
    title:{
        type:String,
        trim:true
    },
    benefits:{
        type:[String],
        trim:true
    }
  },
  //{ _id: false } we don't need this as we want seprate id for updation and deletion
)

// Sub schema for time Slot
const timeSlotSchema = new mongoose.Schema({
    shift:{
        type:String,
        trim:true
    },
    time:{
        type:String,
        trim:true
    }
 },
  //{ _id: false } we don't need this as we want seprate id for updation and deletion
)

// Sub schema for mentors
const mentorSchema = new mongoose.Schema({
    name:{
        type:String,
        trim:true
    },
    role:{
        type:String,
        trim:true
    }
  },
//   { _id: false }  we want seprate id for each 
)

const adminCareerGuidanceSchema = new mongoose.Schema({
    subject:[subjectSchema],
    timeSlots:[timeSlotSchema],
    mentors:[mentorSchema],
    pricing:{
        type:Number,
        default:0
    }
},{timestamps:true});

const AdminCareerGuidance = mongoose.model("AdminCareerGuidance",adminCareerGuidanceSchema);
export default AdminCareerGuidance;