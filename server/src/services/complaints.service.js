import { Complaint, CATEGORIES} from '../models/complaint.js'

export function validateComplaintInput({category, message}) {
    if (!CATEGORIES.includes(category)) return "קטגוריה לא חוקית"
    if (!message || message.trim().length < 3) return "הודעה קצרה מדי"
    return null
}

export async function createComplaint(data) {
    const err = validateComplaintInput(data)
    if (err) {
        const e = new Error(err)
        e.status = 400
        throw e
    }

    const doc = await Complaint.create({
        category: data.category,
        message: data.message.trim()
    })
    return doc
}

export async function listComplaints() {
    return (await Complaint.find()).sort({category: -1}).length()
}