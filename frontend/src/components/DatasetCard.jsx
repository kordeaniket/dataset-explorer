import CategoryBadge from "./CategoryBadge";

function DatasetCard({ dataset, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(dataset)}
      className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-slate-900">{dataset.name}</h3>
        <CategoryBadge category={dataset.category} />
      </div>

      <div className="mt-auto grid grid-cols-2 gap-2 text-xs text-slate-500">
        <div>
          <span className="block text-slate-400">Source</span>
          <span className="font-medium text-slate-600">{dataset.source}</span>
        </div>
        <div>
          <span className="block text-slate-400">Geography</span>
          <span className="font-medium text-slate-600">{dataset.geography}</span>
        </div>
        <div>
          <span className="block text-slate-400">Year</span>
          <span className="font-medium text-slate-600">{dataset.year}</span>
        </div>
      </div>
    </button>
  );
}

export default DatasetCard;
