export function Button({ className = "", variant = "primary", ...props }) {
  const variants = {
    primary: "bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950",
    soft: "bg-white/80 text-slate-900 hover:bg-white dark:bg-slate-800 dark:text-white",
    accent: "bg-teal-500 text-white hover:bg-teal-600",
    danger: "bg-rose-500 text-white hover:bg-rose-600"
  };
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
