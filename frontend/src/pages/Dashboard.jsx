import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { BarChart3, Copy, FileText, Link2, PlusCircle, Trash2, Users } from "lucide-react";
import { api, publicQuizUrl } from "../services/api";
import { Button } from "../components/Button";
import { LoadingSkeleton } from "../components/LoadingSkeleton";
import { statusTone } from "../utils/documentLinks";

export default function Dashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const { data } = await api.get("/dashboard");
      setQuizzes(data.quizzes);
      setAnalytics(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not load dashboard");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  function copy(link) {
    navigator.clipboard.writeText(publicQuizUrl(link));
    toast.success("Share link copied");
  }

  async function removeQuiz(id) {
    const ok = window.confirm("Delete this quiz and all related submissions?");
    if (!ok) return;
    try {
      await api.delete(`/quizzes/${id}`);
      toast.success("Quiz deleted");
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not delete quiz");
    }
  }

  if (loading) return <LoadingSkeleton label="Loading dashboard" />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-black">Teacher Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-300">Create, share, validate, and track worksheet quizzes.</p>
        </div>
        <Link to="/create" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 font-bold text-white"><PlusCircle size={18} /> New Quiz</Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Metric icon={FileText} label="Quizzes" value={analytics?.totalQuizzes || 0} />
        <Metric icon={Users} label="Submissions" value={analytics?.totalSubmissions || 0} />
        <Metric icon={BarChart3} label="Average Score" value={`${analytics?.averageScore || 0}%`} />
      </div>

      <section className="glass rounded-xl p-4">
        <h2 className="mb-4 text-xl font-black">Manage Links</h2>
        <div className="grid gap-3">
          {quizzes.map((quiz) => (
            <article key={quiz._id} className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-black">{quiz.title}</h3>
                  <p className="text-sm text-slate-500">{quiz.subject || "General"} • {quiz.questions.length} questions</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="soft" onClick={() => copy(quiz.shareLink)}><Copy size={17} /> Copy</Button>
                  <Link className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-slate-950 px-4 py-2 text-sm font-bold text-white dark:bg-white dark:text-slate-950" to={`/quiz/${quiz.shareLink}`}>Open</Link>
                  <Button variant="danger" onClick={() => removeQuiz(quiz._id)}><Trash2 size={17} /></Button>
                </div>
              </div>
              {quiz.uploadedDocuments?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {quiz.uploadedDocuments.map((doc) => (
                    <span key={doc._id} className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold ${statusTone(doc.status)}`}><Link2 size={13} /> {doc.title || doc.originalUrl}</span>
                  ))}
                </div>
              )}
            </article>
          ))}
          {quizzes.length === 0 && <p className="rounded-lg bg-white p-6 text-slate-600 dark:bg-slate-900 dark:text-slate-300">No quizzes yet. Create your first worksheet quiz to generate a public link.</p>}
        </div>
      </section>
    </div>
  );
}

function Metric({ icon: Icon, label, value }) {
  return (
    <div className="glass rounded-xl p-5">
      <Icon className="text-teal-600" />
      <p className="mt-4 text-sm font-bold text-slate-500">{label}</p>
      <p className="text-3xl font-black">{value}</p>
    </div>
  );
}
