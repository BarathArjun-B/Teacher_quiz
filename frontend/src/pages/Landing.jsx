import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, FileCheck2, Link2, ShieldCheck, Sparkles } from "lucide-react";

const features = [
  ["Broken link recovery", "Validate links, convert Drive previews, and offer retry/download fallbacks.", Link2],
  ["Interactive quizzes", "Turn manual worksheet questions into touch-friendly MCQs with instant scoring.", FileCheck2],
  ["Teacher analytics", "Track scores, attempts, and downloadable student reports from one dashboard.", ShieldCheck]
];

export default function Landing() {
  return (
    <div className="space-y-12">
      <section className="grid min-h-[78vh] items-center gap-8 lg:grid-cols-[1.05fr_.95fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-3 py-2 text-sm font-bold text-teal-700 dark:border-teal-800 dark:bg-slate-900">
            <Sparkles size={16} /> Worksheet links that simply work
          </div>
          <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-normal text-slate-950 dark:text-white sm:text-6xl">SmartQuiz AI</h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            A mobile-first EdTech platform for teachers to upload worksheets, share reliable quiz links, and give students a smooth interactive practice experience.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/create" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-slate-950 px-5 py-3 font-bold text-white dark:bg-white dark:text-slate-950">Create Quiz <ArrowRight size={18} /></Link>
            <Link to="/features" className="inline-flex min-h-12 items-center rounded-lg bg-white/80 px-5 py-3 font-bold text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white">Explore Features</Link>
          </div>
        </motion.div>
        <div className="glass rounded-xl p-4 shadow-glow">
          <div className="rounded-lg bg-slate-950 p-4 text-white">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-bold">Class 5 Grammar</span>
              <span className="rounded-full bg-teal-400/20 px-3 py-1 text-xs text-teal-200">Live</span>
            </div>
            <div className="mt-5 h-2 rounded-full bg-white/10"><div className="h-2 w-2/3 rounded-full bg-teal-400" /></div>
            <h2 className="mt-6 text-2xl font-black">Choose the verb in the sentence.</h2>
            <div className="mt-5 grid gap-3">
              {["Maya", "writes", "letter", "quietly"].map((item, index) => (
                <div key={item} className={`rounded-lg border p-4 font-semibold ${index === 1 ? "border-emerald-300 bg-emerald-400/15 text-emerald-100" : "border-white/10 bg-white/5"}`}>{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        {features.map(([title, text, Icon]) => (
          <div key={title} className="glass rounded-xl p-5">
            <Icon className="text-teal-600" />
            <h3 className="mt-4 text-lg font-black">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
