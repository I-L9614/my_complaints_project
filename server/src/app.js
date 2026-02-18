import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDb } from "./db/connect.js";
import complaintsRouter from "./routes/complaints.routes.js";
import adminRouter from "./routes/admin.routes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true }));

app.use("/api/complaints", complaintsRouter);
app.use("/api/admin", adminRouter);

app.use(errorHandler);

const port = process.env.PORT || 5000;
app.listen(port, async () => {
  await connectDb();
  console.log(`API running on http://localhost:${port}`);
});