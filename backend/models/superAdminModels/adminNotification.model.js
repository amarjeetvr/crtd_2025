import mongoose from 'mongoose';

const AdminNotificationSchema = new mongoose.Schema({
  adminId: { type: String, required: true },
  dateKey: { type: String, required: true }, // YYYY-MM-DD
  seenIds: { type: [String], default: [] },
}, { timestamps: true });

AdminNotificationSchema.index({ adminId: 1, dateKey: 1 }, { unique: true });

const AdminNotification = mongoose.model('AdminNotification', AdminNotificationSchema);
export default AdminNotification;
