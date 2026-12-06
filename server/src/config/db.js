import mongoose from "mongoose";
import { initGridFS } from "../utils/gridfs.js";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connect successfully");
    initGridFS(conn.connection);
  } catch (error) {
    console.error(error?.message || "MongoDb connect failed");
    process.exit(1);
  }
};

export default connectDB;
