
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import ProductCard from "./ProductCard";

const ProductCategorySection = ({ category, products }) => {
  return (
    <section
      id={category.slug}
      className="scroll-mt-24 border-b border-gray-100 py-16 sm:py-20"
    >
      <Container>
        <SectionHeading
          eyebrow="URSA Mabati Roofing"
          title={category.name}
          description={category.description}
        />

        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ProductCategorySection;
