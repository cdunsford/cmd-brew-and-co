"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { cafe } from "../data/events";
import { Button } from "./Button";
import { ReservationForm } from "./ReservationForm";

const OpenReserveContext = createContext<() => void>(() => {});

export function useOpenReserve() {
  return useContext(OpenReserveContext);
}

/**
 * Holds the "Reserve a table" dialog. A native modal <dialog> traps focus,
 * closes on Escape and returns focus to the button that opened it. The form
 * mounts only while the dialog is open, so it starts fresh each time.
 */
export function ReserveProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [isOpen, setOpen] = useState(false);

  const open = useCallback(() => {
    setOpen(true);
    ref.current?.showModal();
  }, []);
  const close = useCallback(() => ref.current?.close(), []);

  return (
    <OpenReserveContext value={open}>
      {children}
      <dialog
        ref={ref}
        data-tone="milk"
        aria-labelledby="reserve-title"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
        className="m-auto max-h-[calc(100dvh-2*var(--spacing-gutter))] w-[calc(100%-2*var(--spacing-gutter))] max-w-lg overflow-y-auto rounded-frame backdrop:bg-espresso-950/60"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2
              id="reserve-title"
              className="font-display font-display-heavy uppercase text-display-lg text-headline"
            >
              Reserve a table
            </h2>
            <Button variant="ghost" onClick={close} className="-me-4 -mt-2">
              Close
            </Button>
          </div>
          <p className="mt-3 text-small text-fg-muted">
            Tables for up to {cafe.maxParty}. Open mic on Fridays from 7 pm is first come, first served.
          </p>
          {isOpen && <ReservationForm onDone={close} />}
        </div>
      </dialog>
    </OpenReserveContext>
  );
}
