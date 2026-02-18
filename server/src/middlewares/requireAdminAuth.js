import jwt from "jsonwebtoken"

export function requireAdminAuth(req,res,next) {
    const auth = req.headers.authorization || ""
    const parts = auth.split(" ")
    const token = parts.length === 2 ? parts[1] : null

    if (!token) return res.status(401).json({error: "Missing token"})

    try {
        const payload = jwt.verify(token, process.env.JET_SECRET)
        if (payload.role !== "admin") return res.status(403).json({error: "Forbidden"})
            next()
    } catch {
        return res.status(401).json({error: "Invalid token"})
    }
}