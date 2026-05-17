import { AlertTriangle, RotateCw } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./Button";

export function ErrorState({ title, message, onRetry }) {
  return (
    <div className="glass mx-auto max-w-xl rounded-xl p-8 text-center shadow-glow">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-600">
        <AlertTriangle />
      </div>
      <h1 className="text-2xl font-bold text-slate-950 dark:text-white">{title}</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">{message}</p>
      {onRetry && (
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button onClick={onRetry}>
            <RotateCw size={18} /> Try Again
          </Button>
          <Link className="inline-flex min-h-11 items-center justify-center rounded-lg bg-white/80 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-white dark:bg-slate-800 dark:text-white" to="/">Go Home</Link>
        </div>
      )}
    </div>
  );
}
