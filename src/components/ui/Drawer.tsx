"use client";

import { useId, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ModalSurface } from "@/components/ui/ModalSurface";
import { cn } from "@/utils/cn";

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function Drawer({ open, onOpenChange, title, description, children, actions, className }: DrawerProps) {
  const titleId = useId();
  const descriptionId = useId();

  return (
    <ModalSurface
      open={open}
      onOpenChange={onOpenChange}
      titleId={titleId}
      descriptionId={description ? descriptionId : undefined}
      className={cn(
        "fixed inset-y-0 right-0 left-auto m-0 box-border h-dvh max-h-none w-full max-w-120 overflow-y-auto overscroll-contain border-0 bg-wedid-common-white p-0 pb-8 text-wedid-gray-900",
        "shadow-[0_0_48px_#121a1729] backdrop:bg-wedid-gray-900/48",
        className,
      )}
    >
      <header className="relative px-8 pt-8">
        <h2 id={titleId} className="m-0 pr-10 text-wedid-title-20 wrap-anywhere">{title}</h2>
        <Button
          aria-label="닫기"
          variant="ghost-icon"
          className="absolute top-[30px] right-[26px] size-9 min-h-0 rounded-full p-0"
          onClick={() => onOpenChange(false)}
        >
          <Icon name="ui/close" size={24} monochrome className="text-wedid-gray-500" />
        </Button>
        {description && (
          <p id={descriptionId} className="mt-1.5 mb-0 text-wedid-body-15 whitespace-pre-line text-wedid-gray-500">
            {description}
          </p>
        )}
      </header>

      <div className="mt-7 px-8">{children}</div>

      {actions && (
        <footer className="mt-8 flex flex-wrap gap-3 border-0 border-t border-solid border-wedid-gray-50 px-8 pt-[19px]">
          {actions}
        </footer>
      )}
    </ModalSurface>
  );
}
