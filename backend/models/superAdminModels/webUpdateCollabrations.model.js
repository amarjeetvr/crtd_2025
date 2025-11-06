import mongoose from "mongoose";

const collaborationSchema = new mongoose.Schema({
    totalCollaborations: {
        type: Number,
        required: true,
        default: 20,
    }
},{timestamps: true});


const Collaborations = mongoose.model("Collaborations", collaborationSchema);
export default Collaborations;