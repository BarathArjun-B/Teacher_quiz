import Quiz from "../models/Quiz.js";
import Submission from "../models/Submission.js";

export async function getDashboard(req, res) {
  const quizzes = await Quiz.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
  const quizIds = quizzes.map((quiz) => quiz._id);
  const submissions = await Submission.find({ quizId: { $in: quizIds } })
    .sort({ submittedAt: -1 })
    .limit(20)
    .populate("quizId", "title subject");
  const averageScore = submissions.length
    ? Math.round(submissions.reduce((sum, item) => sum + item.percentage, 0) / submissions.length)
    : 0;

  res.json({
    teacher: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      profilePicture: req.user.profilePicture
    },
    totalQuizzes: quizzes.length,
    totalSubmissions: submissions.length,
    averageScore,
    quizzes,
    submissions
  });
}
