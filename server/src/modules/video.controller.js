import {
  getAllVideosService,
  streamVideoService,
  uploadVideoService,
} from "./video.service.js";

export const uploadVideoController = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      //   if (req.file?.id) {
      //     await import("../utils/gridfs.js").then(({ default: getGridFS }) =>
      //       getGridFS().delete(req.file.id)
      //     );
      //   }

      return res.status(400).json({
        success: false,
        message: "Title and description are required",
      });
    }

    const video = await uploadVideoService({ title, description }, req.file);

    return res.status(201).json({
      success: true,
      message: "Video uploaded successfully",
      data: video,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllVideosController = async (req, res) => {
  try {
    const videos = await getAllVideosService();

    return res.status(200).json({
      success: true,
      data: videos,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const streamVideoController = async (req, res, next) => {
  try {
    const id = req.params.id;
    const range = req.headers.range;

    const result = await streamVideoService(id, range);

    const { video, downloadStream, start, end, fileSize, statusCode } = result;

    res.status(statusCode);

    res.set({
      "Content-Type": video.mimeType,
      "Accept-Ranges": "bytes",
      "Content-Length": end - start + 1,
    });

    if (statusCode === 206) {
      res.set("Content-Range", `bytes ${start}-${end}/${fileSize}`);
    }

    downloadStream.on("error", (error) => {
      if (!res.headersSent) {
        next(error);
      } else {
        res.destroy(error);
      }
    });

    downloadStream.pipe(res);
  } catch (error) {
    if (error.contentRange) {
      res.set("Content-Range", error.contentRange);
    }

    next(error);
  }
};
