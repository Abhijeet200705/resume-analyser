const multer = require("multer");

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_UPLOAD_BYTES + 1 },
});

const uploadSingle = (fieldName = "file") => (req, res, next) => {
  upload.single(fieldName)(req, res, (error) => {
    if (error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE") {
      return res.status(413).json({ error: "File size exceeds the 4 MB upload limit." });
    }

    if (req.file && req.file.size > MAX_UPLOAD_BYTES) {
      return res.status(413).json({ error: "File size exceeds the 4 MB upload limit." });
    }

    next(error);
  });
};

module.exports = { uploadSingle };
