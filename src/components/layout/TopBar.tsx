"use client";

import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { ProfileMenu, type ProfileMenuProps } from "@/components/layout/ProfileMenu";
import { RouteBreadcrumb } from "@/components/layout/RouteBreadcrumb";
import { cn } from "@/utils/cn";

function TopBarContent({ pathname, profile, onLogout }: ProfileMenuProps & { pathname?: string }) {
  const segments = pathname?.split("/");
  const compare = segments?.[1] === "vendors" && segments[3] === "compare";

  return (
    <header
      aria-label="서비스 상단 바"
      className={cn(
        "box-border flex h-16 min-w-0 items-center justify-between gap-2",
        compare
          ? "border-0 border-b border-solid border-wedid-gray-100 bg-wedid-common-white pt-px pr-5 pl-4"
          : "px-8",
      )}
    >
      <div className="min-w-0">
        {pathname && <RouteBreadcrumb pathname={pathname} plain={compare} />}
      </div>
      <ProfileMenu profile={profile} onLogout={onLogout} plain={compare} />
    </header>
  );
}

function PathTopBar(props: ProfileMenuProps) {
  return <TopBarContent {...props} pathname={usePathname()} />;
}

export function TopBar(props: ProfileMenuProps) {
  return (
    <Suspense fallback={<TopBarContent {...props} />}>
      <PathTopBar {...props} />
    </Suspense>
  );
}
