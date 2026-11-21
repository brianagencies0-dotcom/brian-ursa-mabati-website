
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
        title="Roofing Projects Across Kenya"
        description="Explore roofing project inspiration featuring URSA Mabati products and contact Brian Agencies for assistance with your roofing project."
        canonical="/projects"
      />

      {/* Page introduction */}
      <section className="bg-brand-900 py-20 text-white sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-green-300">
              Our Projects
            </p>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
              Roofing inspiration for your next project
            </h1>

            <p className="mt-6 text-base leading-8 text-green-50/80 sm:text-lg">
              Explore roofing projects and get inspiration for your
              residential or commercial building. Contact Brian for
              assistance with URSA Mabati product enquiries.
            </p>

            <div className="mt-8">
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

      {/* Project portfolio */}
      <section className="bg-gray-50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Project gallery"
            title="Explore our roofing projects"
            description="Browse project examples and roofing inspiration."
          />

          {projects.length > 0 ? (
            <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
              <h2 className="text-xl font-bold text-gray-900">
                Project gallery coming soon
              </h2>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-gray-600">
                We're preparing our project gallery. In the meantime,
                contact Brian to discuss your roofing requirements.
              </p>

              <div className="mt-7">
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
