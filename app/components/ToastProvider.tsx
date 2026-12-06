"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

type ToastItem = { id: number; message: string };

const ToastContext = createContext<(message: string) => void>(() => {});

export function useToast() {
  return useContext(ToastContext);
}

/** One persistent polite live region in the root layout. At most two toasts; toasts never take focus. */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(0);

  const toast = useCallback((message: string) => {
    const id = ++nextId.current;
    setToasts((t) => [...t.slice(-1), { id, message }]);
  }, []);

  const dismiss = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  return (
    <ToastContext value={toast}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-6 inset-x-gutter z-50 flex flex-col gap-2 sm:inset-x-auto sm:end-6"
      >
        {toasts.map((t) => (
          <Toast key={t.id} item={t} onDone={dismiss} />
        ))}
      </div>
    </ToastContext>
  );
}

function Toast({ item, onDone }: { item: ToastItem; onDone: (id: number) => void }) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => onDone(item.id), 5000);
    return () => clearTimeout(timer);
  }, [paused, item.id, onDone]);

  return (
    <div
      data-tone="espresso"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="max-w-[40ch] rounded-card px-5 py-4 text-small text-fg transition duration-200 ease-pour starting:translate-y-2 starting:opacity-0"
    >
      {item.message}
    </div>
  );
}
