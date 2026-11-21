import Container from "../../components/common/Container";
import SectionHeading from "../../components/common/SectionHeading";
import Button from "../../components/common/Button";
import ProjectCard from "../../components/projects/ProjectCard";
import { projects } from "../../data/projects";

const FeaturedProjects = () => {
  const featuredProjects = projects
    .filter((project) => project.featured)
    .slice(0, 3);

  if (featuredProjects.length === 0) {
    return null;
  }

  return (
    <section className="bg-gray-50 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Our work"
          title="Featured roofing projects"
          description="Take a look at selected roofing projects and get inspiration for your next build."
        />

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button href="/projects">
            Explore All Projects
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default FeaturedProjects;