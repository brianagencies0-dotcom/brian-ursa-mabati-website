
import Container from "../components/common/Container";
import SEO from "../components/common/SEO";
const ProductsPage = () => {
  return (
    <>
  <SEO
    title="URSA Mabati Products, Profiles & Prices in Kenya"
    description="Explore URSA Mabati roofing profiles, colours and product specifications. Contact Brian Agencies for product information and quotations in Kenya."
    canonical="/products"
  />
    <section className="min-h-screen bg-page py-16">
      <Container>
        <h1 className="text-3xl font-bold text-brand-900">
          Our Roofing Products
        </h1>

        <p className="mt-4 text-muted">
          Explore our range of URSA Mabati roofing products.
        </p>
      </Container>
    </section>
</>
  
  );
};

export default ProductsPage;
