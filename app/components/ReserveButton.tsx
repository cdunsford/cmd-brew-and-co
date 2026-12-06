"use client";

import { Button, type ButtonSize, type ButtonVariant } from "./Button";
import { useOpenReserve } from "./ReserveProvider";

export function ReserveButton({
  variant = "primary",
  size = "md",
  className = "",
  children = "Reserve a table",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children?: React.ReactNode;
}) {
  const open = useOpenReserve();
  return (
    <Button variant={variant} size={size} className={className} onClick={open} aria-haspopup="dialog">
      {children}
    </Button>
  );
}
