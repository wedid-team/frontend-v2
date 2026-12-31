import type { ComponentPropsWithRef } from "react";
import { FORM_CONTROL_BASE, FORM_CONTROL_LARGE } from "@/components/ui/formControlStyles";
import { cn } from "@/utils/cn";

export interface InputProps extends Omit<ComponentPropsWithRef<"input">, "type"> {
  type?: "text" | "search" | "email" | "password" | "tel" | "url" | "date";
}

export function Input({ type = "text", className, ...props }: InputProps) {
  return (
    <input
      {...props}
      type={type}
      className={cn(FORM_CONTROL_BASE, FORM_CONTROL_LARGE, "px-4 placeholder:text-wedid-gray-400", className)}
    />
  );
}
