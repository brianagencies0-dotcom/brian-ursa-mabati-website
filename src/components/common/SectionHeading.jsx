
const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "left",
  as: HeadingTag = "h2",
  className = "",
  headingClassName = "",
}) => {
  const alignment =
    align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-700">
          {eyebrow}
        </p>
      )}

      <HeadingTag
        className={`text-2xl font-bold leading-tight text-dark sm:text-3xl lg:text-4xl ${headingClassName}`}
      >
        {title}
      </HeadingTag>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
