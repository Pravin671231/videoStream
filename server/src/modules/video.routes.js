import { Router } from "express";
import { uploadVideo } from "../middlewares/upload.middleware.js";
import {
  getAllVideosController,
  uploadVideoController,
} from "./video.controller.js";

const router = Router();

router.post("/upload", uploadVideo, uploadVideoController);
router.get("/", getAllVideosController);

export default router;
