import crypto from "crypto";
import Quiz from "../models/Quiz.js";
import Submission from "../models/Submission.js";
import { localUploadDocument, validateExternalLink } from "../services/linkService.js";

function shareId() {
  return crypto.randomBytes(5).toString("hex");
}

export async function createQuiz(req, res) {
  const body = req.body;
  const externalLinks = Array.isArray(body.externalLinks) ? body.externalLinks : body.externalLinks ? [body.externalLinks] : [];
  const uploadedDocuments = [];

  if (req.files?.length) {
    req.files.forEach((file) => uploadedDocuments.push(localUploadDocument(file, req)));
  }
  for (const link of externalLinks) {
    uploadedDocuments.push(await validateExternalLink(link));
  }

  const questions = typeof body.questions === "string" ? JSON.parse(body.questions || "[]") : body.questions || [];
  const quiz = await Quiz.create({
    title: body.title,
    description: body.description,
    subject: body.subject,
    classLevel: body.classLevel,
    questions,
    uploadedDocuments,
    expiresAt: body.expiresAt || undefined,
    timerMinutes: body.timerMinutes || 15,
    instantFeedback: body.instantFeedback !== "false",
    shareLink: shareId(),
    createdBy: req.user._id
  });
  res.status(201).json(quiz);
}

export async function listTeacherQuizzes(req, res) {
  const quizzes = await Quiz.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
  res.json(quizzes);
}

export async function getQuizForTeacher(req, res) {
  const quiz = await Quiz.findOne({ _id: req.params.id, createdBy: req.user._id });
  if (!quiz) return res.status(404).json({ message: "Quiz not found" });
  res.json(quiz);
}

export async function getPublicQuiz(req, res) {
  const quiz = await Quiz.findOne({ shareLink: req.params.shareLink });
  if (!quiz) return res.status(404).json({ code: "INVALID_LINK", message: "This quiz link is invalid or the quiz was deleted." });
  if (quiz.expiresAt && new Date(quiz.expiresAt) < new Date()) {
    return res.status(410).json({ code: "EXPIRED_LINK", message: "This quiz link has expired." });
  }
  res.json(quiz);
}

export async function deleteQuiz(req, res) {
  const quiz = await Quiz.findOneAndDelete({ _id: req.params.id, createdBy: req.user._id });
  if (!quiz) return res.status(404).json({ message: "Quiz not found" });
  await Submission.deleteMany({ quizId: quiz._id });
  res.json({ message: "Quiz and related submissions deleted" });
}

export async function analytics(req, res) {
  const quizzes = await Quiz.find({ createdBy: req.user._id });
  const quizIds = quizzes.map((quiz) => quiz._id);
  const submissions = await Submission.find({ quizId: { $in: quizIds } }).populate("quizId", "title subject");
  const average = submissions.length ? Math.round(submissions.reduce((sum, item) => sum + item.percentage, 0) / submissions.length) : 0;
  res.json({ totalQuizzes: quizzes.length, totalSubmissions: submissions.length, averageScore: average, submissions });
}
