
const Button = ({
  children,
  variant = "primary",
  href,
  type = "button",
  className = "",
  ...props
}) => {
  const baseStyles =
    "inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2";

  const variants = {
    primary:
      "bg-brand-900 text-white hover:bg-brand-700",

    secondary:
      "border border-brand-900 text-brand-900 hover:bg-brand-50",

    whatsapp:
      "bg-brand-500 text-white hover:bg-brand-700",
  };

  const styles = `${baseStyles} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <a href={href} className={styles} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={styles} {...props}>
      {children}
    </button>
  );
};

export default Button;
