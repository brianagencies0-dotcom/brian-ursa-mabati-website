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
    <section className="bg-white py-10 sm:py-12">
      <Container>
        <SectionHeading
          eyebrow="Roofing inspiration"
          title="Ideas for Your Next Roofing Project"
          description="Explore roofing examples and discover ideas for your residential or commercial building."
        />

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-7 flex justify-center">
          <Button href="/projects">
            Explore All Projects
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default FeaturedProjects;