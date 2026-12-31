import Link from "next/link";
import { getBreadcrumbs } from "@/components/layout/navigation";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";

export function RouteBreadcrumb({ pathname, plain }: { pathname: string; plain: boolean }) {
  const items = getBreadcrumbs(pathname);

  if (items.length === 0) return null;

  return (
    <nav
      aria-label="현재 경로"
      className={cn(
        "box-border inline-flex h-11 max-w-full min-w-0 items-center px-4 text-wedid-caption-13 font-medium",
        !plain && "rounded-xl border border-solid border-wedid-gray-100 bg-wedid-common-white shadow-[0_2px_8px_#121a170f]",
      )}
    >
      <ol className="m-0 flex min-w-0 list-none items-center gap-1.5 p-0">
        {items.map(({ label, href }, index) => (
          <li key={label} className="flex min-w-0 items-center gap-1.5">
            {index > 0 && <Icon name="ui/chevron-right" size={16} monochrome className="text-wedid-gray-400" />}
            {href ? (
              <Link href={href} className="truncate text-wedid-gray-500 no-underline hover:underline focus-visible:outline-2 focus-visible:outline-wedid-primary-600">
                {label}
              </Link>
            ) : (
              <span aria-current={index === items.length - 1 ? "page" : undefined} className={index === items.length - 1 ? "truncate text-wedid-gray-900" : "truncate text-wedid-gray-500"}>
                {label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
