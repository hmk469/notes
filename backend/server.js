import express from "express";
import notesRouter from "../backend/routes/notesRoutes.js";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import ratelimit from "./middleware/rateLimiter.js";
import cors from "cors";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

// ✅ Middleware setup
app.use(express.json()); // Needed to parse JSON body
app.use(cors({ origin: "http://localhost:5173" }));
app.use(ratelimit);

// ✅ Correct route path
app.use("/api/notes", notesRouter);

// ✅ 404 fallback
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found" });
});

app.listen(PORT, () => {
  console.log("Server is running on port", PORT);
});
