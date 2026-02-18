import mongoose from "mongoose";

const allowedCategories = ["אחר","פקודות","ציוד","אוכל"]

const complaintSchema = new mongoose.Schema(
    {
        category: {type:String, enum:allowedCategories, required: true},
        message: {type: String, required: true, minlength: 3}
    },
    { timestamp: {createdAt: true, updatedAt: false}}
)

export const Complaint = mongoose.model("Complaint", complaintSchema)
export const CATEGORIES = allowedCategories