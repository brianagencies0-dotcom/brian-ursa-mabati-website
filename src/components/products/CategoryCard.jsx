
import { useState } from "react";

const CategoryCard = ({
  category,
  href,
  linkLabel = "Explore category",
  external = false,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <article
      id={category.slug}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Category image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-brand-50 to-gray-100">
        {category.image && !imageError ? (
          <img
            src={category.image}
            alt={category.imageAlt || category.name}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">
              🏠
            </div>

            <p className="mt-4 text-sm font-semibold text-brand-900">
              {category.name}
            </p>

            <p className="mt-1 text-xs text-muted">
              Image coming soon
            </p>
          </div>
        )}

        {/* Category label */}
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-brand-900 shadow-sm">
          Roofing Category
        </span>
      </div>

      {/* Category information */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold leading-snug text-gray-900">
          {category.name}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-7 text-muted">
          {category.description}
        </p>

        <div className="mt-6 border-t border-gray-100 pt-5">
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-700 px-5 py-3 font-semibold text-white transition hover:bg-brand-900"
          >
            {linkLabel}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </article>
  );
};

export default CategoryCard;
