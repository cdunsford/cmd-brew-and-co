"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = { href: string; label: string };

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our story" },
];

/** Nav links that mark the current page with aria-current and a 2px underline. */
export function NavLinks({
  items,
  linkClassName,
  onNavigate,
}: {
  items: NavItem[];
  linkClassName: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return items.map((l) => {
    const current = pathname === l.href;
    return (
      <Link
        key={l.href}
        href={l.href}
        aria-current={current ? "page" : undefined}
        onClick={onNavigate}
        className={`${linkClassName} ${current ? "underline decoration-2" : ""}`}
      >
        {l.label}
      </Link>
    );
  });
}
