
import SEO from "../components/common/SEO";
import Container from "../components/common/Container";

import CategoryGrid from "../components/products/CategoryGrid";
import ProductGuidance from "../components/products/ProductGuidance";
import ProductFAQ from "../components/products/ProductFAQ";
import ProductCTA from "../components/products/ProductCTA";

import { productCategories } from "../data/productCategories";
import { whatsappLink } from "../data/companyInfo";

const heroProducts = [
  {
    name: "Box Profile",
    image: "/images/products/ursa-mabati-box-profile-roofing-sheets.webp",
    alt: "Blue URSA Mabati Box Profile roofing sheets",
  },
  {
    name: "Versatile",
    image: "/images/products/ursa-mabati-versatile-roofing-sheets.webp",
    alt: "Matte black URSA Mabati Versatile roofing sheets",
  },
  {
    name: "Roman Tile",
    image: "/images/products/ursa-mabati-roman-tile-roofing-sheets.webp",
    alt: "Matte black URSA Mabati Roman Tile roofing sheets",
  },
  {
    name: "Eurotile",
    image: "/images/products/ursa-mabati-eurotile-roofing-sheets.webp",
    alt: "Maroon URSA Mabati Eurotile roofing sheets",
  },
];

const ProductsPage = () => {
  return (
    <>
      <SEO
        title="URSA Mabati Roofing Categories in Kenya | Brian Agencies"
        description="Explore URSA Mabati roofing categories in Kenya, including Box Profile, Versatile, Corrugated, Roman Tile, Eurotile and Decra stone-coated roofing. Contact Brian Agencies for product information and quotations."
        canonical="/products"
      />

      <main>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-brand-900 py-8 text-white sm:py-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-700/30 blur-3xl" />

          <Container>
            <div className="relative grid items-center gap-7 lg:grid-cols-2 lg:gap-10">
              {/* PRODUCT IMAGE PREVIEW */}
              <div className="order-1 grid grid-cols-2 gap-3 lg:order-2">
                {heroProducts.map((product) => (
                  <article
                    key={product.name}
                    className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.alt}
                        loading="eager"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 bg-brand-900/80 px-3 py-2">
                      <p className="text-sm font-bold text-white">
                        {product.name}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              {/* HERO TEXT */}
              <div className="order-2 max-w-xl lg:order-1">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-100 sm:text-sm">
                  OUR ROOFING CATEGORIES
                </p>

                <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                  Explore URSA Mabati Roofing Options
                </h1>

                <p className="mt-4 text-sm leading-7 text-brand-100 sm:text-base sm:leading-8">
                  Discover roofing profiles for residential and commercial
                  projects. Browse the available categories and speak to
                  Brian about product information, options and quotations.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#roofing-categories"
                    className="inline-flex rounded-lg bg-white px-5 py-3 text-sm font-bold text-brand-900 transition hover:bg-brand-50"
                  >
                    Explore Categories
                  </a>

                  <a
                    href={`${whatsappLink}?text=${encodeURIComponent(
                      "Hello Brian, I would like to enquire about URSA Mabati roofing products and request a quotation."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-lg border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                  >
                    Request a Quotation
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* ROOFING CATEGORIES */}
        <section
          id="roofing-categories"
          className="scroll-mt-24 bg-page py-10 sm:py-12"
        >
          <Container>
            <div className="mb-7 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700 sm:text-sm">
                EXPLORE OUR CATEGORIES
              </p>

              <h2 className="mt-2 text-2xl font-extrabold text-dark sm:text-3xl">
                Our Roofing Categories
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                Browse roofing profiles and accessories. Select a category
                to enquire about product information, available options
                and pricing.
              </p>

              <p className="mt-2 text-xs font-semibold text-muted">
                {productCategories.length} roofing categories
              </p>
            </div>

            <CategoryGrid categories={productCategories} />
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
