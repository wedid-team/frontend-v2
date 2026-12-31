import type { ComponentPropsWithRef } from "react";
import { FORM_CONTROL_BASE, FORM_CONTROL_LARGE } from "@/components/ui/formControlStyles";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";

export interface SelectProps extends Omit<ComponentPropsWithRef<"select">, "multiple" | "size"> {
  size?: "regular" | "compact";
}

export function Select({ size = "regular", className, children, ...props }: SelectProps) {
  const compact = size === "compact";

  return (
    <div className={cn("relative min-w-0", className)}>
      <select
        {...props}
        className={cn(
          FORM_CONTROL_BASE,
          "peer appearance-none truncate has-[option[value='']:checked]:text-wedid-gray-400 forced-colors:appearance-auto",
          compact
            ? "h-11 rounded-lg pr-11 pl-[15px] text-wedid-label-14 tracking-[-0.2px] focus:-outline-offset-1 focus:outline-1"
            : cn(FORM_CONTROL_LARGE, "pr-12 pl-[17px]"),
        )}
      >
        {children}
      </select>
      <Icon
        name="ui/chevron-down"
        size={compact ? 18 : 20}
        monochrome
        className={cn(
          "pointer-events-none absolute top-1/2 -translate-y-1/2 text-wedid-gray-500 peer-disabled:text-wedid-gray-400 forced-colors:hidden",
          compact ? "right-4" : "right-[18px] peer-open:rotate-180 peer-open:text-wedid-primary-400",
        )}
      />
    </div>
  );
}
