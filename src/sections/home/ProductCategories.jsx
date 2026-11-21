
import Container from "../../components/common/Container";
import SectionHeading from "../../components/common/SectionHeading";
import Button from "../../components/common/Button";
import { productCategories } from "../../data/productCategories";

const ProductCategories = () => {
  const featuredCategories = productCategories.filter(
    (category) => category.featured
  );

  return (
    <section className="bg-gray-50 py-20 sm:py-24">
      <Container>
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Explore our products"
            title="Find the right roofing solution for your project"
            description="Explore different URSA Mabati roofing categories and get guidance from Brian when choosing materials for your project."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCategories.map((category) => (
              <article
                key={category.id}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Product image */}
                <div className="flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-green-100 to-gray-200">
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <span className="text-sm font-semibold text-brand-900">
                      Product image coming soon
                    </span>
                  )}
                </div>

                {/* Category information */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900">
                    {category.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {category.description}
                  </p>

                  <a
                    href={`/products#${category.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-700 transition-all group-hover:gap-3"
                  >
                    Explore category
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-4 flex justify-center">
            <Button href="/products">
              View All Products
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ProductCategories;
