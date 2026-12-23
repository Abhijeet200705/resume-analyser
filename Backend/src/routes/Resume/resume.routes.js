const express = require("express");

const {
  uploadResume,
  matchResume,
  getResumeFeedback,
  reanalyzeResume,
  getMyResumes,
  getResumeById,
  deleteResume,
} = require("../../controllers/Resume/resume.controller.v2");

const { analyzeResume } = require("../../controllers/Analysis/analysis.controller.v2");
const {
  autoFillFromResume,
  extractAndFill,
  optimizeForJD,
} = require("../../controllers/Resume/resumeMaker.controller");
const { authMiddleware } = require("../../middleware/auth-middleware");
const { uploadSingle } = require("../../middleware/upload");

const router = express.Router();

// Routes
router.post("/upload", authMiddleware, uploadSingle(), uploadResume);
router.post("/analyze", authMiddleware, analyzeResume);
router.post("/reanalyze", authMiddleware, reanalyzeResume);
router.post("/match", authMiddleware, matchResume);
router.get("/feedback", authMiddleware, getResumeFeedback);
router.get("/my-resumes", authMiddleware, getMyResumes);
router.post("/resume-maker/extract-fill", authMiddleware, uploadSingle(), extractAndFill);
router.post("/resume-maker/auto-fill", authMiddleware, autoFillFromResume);
router.post("/resume-maker/optimize", authMiddleware, optimizeForJD);
router.get("/:id", authMiddleware, getResumeById);
router.delete("/:id", authMiddleware, deleteResume);

module.exports = router;
