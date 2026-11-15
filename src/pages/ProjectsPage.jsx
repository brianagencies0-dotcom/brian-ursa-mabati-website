
import Container from "../components/common/Container";
import SEO from "../components/common/SEO";

const ProjectsPage = () => {
  return (
    <>
  <SEO
    title="Roofing Projects Across Kenya"
    description="Explore roofing projects featuring URSA Mabati products and discover roofing solutions available through Brian Agencies."
    canonical="/projects"
  />

    <section className="min-h-screen bg-page py-16">
      <Container>
        <h1 className="text-3xl font-bold text-brand-900">
          Our Roofing Projects
        </h1>

        <p className="mt-4 text-muted">
          Explore roofing projects completed using quality roofing products.
        </p>
      </Container>
    </section>
</>
  
  );
};

export default ProjectsPage;
