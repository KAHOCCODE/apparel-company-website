import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export function Button({ href = "#", children, variant = "primary" }: ButtonProps) {
  const baseClass =
    "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300";

  const variantClass =
    variant === "primary"
      ? "bg-neutral-950 text-white hover:bg-neutral-800"
      : "border border-neutral-300 bg-white text-neutral-950 hover:bg-neutral-100";

  return (
    <Link href={href} className={`${baseClass} ${variantClass}`}>
      {children}
      <ArrowRight size={16} />
    </Link>
  );
}