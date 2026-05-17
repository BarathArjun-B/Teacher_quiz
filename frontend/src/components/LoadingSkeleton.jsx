export function LoadingSkeleton({ label = "Loading" }) {
  return (
    <div className="space-y-4" aria-label={label}>
      <div className="h-5 w-36 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
      <div className="h-32 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="h-16 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />
        <div className="h-16 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />
      </div>
    </div>
  );
}
