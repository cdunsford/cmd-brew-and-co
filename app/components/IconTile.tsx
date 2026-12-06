import Link from "next/link";

export function IconTile({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      className="grid size-icon-tile place-items-center rounded-tile bg-espresso-800 text-milk-50 transition-colors duration-[120ms] hover:bg-espresso-950"
    >
      <Icon aria-hidden className="size-6" />
    </Link>
  );
}
