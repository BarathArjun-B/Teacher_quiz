import { Mail, ShieldCheck, Smartphone, Wand2 } from "lucide-react";

const content = {
  features: {
    title: "Features",
    intro: "SmartQuiz AI focuses on the messy real-world parts of worksheet sharing: broken links, unreadable PDFs, mobile friction, and missing score reports.",
    items: [
      ["Reliable links", "Validation, Drive conversion, expired-link handling, retry screens, and document downloads.", ShieldCheck],
      ["Mobile quiz room", "Large touch targets, progress bars, animated MCQs, instant feedback, and score review.", Smartphone],
      ["AI-ready workflow", "The backend is prepared for MCQ generation, explanations, and weak-topic analysis.", Wand2]
    ]
  },
  about: {
    title: "About",
    intro: "Built for teachers, parents, and students who need worksheet practice to open cleanly on any phone without technical drama.",
    items: [
      ["Teacher-first", "Fast quiz creation and dashboard analytics."],
      ["Student-friendly", "Guest mode keeps access simple."],
      ["Deployment-ready", "Vercel frontend and Render backend structure."]
    ]
  },
  contact: {
    title: "Contact",
    intro: "For demos, internships, and classroom pilots, connect the app to your MongoDB database and deploy both services.",
    items: [
      ["Email", "hello@smartquiz.ai", Mail],
      ["Support", "Use the document failed-to-load screen to recover from private or expired files.", ShieldCheck]
    ]
  }
};

export default function StaticPage({ type }) {
  const page = content[type];
  return (
    <div className="mx-auto max-w-4xl space-y-5 py-8">
      <section className="glass rounded-xl p-7">
        <h1 className="text-3xl font-black">{page.title}</h1>
        <p className="mt-3 text-lg leading-8 text-slate-600 dark:text-slate-300">{page.intro}</p>
      </section>
      <div className="grid gap-4 md:grid-cols-3">
        {page.items.map(([title, text, Icon = ShieldCheck]) => (
          <article key={title} className="glass rounded-xl p-5">
            <Icon className="text-teal-600" />
            <h2 className="mt-4 font-black">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
