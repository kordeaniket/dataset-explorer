
function EmptyState({ title, message, icon = "empty" }) {
  const isError = icon === "error";

  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white/60 py-16 text-center">
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-full ${
          isError ? "bg-rose-100 text-rose-600" : "bg-slate-100 text-slate-400"
        }`}
      >
        {isError ? (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6">
            <path
              fillRule="evenodd"
              d="M18 10A8 8 0 112 10a8 8 0 0116 0zM8.94 6.94a.75.75 0 111.06 1.06L10.06 9l1.94.94a.75.75 0 11-1.06 1.06L9 9.06l-1.94 1.94a.75.75 0 11-1.06-1.06L7.94 9 6 7.06a.75.75 0 111.06-1.06L9 6.94l-.06.06z"
              clipRule="evenodd"
            />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6">
            <path
              fillRule="evenodd"
              d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </div>
      <h3 className="font-medium text-slate-700">{title}</h3>
      <p className="max-w-sm text-sm text-slate-500">{message}</p>
    </div>
  );
}

export default EmptyState;
