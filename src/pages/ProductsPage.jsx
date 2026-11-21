
import { useState } from "react";

import SEO from "../components/common/SEO";
import Container from "../components/common/Container";

import ProductFilters from "../components/products/ProductFilters";
import ProductGrid from "../components/products/ProductGrid";
import ProductGuidance from "../components/products/ProductGuidance";
import ProductFAQ from "../components/products/ProductFAQ";
import ProductCTA from "../components/products/ProductCTA";

import { productCategories } from "../data/productCategories";
import { products } from "../data/products";
import { whatsappLink } from "../data/companyInfo";

const ProductsPage = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

  const activeCategoryName =
    activeCategory === "all"
      ? "All Roofing Products"
      : productCategories.find(
          (category) => category.slug === activeCategory
        )?.name;

  return (
    <>
      <SEO
        title="URSA Mabati Products and Roofing Options in Kenya"
        description="Explore URSA Mabati roofing categories in Kenya, including box profile, corrugated, tile profile and stone-coated roofing. Contact Brian Agencies for product information and quotations."
        canonical="/products"
      />

      <main>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-brand-900 py-20 text-white sm:py-28">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-700/30 blur-3xl" />

          <Container>
            <div className="relative max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-300">
                OUR PRODUCT CATALOGUE
              </p>

              <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                Explore URSA Mabati Roofing Products in Kenya
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-green-50/80 sm:text-lg">
                Discover roofing product categories for residential
                and commercial projects. Get product information and
                assistance from Brian when planning your building.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#product-catalogue"
                  className="rounded-lg bg-white px-7 py-3.5 font-bold text-brand-900 transition hover:bg-brand-50"
                >
                  Explore Products
                </a>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/40 px-7 py-3.5 font-bold text-white transition hover:bg-white/10"
                >
                  Request a Quotation
                </a>
              </div>
            </div>
          </Container>
        </section>

        {/* PRODUCT CATALOGUE */}
        <section
          id="product-catalogue"
          className="scroll-mt-24 bg-page py-20 sm:py-24"
        >
          <Container>
            <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-widest text-brand-700">
                  EXPLORE OUR CATEGORIES
                </p>

                <h2 className="mt-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  Roofing Products
                </h2>

                <p className="mt-4 leading-8 text-muted">
                  Browse the available categories and select a product
                  to enquire about its options, pricing and availability.
                </p>
              </div>

              <p className="text-sm font-semibold text-gray-500">
                Showing {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "category" : "categories"}
              </p>
            </div>

            {/* CATEGORY FILTERS */}
            <div className="mb-10">
              <ProductFilters
                categories={productCategories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
              />
            </div>

            {/* FILTERED PRODUCT GRID */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl font-bold text-gray-900">
                {activeCategoryName}
              </h3>

              {activeCategory !== "all" && (
                <button
                  type="button"
                  onClick={() => setActiveCategory("all")}
                  className="text-sm font-semibold text-brand-700 hover:text-brand-900"
                >
                  View all products →
                </button>
              )}
            </div>

            <ProductGrid
              products={filteredProducts}
              categories={productCategories}
            />
          </Container>
        </section>

        {/* PRODUCT GUIDANCE */}
        <ProductGuidance />

        {/* FAQ */}
        <ProductFAQ />

        {/* FINAL CTA */}
        <ProductCTA />
      </main>
    </>
  );
};

export default ProductsPage;
