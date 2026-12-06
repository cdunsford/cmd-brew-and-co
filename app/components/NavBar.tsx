import Link from "next/link";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks, navItems } from "./NavLinks";
import { ReserveButton } from "./ReserveButton";

const link = "py-3.5 text-label uppercase hover:underline underline-offset-[6px]";

/**
 * Three zones: site links, centred logo, and the reservation action.
 * A café has no cart or account, so the end zone holds "Reserve a table".
 */
export function NavBar() {
  return (
    <header className="mx-auto grid h-22 max-w-sheet grid-cols-[1fr_auto] items-center px-gutter lg:grid-cols-[1fr_auto_1fr]">
      <nav aria-label="Main" className="hidden gap-7 lg:flex">
        <NavLinks items={navItems} linkClassName={link} />
      </nav>
      <Link href="/" aria-label="Brew & Co home" className="justify-self-start lg:justify-self-center">
        <Logo className="h-10" />
      </Link>
      <div className="flex items-center justify-end gap-2 sm:gap-4">
        <div className="hidden sm:block">
          <ReserveButton variant="secondary" />
        </div>
        <MobileMenu links={navItems} className="lg:hidden" />
      </div>
    </header>
  );
}
