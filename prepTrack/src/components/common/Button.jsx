
const variants = {
  primary:
    "bg-primary text-white dark:text-slate-950 hover:bg-primary-hover",

  secondary:
    "bg-surface border border-line text-heading hover:bg-app-bg",

  danger:
    "bg-danger text-white dark:text-slate-950 hover:bg-red-700 dark:hover:bg-red-400",

  outlineDanger:
    "border border-danger text-danger hover:bg-red-50 dark:hover:bg-red-950",

  ghost:
    "text-muted hover:bg-app-bg hover:text-heading",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2.5 text-sm",
  lg: "px-5 py-3 text-base",
};

function Button({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-lg font-medium transition-colors
        disabled:opacity-50
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {Icon && <Icon size={17} aria-hidden="true" />}
      {children}
    </button>
  );
}

export default Button;
