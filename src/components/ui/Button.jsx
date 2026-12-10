import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-teal text-white hover:bg-[#1aa894]",
  secondary: "bg-navy text-white hover:bg-[#0f243f]",
  outline: "bg-light-blue text-navy hover:bg-[#d7eaf1]",
  ghost: "bg-transparent text-navy hover:bg-light-blue",
};

const sizes = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

export default function Button({
  children,
  className = "",
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl font-semibold tracking-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/40 disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
