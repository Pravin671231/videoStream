import mongoose from "mongoose";
import { GridFSBucket } from "mongodb";

let gfsBucket;

export const initGridFS = (connection) => {
  if (connection.readyState !== 1) {
    throw new Error("Mongodb is not Connected");
  }
  gfsBucket = new GridFSBucket(connection.db, { bucketName: "Videos" });

  console.log("GridFS initialized successfully");
};

export const getGridFS = () => {
  if (!gfsBucket) {
    throw new Error("GridFS is not initialized");
  }
  return gfsBucket;
};

export default getGridFS;
