import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    options: [{ type: String, required: true }],
    correctAnswer: { type: Number, required: true },
    explanation: String
  },
  { _id: true }
);

const documentSchema = new mongoose.Schema(
  {
    title: String,
    type: { type: String, enum: ["upload", "external"], default: "external" },
    originalUrl: String,
    url: String,
    embedUrl: String,
    downloadUrl: String,
    mimeType: String,
    status: { type: String, enum: ["valid", "invalid", "unchecked"], default: "unchecked" },
    message: String
  },
  { _id: true }
);

const quizSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    subject: String,
    classLevel: String,
    questions: [questionSchema],
    shareLink: { type: String, required: true, unique: true },
    expiresAt: Date,
    timerMinutes: { type: Number, default: 15 },
    instantFeedback: { type: Boolean, default: true },
    uploadedDocuments: [documentSchema],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Quiz", quizSchema);
