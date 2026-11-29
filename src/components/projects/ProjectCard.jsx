import { useState } from "react";

const ProjectCard = ({ project }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-brand-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-page">
        {project.image && !imageError ? (
          <img
            src={project.image}
            alt={`${project.title} - roofing inspiration`}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center bg-brand-50 p-5 text-center">
            <span className="text-3xl">🏠</span>

            <p className="mt-3 text-sm font-semibold text-brand-900">
              Project image coming soon
            </p>
          </div>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-brand-900 shadow-sm">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-bold leading-snug text-dark">
          {project.title}
        </h3>

        {project.location && (
          <p className="mt-2 text-xs font-semibold text-brand-700">
            {project.location}
          </p>
        )}

        <p className="mt-3 flex-1 text-sm leading-6 text-muted">
          {project.description}
        </p>
      </div>
    </article>
  );
};

export default ProjectCard;