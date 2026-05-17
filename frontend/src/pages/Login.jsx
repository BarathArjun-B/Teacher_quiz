import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowRight, GraduationCap, ShieldCheck } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { Button } from "../components/Button";

export default function Login() {
  const { signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [loading, setLoading] = useState(false);

  async function handleGoogleLogin() {
    setLoading(true);
    try {
      await signInWithGoogle();
      toast.success("Welcome to SmartQuiz AI");
      navigate("/dashboard");
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Google sign-in failed";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-6 py-10 md:grid-cols-[.9fr_1.1fr]">
      <div className="glass rounded-xl p-8">
        <GraduationCap className="text-teal-500" size={42} />
        <h1 className="mt-5 text-3xl font-black">Teacher Google Sign-In</h1>
        {params.get("session") === "expired" && <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm font-bold text-amber-700">Your session expired. Please log in again.</p>}
        <p className="mt-2 text-slate-600 dark:text-slate-300">Use your Google account to manage worksheets, quiz links, analytics, and student reports securely.</p>
        <div className="mt-6 grid gap-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
          <span className="flex items-center gap-2"><ShieldCheck size={17} className="text-teal-600" /> Firebase verifies your Google account</span>
          <span className="flex items-center gap-2"><ShieldCheck size={17} className="text-teal-600" /> SmartQuiz creates a secure teacher session</span>
          <span className="flex items-center gap-2"><ShieldCheck size={17} className="text-teal-600" /> Public quiz links still open without login</span>
        </div>
      </div>
      <section className="glass rounded-xl p-6">
        <div className="rounded-lg bg-white p-5 shadow-sm dark:bg-slate-900">
          <p className="text-sm font-bold text-teal-600">Google Authentication</p>
          <h2 className="mt-2 text-2xl font-black">Continue as teacher</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Sign in or sign up with Google. First-time teachers are created automatically in MongoDB after backend token verification.</p>
          <Button type="button" disabled={loading} onClick={handleGoogleLogin} className="mt-6 w-full bg-white text-slate-950 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-white dark:ring-slate-700">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-950 text-sm font-black text-white dark:bg-white dark:text-slate-950">G</span>
            {loading ? "Opening Google..." : "Continue with Google"}
            <ArrowRight size={18} />
          </Button>
        </div>
      </section>
    </div>
  );
}
