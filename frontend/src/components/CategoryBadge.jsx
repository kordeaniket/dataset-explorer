// Small colored pill used to visually distinguish categories at a glance.
const COLOR_MAP = {
  Demographics: "bg-violet-100 text-violet-700",
  Healthcare: "bg-rose-100 text-rose-700",
  Education: "bg-amber-100 text-amber-700",
  Housing: "bg-emerald-100 text-emerald-700",
  Economics: "bg-sky-100 text-sky-700",
};

function CategoryBadge({ category }) {
  const colorClasses = COLOR_MAP[category] || "bg-slate-100 text-slate-700";

  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${colorClasses}`}>
      {category}
    </span>
  );
}

export default CategoryBadge;
