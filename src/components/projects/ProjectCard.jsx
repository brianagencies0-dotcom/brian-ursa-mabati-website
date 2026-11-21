const ProjectCard = ({ project }) => {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="h-64 overflow-hidden bg-gray-100">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} - ${project.category} roofing project`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-green-100 to-gray-200">
            <span className="text-sm font-medium text-brand-900">
              Project image coming soon
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-brand-700">
          <span>{project.category}</span>
          {project.location && (
            <>
              <span className="text-gray-300">•</span>
              <span className="text-gray-500">{project.location}</span>
            </>
          )}
        </div>

        <h3 className="mt-3 text-xl font-bold text-gray-900">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-gray-600">
          {project.description}
        </p>
      </div>
    </article>
  );
};

export default ProjectCard;