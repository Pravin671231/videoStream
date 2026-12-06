import { getAllVideosService, uploadVideoService } from "./video.service.js";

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
