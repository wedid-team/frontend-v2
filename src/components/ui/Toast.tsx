import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";

export interface ToastProps {
  open: boolean;
  message: string;
  variant: "success" | "error" | "info";
  action?: { label: string; onClick: () => void };
  className?: string;
}

function ToastIcon({ variant }: Pick<ToastProps, "variant">) {
  if (variant === "error") {
    return (
      <span aria-hidden="true" className="flex size-6 shrink-0 flex-col items-center justify-center gap-0.5 rounded-full bg-wedid-danger-500">
        <span className="h-2 w-0.5 rounded-full bg-wedid-common-white" />
        <span className="size-0.5 rounded-full bg-wedid-common-white" />
      </span>
    );
  }

  return (
    <span aria-hidden="true" className="relative size-6 shrink-0">
      <Icon
        name={variant === "success" ? "ui/check-circle" : "ui/info"}
        size={32}
        monochrome
        className={cn("absolute -top-1 -left-1", variant === "success" ? "text-wedid-success-400" : "text-wedid-secondary-500")}
      />
    </span>
  );
}

export function Toast({ open, message, variant, action, className }: ToastProps) {
  return (
    <>
      <span className="sr-only" role="status" aria-atomic="true">{open && variant !== "error" ? message : ""}</span>
      <span className="sr-only" role="alert" aria-atomic="true">{open && variant === "error" ? message : ""}</span>
      {open && (
        <div className={cn("box-border inline-flex max-w-full items-center gap-3 rounded-xl bg-wedid-gray-900 px-5 py-3.5 text-wedid-common-white shadow-[0_8px_24px_#00000029]", className)}>
          <ToastIcon variant={variant} />
          <span aria-hidden="true" className="min-w-0 text-wedid-body-15 font-medium tracking-[-0.2px] wrap-anywhere">{message}</span>
          {action && (
            <>
              <span aria-hidden="true" className="h-4 w-px shrink-0 bg-wedid-gray-700" />
              <Button
                variant="ghost-icon"
                className="min-h-0 shrink-0 rounded-sm p-0 text-wedid-label-14 tracking-[-0.2px] text-wedid-primary-200 focus-visible:outline-wedid-primary-200 not-disabled:hover:bg-transparent hover:underline not-disabled:active:bg-transparent"
                onClick={action.onClick}
              >
                {action.label}
              </Button>
            </>
          )}
        </div>
      )}
    </>
  );
}
