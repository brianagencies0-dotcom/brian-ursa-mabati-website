import Container from "../../components/common/Container";
import SectionHeading from "../../components/common/SectionHeading";
import Button from "../../components/common/Button";
import CategoryCard from "../../components/products/CategoryCard";
import { productCategories } from "../../data/productCategories";

const ProductCategories = () => {
  const featuredCategories = productCategories.filter(
    (category) => category.featured
  );

  return (
    <section className="bg-page py-10 sm:py-12">
      <Container>
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Explore our products"
            title="Find the Right Roofing Solution for Your Project"
            description="Explore URSA Mabati roofing categories and discover different roofing profiles for your building project. Contact Brian for product information and guidance."
          />

          <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCategories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                href={`/products#${category.slug}`}
                linkLabel="Explore category"
              />
            ))}
          </div>

          <div className="flex justify-center pt-1">
            <Button href="/products">
              View All Roofing Categories
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ProductCategories;