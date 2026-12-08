import { CATEGORIES, type CategoryFilter } from "../data/albums";

interface CategoryFiltersProps {
  selectedCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
  categoryCounts: Record<CategoryFilter, number>;
}

export function CategoryFilters({
  selectedCategory,
  onSelectCategory,
  categoryCounts,
}: CategoryFiltersProps) {
  return (
    <div
      role="group"
      aria-label="Filter collections by category"
      className="flex flex-wrap items-center gap-2"
    >
      {CATEGORIES.map((category) => {
        const isActive = selectedCategory === category;
        const count = categoryCounts[category] ?? 0;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelectCategory(category)}
            aria-pressed={isActive}
            className={`inline-flex items-center gap-2 rounded-[3px] border px-3.5 py-2 font-sans text-xs font-medium uppercase tracking-[0.08em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A32020] cursor-pointer ${
              isActive
                ? "border-[#A32020] bg-[#A32020] text-[#E9DDC8]"
                : "border-[#CBBDA8] bg-[#E9DDC8] text-[#A32020] hover:border-[#A32020] hover:text-[#791717]"
            }`}
          >
            <span>{category.toUpperCase()}</span>
            <span
              className={`tabular-nums text-[11px] ${
                isActive ? "text-[#E9DDC8]/85" : "text-[#292522]/70"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
