import Link from "next/link";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "on-dark";
export type ButtonSize = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-control font-mono uppercase " +
  "transition-colors duration-[120ms] ease-pour active:translate-y-px " +
  "disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-y-0";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-espresso-800 text-milk-50 hover:bg-espresso-950",
  secondary: "bg-raised text-fg border border-transparent hover:bg-surface hover:border-rule",
  ghost: "text-fg underline-offset-4 hover:underline decoration-2",
  "on-dark": "bg-milk-50 text-espresso-950 hover:bg-oat-200",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-control px-4 text-label",
  lg: "h-13 px-6 text-small tracking-[0.04em]",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

export function Button({
  variant,
  size,
  className,
  ...props
}: React.ComponentProps<"button"> & { variant?: ButtonVariant; size?: ButtonSize }) {
  return <button type="button" className={buttonClasses(variant, size, className)} {...props} />;
}

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: React.ComponentProps<typeof Link> & { variant?: ButtonVariant; size?: ButtonSize }) {
  return <Link className={buttonClasses(variant, size, className)} {...props} />;
}
