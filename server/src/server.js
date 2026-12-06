import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import videoRoute from "./modules/video.routes.js";
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

connectDB();

app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
// health route
app.use("/api/health", (req, res) => {
  res.send("Server is up and running");
});
// video route

app.use("/api/videos", videoRoute);

app.listen(port, () => {
  console.log(`Server running Port: ${port}`);
});
