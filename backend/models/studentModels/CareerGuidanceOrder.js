import mongoose from 'mongoose';

const CareerGuidanceOrderSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
  },
  ticketId: { 
    type: String, 
    required: true, 
    unique: true 
  },
  
  // Payment fields
  amount: { type: Number, required: true },
  razorpay_order_id: { type: String, required: true, unique: true },
  razorpay_payment_id: String,
  razorpay_signature: String,
  status: { 
    type: String, 
    enum: ['Pending', 'Paid', 'Failed'], 
    default: 'Paid' 
  },
  
  // Customer details
  customer_email: String,
  customer_name: String,
  
  // Career guidance details (from payment notes)
  subject: { type: String, required: true },
  description: { type: String, required: true },
  preferredTime: { type: String, required: true },
  
  paymentMethod: String,
  paymentDetails: Object,
  state: String,
  
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('CareerGuidanceOrder', CareerGuidanceOrderSchema);
