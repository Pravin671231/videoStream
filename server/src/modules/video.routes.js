import { Router } from "express";
import { uploadVideo } from "../middlewares/upload.middleware.js";
import {
  getAllVideosController,
  streamVideoController ,
  uploadVideoController,
} from "./video.controller.js";

const router = Router();

router.post("/upload", uploadVideo, uploadVideoController);
router.get("/", getAllVideosController);
router.get("/:id/stream", streamVideoController );

export default router;
