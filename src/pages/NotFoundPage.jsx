import Container from "../components/common/Container";
import Button from "../components/common/Button";
import SEO from "../components/common/SEO";

const NotFoundPage = () => {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you are looking for could not be found. Visit Brian Agencies to explore URSA Mabati products in Kenya."
      />

      <section className="min-h-[70vh] flex items-center justify-center bg-page py-20">
        <Container>
          <div className="mx-auto max-w-xl text-center">
            <p className="text-7xl font-extrabold text-brand-600">
              404
            </p>

            <h1 className="mt-4 text-3xl font-bold text-dark">
              Page Not Found
            </h1>

            <p className="mt-4 text-muted leading-relaxed">
              Sorry, the page you are looking for doesn't exist
              or may have been moved. Explore our roofing
              products or return to the homepage.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/">
                Back to Homepage
              </Button>

              <Button href="/products" variant="secondary">
                Explore Products
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default NotFoundPage;