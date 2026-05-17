import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Clock, FileText, XCircle } from "lucide-react";
import { api } from "../services/api";
import { Button } from "../components/Button";
import { LoadingSkeleton } from "../components/LoadingSkeleton";
import { ErrorState } from "../components/ErrorState";
import { DocumentViewer } from "../components/DocumentViewer";

export default function QuizAccess() {
  const { shareLink } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [studentName, setStudentName] = useState("");
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [viewer, setViewer] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/quizzes/public/${shareLink}`);
      setQuiz(res.data);
    } catch (err) {
      setError(err.response?.data || { message: "This quiz could not be opened." });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [shareLink]);

  useEffect(() => {
    if (!started || submitting || timeLeft === null) return undefined;
    if (timeLeft <= 0) {
      submit();
      return undefined;
    }
    const timer = setInterval(() => setTimeLeft((value) => Math.max(0, value - 1)), 1000);
    return () => clearInterval(timer);
  }, [started, submitting, timeLeft]);

  const progress = useMemo(() => quiz ? Math.round(((index + 1) / quiz.questions.length) * 100) : 0, [quiz, index]);
  const answeredCount = Object.keys(answers).length;
  if (loading) return <LoadingSkeleton label="Opening quiz" />;
  if (error?.code === "EXPIRED_LINK") return <ErrorState title="Expired Quiz" message={error.message} onRetry={load} />;
  if (error) return <ErrorState title="Invalid Link" message={error.message} onRetry={load} />;

  const question = quiz.questions[index];
  const selected = answers[question._id];
  const isAnswered = selected !== undefined;

  async function submit() {
    setSubmitting(true);
    try {
      const payload = {
        studentName: studentName || "Guest Student",
        answers: Object.entries(answers).map(([questionId, selectedOption]) => ({ questionId, selectedOption }))
      };
      const res = await api.post(`/submissions/${quiz._id}`, payload);
      navigate(`/result/${res.data.submission._id}`);
    } catch {
      toast.error("Could not submit quiz");
    } finally {
      setSubmitting(false);
    }
  }

  if (!started) {
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <section className="glass rounded-xl p-6">
          <p className="text-sm font-bold text-teal-600">{quiz.subject || "SmartQuiz"} • {quiz.classLevel || "Student practice"}</p>
          <h1 className="mt-2 text-3xl font-black">{quiz.title}</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">{quiz.description}</p>
          <div className="mt-5 flex flex-wrap gap-2 text-sm font-bold">
            <span className="rounded-full bg-white px-3 py-1 dark:bg-slate-800"><Clock className="inline" size={15} /> {quiz.timerMinutes} minutes</span>
            <span className="rounded-full bg-white px-3 py-1 dark:bg-slate-800">{quiz.questions.length} questions</span>
          </div>
        </section>
        {quiz.uploadedDocuments?.length > 0 && (
          <section className="glass rounded-xl p-5">
            <h2 className="mb-3 font-black">Worksheet Documents</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {quiz.uploadedDocuments.map((doc) => (
                <button key={doc._id} onClick={() => setViewer(doc)} className="min-h-16 rounded-lg border border-slate-200 bg-white p-4 text-left font-bold dark:border-slate-700 dark:bg-slate-900">
                  <FileText className="mb-2 text-teal-600" /> {doc.title || "Open document"}
                </button>
              ))}
            </div>
          </section>
        )}
        <section className="glass rounded-xl p-5">
          <label className="text-sm font-bold">Student name
            <input className="mt-2 w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900" value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Guest mode allowed" />
          </label>
          <Button className="mt-4 w-full" onClick={() => { setTimeLeft((quiz.timerMinutes || 15) * 60); setStarted(true); }}>Start Quiz</Button>
        </section>
        {viewer && <DocumentViewer document={viewer} onClose={() => setViewer(null)} />}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="font-bold">Question {index + 1} of {quiz.questions.length}</span>
        <div className="flex flex-wrap items-center justify-end gap-2 text-sm font-bold">
          <span className="rounded-full bg-white px-3 py-1 dark:bg-slate-800">Answered {answeredCount}/{quiz.questions.length}</span>
          <span className="rounded-full bg-white px-3 py-1 text-teal-600 dark:bg-slate-800">{formatTime(timeLeft)}</span>
          <span className="rounded-full bg-white px-3 py-1 text-teal-600 dark:bg-slate-800">{progress}% complete</span>
        </div>
      </div>
      <div className="mb-5 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"><div className="h-full rounded-full bg-teal-500 transition-all" style={{ width: `${progress}%` }} /></div>
      <AnimatePresence mode="wait">
        <motion.section key={question._id} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} className="glass rounded-xl p-5">
          <h1 className="text-2xl font-black">{question.question}</h1>
          <div className="mt-5 grid gap-3">
            {question.options.map((option, optionIndex) => {
              const picked = selected === optionIndex;
              const correct = question.correctAnswer === optionIndex;
              const feedback = quiz.instantFeedback && isAnswered ? correct ? "border-emerald-400 bg-emerald-50 dark:bg-emerald-950" : picked ? "border-rose-400 bg-rose-50 dark:bg-rose-950" : "border-slate-200 dark:border-slate-700" : "border-slate-200 dark:border-slate-700";
              return (
                <button key={option} onClick={() => setAnswers({ ...answers, [question._id]: optionIndex })} className={`flex min-h-14 items-center justify-between rounded-lg border bg-white p-4 text-left font-bold transition dark:bg-slate-900 ${feedback}`}>
                  {option}
                  {quiz.instantFeedback && isAnswered && correct && <CheckCircle2 className="text-emerald-600" />}
                  {quiz.instantFeedback && picked && !correct && <XCircle className="text-rose-600" />}
                </button>
              );
            })}
          </div>
          {quiz.instantFeedback && isAnswered && question.explanation && <p className="mt-4 rounded-lg bg-white p-3 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-300">{question.explanation}</p>}
        </motion.section>
      </AnimatePresence>
      <div className="mt-5 flex justify-between gap-3">
        <Button variant="soft" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</Button>
        {index === quiz.questions.length - 1 ? <Button disabled={submitting} onClick={submit}>{submitting ? "Submitting..." : "Submit Quiz"}</Button> : <Button onClick={() => setIndex(index + 1)}>Next</Button>}
      </div>
    </div>
  );
}

function formatTime(seconds) {
  const safe = Math.max(0, seconds || 0);
  const minutes = Math.floor(safe / 60);
  const rest = String(safe % 60).padStart(2, "0");
  return `${minutes}:${rest}`;
}
