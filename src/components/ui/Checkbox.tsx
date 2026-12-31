import type { ComponentPropsWithRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";

type CheckboxLabel =
  | { label: string }
  | { label?: never; "aria-label": string }
  | { label?: never; "aria-labelledby": string };

export type CheckboxProps = Omit<ComponentPropsWithRef<"input">, "type"> & CheckboxLabel & {
  shape?: "circle" | "square";
};

export function Checkbox({ label, className, shape = "circle", ...props }: CheckboxProps) {
  const square = shape === "square";

  return (
    <label
      className={cn(
        "group/checkbox inline-flex min-h-6 cursor-pointer items-center gap-2.5 text-wedid-label-14 text-wedid-gray-900",
        "has-disabled:cursor-not-allowed has-disabled:text-wedid-gray-400",
        className,
      )}
    >
      <input
        {...props}
        type="checkbox"
        className={cn("peer sr-only forced-colors:not-sr-only forced-colors:m-0", square ? "forced-colors:size-5" : "forced-colors:size-6")}
      />
      <span
        aria-hidden="true"
        className={cn(
          "grid shrink-0 place-items-center text-wedid-common-white forced-colors:hidden",
          square ? "size-5 rounded-sm inset-ring inset-ring-wedid-gray-300" : "size-6 rounded-full inset-ring-2 inset-ring-wedid-gray-200",
          "peer-enabled:group-hover/checkbox:inset-ring-wedid-gray-300 peer-checked:bg-wedid-primary-400 peer-checked:inset-ring-0",
          "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-wedid-primary-600",
          "peer-disabled:bg-wedid-gray-50 peer-disabled:inset-ring-wedid-gray-100 peer-disabled:peer-checked:bg-wedid-gray-300",
        )}
      >
        <Icon name="ui/check" size={square ? 14 : 18} monochrome className="opacity-0 group-has-checked/checkbox:opacity-100" />
      </span>
      {label && <span className="min-w-0 wrap-anywhere">{label}</span>}
    </label>
  );
}
