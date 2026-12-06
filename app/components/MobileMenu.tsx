"use client";

import { useRef } from "react";
import { Button } from "./Button";
import { NavLinks, type NavItem } from "./NavLinks";
import { useOpenReserve } from "./ReserveProvider";

/**
 * Below lg: a "Navigation" button that opens a full-height espresso sheet.
 * A native modal <dialog> traps focus, closes on Escape and returns focus.
 */
export function MobileMenu({ links, className = "" }: { links: NavItem[]; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const openReserve = useOpenReserve();
  const close = () => ref.current?.close();

  return (
    <div className={className}>
      <Button
        variant="ghost"
        aria-label="Open navigation"
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
      >
        Navigation
      </Button>
      <dialog
        ref={ref}
        data-tone="espresso"
        aria-label="Navigation"
        className="m-0 h-dvh max-h-none w-full max-w-none backdrop:bg-transparent"
      >
        <div className="mx-auto flex h-full max-w-sheet flex-col px-gutter py-6">
          <div className="flex justify-end">
            <Button variant="ghost" onClick={close}>
              Close
            </Button>
          </div>
          <nav aria-label="Main" className="mt-10 flex flex-col gap-4">
            <NavLinks
              items={links}
              onNavigate={close}
              linkClassName="font-display font-display-heavy uppercase text-display-lg text-headline hover:underline underline-offset-[6px]"
            />
          </nav>
          <Button
            variant="on-dark"
            size="lg"
            className="mt-auto"
            onClick={() => {
              close();
              openReserve();
            }}
          >
            Reserve a table
          </Button>
        </div>
      </dialog>
    </div>
  );
}
