import multer from "multer";
import { randomUUID } from "crypto";
import getGridFS from "../utils/gridfs.js";

const MAX_FILE_SIZE = 80 * 1024 * 1024; //80MB limit

const storage = {
  _handleFile(req, file, cb) {
    const bucket = getGridFS();
    const filename = `${randomUUID()}-${file.originalname}`;

    const uploadStream = bucket.openUploadStream(filename, {
      contentType: file.mimetype,
    });

    file.stream.pipe(uploadStream);

    uploadStream.once("error", (err) => {
      cb(err);
    });

    uploadStream.once("finish", () => {
      cb(null, {
        id: uploadStream.id,
        filename: uploadStream.filename,
        size: uploadStream.length,
      });
    });
  },

  //   _removeFile(req, file, cb) {
  //     getGridFS()
  //       .delete(file.id)
  //       .then(() => cb(null))
  //       .catch((err) => cb(err));
  //   },
};

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("video/")) {
    cb(null, true);
  } else {
    cb(new Error("Only video files are allowed!"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fieldSize: MAX_FILE_SIZE, files: 1 },
});

export const uploadVideo = upload.single("video");
