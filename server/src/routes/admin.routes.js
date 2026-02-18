import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/login", (req, res) => {
  const { password } = req.body || {};
  if (!password) return res.status(400).json({ error: "חסרה סיסמה" });

  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "סיסמה שגויה" });
  }

  const token = jwt.sign(
    { role: "admin" },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES || "2h" }
  );

  res.json({ ok: true, token });
});

export default router;