import { useLayoutEffect, useRef, type ReactNode } from "react";
import { cn } from "@/utils/cn";

interface ModalSurfaceProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  titleId: string;
  descriptionId?: string;
  children: ReactNode;
  className: string;
}

export function ModalSurface({ open, onOpenChange, titleId, descriptionId, children, className }: ModalSurfaceProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    dialog.showModal();
    return () => dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault();
        onOpenChange(false);
      }}
      onClose={(event) => {
        if (open && !event.currentTarget.open) onOpenChange(false);
      }}
      className={cn("[html:has(&:modal)]:overflow-hidden", className)}
    >
      {children}
    </dialog>
  );
}
