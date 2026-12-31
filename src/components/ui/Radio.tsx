import type { ComponentPropsWithRef } from "react";
import { cn } from "@/utils/cn";

export interface RadioProps extends Omit<ComponentPropsWithRef<"input">, "type" | "name" | "value"> {
  label: string;
  name: string;
  value: string;
}

export function Radio({ label, className, ...props }: RadioProps) {
  return (
    <label
      className={cn(
        "group/radio box-border inline-flex min-h-14 min-w-0 cursor-pointer items-center gap-2.5 rounded-xl bg-wedid-common-white px-4 py-2 text-wedid-label-14 tracking-[-0.2px] text-wedid-gray-900 inset-ring inset-ring-wedid-gray-100 hover:bg-wedid-gray-25",
        "has-checked:bg-wedid-primary-25 has-checked:text-wedid-primary-600 has-checked:inset-ring-[1.5px] has-checked:inset-ring-wedid-primary-400 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-wedid-primary-600",
        "has-disabled:cursor-not-allowed has-disabled:bg-wedid-gray-50 has-disabled:text-wedid-gray-400 has-disabled:inset-ring-wedid-gray-100",
        className,
      )}
    >
      <input
        {...props}
        type="radio"
        className="peer sr-only forced-colors:not-sr-only forced-colors:m-0 forced-colors:size-5"
      />
      <span
        aria-hidden="true"
        className="grid size-5 shrink-0 place-items-center rounded-full bg-wedid-common-white inset-ring-[1.5px] inset-ring-wedid-gray-300 peer-checked:inset-ring-wedid-primary-400 peer-disabled:inset-ring-wedid-gray-200 forced-colors:hidden"
      >
        <span className="size-2.5 rounded-full bg-wedid-primary-400 opacity-0 group-has-checked/radio:opacity-100 group-has-disabled/radio:bg-wedid-gray-300" />
      </span>
      <span className="min-w-0 wrap-anywhere">{label}</span>
    </label>
  );
}
