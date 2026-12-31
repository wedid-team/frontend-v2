"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SIDEBAR_LINKS } from "@/components/layout/navigation";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";

export function SidebarLinks({ pathname }: { pathname?: string }) {
  const section = pathname?.split("/")[1];

  return (
    <nav aria-label="서비스 메뉴" className="flex min-w-0 flex-col gap-1">
      {SIDEBAR_LINKS.map(({ href, icon, label, sections }) => {
        const active = section !== undefined && sections.includes(section);

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? (pathname === href ? "page" : "location") : undefined}
            className={cn(
              "box-border flex h-10 min-w-0 items-center gap-2 rounded-lg px-2.5 text-wedid-label-14 no-underline focus-visible:outline-2 focus-visible:outline-wedid-primary-600",
              active ? "bg-wedid-primary-25 text-wedid-primary-600" : "text-wedid-gray-700 hover:bg-wedid-gray-25",
            )}
          >
            <Icon name={icon} size={20} monochrome className={active ? "text-wedid-primary-400" : "text-wedid-gray-500"} />
            <span className="truncate">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function SidebarNavigation() {
  return <SidebarLinks pathname={usePathname()} />;
}
