import mongoose from "mongoose";

const answerSchema = new mongoose.Schema(
  {
    questionId: String,
    selectedOption: Number,
    isCorrect: Boolean
  },
  { _id: false }
);

const submissionSchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true },
    quizId: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz", required: true },
    score: { type: Number, required: true },
    percentage: { type: Number, required: true },
    answers: [answerSchema],
    teacherRemarks: String,
    submittedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model("Submission", submissionSchema);
