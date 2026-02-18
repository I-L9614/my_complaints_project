import express from 'express' 
import { createComplaint, listComplaints } from "../services/complaints.service.js"
import { requireAdminAuth } from "../middlewares/requireAdminAuth.js"

const router = express.Router()

router.post('/', async (req,res,next) => {
    try {
        const saved = await createComplaint(req.body)
        res.status(201).json({
            id: saved_id,
            category: saved.category,
            message:saved.message,
            createdAt: saved.createdAt
        })
    } catch (err) {
        next(err)
    }
})

router.get('/', requireAdminAuth, async (req,res,next) => {
    try {
        const list = await listComplaints()
        res.json(list)
    } catch (err) {
        next(err)
    }
})

export default router