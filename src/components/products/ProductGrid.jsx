
import ProductCard from "./ProductCard";

const ProductGrid = ({ products, categories }) => {
  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
        <h3 className="text-xl font-bold text-gray-900">
          No products found
        </h3>

        <p className="mt-3 text-sm text-muted">
          Try selecting another product category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 items-stretch gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => {
        const category = categories.find(
          (item) => item.slug === product.category
        );

        return (
          <div key={product.id} className="min-w-0">
            <ProductCard product={product} category={category} />
          </div>
        );
      })}
    </div>
  );
};

export default ProductGrid;
