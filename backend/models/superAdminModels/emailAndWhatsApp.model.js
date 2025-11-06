import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
    {
        userId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        },
        whatsAppMessage:{
            type:String,
            default:""
        },
        emailMessage:{
            type:String,
            default:""
        }
    },
    {timestamps:true});

const EmailNotification = mongoose.model("EmailNotification",notificationSchema);
export default EmailNotification;