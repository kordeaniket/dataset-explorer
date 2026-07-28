
const CATEGORIES = ["All", "Demographics", "Healthcare", "Education", "Housing", "Economics"];

function CategoryFilter({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-slate-300 bg-white py-2 px-3 text-sm shadow-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 sm:w-48"
    >
      {CATEGORIES.map((category) => (
        <option key={category} value={category}>
          {category === "All" ? "All Categories" : category}
        </option>
      ))}
    </select>
  );
}

export default CategoryFilter;
