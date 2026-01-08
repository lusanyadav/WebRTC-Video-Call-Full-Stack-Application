import mongoose from "mongoose";
import { meetingSchema } from "../schemas/meeting.schema.js";

export const Meeting = mongoose.model("Meeting", meetingSchema);