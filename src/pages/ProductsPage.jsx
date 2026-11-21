
import SEO from "../components/common/SEO";
import Container from "../components/common/Container";
import Button from "../components/common/Button";
import ProductCategorySection from "../components/products/ProductCategorySection";

import { productCategories } from "../data/productCategories";
import { products } from "../data/products";
import { whatsappLink } from "../data/companyInfo";

const ProductsPage = () => {
  return (
    <>
      <SEO
        title="URSA Mabati Products and Roofing Options in Kenya"
        description="Explore URSA Mabati roofing product categories in Kenya, including box profile, corrugated, tile profile and stone coated roofing. Contact Brian Agencies for enquiries and quotations."
        canonical="/products"
      />

      {/* Hero */}
      <section className="bg-brand-900 py-20 text-white sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-green-300">
              Our Product Catalogue
            </p>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
              Explore URSA Mabati Roofing Products in Kenya
            </h1>

            <p className="mt-6 text-base leading-8 text-green-50/80 sm:text-lg">
              Discover roofing product categories for residential
              and commercial projects. Get assistance from Brian
              when choosing roofing materials for your building.
            </p>

            <div className="mt-8">
              <Button
                href={whatsappLink}
                variant="whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                Request a Quotation
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Category navigation */}
      <section className="sticky top-0 z-30 border-b border-gray-100 bg-white/95 py-4 backdrop-blur">
        <Container>
          <div className="flex gap-3 overflow-x-auto pb-1">
            {productCategories.map((category) => (
              <a
                key={category.id}
                href={`#${category.slug}`}
                className="shrink-0 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-brand-700 hover:bg-green-50 hover:text-brand-900"
              >
                {category.name}
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* Product category sections */}
      {productCategories.map((category) => {
        const categoryProducts = products.filter(
          (product) => product.category === category.slug
        );

        if (categoryProducts.length === 0) return null;

        return (
          <ProductCategorySection
            key={category.id}
            category={category}
            products={categoryProducts}
          />
        );
      })}

      {/* Enquiry CTA */}
      <section className="bg-green-50 py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Need Help Choosing the Right Roofing Materials?
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Contact Brian for assistance with URSA Mabati
              product enquiries and quotations for your project.
            </p>

            <div className="mt-8 flex justify-center">
              <Button
                href={whatsappLink}
                variant="whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                Talk to Brian on WhatsApp
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default ProductsPage;
