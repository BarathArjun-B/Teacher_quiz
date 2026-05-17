import express from "express";
import { downloadReport, getSubmission, listQuizSubmissions, submitQuiz } from "../controllers/submissionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/:quizId", submitQuiz);
router.get("/result/:id", getSubmission);
router.get("/result/:id/report", downloadReport);
router.get("/:quizId", protect, listQuizSubmissions);

export default router;
