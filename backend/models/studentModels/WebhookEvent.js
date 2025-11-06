import mongoose from 'mongoose';

const webhookEventSchema = new mongoose.Schema({
  event: String,
  payload: Object,
  raw: Object,
  verified: Boolean,
  ip: String,
  headers: Object,
  receivedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('WebhookEvent', webhookEventSchema);