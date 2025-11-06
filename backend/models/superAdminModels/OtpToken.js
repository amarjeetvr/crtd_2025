import mongoose from 'mongoose';


const OtpTokenSchema = new mongoose.Schema(
{
email: { type: String, required: true, lowercase: true, index: true },
otpHash: { type: String, required: true },
expiresAt: { type: Date, required: true },
attemptsLeft: { type: Number, default: 5 }
},
{ timestamps: true }
);


// Optional TTL index (auto-remove after expiry window)
OtpTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });


export const OtpToken = mongoose.model('OtpToken', OtpTokenSchema);