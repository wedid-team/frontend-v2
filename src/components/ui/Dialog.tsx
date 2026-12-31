"use client";

import { useId, useLayoutEffect, useRef, type ReactNode } from "react";
import { IconButton } from "@/components/ui/IconButton";
import { cn } from "@/utils/cn";

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  illustration?: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  showCloseButton?: boolean;
  className?: string;
}

export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  illustration,
  children,
  actions,
  showCloseButton = false,
  className,
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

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
      aria-describedby={description ? descriptionId : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onOpenChange(false);
      }}
      onClose={(event) => {
        if (open && !event.currentTarget.open) onOpenChange(false);
      }}
      className={cn(
        "fixed inset-0 m-auto box-border max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-110 overflow-y-auto",
        "rounded-4xl border-0 bg-wedid-gray-50 px-7 pt-8 pb-[30px] text-wedid-gray-900 shadow-[0_24px_48px] shadow-[#17211c2e] backdrop:bg-wedid-alpha-black-50",
        className,
      )}
    >
      {showCloseButton && (
        <IconButton
          icon="ui/close"
          label="닫기"
          variant="surface"
          className="absolute top-5 right-5"
          onClick={() => onOpenChange(false)}
        />
      )}

      <header className={cn("text-center", showCloseButton && !illustration && "px-9")}>
        {illustration && <div className="mb-4 flex h-28 items-end justify-center">{illustration}</div>}
        <h2 id={titleId} className="m-0 text-wedid-title-20">{title}</h2>
        {description && (
          <p id={descriptionId} className="mx-auto mt-2 mb-0 max-w-[var(--dialog-description-width,100%)] text-wedid-body-15 whitespace-pre-line text-wedid-gray-500">
            {description}
          </p>
        )}
      </header>

      {children && <div className="mt-6">{children}</div>}
      {actions && <footer className="mt-7 flex gap-3 *:min-w-0 *:flex-1">{actions}</footer>}
    </dialog>
  );
}
