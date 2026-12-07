// import getGridFS from "../utils/gridfs";
import { createDownloadStream, createVideo, findVideoById, getAllVideos } from "./video.repo.js";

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

export const streamVideoService = async (id, range) => {
  const video = await findVideoById(id);

  if (!video) {
    const error = new Error("Video not found");
    error.statusCode = 404;
    throw error;
  }

  const gridfsFileId = video.gridfsFileId;

  const fileSize = video.size;

  let start = 0;
  let end = fileSize - 1;
  let statusCode = 200;

  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);

    if (!match || fileSize === 0) {
      const error = new Error("Invalid Range");
      error.statusCode = 416;
      error.contentRange = `bytes */${fileSize}`;
      throw error;
    }

    const [, startValue, endValue] = match;

    if (!startValue && !endValue) {
      const error = new Error("Invalid Range");
      error.statusCode = 416;
      error.contentRange = `bytes */${fileSize}`;
      throw error;
    }

    if (!startValue) {
      const suffixLength = Number(endValue);

      if (!Number.isSafeInteger(suffixLength) || suffixLength <= 0) {
        const error = new Error("Invalid Range");
        error.statusCode = 416;
        error.contentRange = `bytes */${fileSize}`;
        throw error;
      }

      start = Math.max(fileSize - suffixLength, 0);
    } else {
      start = Number(startValue);

      if (!Number.isSafeInteger(start) || start >= fileSize) {
        const error = new Error("Invalid Range");
        error.statusCode = 416;
        error.contentRange = `bytes */${fileSize}`;
        throw error;
      }

      if (endValue) {
        end = Number(endValue);

        if (
          !Number.isSafeInteger(end) ||
          end < start ||
          end >= fileSize
        ) {
          const error = new Error("Invalid Range");
          error.statusCode = 416;
          error.contentRange = `bytes */${fileSize}`;
          throw error;
        }
      }
    }

    statusCode = 206;
  }

  const downloadStream = createDownloadStream(gridfsFileId, {
    start,
    end: end + 1,
  });

  return {
    video,
    downloadStream,
    start,
    end,
    fileSize,
    statusCode,
  };
};