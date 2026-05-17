import Quiz from "../models/Quiz.js";
import Submission from "../models/Submission.js";
import { createSubmissionReport } from "../services/reportService.js";

export async function submitQuiz(req, res) {
  const { studentName, answers = [] } = req.body;
  const quiz = await Quiz.findById(req.params.quizId);
  if (!quiz) return res.status(404).json({ message: "Quiz not found" });

  const reviewed = quiz.questions.map((question) => {
    const selected = answers.find((item) => item.questionId === String(question._id));
    const selectedOption = Number.isInteger(selected?.selectedOption) ? selected.selectedOption : -1;
    return {
      questionId: String(question._id),
      selectedOption,
      isCorrect: selectedOption === question.correctAnswer
    };
  });
  const score = reviewed.filter((item) => item.isCorrect).length;
  const percentage = quiz.questions.length ? Math.round((score / quiz.questions.length) * 100) : 0;
  const submission = await Submission.create({ studentName, quizId: quiz._id, score, percentage, answers: reviewed });
  res.status(201).json({ submission, quiz });
}

export async function getSubmission(req, res) {
  const submission = await Submission.findById(req.params.id);
  if (!submission) return res.status(404).json({ message: "Submission not found" });
  const quiz = await Quiz.findById(submission.quizId);
  res.json({ submission, quiz });
}

export async function listQuizSubmissions(req, res) {
  const quiz = await Quiz.findOne({ _id: req.params.quizId, createdBy: req.user._id });
  if (!quiz) return res.status(404).json({ message: "Quiz not found" });
  const submissions = await Submission.find({ quizId: quiz._id }).sort({ submittedAt: -1 });
  res.json(submissions);
}

export async function downloadReport(req, res) {
  const submission = await Submission.findById(req.params.id);
  if (!submission) return res.status(404).json({ message: "Submission not found" });
  const quiz = await Quiz.findById(submission.quizId).populate("createdBy", "name email");
  const buffer = await createSubmissionReport({ submission, quiz });
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename=smartquiz-report-${submission._id}.pdf`);
  res.send(buffer);
}
