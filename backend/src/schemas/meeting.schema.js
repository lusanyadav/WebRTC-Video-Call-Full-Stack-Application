import mongoose from "mongoose";
const Schema = mongoose.Schema;

export const meetingSchema = new Schema({
    user_id: {
        type: String
    },
    meetingCode: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now,
        required: true
    }

}, { timeStamps: true });