import CategoryBadge from "./CategoryBadge";

function DatasetDetailsModal({ dataset, isLoading, error, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {isLoading && (
          <div className="py-10 text-center text-sm text-slate-500">Loading details...</div>
        )}

        {!isLoading && error && (
          <div className="py-10 text-center text-sm text-rose-600">{error}</div>
        )}

        {!isLoading && !error && dataset && (
          <>
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">{dataset.name}</h2>
                <div className="mt-2">
                  <CategoryBadge category={dataset.category} />
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                  <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                </svg>
              </button>
            </div>

            <p className="mb-5 text-sm leading-relaxed text-slate-600">{dataset.description}</p>

            <div className="grid grid-cols-3 gap-4 rounded-lg bg-slate-50 p-4 text-sm">
              <div>
                <span className="block text-xs text-slate-400">Source</span>
                <span className="font-medium text-slate-700">{dataset.source}</span>
              </div>
              <div>
                <span className="block text-xs text-slate-400">Geography</span>
                <span className="font-medium text-slate-700">{dataset.geography}</span>
              </div>
              <div>
                <span className="block text-xs text-slate-400">Year</span>
                <span className="font-medium text-slate-700">{dataset.year}</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default DatasetDetailsModal;
