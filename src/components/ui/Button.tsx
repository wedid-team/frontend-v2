import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";

const SURFACE_STATES =
  "bg-wedid-common-white not-disabled:hover:bg-wedid-gray-25 not-disabled:active:bg-wedid-gray-50";

const BUTTON_VARIANTS = {
  primary: "min-h-14 w-83 gap-2 rounded-lg px-6 text-wedid-button-20 bg-wedid-primary-400 text-wedid-common-white not-disabled:hover:bg-wedid-primary-500 not-disabled:active:bg-wedid-primary-600 disabled:bg-wedid-gray-100 disabled:text-wedid-gray-400",
  "secondary-large": `${SURFACE_STATES} min-h-14 w-83 gap-2 rounded-lg px-6 text-wedid-button-20 inset-ring inset-ring-wedid-gray-100`,
  secondary: `${SURFACE_STATES} min-h-11 gap-1.5 rounded-lg px-4 text-wedid-label-14-strong inset-ring inset-ring-wedid-gray-100`,
  "secondary-icon": `${SURFACE_STATES} min-h-11 gap-1.5 rounded-lg px-[17px] text-wedid-label-14-strong`,
  small: `${SURFACE_STATES} min-h-7 gap-1 rounded-full pr-3 pl-[11px] text-wedid-caption-12 font-medium leading-4 text-wedid-gray-500`,
  "pill-dark": "min-h-11 gap-1.5 rounded-full px-[17px] text-wedid-title-16 leading-5 whitespace-nowrap bg-wedid-gray-900 text-wedid-common-white not-disabled:hover:bg-wedid-gray-800 not-disabled:active:bg-wedid-gray-700",
  "pill-light": `${SURFACE_STATES} min-h-11 gap-1.5 rounded-full px-[17px] text-wedid-title-16 leading-5 whitespace-nowrap inset-ring inset-ring-wedid-gray-100`,
  chip: `${SURFACE_STATES} min-h-9 gap-1 rounded-full px-3.5 text-wedid-label-14-strong`,
  "ghost-icon": "min-h-11 gap-1.5 rounded-lg px-[17px] text-wedid-label-14-strong bg-transparent not-disabled:hover:bg-wedid-gray-50 not-disabled:active:bg-wedid-gray-100",
};

type ButtonIcon = Extract<IconName, `ui/${string}`>;

interface ButtonAppearance {
  variant?: keyof typeof BUTTON_VARIANTS;
  startIcon?: ButtonIcon;
  endIcon?: ButtonIcon;
  children: ReactNode;
  className?: string;
}

type ButtonActionProps = ButtonAppearance &
  Omit<ComponentPropsWithoutRef<"button">, keyof ButtonAppearance> & { href?: never };

type ButtonLinkProps = ButtonAppearance &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof ButtonAppearance> & { disabled?: never };

export type ButtonProps = ButtonActionProps | ButtonLinkProps;

export function Button({
  variant = "primary",
  startIcon,
  endIcon,
  children,
  className,
  ...props
}: ButtonProps) {
  const buttonClassName = cn(
    "box-border inline-flex max-w-full cursor-pointer appearance-none items-center justify-center border-0 text-center text-wedid-gray-900 no-underline [font-family:inherit]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wedid-primary-600 disabled:cursor-not-allowed",
    BUTTON_VARIANTS[variant],
    className,
  );
  const content = (
    <>
      {startIcon && <Icon name={startIcon} size={16} monochrome />}
      {children}
      {endIcon && <Icon name={endIcon} size={16} monochrome />}
    </>
  );

  if (props.href !== undefined) {
    return <Link {...props} className={buttonClassName}>{content}</Link>;
  }

  return (
    <button {...props} type={props.type ?? "button"} className={buttonClassName}>
      {content}
    </button>
  );
}
