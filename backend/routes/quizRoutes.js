import express from "express";
import { analytics, createQuiz, deleteQuiz, getPublicQuiz, getQuizForTeacher, listTeacherQuizzes } from "../controllers/quizController.js";
import { protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", protect, listTeacherQuizzes);
router.post("/", protect, upload.array("documents", 6), createQuiz);
router.get("/analytics/summary", protect, analytics);
router.get("/teacher/:id", protect, getQuizForTeacher);
router.get("/public/:shareLink", getPublicQuiz);
router.delete("/:id", protect, deleteQuiz);

export default router;
