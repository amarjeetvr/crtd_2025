import mongoose from 'mongoose';


const careerGuidenceSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // ✅ Updated reference
    required: true
  },
  ticketId:{
    type:String,
    unique:true
  },
  subject: {
    type:String,
    required: true,
    trim: true
  },
  preferredTime: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ["Pending", "Completed"],
    default: "Pending" 
  },
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "CareerGuidanceOrder"
  },
  mentor: {
    type: String,
    default: ""
  }
}, { timestamps: true });

const CareerGuidence = mongoose.model('CareerGuidence', careerGuidenceSchema);
export default CareerGuidence;
