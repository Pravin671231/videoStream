import mongoose, { model, Schema } from "mongoose";

const VideoSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  filename: { type: String, required: true },
  originalName: { type: String, required: true },
  mimeType: { type: String, required: true },
  size: { type: Number, required: true },
  thumbnail: { type: String },
  gridfsFileId: { type: mongoose.Schema.Types.ObjectId, required: true },
});

const Video = model("Video", VideoSchema);

export default Video;
