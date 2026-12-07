import getGridFS from "../utils/gridfs.js";
import Video from "./video.model.js";

export const createVideo = async (data) => {
  return await Video.create(data);
};

export const getAllVideos = async () => {
  return await Video.find().sort({ createdAt: -1 });
};


export const findVideoById=async (id) => {
  return await Video.findById(id).lean()
}

export const createDownloadStream = (gridfsFileId, options = {}) => {
  const bucket = getGridFS();

  return bucket.openDownloadStream(
    gridfsFileId,
    options
  );
};