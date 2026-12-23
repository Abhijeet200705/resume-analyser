const express = require("express");
const router = express.Router();

const { authMiddleware } = require("../../middleware/auth-middleware");

const {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
  getMyJobs,
  toggleJobHiredStatus,
  extractJDText
} = require("../../controllers/Jobs/job.controller");


const { uploadSingle } = require("../../middleware/upload");

// Public
router.get("/", getJobs);
router.get("/user/my-jobs", authMiddleware, getMyJobs);
router.get("/:id", getJobById);

// Protected
router.post("/extract-jd", authMiddleware, uploadSingle(), extractJDText);
router.post("/", authMiddleware, uploadSingle(), createJob);

router.put("/:id", authMiddleware, uploadSingle(), updateJob);
router.patch("/:id/hired", authMiddleware, toggleJobHiredStatus);
router.delete("/:id", authMiddleware, deleteJob);

module.exports = router;
