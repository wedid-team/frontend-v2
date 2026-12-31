import type { ComponentPropsWithoutRef } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";

const BADGE_VARIANTS = {
  primary: "bg-wedid-primary-400 text-wedid-common-white",
  photo: "bg-wedid-alpha-white-92 text-wedid-gray-900",
};

const BUDGET_FIT_STYLES = {
  within: { className: "bg-wedid-success-25 text-wedid-success-500", icon: "ui/check-circle" },
  over: { className: "bg-wedid-secondary-50 text-wedid-secondary-600", icon: "ui/alert" },
  "way-over": { className: "bg-wedid-primary-50 text-wedid-primary-500", icon: "ui/alert" },
  neutral: { className: "bg-wedid-gray-50 text-wedid-gray-600", icon: undefined },
} satisfies Record<string, { className: string; icon?: Extract<IconName, `ui/${string}`> }>;

export interface BadgeProps extends ComponentPropsWithoutRef<"span"> {
  variant?: keyof typeof BADGE_VARIANTS;
}

export function Badge({ variant = "primary", children, className, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={cn(
        "inline-flex min-h-6 items-center justify-center rounded-full pr-3 pl-[11px] text-wedid-caption-12 font-medium leading-4",
        BADGE_VARIANTS[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

export interface BudgetFitBadgeProps extends ComponentPropsWithoutRef<"span"> {
  status: keyof typeof BUDGET_FIT_STYLES;
}

export function BudgetFitBadge({ status, children, className, ...props }: BudgetFitBadgeProps) {
  const { className: statusClassName, icon } = BUDGET_FIT_STYLES[status];

  return (
    <span
      {...props}
      className={cn(
        "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-wedid-label-14",
        statusClassName,
        className,
      )}
    >
      {icon && <Icon name={icon} size={18} monochrome />}
      {children}
    </span>
  );
}
