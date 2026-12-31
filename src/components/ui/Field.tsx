import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";

interface FieldControlProps {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
}

export interface FieldProps {
  id: string;
  label: ReactNode;
  description?: string;
  error?: string;
  children: (controlProps: FieldControlProps) => ReactNode;
  className?: string;
}

export function Field({ id, label, description, error, children, className }: FieldProps) {
  const message = error || description;
  const messageId = message ? `${id}-message` : undefined;

  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <label htmlFor={id} className="text-wedid-label-14 tracking-[-0.2px] text-wedid-gray-900">
        {label}
      </label>
      {children({ id, "aria-describedby": messageId, "aria-invalid": error ? true : undefined })}
      {message && (
        <p
          id={messageId}
          role={error ? "alert" : undefined}
          className={cn("m-0 flex items-start gap-1 px-px text-wedid-caption-13", error ? "text-wedid-danger-700" : "text-wedid-gray-500")}
        >
          {error && <Icon name="ui/alert" size={16} monochrome className="mt-0.5" />}
          <span className="min-w-0 wrap-anywhere">{message}</span>
        </p>
      )}
    </div>
  );
}
