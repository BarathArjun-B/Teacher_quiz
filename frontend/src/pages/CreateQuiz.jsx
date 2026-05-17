import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FileUp, Link2, Plus, Trash2 } from "lucide-react";
import { api, publicQuizUrl } from "../services/api";
import { Button } from "../components/Button";

const blankQuestion = { question: "", options: ["", "", "", ""], correctAnswer: 0, explanation: "" };

export default function CreateQuiz() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    subject: "",
    classLevel: "",
    expiresAt: "",
    timerMinutes: 15,
    externalLinks: "",
    questions: [{ ...blankQuestion }]
  });
  const [files, setFiles] = useState([]);

  function updateQuestion(index, patch) {
    setForm((current) => {
      const questions = [...current.questions];
      questions[index] = { ...questions[index], ...patch };
      return { ...current, questions };
    });
  }

  function updateOption(qIndex, optionIndex, value) {
    const options = [...form.questions[qIndex].options];
    options[optionIndex] = value;
    updateQuestion(qIndex, { options });
  }

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    try {
      const data = new FormData();
      ["title", "description", "subject", "classLevel", "expiresAt", "timerMinutes"].forEach((key) => data.append(key, form[key]));
      form.externalLinks.split("\n").map((link) => link.trim()).filter(Boolean).forEach((link) => data.append("externalLinks", link));
      data.append("questions", JSON.stringify(form.questions));
      files.forEach((file) => data.append("documents", file));
      const res = await api.post("/quizzes", data, { headers: { "Content-Type": "multipart/form-data" } });
      await navigator.clipboard.writeText(publicQuizUrl(res.data.shareLink));
      toast.success("Quiz created and link copied");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not create quiz");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <div>
        <h1 className="text-3xl font-black">Create Quiz</h1>
        <p className="text-slate-600 dark:text-slate-300">Upload worksheets, add links, and create interactive MCQs in one flow.</p>
      </div>

      <section className="glass grid gap-4 rounded-xl p-5 md:grid-cols-2">
        <Field label="Quiz title" value={form.title} onChange={(title) => setForm({ ...form, title })} required />
        <Field label="Subject" value={form.subject} onChange={(subject) => setForm({ ...form, subject })} />
        <Field label="Class" value={form.classLevel} onChange={(classLevel) => setForm({ ...form, classLevel })} />
        <Field label="Timer minutes" type="number" value={form.timerMinutes} onChange={(timerMinutes) => setForm({ ...form, timerMinutes })} />
        <label className="md:col-span-2 text-sm font-bold">Description
          <textarea className="mt-2 min-h-24 w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </label>
        <label className="text-sm font-bold">Link expiration
          <input type="datetime-local" className="mt-2 w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900" value={form.expiresAt} onChange={(e) => setForm({ ...form, expiresAt: e.target.value })} />
        </label>
      </section>

      <section className="glass grid gap-4 rounded-xl p-5 md:grid-cols-2">
        <label className="text-sm font-bold"><span className="flex items-center gap-2"><FileUp size={17} /> Upload PDF/Image worksheets</span>
          <input type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.webp" className="mt-2 w-full rounded-lg border border-dashed border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-900" onChange={(e) => setFiles([...e.target.files])} />
        </label>
        <label className="text-sm font-bold"><span className="flex items-center gap-2"><Link2 size={17} /> External or Google Drive links</span>
          <textarea className="mt-2 min-h-28 w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900" placeholder="One link per line" value={form.externalLinks} onChange={(e) => setForm({ ...form, externalLinks: e.target.value })} />
        </label>
      </section>

      <section className="space-y-4">
        {form.questions.map((question, qIndex) => (
          <article key={qIndex} className="glass rounded-xl p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="font-black">Question {qIndex + 1}</h2>
              {form.questions.length > 1 && <Button type="button" variant="danger" onClick={() => setForm({ ...form, questions: form.questions.filter((_, index) => index !== qIndex) })}><Trash2 size={16} /></Button>}
            </div>
            <textarea required className="mb-3 min-h-20 w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900" placeholder="Question text" value={question.question} onChange={(e) => updateQuestion(qIndex, { question: e.target.value })} />
            <div className="grid gap-3 md:grid-cols-2">
              {question.options.map((option, oIndex) => (
                <label key={oIndex} className="rounded-lg border border-slate-200 bg-white p-3 text-sm font-bold dark:border-slate-700 dark:bg-slate-900">
                  <span className="flex items-center gap-2">
                    <input type="radio" name={`correct-${qIndex}`} checked={question.correctAnswer === oIndex} onChange={() => updateQuestion(qIndex, { correctAnswer: oIndex })} />
                    Correct option {oIndex + 1}
                  </span>
                  <input required className="mt-2 w-full bg-transparent outline-none" value={option} onChange={(e) => updateOption(qIndex, oIndex, e.target.value)} placeholder={`Option ${oIndex + 1}`} />
                </label>
              ))}
            </div>
            <input className="mt-3 w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900" placeholder="Explanation for review" value={question.explanation} onChange={(e) => updateQuestion(qIndex, { explanation: e.target.value })} />
          </article>
        ))}
      </section>

      <div className="flex flex-wrap justify-between gap-3">
        <Button type="button" variant="soft" onClick={() => setForm({ ...form, questions: [...form.questions, { ...blankQuestion }] })}><Plus size={17} /> Add Question</Button>
        <Button disabled={saving}>{saving ? "Creating..." : "Generate Share Link"}</Button>
      </div>
    </form>
  );
}

function Field({ label, value, onChange, type = "text", required }) {
  return (
    <label className="text-sm font-bold">{label}
      <input type={type} required={required} className="mt-2 w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
