// import getGridFS from "../utils/gridfs";
import { createVideo, getAllVideos } from "./video.repo.js";

export const uploadVideoService = async (data, file) => {
  if (!file) {
    throw new Error("Video file Requied");
  }

  const video = await createVideo({
    title: data.title,
    description: data.description,
    filename: file.filename,
    originalName: file.originalname,
    mimeType: file.mimetype,
    size: file.size,
    gridfsFileId: file.id,
  });
  return video;
};

export const getAllVideosService = async () => {
  return await getAllVideos();
};
