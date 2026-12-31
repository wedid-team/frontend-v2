import type { ComponentPropsWithoutRef } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";

const ICON_BUTTON_VARIANTS = {
  ghost: "bg-transparent not-disabled:not-aria-pressed:hover:bg-wedid-gray-50 not-disabled:not-aria-pressed:active:bg-wedid-gray-100",
  surface: "bg-wedid-common-white not-disabled:not-aria-pressed:hover:bg-wedid-gray-25 not-disabled:not-aria-pressed:active:bg-wedid-gray-50",
};

const ICON_BUTTON_SIZES = {
  sm: { className: "size-[34px]", icon: 18 },
  md: { className: "size-9", icon: 18 },
  lg: { className: "size-11", icon: 20 },
};

export interface IconButtonProps
  extends Omit<ComponentPropsWithoutRef<"button">, "aria-label" | "children"> {
  icon: IconName;
  label: string;
  variant?: keyof typeof ICON_BUTTON_VARIANTS;
  size?: keyof typeof ICON_BUTTON_SIZES;
}

export function IconButton({
  icon,
  label,
  variant = "ghost",
  size = "md",
  type = "button",
  className,
  ...props
}: IconButtonProps) {
  const { className: sizeClass, icon: iconSize } = ICON_BUTTON_SIZES[size];

  return (
    <button
      {...props}
      type={type}
      aria-label={label}
      className={cn(
        "box-border inline-flex shrink-0 cursor-pointer appearance-none items-center justify-center rounded-full border-0 p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wedid-primary-600 aria-pressed:bg-wedid-primary-50 disabled:cursor-not-allowed disabled:bg-wedid-gray-100 disabled:opacity-50",
        ICON_BUTTON_VARIANTS[variant],
        sizeClass,
        className,
      )}
    >
      <Icon name={icon} size={iconSize} />
    </button>
  );
}
