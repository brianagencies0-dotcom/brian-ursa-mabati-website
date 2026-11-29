
const ProductFilters = ({
  categories,
  activeCategory,
  onCategoryChange,
}) => {
  const filters = [
    { id: "all", name: "All Products" },
    ...categories.map((category) => ({
      id: category.slug,
      name: category.name,
    })),
  ];

  return (
    <div
      className="flex flex-wrap gap-3"
      aria-label="Filter products by category"
    >
      {filters.map((filter) => {
        const isActive = activeCategory === filter.id;

        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => onCategoryChange(filter.id)}
            aria-pressed={isActive}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
              isActive
                ? "border-brand-700 bg-brand-700 text-white shadow-sm"
                : "border-gray-200 bg-white text-gray-700 hover:border-brand-700 hover:bg-brand-50 hover:text-brand-900"
            }`}
          >
            {filter.name}
          </button>
        );
      })}
    </div>
  );
};

export default ProductFilters;
