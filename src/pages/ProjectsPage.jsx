import SEO from "../components/common/SEO";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import Button from "../components/common/Button";
import ProjectCard from "../components/projects/ProjectCard";
import { projects } from "../data/projects";
import { whatsappLink } from "../data/companyInfo";

const ProjectsPage = () => {
  return (
    <>
      <SEO
        title="Roofing Projects and Inspiration in Kenya | Brian Agencies"
        description="Explore roofing inspiration for residential and commercial buildings. Contact Brian Agencies for URSA Mabati product enquiries."
        canonical="/projects"
      />

      {/* Page introduction */}
      <section className="bg-brand-900 py-10 text-white sm:py-12">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-100">
              Roofing Inspiration
            </p>

            <h1 className="mt-3 font-heading text-4xl font-extrabold leading-tight sm:text-5xl">
              Roofing inspiration for your next project
            </h1>

            <p className="mt-4 text-base leading-7 text-brand-50/90 sm:text-lg">
              Explore roofing designs and get inspiration for your
              residential or commercial building. Contact Brian for
              assistance with URSA Mabati product enquiries.
            </p>

            <div className="mt-6">
              <Button
                href={whatsappLink}
                variant="whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                Discuss Your Project
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Project gallery */}
      <section className="bg-page py-10 sm:py-12">
        <Container>
          <SectionHeading
            eyebrow="Project gallery"
            title="Explore Roofing Designs"
            description="Browse roofing examples and find inspiration for your next building project."
          />

          {projects.length > 0 ? (
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="mt-7 rounded-xl border border-dashed border-brand-100 bg-white px-6 py-12 text-center">
              <h2 className="font-heading text-xl font-bold text-dark">
                Project gallery coming soon
              </h2>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-muted">
                We're preparing our roofing gallery. In the meantime,
                contact Brian to discuss your roofing requirements.
              </p>

              <div className="mt-6">
                <Button
                  href={whatsappLink}
                  variant="whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contact Brian
                </Button>
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
};

export default ProjectsPage;