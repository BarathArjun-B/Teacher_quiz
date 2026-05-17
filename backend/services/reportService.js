import PDFDocument from "pdfkit";

export function createSubmissionReport({ submission, quiz }) {
  const doc = new PDFDocument({ margin: 48 });
  const chunks = [];
  doc.on("data", (chunk) => chunks.push(chunk));

  doc.fontSize(22).text("SmartQuiz AI Report", { align: "center" });
  doc.moveDown();
  doc.fontSize(13).text(`Student: ${submission.studentName}`);
  doc.text(`Quiz: ${quiz.title}`);
  doc.text(`Teacher: ${quiz.createdBy?.name || "SmartQuiz AI Teacher"}`);
  doc.text(`Subject: ${quiz.subject || "General"}`);
  doc.text(`Score: ${submission.score}/${quiz.questions.length}`);
  doc.text(`Percentage: ${submission.percentage}%`);
  doc.text(`Submitted: ${new Date(submission.submittedAt).toLocaleString()}`);
  doc.moveDown();
  doc.fontSize(16).text("Answer Review");
  doc.moveDown(0.5);

  quiz.questions.forEach((question, index) => {
    const answer = submission.answers.find((item) => item.questionId === String(question._id));
    doc.fontSize(11).text(`${index + 1}. ${question.question}`);
    doc.text(`Correct answer: ${question.options[question.correctAnswer]}`);
    doc.text(`Student answer: ${answer?.selectedOption >= 0 ? question.options[answer.selectedOption] : "Not answered"}`);
    doc.text(answer?.isCorrect ? "Result: Correct" : "Result: Needs review");
    if (question.explanation) doc.text(`Explanation: ${question.explanation}`);
    doc.moveDown(0.6);
  });

  doc.moveDown();
  doc.fontSize(12).text(`Teacher remarks: ${submission.teacherRemarks || "Keep practicing. Review wrong answers and try again."}`);
  doc.end();

  return new Promise((resolve) => {
    doc.on("end", () => resolve(Buffer.concat(chunks)));
  });
}
