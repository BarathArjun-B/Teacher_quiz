import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Download, RotateCcw, Trophy } from "lucide-react";
import { api } from "../services/api";
import { LoadingSkeleton } from "../components/LoadingSkeleton";
import { ErrorState } from "../components/ErrorState";

export default function Result() {
  const { submissionId } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  async function load() {
    try {
      const res = await api.get(`/submissions/result/${submissionId}`);
      setData(res.data);
    } catch {
      setError("Result could not be loaded");
    }
  }

  useEffect(() => { load(); }, [submissionId]);
  if (error) return <ErrorState title="Report Download Page" message={error} onRetry={load} />;
  if (!data) return <LoadingSkeleton label="Loading result" />;

  const { submission, quiz } = data;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <section className="glass rounded-xl p-6 text-center">
        <Trophy className="mx-auto text-amber-500" size={48} />
        <h1 className="mt-3 text-3xl font-black">Nice work, {submission.studentName}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">You scored {submission.score} out of {quiz.questions.length}</p>
        <div className="mx-auto mt-5 flex h-32 w-32 items-center justify-center rounded-full border-8 border-teal-400 text-3xl font-black">{submission.percentage}%</div>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 font-bold text-white" href={`${api.defaults.baseURL}/submissions/result/${submission._id}/report`}><Download size={18} /> Download PDF Report</a>
          <Link className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-4 py-2 font-bold text-slate-900 dark:bg-slate-800 dark:text-white" to={`/quiz/${quiz.shareLink}`}><RotateCcw size={18} /> Try Again</Link>
        </div>
      </section>

      <section className="glass rounded-xl p-5">
        <h2 className="text-xl font-black">Correct Answer Review</h2>
        <div className="mt-4 grid gap-3">
          {quiz.questions.map((question, index) => {
            const answer = submission.answers.find((item) => item.questionId === question._id);
            return (
              <article key={question._id} className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-bold">{index + 1}. {question.question}</h3>
                <p className="mt-2 text-sm text-emerald-700">Correct: {question.options[question.correctAnswer]}</p>
                <p className={`text-sm ${answer?.isCorrect ? "text-emerald-700" : "text-rose-700"}`}>Your answer: {answer?.selectedOption >= 0 ? question.options[answer.selectedOption] : "Not answered"}</p>
                {question.explanation && <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{question.explanation}</p>}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
